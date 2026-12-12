from flask import Blueprint, jsonify, request, g
bp = Blueprint('notification', __name__)
@bp.get('')
def items(): return jsonify(notifications=[])
