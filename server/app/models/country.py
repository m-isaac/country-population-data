from app.database import db
from dataclasses import dataclass

@dataclass
class Country(db.Model):
    __tablename__ = "countries"

    code:str = db.Column(db.String(10), unique=True, primary_key=True, nullable=False)
    name:str = db.Column(db.String(255), nullable=False)

    def __repr__(self):
        return f"<Country {self.name} ({self.code})>"
