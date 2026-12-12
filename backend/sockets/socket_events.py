from flask_socketio import emit
from sockets import room_events, player_events, dance_events, game_events
def register_events(socketio):
    @socketio.on('connect')
    def on_connect(): emit('server_message', {'msg': 'Welcome to CRAZYVERSE'})
    room_events.register(socketio); player_events.register(socketio); dance_events.register(socketio); game_events.register(socketio)
