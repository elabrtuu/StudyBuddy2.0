import { getWeatherEmoji, getWeatherDescription } from "../utils"

export default function WeatherCard({ weather }) {
  return (
    <div className="card weather-card">
      <p className="card-label">Right now outside</p>
      <p className="weather-icon">{getWeatherEmoji(weather.type)}</p>
      <p>{getWeatherDescription(weather.description, weather.temp)}</p>
    </div>
  )
}