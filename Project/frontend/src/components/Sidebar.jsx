import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Overview", end: true },
  { to: "/employees", label: "Directory" },
  { to: "/departments", label: "Departments" },
  { to: "/attendance", label: "Attendance" },
  { to: "/leaves", label: "Leave Ledger" },
  { to: "/payroll", label: "Payroll" },
];

function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Primary navigation">
      <div className="logo-block">
        <h2 className="logo">
          HR<span>MS</span>
        </h2>
        <p className="logo-edition">Workforce Edition</p>
      </div>

      <p className="menu-title">Index</p>

      <nav className="sidebar-nav" aria-label="Primary">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end}>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <p>HR Management System</p>
        <small>Editorial Workspace · v1.0</small>
      </div>
    </aside>
  );
}

export default Sidebar;
