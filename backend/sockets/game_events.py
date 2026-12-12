from flask_socketio import emit
def register(socketio):
    @socketio.on('player_state')
    def s(d): emit('player_state', d, to=d.get('room'), include_self=False)
