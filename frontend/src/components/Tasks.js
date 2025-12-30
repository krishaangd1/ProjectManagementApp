import React, { useEffect, useState } from "react";
import axios from "axios";

function Tasks() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = () => {
    axios.get("http://localhost:5000/api/tasks")
      .then(res => setTasks(res.data));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const moveTask = (task, nextStatus) => {
    axios.put(`http://localhost:5000/api/tasks/${task._id}`, { status: nextStatus })
      .then(() => fetchTasks());
  };

  const getNextStatus = (status) => {
    switch(status) {
      case "Backlog": return "In Progress";
      case "In Progress": return "Testing";
      case "Testing": return "Done";
      default: return null;
    }
  };

  return (
    <div>
      <h2>Tasks</h2>

      {tasks.map(task => {
        const nextStatus = getNextStatus(task.status);
        return (
          <div key={task._id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
            <strong>{task.title}</strong>
            <p>Status: {task.status}</p>

            {nextStatus && (
              <button onClick={() => moveTask(task, nextStatus)}>
                Move to {nextStatus}
              </button>
            )}

            <details>
              <summary>View History</summary>
              <ul>
                {task.history.map((h, i) => (
                  <li key={i}>{h.status} – {new Date(h.date).toLocaleString()}</li>
                ))}
              </ul>
            </details>
          </div>
        )
      })}
    </div>
  );
}

export default Tasks;
