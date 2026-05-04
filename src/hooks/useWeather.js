import { useState, useEffect } from "react"

export function useWeather(lat, lng) {
  const [weather, setWeather] = useState({ type: "CLEAR", description: "Clear skies", temp: 70 })

  useEffect(() => {
    if (!lat || !lng) return
    fetch(`https://cse2004.com/api/weather?latitude=${lat}&longitude=${lng}`)
      .then(r => r.json())
      .then(data => {
        if (data.weatherCondition && data.temperature) {
          setWeather({
            type: data.weatherCondition.type,
            description: data.weatherCondition.description.text,
            temp: Math.round(data.temperature.degrees)
          })
        }
      })
      .catch(() => {}) // keep fallback on error
  }, [lat, lng])

  return weather
}