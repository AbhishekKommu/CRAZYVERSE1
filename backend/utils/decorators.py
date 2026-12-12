from functools import wraps
from flask import request, jsonify, g
from utils.security import read_token
def token_required(fn):
    @wraps(fn)
    def inner(*a, **kw):
        h = request.headers.get('Authorization', '')
        uid = read_token(h[7:]) if h.startswith('Bearer ') else None
        if not uid: return jsonify(error='Login required'), 401
        g.user_id = uid
        return fn(*a, **kw)
    return inner
