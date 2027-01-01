
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback
} from "react";

import { useAuth } from "./AuthContext";

const TaskContext = createContext();

const API_URL = "https://taskflow-r5wj.onrender.com/api/tasks";

export function TaskProvider({ children }) {
  const { token } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Common authenticated API request
  async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "API request failed");
    }

    return data;
  }

  // Format MongoDB task for React
  function formatTask(task) {
    return {
      ...task,
      id: task._id,
      dueDate: task.dueDate
        ? task.dueDate.split("T")[0]
        : ""
    };
  }

  // GET: Load authenticated user's tasks
  const fetchTasks = useCallback(async () => {
    if (!token) {
      setTasks([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await apiRequest(API_URL);

      setTasks(data.tasks.map(formatTask));

    } catch (err) {
      console.error("Fetch tasks error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // POST: Create task
  async function addTask(taskData) {
    try {
      const data = await apiRequest(API_URL, {
        method: "POST",
        body: JSON.stringify(taskData)
      });

      const newTask = formatTask(data.task);

      setTasks(previousTasks => [...previousTasks, newTask]);

      return newTask;

    } catch (err) {
      console.error("Create task error:", err);
      setError(err.message);
      throw err;
    }
  }

  // PUT: Update task
  async function updateTask(taskId, updatedData) {
    try {
      const data = await apiRequest(`${API_URL}/${taskId}`, {
        method: "PUT",
        body: JSON.stringify(updatedData)
      });

      const updatedTask = formatTask(data.task);

      setTasks(previousTasks =>
        previousTasks.map(task =>
          task.id === taskId ? updatedTask : task
        )
      );

      return updatedTask;

    } catch (err) {
      console.error("Update task error:", err);
      setError(err.message);
      throw err;
    }
  }

  // DELETE: Delete task
  async function deleteTask(taskId) {
    try {
      await apiRequest(`${API_URL}/${taskId}`, {
        method: "DELETE"
      });

      setTasks(previousTasks =>
        previousTasks.filter(task => task.id !== taskId)
      );

    } catch (err) {
      console.error("Delete task error:", err);
      setError(err.message);
      throw err;
    }
  }

  // Update task status
  function updateTaskStatus(taskId, newStatus) {
    return updateTask(taskId, { status: newStatus });
  }

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        error,
        addTask,
        updateTask,
        deleteTask,
        updateTaskStatus,
        fetchTasks
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error("useTasks must be used inside TaskProvider");
  }

  return context;
}
