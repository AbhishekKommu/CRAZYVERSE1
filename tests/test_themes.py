def test_fifteen(client):
    assert len(client.get('/api/themes').get_json()['themes']) == 15
