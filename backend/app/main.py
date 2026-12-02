from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import text
from app.db.session import get_db

app = FastAPI(title="Bâtiments Non Conformes - Antananarivo")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "API opérationnelle", "ville": "Antananarivo"}

@app.get("/batiments")
def get_batiments(db: Session = Depends(get_db)):
    """Retourne tous les bâtiments en GeoJSON"""
    result = db.execute(text("""
        SELECT 
            id,
            statut,
            distance_axe,
            source,
            ST_AsGeoJSON(geom) as geometry
        FROM batiments
    """))
    
    features = []
    for row in result:
        features.append({
            "type": "Feature",
            "properties": {
                "id": row.id,
                "statut": row.statut,
                "distance_axe": row.distance_axe,
                "source": row.source
            },
            "geometry": eval(row.geometry) if row.geometry else None
        })
    
    return {
        "type": "FeatureCollection",
        "features": features
    }