import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'backend'))
from app import create_app
from extensions import socketio
app = create_app()
if __name__ == '__main__':
    print('CRAZYVERSE running at http://127.0.0.1:5000')
    socketio.run(app, host='127.0.0.1', port=5000, debug=False, allow_unsafe_werkzeug=True)
