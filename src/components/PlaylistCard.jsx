import { useState, useEffect, useRef } from "react"

async function fetchPlaylist(vibe, noise, weatherDescription) {
  const prompt = `You are a music curator for a college student about to study.
Based on their vibe and environment, suggest exactly 5 songs.
Vibe: ${vibe}
Noise preference: ${noise}
Current weather: ${weatherDescription}

Reply ONLY with a JSON array, no explanation, no markdown, like this:
[
  { "title": "Song Name", "artist": "Artist Name" }
]`

  const response = await fetch("https://cse2004.com/api/openai/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer xzcngdttzf5z"
    },
    body: JSON.stringify({
      input: prompt,
      model: "gpt-4o-mini"
    })
  })

  const data = await response.json()
  return JSON.parse(data.text)
}

export default function PlaylistCard({ vibe, noise, weatherDescription }) {
  const ref = useRef(null)
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!loading && ref.current) {
      setTimeout(() => ref.current?.classList.add("visible"), 50)
    }
  }, [loading])

  // fetch playlist
  useEffect(() => {
    setLoading(true)
    setError(false)
    fetchPlaylist(vibe, noise, weatherDescription)
        .then(data => {
        setSongs(data)
        setLoading(false)
        })
        .catch(() => {
        setError(true)
        setLoading(false)
        })
    }, [vibe, noise, weatherDescription])

  if (loading) return (
    <div className="card playlist-card">
        <p className="card-label">Your study playlist</p>
        <div className="loading">
            <div className="spinner"></div>
            <p>Finding the perfect songs for you…</p>
        </div>
    </div>
  )

  if (error) return (
    <div className="card playlist-card">
      <p className="card-label">Your study playlist</p>
      <p>Couldn't load playlist right now.</p>
    </div>
  )

  return (
    <div className="card playlist-card fade-in" ref={ref}>
      <p className="card-label">Your study playlist</p>
      <ul className="playlist-items">
        {songs.map((song, i) => {
          const searchQuery = encodeURIComponent(song.title + " " + song.artist)
          const youtubeLink = "https://www.youtube.com/results?search_query=" + searchQuery
          return (
            <li key={i} className="playlist-item">
              <span className="playlist-number">{i + 1}</span>
              <div className="playlist-info">
                <span className="playlist-title">{song.title}</span>
                <span className="playlist-artist">{song.artist}</span>
              </div>
              <a href={youtubeLink} target="_blank" rel="noopener noreferrer" className="playlist-link">
                ▶
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}