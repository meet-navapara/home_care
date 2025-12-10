import React from "react";
import NavTop from "../NavTop/NavTop";
import { useState } from "react";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function RecruitingOnboardingChat() {
  const [isHidden, setIsHidden] = useState(false);
  const [moreFilter, setMoreFilter] = useState(false);
  const [hideMoreFilter, setHideMoreFilter] = useState(false);

  return (
    <>
      <UseTitle formattedTitle="Chat | Recruiting Onboarding System" />
      <div className="main-content">
        <div className="page-content recruitingChat">
          {/*main contanet start*/}
          <div className="container-fluid chat-container">
            <div>
              <div className="row">
                <div className="col">
                  <div className="h-100">
                    {/*end row*/}
                    <div className="row">
                      <div className="col-xl-12">
                        <div className="chat-wrapper d-lg-flex gap-1 mx-n4 px-1">
                          <div className="chat-leftsidebar">
                            <div className="row align-items-center user-left-chat-option pt-3">
                              <div className="col-6 ps-3 pe-0">
                                <h4
                                  className={`text-dark ft-18 fw-bold chatBox mb-0 ${
                                    !moreFilter ? "" : "d-none"
                                  }`}
                                >
                                  Chat
                                </h4>
                              </div>
                              <div className="col-6 ms-auto ps-0">
                                <ul className="list-inline user-chat-nav text-end mb-0">
                                  <li
                                    className={`list-inline-item m-0 chatBoxMore ${
                                      !moreFilter ? "" : "d-none"
                                    }`}
                                  >
                                    <div className="dropdown dropdown1">
                                      <button
                                        data-tooltip="More options"
                                        className="btn btn-hover-none btn-ghost-secondary btn-icon !mb-[8px]"
                                        type="button"
                                        data-bs-toggle="dropdown"
                                        aria-haspopup="true"
                                        aria-expanded="false"
                                      >
                                        <i className="ft-21 text-[24px] text-dark ri-more-line" />
                                      </button>
                                      <div className="dropdown-menu dropdown-menu-end">
                                        <a
                                          className="dropdown-item ft-14"
                                          href="#"
                                        >
                                          <svg
                                            width="20px"
                                            height="20px"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                          >
                                            <circle
                                              cx={18}
                                              cy={16}
                                              r={4}
                                              stroke="#1C274C"
                                              strokeWidth="1.5"
                                            />
                                            <circle
                                              cx={6}
                                              cy={16}
                                              r={4}
                                              stroke="#1C274C"
                                              strokeWidth="1.5"
                                            />
                                            <path
                                              d="M14 16.2137L13.3441 15.9797C12.4749 15.6695 11.5252 15.6695 10.6559 15.9797L10 16.2137"
                                              stroke="#1C274C"
                                              strokeWidth="1.5"
                                              strokeLinecap="round"
                                            />
                                            <path
                                              d="M2 16L2.76315 7.60532C2.87807 6.34121 2.93553 5.70916 3.30554 5.24199C3.67554 4.77482 4.27763 4.57412 5.48181 4.17273L6 4"
                                              stroke="#1C274C"
                                              strokeWidth="1.5"
                                              strokeLinecap="round"
                                            />
                                            <path
                                              d="M22 16L21.2368 7.60532C21.1219 6.34121 21.0645 5.70916 20.6945 5.24199C20.3245 4.77482 19.7224 4.57412 18.5182 4.17273L18 4"
                                              stroke="#1C274C"
                                              strokeWidth="1.5"
                                              strokeLinecap="round"
                                            />
                                          </svg>
                                          &nbsp;&nbsp;Mark all as read
                                        </a>
                                      </div>
                                    </div>
                                  </li>
                                  <li
                                    className={`list-inline-item d-lg-inline-block m-0 chatBoxFilterList `}
                                  >
                                    <button
                                      id="moreFilter"
                                      type="button"
                                      className={`btn p-2 ${
                                        !moreFilter ? "" : "d-none"
                                      }`}
                                      data-tooltip="Filter(Ctrl+Shift+F)"
                                      onClick={() => setMoreFilter(!moreFilter)}
                                    >
                                      <i className="ft-18 ri-filter-3-line" />
                                    </button>
                                  </li>
                                  <li
                                    className={`list-inline-item m-0 chatBoxMoreFilter ${
                                      !moreFilter ? "d-none" : ""
                                    }`}
                                  >
                                    <div className="dropdown dropdown1">
                                      <button
                                        data-tooltip="More filter"
                                        className="btn btn-hover-none btn-ghost-secondary btn-icon p-0"
                                        type="button"
                                        data-bs-toggle="dropdown"
                                        aria-haspopup="true"
                                        aria-expanded="false"
                                      >
                                        <a href />
                                        <svg
                                          width="35px"
                                          height="35px"
                                          viewBox="0 0 26 23"
                                          version="1.1"
                                          xmlns="http://www.w3.org/2000/svg"
                                          xmlnsXlink="http://www.w3.org/1999/xlink"
                                        >
                                          <g
                                            id="devices"
                                            stroke="none"
                                            strokeWidth={1}
                                            fill="none"
                                            fillRule="evenodd"
                                          >
                                            <g id="equalizer" fill="#000000">
                                              <path
                                                d="M13.1707057,7 C13.5825421,5.83480763 14.6937812,5 16,5 C17.3062188,5 18.4174579,5.83480763 18.8292943,7 L21,7 C21.5522847,7 22,7.44771525 22,8 C22,8.55228475 21.5522847,9 21,9 L18.8292943,9 C18.4174579,10.1651924 17.3062188,11 16,11 C14.6937812,11 13.5825421,10.1651924 13.1707057,9 L3,9 C2.44771525,9 2,8.55228475 2,8 C2,7.44771525 2.44771525,7 3,7 L13.1707057,7 Z M5.17070571,15 C5.58254212,13.8348076 6.69378117,13 8,13 C9.30621883,13 10.4174579,13.8348076 10.8292943,15 L21,15 C21.5522847,15 22,15.4477153 22,16 C22,16.5522847 21.5522847,17 21,17 L10.8292943,17 C10.4174579,18.1651924 9.30621883,19 8,19 C6.69378117,19 5.58254212,18.1651924 5.17070571,17 L3,17 C2.44771525,17 2,16.5522847 2,16 C2,15.4477153 2.44771525,15 3,15 L5.17070571,15 Z M16,9 C16.5522847,9 17,8.55228475 17,8 C17,7.44771525 16.5522847,7 16,7 C15.4477153,7 15,7.44771525 15,8 C15,8.55228475 15.4477153,9 16,9 Z M8,17 C8.55228475,17 9,16.5522847 9,16 C9,15.4477153 8.55228475,15 8,15 C7.44771525,15 7,15.4477153 7,16 C7,16.5522847 7.44771525,17 8,17 Z"
                                                id="Shape"
                                              ></path>
                                            </g>
                                          </g>
                                        </svg>
                                      </button>
                                      <div className="dropdown-menu dropdown-menu-end">
                                        <a
                                          className="dropdown-item ft-14"
                                          href="#"
                                        >
                                          <i className="ri-eye-line" />
                                          &nbsp;&nbsp;Unread
                                        </a>
                                        <a
                                          className="dropdown-item ft-14"
                                          href="#"
                                        >
                                          <i className="ri-chat-smile-3-line" />
                                          &nbsp;&nbsp;Chats
                                        </a>
                                        <a
                                          className="dropdown-item ft-14"
                                          href="#"
                                        >
                                          <i className="ri-calendar-2-line" />
                                          &nbsp;&nbsp;Meetings
                                        </a>
                                        <a
                                          className="dropdown-item ft-14"
                                          href="#"
                                        >
                                          <i className="ri-notification-off-line" />
                                          &nbsp;&nbsp;Muted
                                        </a>
                                      </div>
                                    </div>
                                  </li>
                                  <li
                                    className={`list-inline-item m-0 chatBoxNewChat ${
                                      !moreFilter ? "" : "d-none"
                                    }`}
                                  >
                                    <button
                                      type="button"
                                      className="btn "
                                      data-tooltip="New chat(Ctrl+N)"
                                      data-bs-toggle="modal"
                                      data-bs-target="#addNewContactChat"
                                    >
                                      <i className="ft-18 ri-file-add-line" />
                                    </button>
                                  </li>
                                  <li
                                    className={`list-inline-item m-0 chatBoxClose  ${
                                      !moreFilter ? "d-none" : ""
                                    }`}
                                  >
                                    <button
                                      id="ShowChat"
                                      type="button"
                                      className="btn "
                                      data-tooltip="Close Filter"
                                      onClick={() => setMoreFilter(false)}
                                    >
                                      <i className="ft-18 text-[24px] ri-close-line" />
                                    </button>
                                  </li>
                                </ul>
                              </div>
                              <div className="col-12">
                                <div
                                  className={`list-block-item m-0 chatBoxMoreFilter px-2 ${
                                    !moreFilter ? "d-none" : ""
                                  }`}
                                >
                                  <div className="dropdown dropdown1">
                                    {/* <select name="" id="" className="form-select form-select-sm mb-2 text-start rounded-0 shadow-none">
                                                        <option value="1" selected>Filter By Caregiver</option>
                                                        <option value="2">Filter By Patient</option>
                                                    </select> */}
                                    <div className="search-box">
                                      <input
                                        type="text"
                                        className="form-control form-control-sm w-100 w-100 bg-white border-light"
                                        placeholder="Search here..."
                                        onKeyUp="searchMessages()"
                                        id="searchMessage"
                                      />
                                      <i className="ri-search-2-line search-icon" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            {/* <div className="search-box">
                                            <input type="text" className="form-control form-control-sm w-100 w-100 bg-white border-light" placeholder="Search here..." onkeyup="searchMessages()" id="searchMessage">
                                            <i className="ri-search-2-line search-icon"></i>
                                        </div> */}
                            <hr className=" mb-1" />
                            {/* .p-4 */}
                            <div className="tab-content text-muted">
                              <ul
                                className="nav nav-tabs nav-justified recruitingChatList"
                                id="myTab"
                                role="tablist"
                              >
                                <li className="nav-item" role="presentation">
                                  <button
                                    className="nav-link active"
                                    id="home-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#home-tab-pane"
                                    type="button"
                                    role="tab"
                                    aria-controls="home-tab-pane"
                                    aria-selected="true"
                                  >
                                    Recruiter
                                  </button>
                                </li>
                                <li className="nav-item" role="presentation">
                                  <button
                                    className="nav-link"
                                    id="profile-tab"
                                    data-bs-toggle="tab"
                                    data-bs-target="#Onboarder-tab-pane"
                                    type="button"
                                    role="tab"
                                    aria-controls="Onboarder-tab-pane"
                                    aria-selected="false"
                                  >
                                    Onboarder
                                  </button>
                                </li>
                              </ul>
                              <div className="tab-content" id="myTabContent">
                                <div
                                  className="tab-pane fade show active"
                                  id="home-tab-pane"
                                  role="tabpanel"
                                  aria-labelledby="home-tab"
                                  tabIndex={0}
                                >
                                  <div
                                    className="chat-room-list"
                                    data-simplebar
                                  >
                                    {/* <hr className="mt-3 mb-1"> */}
                                    <div className="chat-user-block d-flex align-items-center px-2">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-info-subtle">
                                            JS
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            Johnson
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              4
                                            </span>
                                          </h4>
                                          <span className="text-dark recruiting-chat-user">
                                            Robert
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="chat-user-block d-flex align-items-center px-2 active">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-body-secondary">
                                            JS
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            Thomas{" "}
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              2
                                            </span>
                                          </h4>
                                          <span className="text-dark recruiting-chat-user">
                                            Thomas Moore
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="chat-user-block d-flex align-items-center px-2 ">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-danger-subtle">
                                            LG
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            Levi Garcia{" "}
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              5
                                            </span>
                                          </h4>
                                          <span className="text-dark recruiting-chat-user">
                                            Daniel Jackson
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="chat-user-block d-flex align-items-center px-2">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-body-secondary">
                                            WI
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            Williams{" "}
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              3
                                            </span>
                                          </h4>
                                          <span className="text-dark recruiting-chat-user">
                                            Andrew Clark
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="chat-user-block d-flex align-items-center px-2">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-success-subtle">
                                            JS
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            James Smith
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              6
                                            </span>
                                          </h4>
                                          <span className=" text-dark recruiting-chat-user">
                                            Brian Hall
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="chat-user-block d-flex align-items-center px-2">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-secondary-subtle">
                                            M
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            Michael
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              2
                                            </span>
                                          </h4>
                                          <span className="text-dark recruiting-chat-user">
                                            George Allen
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="chat-user-block d-flex align-items-center px-2">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-success-subtle">
                                            OD
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            Oliver Davis
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              3
                                            </span>
                                          </h4>
                                          <span className=" text-dark recruiting-chat-user">
                                            Charles Taylor
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="chat-user-block d-flex align-items-center px-2">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-success-subtle">
                                            S
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            Samuel
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              7
                                            </span>
                                          </h4>
                                          <span className=" text-dark recruiting-chat-user">
                                            John Smith
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    {/* End chat-message-list */}
                                  </div>
                                </div>
                                {/*second tab start*/}
                                <div
                                  className="tab-pane fade"
                                  id="Onboarder-tab-pane"
                                  role="tabpanel"
                                  aria-labelledby="Onboarder-tab"
                                  tabIndex={0}
                                >
                                  <div
                                    className="chat-room-list"
                                    data-simplebar
                                  >
                                    {/* <hr className="mt-3 mb-1"> */}
                                    <div className="chat-user-block d-flex align-items-center px-2">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-info-subtle">
                                            JS
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            Johnson
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              4
                                            </span>
                                          </h4>
                                          <span className="text-dark recruiting-chat-user">
                                            Robert
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="chat-user-block d-flex align-items-center px-2 active">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-body-secondary">
                                            JS
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            Thomas{" "}
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              2
                                            </span>
                                          </h4>
                                          <span className="text-dark recruiting-chat-user">
                                            Thomas Moore
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="chat-user-block d-flex align-items-center px-2 ">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-danger-subtle">
                                            LG
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            Levi Garcia{" "}
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              5
                                            </span>
                                          </h4>
                                          <span className="text-dark recruiting-chat-user">
                                            Daniel Jackson
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="chat-user-block d-flex align-items-center px-2">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-body-secondary">
                                            WI
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            Williams{" "}
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              3
                                            </span>
                                          </h4>
                                          <span className="text-dark recruiting-chat-user">
                                            Andrew Clark
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="chat-user-block d-flex align-items-center px-2">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-success-subtle">
                                            JS
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            James Smith
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              6
                                            </span>
                                          </h4>
                                          <span className=" text-dark recruiting-chat-user">
                                            Brian Hall
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="chat-user-block d-flex align-items-center px-2">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-secondary-subtle">
                                            M
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            Michael
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              2
                                            </span>
                                          </h4>
                                          <span className="text-dark recruiting-chat-user">
                                            George Allen
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="chat-user-block d-flex align-items-center px-2">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-success-subtle">
                                            OD
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            Oliver Davis
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              3
                                            </span>
                                          </h4>
                                          <span className=" text-dark recruiting-chat-user">
                                            Charles Taylor
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="chat-user-block d-flex align-items-center px-2">
                                      <div className="d-flex w-100">
                                        <div className="flex-shrink-0">
                                          <span className="chatLeftUserName bg-success-subtle">
                                            S
                                          </span>
                                        </div>
                                        <div className="flex-grow-1 ms-3 chat-user-content-left">
                                          <h4 className="mb-0 ft-14  text-dark">
                                            Samuel
                                            <span className="badge fw-normal rounded-pill text-bg-info ms-1 bg-theme-red">
                                              7
                                            </span>
                                          </h4>
                                          <span className=" text-dark recruiting-chat-user">
                                            John Smith
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                    {/* End chat-message-list */}
                                  </div>
                                </div>
                              </div>
                            </div>
                            {/* end tab contact */}
                          </div>
                          {/* end chat leftsidebar */}
                          {/* Start User chat */}
                          <div className="user-chat w-100 overflow-hidden">
                            <div className="chat-content d-lg-flex h-100">
                              {/* start chat conversation section */}
                              <div className="w-100 overflow-hidden position-relative">
                                {/* conversation user */}
                                <div className="position-relative d-flex flex-column h-100">
                                  <div
                                    className="position-relative"
                                    id="users-chat"
                                  >
                                    <div className="p-3 user-chat-topbar">
                                      <div className="row align-items-center">
                                        <div className="col-sm-4 col-8 ps-0">
                                          <div className="d-flex align-items-center">
                                            <div className="flex-shrink-0 d-block d-lg-none me-3">
                                              <a
                                                href="javascript: void(0);"
                                                className="user-chat-remove fs-18 p-1"
                                              >
                                                <i className="ri-arrow-left-s-line align-bottom" />
                                              </a>
                                            </div>
                                            <div className="d-flex align-items-center">
                                              <div className="flex-shrink-0 chatlist-user-img align-self-center me-2 ms-0">
                                                <span className="chatLeftUserName bg-info-subtle">
                                                  JS
                                                </span>
                                              </div>
                                              <div className="flex-grow-1">
                                                <h4 className="mb-0 ft-14">
                                                  Johnson Smith
                                                </h4>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    {/* end chat user head */}
                                    <div
                                      className="chat-conversation p-3 p-lg-4 "
                                      id="chat-conversation"
                                      data-simplebar
                                    >
                                      <div id="elmLoader"></div>
                                      <div className="msg-body msg-body-notification">
                                        <ul>
                                          <li className="sender">
                                            <span className="senderName">
                                              JS
                                            </span>
                                            <p className="me-2">
                                              {" "}
                                              Hey, Are you there?{" "}
                                            </p>
                                            <span className="time">
                                              10:16 am
                                            </span>
                                          </li>
                                          <li className="repaly">
                                            <span className="replyName">
                                              LG
                                            </span>
                                            <p className="ms-2">
                                              yes! Lorem Ipsum is simply dummy
                                              text MSME
                                            </p>
                                            <span className="time">
                                              10:20 am
                                            </span>
                                          </li>
                                          <li className="sender">
                                            <span className="senderName">
                                              JS
                                            </span>
                                            <p className="me-2">
                                              {" "}
                                              Hey, Are you there?{" "}
                                            </p>
                                            <span className="time">
                                              10:26 am
                                            </span>
                                          </li>
                                          <li className="repaly">
                                            <span className="replyName">
                                              LG
                                            </span>
                                            <p className="me-2">
                                              yes! Lorem Ipsum is simply dummy
                                              text MSME
                                            </p>
                                            <span className="time">
                                              10:20 am
                                            </span>
                                          </li>
                                          <li className="sender">
                                            <span className="senderName">
                                              JS
                                            </span>
                                            <p className="me-2">
                                              {" "}
                                              Hey, Are you there?{" "}
                                            </p>
                                            <span className="time">
                                              10:32 am
                                            </span>
                                          </li>
                                          <li className="repaly">
                                            <span className="replyName">
                                              LG
                                            </span>
                                            <p className="me-2">
                                              How are you? Lorem Ipsum is simply
                                              dummy text MSME
                                            </p>
                                            <span className="time">
                                              10:35 am
                                            </span>
                                          </li>
                                        </ul>
                                      </div>
                                      {/* <ul className="list-unstyled chat-conversation-list" id="users-conversation">
                                                            </ul> */}
                                      {/* end chat-conversation-list */}
                                    </div>
                                    <div
                                      className="alert alert-warning alert-dismissible copyclipboard-alert px-4 fade show "
                                      id="copyClipBoard"
                                      role="alert"
                                    >
                                      Message copied
                                    </div>
                                  </div>
                                  {/* end chat-conversation */}
                                  <div className="recrChatMess-114 bg-info-subtle chat-input-section p-3 p-lg-3 mt-auto">
                                    <form
                                      id="chatinput-form"
                                      encType="multipart/form-data"
                                    >
                                      <div className="row g-0 align-items-center">
                                        <div className="col chat-input-send-text">
                                          <input
                                            type="text"
                                            className="form-control chat-input bg-light border-dark"
                                            id="chat-input"
                                            placeholder="Type your message..."
                                            autoComplete="off"
                                          />
                                        </div>
                                        <div className="col-auto">
                                          <button
                                            className="btn btn-sm toggle-btn"
                                            type="button"
                                            id="showTemplate"
                                            onClick={() =>
                                              setIsHidden(!isHidden)
                                            }
                                          >
                                            <svg
                                              xmlns="http://www.w3.org/2000/svg"
                                              width={24}
                                              height={24}
                                              viewBox="0 0 24 24"
                                              fill="none"
                                              stroke="currentColor"
                                              strokeWidth={2}
                                              strokeLinecap="round"
                                              strokeLinejoin="round"
                                              className="feather feather-more-vertical icon-sm"
                                            >
                                              <circle cx={12} cy={12} r={1} />
                                              <circle cx={12} cy={5} r={1} />
                                              <circle cx={12} cy={19} r={1} />
                                            </svg>
                                          </button>
                                        </div>
                                        <div className="col-auto chat-insert-icon">
                                          <i className="ri-add-line" />
                                        </div>
                                        <div className="col-auto">
                                          <div className="chat-input-links ms-2">
                                            <div className="links-list-item">
                                              <button
                                                type="submit"
                                                className="btn chat-send waves-effect waves-light"
                                              >
                                                <i className="ri-arrow-right-fill align-bottom" />
                                              </button>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div
                                        className={`row g-1 align-items-center chat-template ${
                                          !isHidden ? "d-none" : ""
                                        }`}
                                      >
                                        <div className="col-auto pe-0">
                                          <div className="chat-input-links me-2">
                                            <div className="links-list-item form-select-new">
                                              <select
                                                className="form-select form-select-sm"
                                                size={1}
                                              >
                                                <option value={1}>
                                                  English
                                                </option>
                                                <option value={2}>
                                                  Spanish
                                                </option>
                                                <option value={3}>
                                                  German
                                                </option>
                                                <option value={4}>
                                                  Japanese
                                                </option>
                                              </select>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="col-6">
                                          <div className="links-list-item form-select-new">
                                            <select
                                              className="form-select form-select-sm"
                                              size={1}
                                            >
                                              <option selected>
                                                Select Template
                                              </option>
                                              <option value={1}>
                                                Template1
                                              </option>
                                              <option value={2}>
                                                Template2
                                              </option>
                                              <option value={3}>
                                                Template3
                                              </option>
                                              <option value={4}>
                                                Template4
                                              </option>
                                            </select>
                                          </div>
                                        </div>
                                        <div className="col-auto">
                                          <div className="form-check form-switch form-switch-lg">
                                            <input
                                              className="form-check-input"
                                              type="checkbox"
                                              role="switch"
                                              id="secure"
                                              name="secure"
                                            />
                                          </div>
                                        </div>
                                      </div>
                                    </form>
                                  </div>
                                  <div className="replyCard">
                                    <div className="card mb-0">
                                      <div className="card-body py-3">
                                        <div className="replymessage-block mb-0 d-flex align-items-start">
                                          <div className="flex-grow-1">
                                            <h5 className="conversation-name" />
                                            <p className="mb-0" />
                                          </div>
                                          <div className="flex-shrink-0">
                                            <button
                                              type="button"
                                              id="close_toggle"
                                              className="btn btn-sm btn-link mt-n2 me-n3 fs-18"
                                            >
                                              <i className="bx bx-x align-middle" />
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* end col */}
                </div>
              </div>
              {/* container-fluid */}
            </div>
          </div>
          <footer className="footer">
            <div className="container-fluid">
              <div className="row">
                <div className="col-sm-6">© Home Care Tool Box.</div>
              </div>
            </div>
          </footer>
        </div>
        {/* End Page-content */}
      </div>

      {/*add new contact modal start*/}
      <div
        className="modal fade zoomIn"
        id="addNewContactChat"
        tabIndex={-1}
        aria-labelledby="createFolderModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog max-w-[600px] modal-dialog-centered">
          <div className="modal-content border-0">
            <div className="modal-header px-3 py-2 bg-success-subtle brn-bg">
              <h4 className="modal-title fw-medium" id="createFolderModalLabel">
                Add New Contact
              </h4>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="addFolderBtn-close"
                aria-label="Close"
              />
            </div>
            <div className="modal-body py-4">
              <div className="row">
                <div className="mb-3 col-6">
                  <label className="form-label mb-0 text-dark ft-16">
                    Caregiver Code/Admission ID{" "}
                  </label>
                  <input
                    id
                    type="text"
                    className="form-control form-control-sm w-100 w-100"
                    defaultValue="Caregiver Code/Admission ID"
                  />
                </div>
                <div className="mb-3 col-6">
                  <label className="form-label mb-0 text-dark ft-16">
                    Name{" "}
                  </label>
                  <input
                    id
                    type="text"
                    className="form-control form-control-sm w-100 w-100"
                    defaultValue="Enter Name"
                  />
                </div>
                <div className="col-6">
                  <label className="form-label mb-0 text-dark ft-16">
                    Phone Number
                  </label>
                  <input
                    id
                    type="text"
                    className="form-control form-control-sm w-100 w-100"
                    defaultValue="Enter Phone Number"
                  />
                </div>
              </div>
            </div>
            <div className="modal-footer bg-light pt-2 pb-2">
              <button
                type="button"
                className="btn btn-danger btn-danger-new ft-13 btn-padding"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button
                type="button"
                className="btn btn-info btn-info-new ft-13 btn-padding"
              >
                Add Contact
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
