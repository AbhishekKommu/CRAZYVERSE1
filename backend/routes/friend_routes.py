from flask import Blueprint, jsonify, request, g
bp = Blueprint('friend', __name__)
@bp.get('')
def items(): return jsonify(friends=[])
