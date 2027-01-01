
import { useState } from "react";

import {
  Search,
  ListTodo,
  Clock3,
  CheckCircle2,
  CircleDashed,
  Filter
} from "lucide-react";

import Header from "../components/Header";
import { useTasks } from "../context/TaskContext";

function MyTasks() {
  const { tasks, updateTaskStatus } = useTasks();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  function formatTaskDate(dateString) {
    if (!dateString) return "";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const taskDate = new Date(`${dateString}T00:00:00`);

    if (taskDate.getTime() === today.getTime()) return "Today";
    if (taskDate.getTime() === tomorrow.getTime()) return "Tomorrow";

    return taskDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  return (
    <div className="dashboard-page">
      <Header />

      <main className="page-content">
        <div className="page-heading">
          <div>
            <p className="welcome-date">WORKSPACE</p>
            <h1>My Tasks</h1>
            <p>Organize, track and manage all your tasks.</p>
          </div>
        </div>

        <div className="task-filters">
          <div className="task-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-control">
            <Filter size={17} />

            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="filter-control">
            <select
              value={priorityFilter}
              onChange={e => setPriorityFilter(e.target.value)}
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        <div className="my-tasks-panel">
          <div className="panel-heading">
            <div>
              <h2>All Tasks</h2>
              <p>{filteredTasks.length} tasks found</p>
            </div>
          </div>

          <div className="task-list">
            {filteredTasks.length > 0 ? (
              filteredTasks.map(task => (
                <div className="task-row" key={task.id}>
                  <div className="task-checkbox">
                    {task.status === "Completed" ? (
                      <CheckCircle2 size={20} />
                    ) : task.status === "In Progress" ? (
                      <Clock3 size={20} />
                    ) : (
                      <CircleDashed size={20} />
                    )}
                  </div>

                  <div className="task-details">
                    <h3>{task.title}</h3>
                    <p>
                      {task.category} · {formatTaskDate(task.dueDate)}
                    </p>
                  </div>

                  <span className={`priority ${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>

                  <select
                    className={`status-select ${task.status.toLowerCase().replace(" ", "-")}`}
                    value={task.status}
                    onChange={e =>
                      updateTaskStatus(task.id, e.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <ListTodo size={40} />
                <h2>No tasks found</h2>
                <p>Try changing your search or filters.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default MyTasks;
