def test_empty(client):
    assert client.get('/api/leaderboard/crazy-race').get_json()['scores'] == []
