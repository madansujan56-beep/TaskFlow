
import { useState } from "react";

import {
  CheckCircle2,
  Clock3,
  ListTodo,
  CircleDashed,
  ArrowUpRight,
  MoreHorizontal,
  Plus,
  X
} from "lucide-react";

import Header from "../components/Header";
import StatCard from "../components/StatCard";
import { useTasks } from "../context/TaskContext";

function Overview() {
  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    updateTaskStatus
  } = useTasks();

  const [showForm, setShowForm] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [showOptions, setShowOptions] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    dueDate: "",
    priority: "Medium"
  });

  function formatTaskDate(dateString) {
    if (!dateString) return "";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const taskDate = new Date(`${dateString}T00:00:00`);

    if (taskDate.getTime() === today.getTime()) {
      return "Today";
    }

    if (taskDate.getTime() === tomorrow.getTime()) {
      return "Tomorrow";
    }

    return taskDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  const stats = [
    {
      title: "Total Tasks",
      count: tasks.length,
      description: "All assigned tasks",
      icon: ListTodo,
      color: "green"
    },
    {
      title: "Completed",
      count: tasks.filter(t => t.status === "Completed").length,
      description: "Tasks successfully finished",
      icon: CheckCircle2,
      color: "mint"
    },
    {
      title: "In Progress",
      count: tasks.filter(t => t.status === "In Progress").length,
      description: "Currently being worked on",
      icon: Clock3,
      color: "blue"
    },
    {
      title: "Pending",
      count: tasks.filter(t => t.status === "Pending").length,
      description: "Waiting to be started",
      icon: CircleDashed,
      color: "amber"
    }
  ];

  const completedCount = tasks.filter(
    task => task.status === "Completed"
  ).length;

  const completionRate = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  function resetForm() {
    setFormData({
      title: "",
      category: "",
      dueDate: "",
      priority: "Medium"
    });

    setEditingTaskId(null);
    setShowForm(false);
  }

  function handleCreateTask(event) {
    event.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.category.trim() ||
      !formData.dueDate
    ) {
      return;
    }

    addTask({
      title: formData.title.trim(),
      category: formData.category.trim(),
      dueDate: formData.dueDate,
      priority: formData.priority,
      status: "Pending"
    });

    resetForm();
  }

  function handleEditTask(task) {
    setFormData({
      title: task.title,
      category: task.category,
      dueDate: task.dueDate,
      priority: task.priority
    });

    setEditingTaskId(task.id);
    setShowOptions(null);
    setShowForm(true);
  }

  function handleDeleteTask(taskId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (confirmed) {
      deleteTask(taskId);
    }

    setShowOptions(null);
  }

  function handleUpdateTask(event) {
    event.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.category.trim() ||
      !formData.dueDate
    ) {
      return;
    }

    updateTask(editingTaskId, {
      title: formData.title.trim(),
      category: formData.category.trim(),
      dueDate: formData.dueDate,
      priority: formData.priority
    });

    resetForm();
  }

  function handleStatusChange(taskId, newStatus) {
    updateTaskStatus(taskId, newStatus);
  }

  return (
    <div className="dashboard-page">
      <Header onCreateTask={() => setShowForm(true)} />

      <main className="overview-content">
        <div className="welcome-section">
          <div>
            <p className="welcome-date">YOUR WORKSPACE</p>
            <h1>Good morning, Sujan <span>🌿</span></h1>
            <p className="welcome-description">
              Here's an overview of your productivity and tasks.
            </p>
          </div>

          <button
            className="create-task-button"
            onClick={() => setShowForm(true)}
          >
            <Plus size={18} />
            Create Task
          </button>
        </div>

        <section className="stats-grid">
          {stats.map(stat => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </section>

        <section className="dashboard-lower-grid">
          <div className="recent-tasks-panel">
            <div className="panel-heading">
              <div>
                <h2>Recent Tasks</h2>
                <p>Keep track of your latest activities</p>
              </div>

              <button
                className="view-all-button"
                onClick={() => window.location.href = "/tasks"}
              >
                View all <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="task-list">
              {tasks.length > 0 ? (
                tasks.map(task => (
                  <div className="task-row" key={task.id}>
                    <div className="task-checkbox">
                      {task.status === "Completed"
                        ? <CheckCircle2 size={20} />
                        : task.status === "In Progress"
                          ? <Clock3 size={20} />
                          : <CircleDashed size={20} />}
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
                        handleStatusChange(task.id, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>

                    <div className="task-options">
                      <button
                        className="more-button"
                        aria-label="More options"
                        onClick={() =>
                          setShowOptions(
                            showOptions === task.id ? null : task.id
                          )
                        }
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      {showOptions === task.id && (
                        <div className="task-options-menu">
                          <button onClick={() => handleEditTask(task)}>
                            Edit Task
                          </button>

                          <button onClick={() => handleDeleteTask(task.id)}>
                            Delete Task
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <ListTodo size={40} />
                  <h2>No tasks yet</h2>
                  <p>Create your first task to get started.</p>
                </div>
              )}
            </div>
          </div>

          <div className="productivity-panel">
            <h2>Productivity</h2>
            <p>Your weekly progress</p>

            <div className="progress-circle">
              <div>
                <strong>{completionRate}%</strong>
                <span>Completed</span>
              </div>
            </div>

            <div className="productivity-summary">
              <span>Task completion</span>
              <strong>
                {completedCount} of {tasks.length} tasks
              </strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${completionRate}%` }}
              />
            </div>

            <p className="productivity-note">
              Keep going! You're making great progress.
            </p>
          </div>
        </section>
      </main>

      {showForm && (
        <div className="modal-overlay">
          <div className="task-modal">
            <div className="modal-heading">
              <div>
                <h2>
                  {editingTaskId !== null
                    ? "Edit Task"
                    : "Create New Task"}
                </h2>

                <p>
                  {editingTaskId !== null
                    ? "Update your task details."
                    : "Add a new task to your workspace."}
                </p>
              </div>

              <button
                className="modal-close"
                onClick={resetForm}
                type="button"
                aria-label="Close form"
              >
                <X size={21} />
              </button>
            </div>

            <form
              onSubmit={
                editingTaskId !== null
                  ? handleUpdateTask
                  : handleCreateTask
              }
            >
              <label>Task Title</label>

              <input
                type="text"
                placeholder="Enter task title"
                value={formData.title}
                onChange={e =>
                  setFormData({
                    ...formData,
                    title: e.target.value
                  })
                }
                required
              />

              <label>Category</label>

              <input
                type="text"
                placeholder="e.g. Development, Design"
                value={formData.category}
                onChange={e =>
                  setFormData({
                    ...formData,
                    category: e.target.value
                  })
                }
                required
              />

              <label>Due Date</label>

              <input
                type="date"
                value={formData.dueDate}
                onChange={e =>
                  setFormData({
                    ...formData,
                    dueDate: e.target.value
                  })
                }
                required
              />

              <label>Priority</label>

              <select
                value={formData.priority}
                onChange={e =>
                  setFormData({
                    ...formData,
                    priority: e.target.value
                  })
                }
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={resetForm}
                >
                  Cancel
                </button>

                <button type="submit" className="create-task-button">
                  <Plus size={17} />
                  {editingTaskId !== null
                    ? "Save Changes"
                    : "Add Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Overview;
