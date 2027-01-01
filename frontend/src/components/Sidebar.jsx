
import {
  LayoutDashboard,
  ListTodo,
  CalendarDays,
  ChartNoAxesCombined,
  Leaf,
  CircleUserRound,
  LogOut
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { name: "Overview", path: "/", icon: LayoutDashboard },
    { name: "My Tasks", path: "/tasks", icon: ListTodo },
    { name: "Calendar", path: "/calendar", icon: CalendarDays },
    { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined }
  ];

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="brand">
        <div className="brand-icon">
          <Leaf size={23} />
        </div>
        <h2>TaskFlow</h2>
      </div>

      {/* Workspace */}
      <div className="workspace">
        <span className="workspace-avatar">
          {user?.name?.charAt(0).toUpperCase() || "S"}
        </span>

        <div>
          <h4>{user?.name || "Personal Workspace"}</h4>
          <p>Free Plan</p>
        </div>
      </div>

      {/* Navigation */}
      <p className="menu-label">WORKSPACE</p>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Sidebar Bottom */}
      <div className="sidebar-bottom">

        {/* User Profile */}
        <div className="profile">
          <div className="profile-avatar">
            <CircleUserRound size={20} />
          </div>

          <div>
            <h4>{user?.name || "My Account"}</h4>
            <p>{user?.email || "Personal Workspace"}</p>
          </div>
        </div>

        {/* Logout */}
        <button
          type="button"
          onClick={handleLogout}
          className="settings-link"
          style={{
            width: "100%",
            border: "none",
            background: "transparent",
            color: "#f87171",
            cursor: "pointer",
            marginTop: "12px"
          }}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>

      </div>
    </aside>
  );
}

export default Sidebar;
