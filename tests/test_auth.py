from conftest import signup
def test_register_login(client):
    signup(client)
    assert client.post('/api/auth/login', json={'username':'tester','password':'secret1'}).status_code == 200
    assert client.post('/api/auth/login', json={'username':'tester','password':'bad'}).status_code == 400
def test_duplicate(client):
    signup(client)
    assert client.post('/api/auth/register', json={'username':'tester','email':'t@x.com','password':'secret1'}).status_code == 400
