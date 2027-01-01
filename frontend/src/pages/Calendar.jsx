
import { useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock3,
  CircleDashed,
  CheckCircle2
} from "lucide-react";

import Header from "../components/Header";
import { useTasks } from "../context/TaskContext";

function Calendar() {
  const { tasks } = useTasks();

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = currentDate.toLocaleString("en-US", {
    month: "long",
    year: "numeric"
  });

  function formatDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");

    return `${y}-${m}-${d}`;
  }

  function changeMonth(direction) {
    setCurrentDate(new Date(year, month + direction, 1));
  }

  const selectedDateTasks = tasks.filter(
    task => task.dueDate === formatDate(selectedDate)
  );

  function getTasksForDay(day) {
    const dateString = formatDate(new Date(year, month, day));

    return tasks.filter(task => task.dueDate === dateString);
  }

  return (
    <div className="dashboard-page">
      <Header />

      <main className="page-content">
        <div className="page-heading">
          <div>
            <p className="welcome-date">WORKSPACE</p>
            <h1>Calendar</h1>
            <p>View your tasks and upcoming schedules.</p>
          </div>
        </div>

        <div className="calendar-layout">
          <section className="calendar-panel">
            <div className="calendar-topbar">
              <div>
                <h2>{monthName}</h2>
                <p>Monthly task overview</p>
              </div>

              <div className="calendar-navigation">
                <button
                  onClick={() => changeMonth(-1)}
                  aria-label="Previous month"
                >
                  <ChevronLeft size={19} />
                </button>

                <button
                  onClick={() => {
                    const today = new Date();
                    setCurrentDate(today);
                    setSelectedDate(today);
                  }}
                  className="today-button"
                >
                  Today
                </button>

                <button
                  onClick={() => changeMonth(1)}
                  aria-label="Next month"
                >
                  <ChevronRight size={19} />
                </button>
              </div>
            </div>

            <div className="calendar-grid">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                <div className="calendar-weekday" key={day}>
                  {day}
                </div>
              ))}

              {Array.from({ length: firstDay }, (_, index) => (
                <div
                  className="calendar-day empty-day"
                  key={`empty-${index}`}
                />
              ))}

              {Array.from({ length: daysInMonth }, (_, index) => {
                const day = index + 1;
                const date = new Date(year, month, day);
                const dateString = formatDate(date);
                const dayTasks = getTasksForDay(day);

                const isToday = dateString === formatDate(new Date());
                const isSelected =
                  dateString === formatDate(selectedDate);

                return (
                  <button
                    key={day}
                    className={`calendar-day
                      ${isToday ? "today" : ""}
                      ${isSelected ? "selected-day" : ""}
                    `}
                    onClick={() => setSelectedDate(date)}
                  >
                    <span className="calendar-day-number">{day}</span>

                    {dayTasks.length > 0 && (
                      <span className="calendar-task-indicator">
                        {dayTasks.length} task{dayTasks.length > 1 ? "s" : ""}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="calendar-details">
            <div className="calendar-details-heading">
              <div>
                <p className="welcome-date">SCHEDULE</p>

                <h2>
                  {selectedDate.toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "long"
                  })}
                </h2>
              </div>

              <CalendarDays size={25} />
            </div>

            <p className="calendar-task-count">
              {selectedDateTasks.length} scheduled task(s)
            </p>

            {selectedDateTasks.length > 0 ? (
              selectedDateTasks.map(task => (
                <div className="calendar-task-card" key={task.id}>
                  <div className="calendar-task-title">
                    {task.status === "Completed" ? (
                      <CheckCircle2 size={19} />
                    ) : task.status === "In Progress" ? (
                      <Clock3 size={19} />
                    ) : (
                      <CircleDashed size={19} />
                    )}

                    <h3>{task.title}</h3>
                  </div>

                  <div className="calendar-task-meta">
                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>

                    <span className="calendar-task-status">
                      {task.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="calendar-empty">
                <CalendarDays size={35} />
                <h3>No tasks scheduled</h3>
                <p>There are no tasks assigned to this date.</p>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default Calendar;
