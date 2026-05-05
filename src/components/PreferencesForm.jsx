import { useState } from "react"

export const vibeOptions = [
  { value: "lofi", label: " Lo-fi" },
  { value: "chill", label: " Chill" },
  { value: "focused", label: " Focused" },
  { value: "energized", label: " Energized" },
  { value: "acoustic", label: " Acoustic" }
]

export default function PreferencesForm({ onSubmit }) {
  const [noise, setNoise] = useState("silent")
  const [group, setGroup] = useState("solo")
  const [outlets, setOutlets] = useState(false)
  const [vibe, setVibe] = useState("lofi")

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit({
      noise,
      group: group === "group",
      outlets,
      vibe
    })
  }

  return (
    <section className="card form-card">
      <h2>What do you need right now?</h2>
      <form onSubmit={handleSubmit}>

        <fieldset>
          <legend>Noise level</legend>
          <div className="radio-group">
            {["silent", "moderate", "lively"].map(level => (
              <label key={level} className="radio-label">
                <input
                  type="radio"
                  name="noise"
                  value={level}
                  checked={noise === level}
                  onChange={() => setNoise(level)}
                />
                <span>{level.charAt(0).toUpperCase() + level.slice(1)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Studying with others?</legend>
          <div className="radio-group">
            {["solo", "group"].map(option => (
              <label key={option} className="radio-label">
                <input
                  type="radio"
                  name="group"
                  value={option}
                  checked={group === option}
                  onChange={() => setGroup(option)}
                />
                <span>{option.charAt(0).toUpperCase() + option.slice(1)}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Other needs</legend>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={outlets}
              onChange={e => setOutlets(e.target.checked)}
            />
            <span>I need an outlet</span>
          </label>
        </fieldset>

        <fieldset>
            <legend>What music vibes are we feeling?</legend>
            <div className="radio-group">
                {vibeOptions.map(option => (
                <label key={option.value} className="radio-label">
                    <input
                    type="radio"
                    name="vibe"
                    value={option.value}
                    checked={vibe === option.value}
                    onChange={() => setVibe(option.value)}
                    />
                    <span>{option.label}</span>
                </label>
                ))}
            </div>
        </fieldset>

        <button type="submit" className="button-primary">Find My Spot</button>
      </form>
    </section>
  )
}