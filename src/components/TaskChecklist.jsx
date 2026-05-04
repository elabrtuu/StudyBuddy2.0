import { useState } from "react"
import { useFadeIn } from "../hooks/useFadeIn"

export default function TaskChecklist() {
  const ref = useFadeIn(0)
  const [input, setInput] = useState("")
  const [items, setItems] = useState([])

  function addItem(e) {
    e.preventDefault()
    if (!input.trim()) return
    setItems([...items, { text: input.trim(), done: false }])
    setInput("")
  }

  function toggleItem(index) {
    setItems(items.map((item, i) =>
      i === index ? { ...item, done: !item.done } : item
    ))
  }

  return (
    <div className="card checklist-card fade-in" ref={ref}>
      <p className="card-label">What do you want to accomplish today?</p>
      <form className="checklist-form" onSubmit={addItem}>
        <input
          type="text"
          placeholder="Add a task"
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        <button type="submit" className="button-secondary">Add</button>
      </form>
      <ul className="checklist-items">
        {items.map((item, i) => (
          <li key={i}>
            <label>
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => toggleItem(i)}
              />
              <span>{item.text}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}