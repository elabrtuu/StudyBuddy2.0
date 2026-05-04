import { useState, useEffect } from "react"
import { getTravelEstimate, recordStudySpotVisit, getBestGeocodeResult } from "../utils"
import { useFadeIn } from "../hooks/useFadeIn"

async function getSpotLocation(spot) {
  const res = await fetch(`https://cse2004.com/api/geocode?address=${encodeURIComponent(spot.address)}`)
  const data = await res.json()
  const best = getBestGeocodeResult(data.results, spot)
  return best.geometry.location
}

export default function SpotCard({ spot, coords }) {
  const ref = useFadeIn(150)
  const [spotLocation, setSpotLocation] = useState(null)
  const [visitCount] = useState(() => recordStudySpotVisit(spot))

  useEffect(() => {
    getSpotLocation(spot)
      .then(loc => setSpotLocation(loc))
      .catch(() => {})
  }, [spot])

  const travelEstimate = getTravelEstimate(coords.lat, coords.lng, spotLocation)
  const mapQuery = spotLocation ? `${spotLocation.lat},${spotLocation.lng}` : spot.address
  const noiseLabels = { silent: "🤫 Silent", moderate: "🎧 Moderate", lively: "☕ Lively" }
  const mapsHref = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapQuery)

  return (
    <div className="card spot-card fade-in" ref={ref}>
      <p className="card-label">Best spot for you</p>
      <h3 className="spot-name">{spot.name}</h3>
      <p>{spot.description}</p>
      <div className="spot-tags">
        <span className="tag">{spot.outdoor ? "🌿 Outdoor" : "🏠 Indoor"}</span>
        {spot.outlets && <span className="tag">🔌 Outlets</span>}
        <span className="tag">{spot.group ? "👥 Group-friendly" : "🙋 Solo-friendly"}</span>
        <span className="tag">{noiseLabels[spot.noise]}</span>
        <span className="tag">⏰ Good right now</span>
      </div>
      <p className="spot-distance">📍 Distance: {travelEstimate.distance}</p>
      <p className="spot-travel-time">🚶 Estimated walk: {travelEstimate.walkingTime}</p>
      <p className="spot-hours">🕐 {spot.hours}</p>
      <p className="spot-visit-count">
        📚 Recommended {visitCount} time{visitCount === 1 ? "" : "s"} on this browser
      </p>
      <a className="spot-map-link" href={mapsHref} target="_blank" rel="noopener noreferrer">
        Open in Google Maps
      </a>
    </div>
  )
}