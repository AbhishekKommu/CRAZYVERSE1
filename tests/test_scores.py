from conftest import signup
def test_score_needs_login(client):
    assert client.post('/api/games/score', json={'game':'crazy-race','score':5}).status_code == 401
def test_score_saved(client):
    t = signup(client)
    assert client.post('/api/games/score', json={'game':'crazy-race','score':120}, headers={'Authorization':'Bearer '+t}).status_code == 200
    assert client.get('/api/leaderboard/crazy-race').get_json()['scores'][0]['score'] == 120
