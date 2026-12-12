from flask_socketio import join_room, leave_room, emit
def register(socketio):
    @socketio.on('join_room')
    def j(d): join_room(d['room']); emit('room_message', {'msg': d.get('name','Player') + ' joined'}, to=d['room'])
    @socketio.on('leave_room')
    def l(d): leave_room(d['room']); emit('room_message', {'msg': d.get('name','Player') + ' left'}, to=d['room'])
