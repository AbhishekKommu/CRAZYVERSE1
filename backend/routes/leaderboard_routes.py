from flask import Blueprint, jsonify, request, g
bp = Blueprint('leaderboard', __name__)
from services import leaderboard_service
@bp.get('/<game>')
def board(game): return jsonify(scores=leaderboard_service.top(game))
