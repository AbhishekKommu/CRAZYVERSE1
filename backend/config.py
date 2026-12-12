import os
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY', 'dev-secret-change-me')
    DATABASE = os.environ.get('DATABASE', os.path.join(BASE_DIR, 'database', 'crazyverse.db'))
    FRONTEND_DIR = os.path.join(os.path.dirname(BASE_DIR), 'frontend')
    TOKEN_MAX_AGE = 60 * 60 * 24 * 7
