import os
from flask import Flask, send_from_directory
from config import Config
from extensions import socketio, cors
from database.database import init_db

def create_app(config=None):
    app = Flask(__name__, static_folder=Config.FRONTEND_DIR, static_url_path='')
    app.config.from_object(Config)
    if config: app.config.update(config)
    cors.init_app(app)
    init_db(app)
    from routes import (auth_routes, user_routes, profile_routes, game_routes, theme_routes, leaderboard_routes,
                        multiplayer_routes, achievement_routes, friend_routes, notification_routes)
    for mod, prefix in [(auth_routes,'auth'),(user_routes,'users'),(profile_routes,'profile'),(game_routes,'games'),
                        (theme_routes,'themes'),(leaderboard_routes,'leaderboard'),(multiplayer_routes,'multiplayer'),
                        (achievement_routes,'achievements'),(friend_routes,'friends'),(notification_routes,'notifications')]:
        app.register_blueprint(mod.bp, url_prefix='/api/' + prefix)
    socketio.init_app(app)
    from sockets.socket_events import register_events
    register_events(socketio)
    @app.get('/')
    def home(): return send_from_directory(app.static_folder, 'index.html')
    return app

if __name__ == '__main__':
    app = create_app()
    socketio.run(app, host='127.0.0.1', port=5000, debug=True, allow_unsafe_werkzeug=True)
