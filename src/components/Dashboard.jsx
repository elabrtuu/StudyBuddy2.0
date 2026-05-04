import { useState } from "react"
import PomodoroTimer from "./PomodoroTimer"
import TaskChecklist from "./TaskChecklist"

const ALL_TOOLS = {
  pomodoro: <PomodoroTimer />,
  checklist: <TaskChecklist />
}

export default function Dashboard() {
  const [addedTools, setAddedTools] = useState([])
  const [dragOver, setDragOver] = useState(false)

  function handleDrop(e) {
    e.preventDefault()
    setDragOver(false)
    const tool = e.dataTransfer.getData("text/plain")
    if (tool && !addedTools.includes(tool)) {
      setAddedTools([...addedTools, tool])
    }
  }

  const availableTools = Object.keys(ALL_TOOLS).filter(t => !addedTools.includes(t))

  return (
    <section className="dashboard">
      <h2 className="results-heading">Build your dashboard</h2>

      {addedTools.map(tool => (
        <div key={tool}>{ALL_TOOLS[tool]}</div>
      ))}

      {availableTools.length > 0 && (
        <div
          className={`card feature-drop-zone ${dragOver ? "drag-over" : ""}`}
          onDragOver={e => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
        >
          <p id="feature-drop-message">
            {addedTools.length === 0 ? "Add a study tool here" : "Add another study tool here"}
          </p>
          <p className="drop-help">Drag a study tool from the sidebar and drop it here</p>
        </div>
      )}
    </section>
  )
}