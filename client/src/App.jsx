import { useEffect, useState } from "react";
import "./App.css";

import API from "./services/api";
import TaskForm from "./components/TaskForm";
import TaskCard from "./components/TaskCard";

function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("Newest");

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = tasks
    .filter((task) => {
      const matchSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchFilter =
        filter === "All" || task.status === filter;

      return matchSearch && matchFilter;
    })
    .sort((a, b) => {
      if (sort === "Newest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }

      if (sort === "Oldest") {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }

      if (sort === "Priority") {
        const order = {
          High: 3,
          Medium: 2,
          Low: 1,
        };

        return order[b.priority] - order[a.priority];
      }

      return 0;
    });

  return (
    <div className="container">

      <div className="navbar">
        <div className="navbar">
  <h1>📋 MERN Task Tracker</h1>
  <p className="subtitle">
    Organize your daily tasks efficiently 🚀
  </p>
</div>
        <p className="subtitle">
          Organize your daily tasks efficiently 🚀
        </p>
      </div>

      <TaskForm fetchTasks={fetchTasks} />

      <input
        type="text"
        placeholder="🔍 Search Tasks..."
        className="search-box"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="controls">

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All Tasks</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option>Newest First</option>
          <option>Oldest First</option>
          <option>Priority</option>
        </select>

      </div>

      <div className="task-list">

        {filteredTasks.length === 0 ? (

          <div className="empty-state">
            <h2>📭 No Tasks Found</h2>
            <p>Add a new task to get started.</p>
          </div>

        ) : (

          filteredTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              fetchTasks={fetchTasks}
            />
          ))

        )}

      </div>

    </div>
  );
}

export default App;