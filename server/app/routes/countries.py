from flask import Blueprint, jsonify
from app.models.country import Country 

blueprint = Blueprint('countries', __name__, url_prefix='/countries')

@blueprint.route("/", methods=["GET"])
def get_countries():
     countries = Country.query.all()
     return jsonify([{"name": c.name, "code": c.code} for c in countries])