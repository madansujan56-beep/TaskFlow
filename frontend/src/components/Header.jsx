
import { Bell, Plus, Search, ChevronDown } from "lucide-react";

function Header({ onCreateTask }) {
  return (
    <header className="dashboard-header">
      <div className="header-search">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search anything..."
        />
      </div>

      <div className="header-actions">
        <button className="notification-button" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <button className="create-task-button" onClick={onCreateTask}>
          <Plus size={18} />
          Create Task
        </button>

        <div className="header-profile">
          <div className="profile-avatar">S</div>
          <div className="profile-info">
            <strong>My Workspace</strong>
            <span>Personal Account</span>
          </div>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}

export default Header;
