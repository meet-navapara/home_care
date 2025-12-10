import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleNavbar } from "../../Redux/Slices/NavBarSlice";
import HomeCareHeaderLogout from "./Logout";
import { getProfile } from "../../Redux/Thunks/AuthThunks";
import useMediaQuery from "../../Utility/MediaQuery/useMediaQuery";
import {
  getBackgroundColor,
  getInitials,
} from "../../Utility/ProfileAvatar/ProfileAvatar";

export default function Header() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state?.toggleNav?.showNav);
  let isTablet = useMediaQuery("(max-width:1024px)");
  let isSmTab = useMediaQuery("(max-width:768px)");
  const authToken = JSON.parse(localStorage.getItem("authToken"));
  const [isOpenDropdown, setIsOpenDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const [sidebarSize, setSidebarSize] = useState("lg");
  const [isSidebarEnabled, setIsSidebarEnabled] = useState(false);
  useEffect(() => {
    if (isSmTab) {
      setSidebarSize("lg");
      document.documentElement.setAttribute("data-sidebar-size", "lg");
    } else if (isTablet) {
      setSidebarSize("sm");
      document.documentElement.setAttribute("data-sidebar-size", "sm");
    } else {
      setSidebarSize("lg");
      document.documentElement.setAttribute("data-sidebar-size", "lg");
    }
  }, [isTablet, isSmTab]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpenDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleSidebarSize = () => {
    dispatch(toggleNavbar());
    if (isSmTab) {
      setIsSidebarEnabled((prev) => !prev);
      if (!isSidebarEnabled) {
        document.body.classList.add("vertical-sidebar-enable");
      } else {
        document.body.classList.remove("vertical-sidebar-enable");
      }
      return;
    }

    const newSize = sidebarSize === "lg" ? "sm" : "lg";
    setSidebarSize(newSize);
    document.documentElement.setAttribute("data-sidebar-size", newSize);
  };

  const closeSidebar = () => {
    if (isSmTab && isSidebarEnabled) {
      document.body.classList.remove("vertical-sidebar-enable");
      setIsSidebarEnabled(false);
    }
  };
  const profile = useSelector((state) => state?.auth?.profile);
  const token = localStorage.getItem("authToken");
  useEffect(() => {
    if (token) {
      dispatch(getProfile())
        .unwrap()
        .catch((error) => { 
        });
    }
  }, [token]);

  const [hoveredIndex, setHoveredIndex] = useState(false);
  const referenceRef = useRef(null);
  const popperRef = useRef(null);
  const popperInstanceRef = useRef(null);

  useEffect(() => {
    if (hoveredIndex !== null && referenceRef.current && popperRef.current) {
      popperInstanceRef.current = createPopper(
        referenceRef.current,
        popperRef.current,
        {
          placement: "bottom-start",
          modifiers: [
            {
              name: "preventOverflow",
              options: {
                boundary: "viewport",
              },
            },
          ],
        }
      );
    } else {
      if (popperInstanceRef.current) {
        popperInstanceRef.current.destroy();
        popperInstanceRef.current = null;
      }
    }
  }, [hoveredIndex]);

  return (
    <>
      {isSmTab && isSidebarEnabled && (
        <div
          id="closeSidebar"
          onClick={closeSidebar}
          className="fixed top-0 left-0 w-screen h-screen bg-black/50 z-[999]"
        ></div>
      )}
      <header id="page-topbar">
        <div className="layout-width">
          <div className="navbar-header">
            <div className="d-flex">
              <div className="navbar-brand-box horizontal-logo">
                <a href="index.html" className="logo logo-dark">
                  <span className="logo-sm">
                    <img
                      className="h-[22px]"
                      src="/src/assets/images/logo-sm.png"
                      alt="true"
                    />
                  </span>
                  <span className="logo-lg">
                    <img
                      className="h-[80px] w-[150px] object-contain"
                      src="/src/assets/images/logo-dark.png"
                      alt="true"
                    />
                  </span>
                </a>
                <a href="index.html" className="logo logo-light">
                  <span className="logo-sm">
                    <img
                      className="h-[22px]"
                      src="/src/assets/images/logo-sm.png"
                      alt="true"
                    />
                  </span>
                  <span className="logo-lg">
                    <img
                      className="h-[17px]"
                      src="/src/assets/images/logo-light.png"
                      alt="true"
                    />
                  </span>
                </a>
              </div>

              <button
                type="button"
                className="btn btn-sm px-3 fs-16 header-item vertical-menu-btn topnav-hamburger material-shadow-none"
                id="topnav-hamburger-icon"
                fdprocessedid="v283p8"
                onClick={() => toggleSidebarSize()}
              >
                <span className={`hamburger-icon ${!isOpen ? "open" : ""}`}>
                  <span />
                  <span />
                  <span />
                </span>
              </button>
            </div>

            <div className="d-flex align-items-center">
              <div className="dropdown d-md-none topbar-head-dropdown header-item">
                <button
                  type="button"
                  className="btn btn-icon btn-topbar btn-ghost-secondary rounded-circle"
                  id="page-header-search-dropdown"
                  data-bs-toggle="dropdown"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  <i className="bx bx-search fs-22" />
                </button>
                <div
                  className="dropdown-menu dropdown-menu-lg dropdown-menu-end p-0"
                  aria-labelledby="page-header-search-dropdown"
                >
                  <form className="p-3">
                    <div className="form-group m-0">
                      <div className="input-group">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search ..."
                          aria-label="Recipient's username"
                        />
                        <button className="btn btn-primary" type="submit">
                          <i className="mdi mdi-magnify" />
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
              <div
                className="dropdown topbar-head-dropdown ms-1 header-item"
                id="notificationDropdown"
              >
                <button
                  type="button"
                  className="btn btn-icon btn-topbar btn-ghost-secondary rounded-circle"
                  id="page-header-notifications-dropdown"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  <i className="bx bx-bell fs-22" />
                  <span className="position-absolute topbar-badge fs-10 translate-middle badge rounded-pill bg-danger">
                    3<span className="visually-hidden">unread messages</span>
                  </span>
                </button>
                <div
                  className="dropdown-menu dropdown-menu-lg dropdown-menu-end p-0"
                  aria-labelledby="page-header-notifications-dropdown"
                >
                  <div className="dropdown-head bg-primary bg-pattern rounded-top">
                    <div className="p-3">
                      <div className="row align-items-center">
                        <div className="col">
                          <h6 className="m-0 fs-16 fw-semibold text-white">
                            {" "}
                            Notifications{" "}
                          </h6>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="tab-content position-relative"
                    id="notificationItemsTabContent"
                  >
                    <div
                      className="tab-pane fade show active py-2 ps-2"
                      id="all-noti-tab"
                      role="tabpanel"
                    >
                      <div data-simplebar="init" className="pe-2 max-h-[300px]">
                        <div className="simplebar-wrapper -mr-2">
                          <div className="simplebar-height-auto-observer-wrapper">
                            <div className="simplebar-height-auto-observer" />
                          </div>
                          <div>
                            <div className="right-0 bottom-0">
                              <div
                                className="h-auto overflow-hidden"
                                tabIndex={0}
                                role="region"
                                aria-label="scrollable content"
                              >
                                <div className="max-h-60 overflow-y-auto pr-2">
                                  <div className="text-reset notification-item d-block dropdown-item position-relative">
                                    Lorem ipsum dolor sit, amet consectetur
                                    adipisicing elit. Sequi, quaerat
                                    consectetur! Illum exercitationem sapiente
                                    totam accusantium est expedita, nemo vitae
                                    dignissimos ad nesciunt cumque explicabo
                                    maxime necessitatibus tempore, quo sequi.
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="simplebar-placeholder w-0 h-0 " />
                        </div>
                        <div className="simplebar-track simplebar-horizontal invisible">
                          <div className="simplebar-scrollbar w-0 hidden" />
                        </div>
                        <div className="simplebar-track simplebar-vertical invisible">
                          <div className="simplebar-scrollbar w-0 hidden" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <ul className="">
                <li
                  className={`nav-item   ms-sm-3 header-item topbar-user !bg-[#000] btn dropdown-new `}
                  id="page-header-user-dropdown"
                  onMouseEnter={() => setHoveredIndex(true)}
                  onMouseLeave={() => setHoveredIndex(false)}
                >
                  <span className="d-flex align-items-center">
                    {profile?.ProfilePictureUrl ? (
                      <img
                        className="rounded-circle w-[40px] h-[40px] border-[2px] border-white object-cover"
                        src={profile.ProfilePictureUrl}
                        alt="Header Avatar"
                      />
                    ) : (
                      <div className="rounded-full header-profile-user d-flex align-items-center justify-content-center font-semibold text-[14px] bg-white">
                        {getInitials(profile?.FirstName, profile?.LastName) ||
                          "DA"}
                      </div>
                    )}

                    <span className="text-start ms-xl-2">
                      <span className="d-none d-xl-inline-block ms-1 fw-medium user-name-text capitalize">
                        {profile?.FirstName || "David"}{" "}
                        {profile?.LastName || "Adress"}
                      </span>
                    </span>
                  </span>
                  {/* {isOpenDropdown &&  */}
                  <div
                    ref={popperRef}
                    className={`menu-dropdown dropdown-menu ${
                      hoveredIndex ? "show" : ""
                    }`}
                  >
                    <HomeCareHeaderLogout />
                  </div>
                  {/* } */}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
