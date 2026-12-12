from flask import Blueprint, jsonify, request, g
bp = Blueprint('achievement', __name__)
@bp.get('')
def items(): return jsonify(achievements=[])
