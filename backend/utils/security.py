from flask import current_app
from itsdangerous import URLSafeTimedSerializer, BadSignature, SignatureExpired
def _s(): return URLSafeTimedSerializer(current_app.config['SECRET_KEY'])
def make_token(user_id): return _s().dumps({'uid': user_id})
def read_token(token):
    try: return _s().loads(token, max_age=current_app.config['TOKEN_MAX_AGE'])['uid']
    except (BadSignature, SignatureExpired): return None
