from flask import Blueprint, jsonify, request, g
bp = Blueprint('multiplayer', __name__)
@bp.get('/rooms')
def rooms(): return jsonify(rooms=[])
