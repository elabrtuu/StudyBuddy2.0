import { getWeatherEmoji, getWeatherDescription } from "../utils"
import { useFadeIn } from "../hooks/useFadeIn"

export default function WeatherCard({ weather }) {
    const ref = useFadeIn(0)

    return (
    <div className="card weather-card fade-in" ref={ref}>
      <p className="card-label">Right now outside</p>
      <p className="weather-icon">{getWeatherEmoji(weather.type)}</p>
      <p>{getWeatherDescription(weather.description, weather.temp)}</p>
    </div>
  )
}