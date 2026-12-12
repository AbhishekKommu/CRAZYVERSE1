from conftest import signup
def test_all_games_accept_scores(client):
    t = signup(client)
    for g in ['crazy-race','dance-madness','mystery-island','village-life-simulator','fun-challenge-arena']:
        assert client.post('/api/games/score', json={'game': g, 'score': 10}, headers={'Authorization': 'Bearer ' + t}).status_code == 200
        assert client.get('/api/leaderboard/' + g).get_json()['scores'][0]['score'] == 10
def test_unknown_game_rejected(client):
    t = signup(client)
    assert client.post('/api/games/score', json={'game': 'nope', 'score': 1}, headers={'Authorization': 'Bearer ' + t}).status_code == 400
def test_game_list(client):
    assert len(client.get('/api/games/list').get_json()['games']) == 5
