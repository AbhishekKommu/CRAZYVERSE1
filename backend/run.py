from app import create_app
from extensions import socketio
if __name__ == '__main__':
    socketio.run(create_app(), host='127.0.0.1', port=5000, debug=True, allow_unsafe_werkzeug=True)
