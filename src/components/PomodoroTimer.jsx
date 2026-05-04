import { useState, useEffect, useRef } from "react"
import { useFadeIn } from "../hooks/useFadeIn"

const DURATIONS = { focus: 25 * 60, break: 5 * 60 }

export default function PomodoroTimer() {
  const ref = useFadeIn(0)
  const [mode, setMode] = useState("focus")
  const [seconds, setSeconds] = useState(DURATIONS.focus)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds(s => {
          if (s <= 1) { setRunning(false); return 0 }
          return s - 1
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  function reset() {
    setRunning(false)
    setSeconds(DURATIONS[mode])
  }

  function switchMode() {
    setRunning(false)
    const next = mode === "focus" ? "break" : "focus"
    setMode(next)
    setSeconds(DURATIONS[next])
  }

  const mins = Math.floor(seconds / 60).toString().padStart(2, "0")
  const secs = (seconds % 60).toString().padStart(2, "0")

  return (
    <div className="card pomodoro-card fade-in" ref={ref}>
      <p className="card-label">Time to lock in! · Pomodoro timer</p>
      <p className="pomodoro-mode">{mode === "focus" ? "Focus time" : "Break time"}</p>
      <p className="pomodoro-time">{mins}:{secs}</p>
      <div className="pomodoro-buttons">
        <button className="button-secondary" onClick={() => setRunning(true)}>Start</button>
        <button className="button-secondary" onClick={() => setRunning(false)}>Pause</button>
        <button className="button-secondary" onClick={reset}>Reset</button>
      </div>
      <button className="button-link" onClick={switchMode}>
        Switch to {mode === "focus" ? "break" : "focus"}
      </button>
    </div>
  )
}