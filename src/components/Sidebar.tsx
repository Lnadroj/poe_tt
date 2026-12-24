import { NavLink } from "react-router-dom";
import type { ReactNode } from "react";

type NavItem = { to: string; label: string; icon: ReactNode };

const iconProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const NAV: NavItem[] = [
  {
    to: "/",
    label: "Home",
    icon: (
      <svg {...iconProps}>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V21h14V9.5" />
      </svg>
    ),
  },
  {
    to: "/trade",
    label: "Trade",
    icon: (
      <svg {...iconProps}>
        <path d="M7 4 3 8l4 4" />
        <path d="M3 8h14" />
        <path d="m17 20 4-4-4-4" />
        <path d="M21 16H7" />
      </svg>
    ),
  },
  {
    to: "/modifiers",
    label: "Modifiers",
    icon: (
      <svg {...iconProps}>
        <path d="M4 6h16" />
        <path d="M4 12h10" />
        <path d="M4 18h6" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
  {
    to: "/farms",
    label: "Farms",
    icon: (
      <svg {...iconProps}>
        <path d="M12 21V9" />
        <path d="M12 13c-3 0-5-2-5-5 3 0 5 2 5 5Z" />
        <path d="M12 11c0-3 2-5 5-5 0 3-2 5-5 5Z" />
        <path d="M12 17c-3 0-5-2-5-5 3 0 5 2 5 5Z" />
        <path d="M12 15c0-3 2-5 5-5 0 3-2 5-5 5Z" />
      </svg>
    ),
  },
  {
    to: "/selling",
    label: "Selling",
    icon: (
      <svg {...iconProps}>
        <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" />
        <circle cx="7.5" cy="7.5" r="1.5" />
      </svg>
    ),
  },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m4 16 6-6 4 4 6-8" />
          </svg>
        </div>
        <span className="brand-name">poe_tt</span>
      </div>

      <nav className="nav">
        <span className="nav-heading">Menu</span>
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
          >
            {item.icon}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
