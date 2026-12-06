import os, json, sqlite3, hashlib, secrets, time, re
from pathlib import Path
import jwt
from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field
from .elements import ELEMENTS
from .seed import LESSONS, QUIZZES

BASE = Path(__file__).resolve().parent.parent
DB = os.environ.get("DB_PATH", str(BASE / "newton.db"))
SECRET = os.environ.get("SECRET_KEY") or secrets.token_hex(32)  # set SECRET_KEY in production
ADMIN_EMAIL = os.environ.get("ADMIN_EMAIL", "").strip()
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "")  # no built-in default: set both env vars to create the admin account
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

def db():
    c = sqlite3.connect(DB); c.row_factory = sqlite3.Row; return c

def hash_pw(pw, salt=None):
    salt = salt or secrets.token_hex(16)
    h = hashlib.pbkdf2_hmac("sha256", pw.encode(), salt.encode(), 200_000).hex()
    return f"{salt}${h}"

def check_pw(pw, stored):
    salt, _ = stored.split("$")
    return secrets.compare_digest(hash_pw(pw, salt), stored)

def init():
    c = db()
    c.executescript("""
    CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, email TEXT UNIQUE, name TEXT, pw TEXT, role TEXT DEFAULT 'user', created INTEGER);
    CREATE TABLE IF NOT EXISTS lessons(id INTEGER PRIMARY KEY, subject TEXT, title_en TEXT, title_ar TEXT, body_en TEXT, body_ar TEXT);
    CREATE TABLE IF NOT EXISTS quizzes(id INTEGER PRIMARY KEY, subject TEXT, q_en TEXT, q_ar TEXT, opts_en TEXT, opts_ar TEXT, answer INTEGER);
    CREATE TABLE IF NOT EXISTS results(id INTEGER PRIMARY KEY, user_id INTEGER, subject TEXT, score INTEGER, total INTEGER, ts INTEGER);
    CREATE TABLE IF NOT EXISTS progress(user_id INTEGER, lesson_id INTEGER, PRIMARY KEY(user_id, lesson_id));
    """)
    if ADMIN_EMAIL and ADMIN_PASSWORD and not c.execute("SELECT 1 FROM users WHERE email=?", (ADMIN_EMAIL,)).fetchone():
        c.execute("INSERT INTO users(email,name,pw,role,created) VALUES(?,?,?,?,?)", (ADMIN_EMAIL, "Admin", hash_pw(ADMIN_PASSWORD), "admin", int(time.time())))
    if not c.execute("SELECT 1 FROM lessons").fetchone():
        c.executemany("INSERT INTO lessons(subject,title_en,title_ar,body_en,body_ar) VALUES(?,?,?,?,?)", LESSONS)
    if not c.execute("SELECT 1 FROM quizzes").fetchone():
        for s, qe, qa, oe, oa, a in QUIZZES:
            c.execute("INSERT INTO quizzes(subject,q_en,q_ar,opts_en,opts_ar,answer) VALUES(?,?,?,?,?,?)", (s, qe, qa, json.dumps(oe, ensure_ascii=False), json.dumps(oa, ensure_ascii=False), a))
    c.commit(); c.close()

app = FastAPI(title="Newton")
init()

# --- naive rate limit for login (per email) ---
FAILS = {}
def throttle(key):
    now = time.time(); f = [t for t in FAILS.get(key, []) if now - t < 300]
    FAILS[key] = f
    if len(f) >= 5: raise HTTPException(429, "Too many attempts, try again in 5 minutes")

def make_token(u):
    return jwt.encode({"sub": str(u["id"]), "role": u["role"], "exp": int(time.time()) + 86400}, SECRET, algorithm="HS256")

