import sqlite3
from werkzeug.security import generate_password_hash, check_password_hash
from database.database import get_db
from utils.validators import valid_username, valid_email, valid_password
from utils.security import make_token
def _public(row): return {'id': row['id'], 'username': row['username'], 'email': row['email'], 'theme': row['theme']}
def register(username, email, password):
    if not valid_username(username): raise ValueError('Username must be 3-20 letters, numbers or _')
    if not valid_email(email): raise ValueError('Invalid email')
    if not valid_password(password): raise ValueError('Password must be 6+ characters')
    db = get_db()
    try:
        cur = db.execute('INSERT INTO users (username, email, password_hash) VALUES (?,?,?)', (username, email, generate_password_hash(password)))
        db.commit()
    except sqlite3.IntegrityError: raise ValueError('Username or email already taken')
    row = db.execute('SELECT * FROM users WHERE id=?', (cur.lastrowid,)).fetchone()
    return make_token(row['id']), _public(row)
def login(username, password):
    row = get_db().execute('SELECT * FROM users WHERE username=?', (username,)).fetchone()
    if not row or not check_password_hash(row['password_hash'], password or ''): raise ValueError('Wrong username or password')
    return make_token(row['id']), _public(row)
