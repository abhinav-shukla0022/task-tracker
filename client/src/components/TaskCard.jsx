import { useState } from "react";
import API from "../services/api";

function TaskCard({ task, fetchTasks }) {
  const [editing, setEditing] = useState(false);

  const [formData, setFormData] = useState({
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const deleteTask = async () => {
    if (!window.confirm("Delete this task?")) return;

    try {
      await API.delete(`/tasks/${task._id}`);
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  const updateTask = async () => {
    try {
      await API.put(`/tasks/${task._id}`, formData);
      setEditing(false);
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="task-card">
      {editing ? (
        <>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <div className="btns">
            <button onClick={updateTask}>💾 Save</button>

            <button onClick={() => setEditing(false)}>
              ❌ Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <h2>📌 {task.title}</h2>

          <p>📝 {task.description}</p>

          <p>
            <strong>Status:</strong>{" "}
            <span className={`status ${task.status.replace(/\s/g, "")}`}>
              {task.status}
            </span>
          </p>

          <p>
            <strong>Priority:</strong>{" "}
            <span className={`priority ${task.priority}`}>
              {task.priority}
            </span>
          </p>

          <p>
            📅 {new Date(task.createdAt).toLocaleDateString()}
          </p>

          <div className="btns">
            <button onClick={() => setEditing(true)}>
              ✏️ Edit
            </button>

            <button onClick={deleteTask}>
              🗑 Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TaskCard;