def current(authorization: str = Header(None)):
    if not authorization or not authorization.startswith("Bearer "): raise HTTPException(401, "Not logged in")
    try: data = jwt.decode(authorization[7:], SECRET, algorithms=["HS256"])
    except Exception: raise HTTPException(401, "Session expired")
    c = db(); u = c.execute("SELECT * FROM users WHERE id=?", (int(data["sub"]),)).fetchone(); c.close()
    if not u: raise HTTPException(401, "Unknown user")
    return dict(u)

def admin(u=Depends(current)):
    if u["role"] != "admin": raise HTTPException(403, "Admins only")
    return u

class Reg(BaseModel):
    email: str; name: str = Field(min_length=1, max_length=60); password: str = Field(min_length=8, max_length=128)
class Login(BaseModel):
    email: str; password: str
class LessonIn(BaseModel):
    subject: str; title_en: str; title_ar: str; body_en: str; body_ar: str
class QuizIn(BaseModel):
    subject: str; q_en: str; q_ar: str; opts_en: list[str]; opts_ar: list[str]; answer: int
class Submit(BaseModel):
    subject: str; answers: dict[str, int]

def pub(u): return {"id": u["id"], "email": u["email"], "name": u["name"], "role": u["role"]}

@app.post("/api/register")
def register(r: Reg):
    email = r.email.strip().lower()
    if not EMAIL_RE.match(email): raise HTTPException(400, "Invalid email")
    if not (re.search(r"[A-Za-z]", r.password) and re.search(r"\d", r.password)): raise HTTPException(400, "Password needs letters and numbers")
    c = db()
    try:
        cur = c.execute("INSERT INTO users(email,name,pw,created) VALUES(?,?,?,?)", (email, r.name.strip(), hash_pw(r.password), int(time.time()))); c.commit()
    except sqlite3.IntegrityError:
        raise HTTPException(409, "Email already registered")
    u = dict(c.execute("SELECT * FROM users WHERE id=?", (cur.lastrowid,)).fetchone()); c.close()
    return {"token": make_token(u), "user": pub(u)}

@app.post("/api/login")
def login(r: Login):
    email = r.email.strip().lower(); throttle(email)
    c = db(); u = c.execute("SELECT * FROM users WHERE email=?", (email,)).fetchone(); c.close()
    if not u or not check_pw(r.password, u["pw"]):
        FAILS.setdefault(email, []).append(time.time()); raise HTTPException(401, "Wrong email or password")
    return {"token": make_token(dict(u)), "user": pub(dict(u))}

@app.get("/api/me")
def me(u=Depends(current)): return pub(u)

@app.post("/api/logout")
def logout(u=Depends(current)): return {"ok": True}  # tokens are stateless; client discards it

@app.get("/api/elements")
def elements(): return ELEMENTS

@app.get("/api/lessons")
def lessons(subject: str = None):
    c = db(); q = "SELECT * FROM lessons" + (" WHERE subject=?" if subject else "") + " ORDER BY id"
    rows = [dict(r) for r in c.execute(q, (subject,) if subject else ())]; c.close(); return rows

@app.get("/api/quizzes")
def quizzes(subject: str = None):
    c = db(); q = "SELECT * FROM quizzes" + (" WHERE subject=?" if subject else "") + " ORDER BY id"
    rows = []
    for r in c.execute(q, (subject,) if subject else ()):
        d = dict(r); d.pop("answer"); d["opts_en"] = json.loads(d["opts_en"]); d["opts_ar"] = json.loads(d["opts_ar"]); rows.append(d)
    c.close(); return rows

@app.post("/api/quiz/submit")
def submit(s: Submit, u=Depends(current)):
    c = db(); ans = {str(r["id"]): r["answer"] for r in c.execute("SELECT id,answer FROM quizzes WHERE subject=?", (s.subject,))}
    score = sum(1 for k, v in s.answers.items() if ans.get(k) == v)
    c.execute("INSERT INTO results(user_id,subject,score,total,ts) VALUES(?,?,?,?,?)", (u["id"], s.subject, score, len(ans), int(time.time()))); c.commit(); c.close()
    return {"score": score, "total": len(ans), "correct": ans}

