
function StatCard({ title, count, description, icon: Icon, color }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-title">{title}</span>

        <div className={`stat-icon ${color}`}>
          <Icon size={21} />
        </div>
      </div>

      <h2 className="stat-count">{count}</h2>

      <p className="stat-description">{description}</p>
    </div>
  );
}

export default StatCard;
