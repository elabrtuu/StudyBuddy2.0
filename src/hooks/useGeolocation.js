import { useState, useEffect } from "react"

export function useGeolocation() {
  const [coords, setCoords] = useState({ lat: 38.6488, lng: -90.3108 })
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(
      (pos) => setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      (err) => setError(err),
      { maximumAge: 300000, timeout: 10000 }
    )
  }, [])

  return { coords, error }
}