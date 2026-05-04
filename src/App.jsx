import { useState } from "react"
import { useGeolocation } from "./hooks/useGeolocation"
import { useWeather } from "./hooks/useWeather"
import { filterSpots, isGoodOutdoorWeather, getCurrentTimeValue } from "./utils"
import { spots } from "./data/spots"
import PreferencesForm from "./components/PreferencesForm"
import WeatherCard from "./components/WeatherCard"
import SpotCard from "./components/SpotCard"
import Dashboard from "./components/Dashboard"
import PlaylistCard from "./components/PlaylistCard"

const TOOLS = [
  { id: "pomodoro", label: "Pomodoro timer" },
  { id: "checklist", label: "Task checklist" }
]

export default function App() {
  const { coords, error: locationError } = useGeolocation()
  const weather = useWeather(coords.lat, coords.lng)
  const [recommendation, setRecommendation] = useState(null)
  const [addedTools, setAddedTools] = useState([])
  const [preferences, setPreferences] = useState(null)

  function handleSubmit(prefs) {
    setPreferences(prefs)
    const outdoorOk = isGoodOutdoorWeather(weather.type, weather.temp)
    const currentTime = getCurrentTimeValue()
    let matched = filterSpots(prefs, outdoorOk, currentTime)
    if (matched.length === 0)
      matched = filterSpots({ ...prefs, outlets: false }, outdoorOk, currentTime)
    if (matched.length === 0)
      matched = spots.filter(s => !s.outdoor && (currentTime >= s.openHour && currentTime < s.closeHour))
    if (matched.length === 0)
      matched = spots.filter(s => !s.outdoor)
    setRecommendation(matched[0])
  }

  return (
    <>
      <header>
        <h1>Study Buddy</h1>
        <p className="tagline">Find the right WashU study spot for you & start your lock in!</p>
      </header>

      <div className="app-layout">
        <aside className="sidebar">
          <h2>Study tools</h2>
          <p className="sidebar-help">Drag a tool into the dashboard below your result!</p>
          {TOOLS.filter(t => !addedTools.includes(t.id)).map(tool => (
            <div
              key={tool.id}
              className="tool-tile"
              draggable
              onDragStart={e => e.dataTransfer.setData("text/plain", tool.id)}
            >
              {tool.label}
            </div>
          ))}
        </aside>

        <main>
          {locationError?.code === 1 && (
            <div className="error-banner">
              Location access was denied, defaulting to WashU campus.
            </div>
          )}
          <PreferencesForm onSubmit={handleSubmit} />
          {recommendation && (
            <section className="results">
              <h2 className="results-heading">Your recommendation</h2>
              <div className="results-grid">
                <WeatherCard weather={weather} />
                <SpotCard spot={recommendation} coords={coords} />
              </div>
              <PlaylistCard
                vibe={preferences.vibe}
                noise={preferences.noise}
                weatherDescription={weather.description}
              />
              <Dashboard addedTools={addedTools} setAddedTools={setAddedTools} />
            </section>
          )}
        </main>
      </div>

      <footer className="site-footer">
        <p>Built for WashU students · Uses your location & live weather</p>
      </footer>
    </>
  )
}