from database.database import get_db
def all_themes(): return [dict(r) for r in get_db().execute('SELECT slug, name FROM themes ORDER BY id')]
