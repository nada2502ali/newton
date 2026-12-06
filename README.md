# Newton

**A bilingual study platform for high-school physics and chemistry** — an animated periodic table, lessons, quizzes, interactive labs and calculators, in English and Arabic with full RTL support.

🔗 **Live demo:** https://newtonedu7c4e.pythonanywhere.com

[العربية — Arabic README](README.ar.md)

![Newton home page](docs/home-en.png)

## What is inside

- **Animated periodic table** — all 118 elements, colour-coded by category, searchable, with per-element details (electrons per shell, mass, category) and a "build the elements" animation.
- **Lessons** — starter lessons for physics and chemistry in both languages, with per-lesson completion tracking.
- **Quizzes** — instant scoring, results saved to the student's history per subject.
- **Labs** — tools that redraw as you move them: projectile launcher, pendulum, equation balancer, pH beaker, gas laws, electron configuration.
- **Tools** — formula sheets for physics and chemistry, plus molar mass and unit calculators.
- **Accounts** — email and password sign-up with PBKDF2-hashed passwords, JWT sessions and login throttling.
- **Admin dashboard** — manage users, lessons and quizzes from the browser.
- **RTL** — the whole interface flips to Arabic, sidebar included.

## Tech stack

| Layer | Choice |
| --- | --- |
| Backend | FastAPI on Python 3.11 |
| Database | SQLite |
| Auth | PBKDF2-SHA256 password hashing, JWT sessions (PyJWT) |
| Front end | Vanilla HTML/CSS/JS single page, no build step |
| Hosting | PythonAnywhere, ASGI app mounted as WSGI with a2wsgi |

## Project layout

```
app/main.py        FastAPI app: auth, lessons, quizzes, admin API, static mount
app/elements.py    118-element dataset
app/seed.py        starter lessons and quizzes (English and Arabic)
static/index.html  single-page shell
static/app.js      UI, routing, periodic table, quizzes, dashboard
static/labs.js     interactive labs and formula sheets
static/style.css   styling, dark theme, RTL rules
wsgi_app.py        WSGI entry point for PythonAnywhere
```

## Run it locally

```bash
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
export SECRET_KEY=$(python -c "import secrets;print(secrets.token_hex(32))")
export ADMIN_EMAIL=you@example.com
export ADMIN_PASSWORD='a-strong-password'
uvicorn app.main:app --reload
```

Open http://127.0.0.1:8000. The SQLite database is created on first start.

## Configuration

| Variable | What it does |
| --- | --- |
| `SECRET_KEY` | Signs session tokens. Set it in production; without it a random key is generated at each start and every session drops on restart. |
| `DB_PATH` | SQLite file path. Defaults to `newton.db` beside the project. |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | The admin account created on first run. There is no built-in default: leave them unset and no admin account is created. |

## Deploying to PythonAnywhere

1. Upload the project and create a virtualenv: `python3.11 -m venv ~/venv && ~/venv/bin/pip install -r requirements.txt`.
2. In the Web tab, point the source directory at the project and select `~/venv` as the virtualenv.
3. In the WSGI configuration file, add the project directory to `sys.path` and use `from wsgi_app import application`.
4. Set `SECRET_KEY`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` there, then hit Reload.

## Notes

- No credentials are in this repo. The admin account comes only from environment variables, and `newton.db` is git-ignored.
- The screenshots above are of the live demo at 1920 px wide. The Arabic view is in `docs/home-ar.png`.
