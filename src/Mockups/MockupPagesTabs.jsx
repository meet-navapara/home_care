import { Link } from "react-router-dom";
import { tabs } from "./MockupSideNav";

export default function MockupPagesTabs({ location }) {
  const path = location.pathname;

  const base = `/${path.split("/")[1]}/${path.split("/")[2]}/${
    path.split("/")[3]
  }`;

  // Find parent tab when child routes are opened
  const activeParent = tabs.find((tab) => path.includes(tab.key));

  // If no parent matched → hide
  if (!activeParent) return null;

  // If parent has child, use children instead
  const activeTabs = activeParent.child ? activeParent.child : [];

  return (
    <div className="sticky z-50 top-[90px] main-content">
      <div className="grid grid-col-1">
        <div className="col-span-1 inernl-nav">
          <ul>
            {activeTabs.map(({ key, icon, label }) => {
              const isActive = path.split("/")[4] === key;

              return (
                <li
                  key={key}
                  className={`nav-item p-0 ${isActive ? "active" : ""}`}
                >
                  <Link
                    className="nav-link p-2.5 menu-link flex gap-1 items-center"
                    to={`${base}/${key}`}
                  >
                    <i className={icon}></i>
                    <span>{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
