from flask import Flask
from app.routes import home, countries, population
from app.config import Config
from flask_migrate import Migrate
from app.models.country import Country
from app.models.population import Population
from app.database import db

def create_app():    
    app = Flask(__name__)        
    app.config.from_object(Config)   
    db.init_app(app)

    
    with app.app_context():
        db.create_all()
    
    app.register_blueprint(home.blueprint)
    app.register_blueprint(countries.blueprint)
    app.register_blueprint(population.blueprint)
    
    return app