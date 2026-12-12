from flask import Blueprint, jsonify, request, g
bp = Blueprint('auth', __name__)

from services import auth_service
from utils.decorators import token_required
from database.database import get_db
def _do(fn, *args):
    try: token, user = fn(*args)
    except ValueError as e: return jsonify(error=str(e)), 400
    return jsonify(token=token, user=user)
@bp.post('/register')
def register():
    d = request.get_json(silent=True) or {}
    return _do(auth_service.register, d.get('username'), d.get('email'), d.get('password'))
@bp.post('/login')
def login():
    d = request.get_json(silent=True) or {}
    return _do(auth_service.login, d.get('username'), d.get('password'))
@bp.get('/me')
@token_required
def me():
    r = get_db().execute('SELECT id, username, email, theme FROM users WHERE id=?', (g.user_id,)).fetchone()
    return jsonify(user=dict(r)) if r else (jsonify(error='Not found'), 404)
