from flask import Blueprint, jsonify

blueprint = Blueprint('home', __name__, url_prefix='/')

@blueprint.route("/", methods=["GET"])
def home():
       return jsonify({"message": "Flask App Running!"})