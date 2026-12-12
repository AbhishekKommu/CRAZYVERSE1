import os, sys, tempfile, pytest
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'backend'))
from app import create_app
@pytest.fixture
def client():
    f = tempfile.NamedTemporaryFile(suffix='.db', delete=False); f.close()
    app = create_app({'DATABASE': f.name, 'TESTING': True})
    yield app.test_client()
    os.unlink(f.name)
def signup(c, name='tester'):
    r = c.post('/api/auth/register', json={'username': name, 'email': name + '@x.com', 'password': 'secret1'})
    return r.get_json()['token']
