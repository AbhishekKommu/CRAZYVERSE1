import os, sqlite3
from flask import current_app, g
HERE = os.path.dirname(os.path.abspath(__file__))
def get_db():
    if 'db' not in g:
        g.db = sqlite3.connect(current_app.config['DATABASE'])
        g.db.row_factory = sqlite3.Row
    return g.db
def close_db(e=None):
    db = g.pop('db', None)
    if db is not None: db.close()
def init_db(app):
    os.makedirs(os.path.dirname(app.config['DATABASE']), exist_ok=True)
    con = sqlite3.connect(app.config['DATABASE'])
    with open(os.path.join(HERE, 'schema.sql'), encoding='utf-8') as f: con.executescript(f.read())
    con.commit(); con.close()
    from database.seed_data import seed
    seed(app.config['DATABASE'])
    app.teardown_appcontext(close_db)
