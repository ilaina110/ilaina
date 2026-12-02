import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, GeoJSON, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import type { FeatureCollection } from 'geojson'

function App() {
  const [batiments, setBatiments] = useState<FeatureCollection | null>(null)
  const position: [number, number] = [-18.8792, 47.5079]

  useEffect(() => {
    fetch('http://localhost:8000/batiments')
      .then(res => res.json())
      .then(data => {
        console.log("Données reçues :", data)
        setBatiments(data)
      })
      .catch(err => console.error("Erreur API:", err))
  }, [])

  const styleBatiment = (feature: any) => {
    const statut = feature?.properties?.statut
    return {
      color: statut === 'non_conforme' ? '#ff0000' : statut === 'conforme' ? '#00aa00' : '#ff8800',
      weight: 3,
      fillColor: statut === 'non_conforme' ? '#ff0000' : statut === 'conforme' ? '#00aa00' : '#ff8800',
      fillOpacity: 0.6
    }
  }

  const onEachFeature = (feature: any, layer: any) => {
    const props = feature.properties
    layer.bindPopup(`
      <b>Statut :</b> ${props.statut}<br/>
      <b>Distance à l'axe :</b> ${props.distance_axe} m<br/>
      <b>Source :</b> ${props.source}
    `)
  }

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <MapContainer center={position} zoom={15} style={{ width: '100%', height: '100%' }}>
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {batiments && batiments.features.length > 0 && (
          <GeoJSON 
            data={batiments} 
            style={styleBatiment} 
            onEachFeature={onEachFeature}
          />
        )}
      </MapContainer>
    </div>
  )
}

export default App

