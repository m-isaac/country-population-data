from flask import Blueprint, jsonify
from app.models.population import Population
from app.models.country import Country

blueprint = Blueprint("population", __name__, url_prefix="/population")


@blueprint.route("/<string:country_code>", methods=["GET"])
def get_population(country_code):
    country = Country.query.filter_by(code=country_code).first()
    if not country:
        return jsonify({"error": "Country not found"}), 404

    populations = Population.query.filter_by(country_code=country.code).all()
    return jsonify(
        {
            "country": country,
            "population_data": [
                {"year": str(p.year), "population": p.population} for p in populations
            ],
        }
    )

@blueprint.route("/above", methods=["GET"])
def get_countries_above_population():
    threshold = request.args.get('threshold', type=int)
    year = request.args.get('year', type=int)
    
    if not threshold:
        return jsonify({"error": "Missing threshold parameter"}), 400
    if not year:
        return jsonify({"error": "Missing year parameter"}), 400

    # Query countries with population above threshold for the given year
    populations = Population.query.join(Country).filter(
        and_(
            Population.year == year,
            Population.population > threshold
        )
    ).all()

    result = [{
        "country_code": p.country_code,
        "country_name": p.country.name,
        "year": p.year,
        "population": p.population
    } for p in populations]

    return jsonify(result)
