import os, sys
BASE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, BASE)
os.environ.setdefault("DB_PATH", os.path.join(BASE, "newton.db"))
from a2wsgi import ASGIMiddleware
from app.main import app as asgi_app
application = ASGIMiddleware(asgi_app)
