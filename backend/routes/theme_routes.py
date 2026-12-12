from flask import Blueprint, jsonify, request, g
bp = Blueprint('theme', __name__)
from services import theme_service
@bp.get('')
def themes(): return jsonify(themes=theme_service.all_themes())
