from sqlalchemy import Column, Integer, String, Float, DateTime, Text
from geoalchemy2 import Geometry
from datetime import datetime
from app.db.session import Base

class Batiment(Base):
    __tablename__ = "batiments"

    id = Column(Integer, primary_key=True, index=True)
    geom = Column(Geometry("POLYGON", srid=4326))
    distance_axe = Column(Float)
    statut = Column(String, default="suspect")
    source = Column(String)
    date_detection = Column(DateTime, default=datetime.utcnow)
    commentaire = Column(Text, nullable=True)