@app.get("/api/my/stats")
def stats(u=Depends(current)):
    c = db()
    res = [dict(r) for r in c.execute("SELECT subject,score,total,ts FROM results WHERE user_id=? ORDER BY ts DESC LIMIT 20", (u["id"],))]
    done = [r["lesson_id"] for r in c.execute("SELECT lesson_id FROM progress WHERE user_id=?", (u["id"],))]
    c.close(); return {"results": res, "done": done}

@app.post("/api/lessons/{lid}/done")
def done(lid: int, u=Depends(current)):
    c = db(); c.execute("INSERT OR IGNORE INTO progress VALUES(?,?)", (u["id"], lid)); c.commit(); c.close(); return {"ok": True}

# ---- admin ----
@app.get("/api/admin/overview")
def overview(a=Depends(admin)):
    c = db()
    out = {"users": [dict(r) for r in c.execute("SELECT id,email,name,role,created FROM users ORDER BY id")],
           "quizzes": [dict(r) | {"opts_en": json.loads(r["opts_en"]), "opts_ar": json.loads(r["opts_ar"])} for r in c.execute("SELECT * FROM quizzes ORDER BY id")],
           "attempts": c.execute("SELECT COUNT(*) FROM results").fetchone()[0]}
    c.close(); return out

@app.post("/api/admin/lessons")
def add_lesson(l: LessonIn, a=Depends(admin)):
    c = db(); cur = c.execute("INSERT INTO lessons(subject,title_en,title_ar,body_en,body_ar) VALUES(?,?,?,?,?)", (l.subject, l.title_en, l.title_ar, l.body_en, l.body_ar)); c.commit(); c.close(); return {"id": cur.lastrowid}

@app.put("/api/admin/lessons/{lid}")
def edit_lesson(lid: int, l: LessonIn, a=Depends(admin)):
    c = db(); c.execute("UPDATE lessons SET subject=?,title_en=?,title_ar=?,body_en=?,body_ar=? WHERE id=?", (l.subject, l.title_en, l.title_ar, l.body_en, l.body_ar, lid)); c.commit(); c.close(); return {"ok": True}

@app.delete("/api/admin/lessons/{lid}")
def del_lesson(lid: int, a=Depends(admin)):
    c = db(); c.execute("DELETE FROM lessons WHERE id=?", (lid,)); c.commit(); c.close(); return {"ok": True}

@app.post("/api/admin/quizzes")
def add_quiz(q: QuizIn, a=Depends(admin)):
    if not (0 <= q.answer < len(q.opts_en)) or len(q.opts_en) != len(q.opts_ar): raise HTTPException(400, "Bad options/answer")
    c = db(); cur = c.execute("INSERT INTO quizzes(subject,q_en,q_ar,opts_en,opts_ar,answer) VALUES(?,?,?,?,?,?)", (q.subject, q.q_en, q.q_ar, json.dumps(q.opts_en, ensure_ascii=False), json.dumps(q.opts_ar, ensure_ascii=False), q.answer)); c.commit(); c.close(); return {"id": cur.lastrowid}

@app.delete("/api/admin/quizzes/{qid}")
def del_quiz(qid: int, a=Depends(admin)):
    c = db(); c.execute("DELETE FROM quizzes WHERE id=?", (qid,)); c.commit(); c.close(); return {"ok": True}

@app.delete("/api/admin/users/{uid}")
def del_user(uid: int, a=Depends(admin)):
    if uid == a["id"]: raise HTTPException(400, "Cannot delete yourself")
    c = db(); c.execute("DELETE FROM users WHERE id=?", (uid,)); c.commit(); c.close(); return {"ok": True}

app.mount("/static", StaticFiles(directory=BASE / "static"), name="static")
@app.get("/")
def index(): return FileResponse(BASE / "static" / "index.html")
