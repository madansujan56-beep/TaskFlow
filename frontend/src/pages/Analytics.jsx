
import {
  ChartNoAxesCombined,
  CheckCircle2,
  Clock3,
  ListTodo,
  CircleDashed,
  TrendingUp,
  Target
} from "lucide-react";

import Header from "../components/Header";
import { useTasks } from "../context/TaskContext";

function Analytics() {
  const { tasks } = useTasks();

  const totalTasks = tasks.length;

  const completed = tasks.filter(
    task => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    task => task.status === "Pending"
  ).length;

  const inProgress = tasks.filter(
    task => task.status === "In Progress"
  ).length;

  const completionRate = totalTasks
    ? Math.round((completed / totalTasks) * 100)
    : 0;

  const highPriority = tasks.filter(
    task => task.priority === "High"
  ).length;

  const mediumPriority = tasks.filter(
    task => task.priority === "Medium"
  ).length;

  const lowPriority = tasks.filter(
    task => task.priority === "Low"
  ).length;

  const stats = [
    {
      title: "Total Tasks",
      value: totalTasks,
      icon: ListTodo,
      color: "green"
    },
    {
      title: "Completed",
      value: completed,
      icon: CheckCircle2,
      color: "emerald"
    },
    {
      title: "In Progress",
      value: inProgress,
      icon: Clock3,
      color: "blue"
    },
    {
      title: "Pending",
      value: pending,
      icon: CircleDashed,
      color: "orange"
    }
  ];

  const priorityData = [
    {
      label: "High Priority",
      value: highPriority,
      color: "high"
    },
    {
      label: "Medium Priority",
      value: mediumPriority,
      color: "medium"
    },
    {
      label: "Low Priority",
      value: lowPriority,
      color: "low"
    }
  ];

  return (
    <div className="dashboard-page">
      <Header />

      <main className="page-content">
        <div className="page-heading">
          <div>
            <p className="welcome-date">WORKSPACE</p>
            <h1>Analytics</h1>
            <p>Understand your productivity and task progress.</p>
          </div>
        </div>

        <div className="analytics-stats">
          {stats.map(stat => {
            const Icon = stat.icon;

            return (
              <div className="analytics-stat-card" key={stat.title}>
                <div className={`analytics-stat-icon ${stat.color}`}>
                  <Icon size={21} />
                </div>

                <div>
                  <p>{stat.title}</p>
                  <h2>{stat.value}</h2>
                </div>
              </div>
            );
          })}
        </div>

        <div className="analytics-grid">
          <section className="analytics-panel">
            <div className="analytics-panel-heading">
              <div>
                <h2>Task Completion</h2>
                <p>Overall task completion progress</p>
              </div>

              <Target size={22} />
            </div>

            <div className="completion-content">
              <div
                className="completion-circle"
                style={{
                  background: `conic-gradient(#4ade80 ${completionRate * 3.6}deg, #263f31 0deg)`
                }}
              >
                <div className="completion-inner">
                  <h2>{completionRate}%</h2>
                  <p>Completed</p>
                </div>
              </div>

              <div className="completion-legend">
                <p>
                  <span className="legend-dot completed-dot" />
                  Completed: {completed}
                </p>

                <p>
                  <span className="legend-dot progress-dot" />
                  In Progress: {inProgress}
                </p>

                <p>
                  <span className="legend-dot pending-dot" />
                  Pending: {pending}
                </p>
              </div>
            </div>
          </section>

          <section className="analytics-panel">
            <div className="analytics-panel-heading">
              <div>
                <h2>Priority Breakdown</h2>
                <p>Tasks by priority level</p>
              </div>

              <ChartNoAxesCombined size={22} />
            </div>

            <div className="priority-breakdown">
              {priorityData.map(item => {
                const percentage = totalTasks
                  ? (item.value / totalTasks) * 100
                  : 0;

                return (
                  <div className="priority-chart-item" key={item.label}>
                    <div className="priority-chart-label">
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>

                    <div className="priority-track">
                      <div
                        className={`priority-fill ${item.color}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <section className="analytics-panel productivity-panel">
          <div className="analytics-panel-heading">
            <div>
              <h2>Productivity Overview</h2>
              <p>Your current task management summary</p>
            </div>

            <TrendingUp size={22} />
          </div>

          <div className="productivity-summary">
            <div>
              <span>Total Tasks</span>
              <strong>{totalTasks}</strong>
            </div>

            <div>
              <span>Completion Rate</span>
              <strong>{completionRate}%</strong>
            </div>

            <div>
              <span>Remaining Tasks</span>
              <strong>{pending + inProgress}</strong>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Analytics;
