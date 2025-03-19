from app.database import db

class Population(db.Model):
    __tablename__ = "population"

    country_code = db.Column(db.String(10), db.ForeignKey("countries.code"), primary_key=True, nullable=False)
    year = db.Column(db.Integer, primary_key=True, nullable=False)
    population = db.Column(db.BigInteger, nullable=False)

    country = db.relationship("Country", backref=db.backref("populations", lazy=True))

    def __repr__(self):
        return f"<Population {self.country_code} - {self.year}: {self.population}>"