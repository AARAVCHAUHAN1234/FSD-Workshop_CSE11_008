import { useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";

const ROUTE_META = {
  "/": {
    kicker: "01 · Overview",
    title: "Executive Summary",
    subtitle: "Workforce metrics, attendance pulse, and recent additions.",
  },
  "/employees": {
    kicker: "02 · Directory",
    title: "Employee Directory",
    subtitle: "Maintain personnel records, roles, and reporting lines.",
  },
  "/departments": {
    kicker: "03 · Structure",
    title: "Departments",
    subtitle: "Organizational units derived from active employee records.",
  },
  "/attendance": {
    kicker: "04 · Timekeeping",
    title: "Attendance Log",
    subtitle: "Daily check-in and check-out ledger.",
  },
  "/leaves": {
    kicker: "05 · Time Off",
    title: "Leave Ledger",
    subtitle: "Submit and review employee leave applications.",
  },
  "/payroll": {
    kicker: "06 · Compensation",
    title: "Payroll Register",
    subtitle: "Monthly compensation summary and employee salary index.",
  },
};

const NAV_ITEMS = [
  { to: "/", label: "Overview", end: true },
  { to: "/employees", label: "Directory" },
  { to: "/departments", label: "Departments" },
  { to: "/attendance", label: "Attendance" },
  { to: "/leaves", label: "Leave Ledger" },
  { to: "/payroll", label: "Payroll" },
];

function Navbar() {
  const { pathname } = useLocation();
  const popoverRef = useRef(null);
  const meta = ROUTE_META[pathname] || ROUTE_META["/"];

  const closePopover = () => {
    if (popoverRef.current?.matches(":popover-open")) {
      popoverRef.current.hidePopover();
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          popoverTarget="mobile-nav-popover"
          popoverTargetAction="toggle"
          aria-controls="mobile-nav-popover"
        >
          Menu
        </button>

        <nav
          id="mobile-nav-popover"
          ref={popoverRef}
          popover="auto"
          className="mobile-nav-popover"
          aria-label="Mobile navigation"
        >
          <p className="menu-title">Index</p>
          <div className="sidebar-nav">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closePopover}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>

        <div>
          <p className="navbar-kicker">{meta.kicker}</p>
          <h3>{meta.title}</h3>
          <p className="navbar-subtitle">{meta.subtitle}</p>
        </div>
      </div>

      <div className="profile">
        <div className="profile-meta">
          <strong>Admin</strong>
          <small>Administrator</small>
        </div>
        <div className="avatar" aria-hidden="true">
          A
        </div>
      </div>
    </header>
  );
}

export default Navbar;
