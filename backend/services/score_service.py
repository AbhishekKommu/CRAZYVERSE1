from database.database import get_db
GAMES = {'crazy-race', 'dance-madness', 'mystery-island', 'village-life-simulator', 'fun-challenge-arena'}
def add_score(user_id, game, score):
    if game not in GAMES: raise ValueError('Unknown game')
    if not isinstance(score, int) or score < 0 or score > 1_000_000: raise ValueError('Invalid score')
    db = get_db(); db.execute('INSERT INTO scores (user_id, game, score) VALUES (?,?,?)', (user_id, game, score)); db.commit()
