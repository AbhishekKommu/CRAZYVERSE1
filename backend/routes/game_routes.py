from flask import Blueprint, jsonify, request, g
bp = Blueprint('game', __name__)

from services import score_service
from utils.decorators import token_required
@bp.get('/list')
def games():
    from services.score_service import GAMES
    return jsonify(games=sorted(GAMES))
@bp.post('/score')
@token_required
def score():
    d = request.get_json(silent=True) or {}
    try: score_service.add_score(g.user_id, d.get('game'), d.get('score'))
    except ValueError as e: return jsonify(error=str(e)), 400
    return jsonify(ok=True)
