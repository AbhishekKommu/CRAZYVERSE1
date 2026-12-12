from database.database import get_db
def top(game, limit=10):
    rows = get_db().execute('SELECT u.username, MAX(s.score) AS score FROM scores s JOIN users u ON u.id=s.user_id WHERE s.game=? GROUP BY u.id ORDER BY score DESC LIMIT ?', (game, limit)).fetchall()
    return [dict(r) for r in rows]
