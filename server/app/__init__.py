from flask import Flask
from app.routes import home, countries, population
from app.config import Config
from app.database import db
from flask_cors import CORS

def create_app():    
    app = Flask(__name__)   
    app.config.from_object(Config)   
    db.init_app(app)

    CORS(app, origins=["http://localhost:5173"])     

    with app.app_context():
        db.create_all()
    
    app.register_blueprint(home.blueprint)
    app.register_blueprint(countries.blueprint)
    app.register_blueprint(population.blueprint)
    
    return app