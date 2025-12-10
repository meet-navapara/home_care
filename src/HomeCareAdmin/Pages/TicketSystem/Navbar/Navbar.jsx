import React from "react";
import { Link } from "react-router-dom";
const Navbar = () => {
  let checkpathname = location.pathname;

  return (
    <>
      <div className="row margin-top-navigation">
        <div className="col-lg-12 col-sm-12 inernl-nav">
          <ul>
            <li
              className={`nav-item ${checkpathname == "/admin/ticketing-system/dashboard" ? "active" : ""
                }`}
            >
              <Link
                className={`nav-link group menu-link `}
                to="/admin/ticketing-system/dashboard"
              >
                <i className="ri-home-line" />{" "}
                <span className="group-hover:!text-[#fff]">Dashboard</span>
              </Link>
            </li>
            <li
              className={`nav-item ${checkpathname == "/admin/ticketing-system/tickets" ||
                  checkpathname == "/admin/ticketing-system/tickets" ||
                  checkpathname == "/admin/ticketing-system/tickets/add-ticket" ||
                  checkpathname == "/admin/ticketing-system/tickets/edit-ticket" ||
                  checkpathname == "/admin/ticketing-system/tickets/view-ticket"
                  ? "active"
                  : ""
                }`}
            >
              <Link
                className={`nav-link group menu-link `}
                to="/admin/ticketing-system/tickets"
              >
                <i className="ri-bank-card-line" />{" "}
                <span className="group-hover:!text-[#fff]">Tickets</span>
              </Link>
            </li>
            <li
              className={`nav-item ${checkpathname == "/admin/ticketing-system/my-tickets"
                  ? "active"
                  : "" ||
                    checkpathname ==
                    "/admin/ticketing-system/my-tickets/add-my-ticket"
                    ? "active"
                    : "" ||
                      checkpathname == "/admin/ticketing-system/tickets/my-ticket-view"
                      ? "active"
                      : "" ||
                        checkpathname == "/admin/ticketing-system/tickets/edit-my-ticket"
                        ? "active"
                        : ""
                }`}
            >
              <Link
                className={`nav-link group menu-link `}
                to="/admin/ticketing-system/my-tickets"
              >
                <i className="ri-bank-card-line" />{" "}
                <span className="group-hover:!text-[#fff]">My Tickets</span>
              </Link>
            </li>
            <li
              className={`nav-item ${checkpathname == "/admin/ticketing-system/incoming-ticket-emails"
                  ? "active"
                  : ""
                }`}
            >
              <Link
                className={`nav-link group menu-link `}
                to="/admin/ticketing-system/incoming-ticket-emails"
              >
                <i className="ri-mail-unread-line" />{" "}
                <span className="group-hover:!text-[#fff]">
                  Incoming Ticket Emails
                </span>
              </Link>
            </li>
            <li
              className={`nav-item ${checkpathname == "/admin/ticketing-system/user" ||
                  checkpathname == "/admin/ticketing-system/user/add-user" ||
                  checkpathname == "/admin/ticketing-system/user/edit-user"
                  ? "active"
                  : ""
                }`}
            >
              <Link
                className={`nav-link group menu-link `}
                to="/admin/ticketing-system/user"
              >
                <i className="ri-user-line" />{" "}
                <span className="group-hover:!text-[#fff]">User</span>
              </Link>
            </li>
            <li
              className={`dropdown-new nav-item ${checkpathname === "/admin/ticketing-system/ticket-user" ||
                  checkpathname === "/admin/ticketing-system/ticket-category"
                  ? "active"
                  : ""
                }`}
            >
              <Link
                className="nav-link menu-link dropdown-toggle after:border-t-0 after:align-baseline
 after:content-['\f0140']"
              >
                <i className="ri-file-list-line" />{" "}
                <span data-key="t-dashboards">Reports</span>
              </Link>
              <div className="menu-dropdown dropdown-menu" id="reports">
                <ul className="nav nav-sm flex-column">
                  <li>
                    <Link
                      className={`hover:bg-[#eff2f7] nav-link group menu-link `}
                      to="/admin/ticketing-system/ticket-user"
                    >
                      <span className="text-[#000]  group-hover:!text-[#000]">
                        Tickets By Users
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      className={`hover:bg-[#eff2f7] nav-link group menu-link nav-link group menu-link `}
                      to="/admin/ticketing-system/ticket-category"
                    >
                      <span className="text-[#000]  group-hover:!text-[#000]">
                        Tickets By Category
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
            <li
              className={`dropdown-new nav-item ${checkpathname == "/admin/ticketing-system/categories" ? "active" : ""
                }`}
            >
              <Link
                className="nav-link menu-link dropdown-toggle after:border-t-0 after:align-baseline
 after:content-['\f0140']"
                href="#setup"
                data-bs-toggle="collapse"
                role="button"
                aria-expanded="false"
                aria-controls="setup"
              >
                <i className="ri-share-box-line" />{" "}
                <span data-key="t-dashboards">Setup</span>
              </Link>
              <div className="menu-dropdown dropdown-menu" id="setup">
                <ul className="nav nav-sm flex-column">
                  <li>
                    <Link
                      className={`hover:bg-[#eff2f7] nav-link group menu-link nav-link group menu-link`}
                      to="/admin/ticketing-system/categories"
                    >
                      <span className="text-[#000]  group-hover:!text-[#000]">
                        Categories
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
