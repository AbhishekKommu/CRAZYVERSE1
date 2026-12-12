from flask import Blueprint, jsonify, request, g
bp = Blueprint('profile', __name__)
@bp.get('/ping')
def ping(): return jsonify(ok=True)
