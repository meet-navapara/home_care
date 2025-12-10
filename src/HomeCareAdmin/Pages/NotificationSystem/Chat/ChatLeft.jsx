import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { MarkAllReadMessages } from "../../../../Redux/Thunks/Admin/NotificationThunks";
import formatPhoneNumber from "../../../../Utility/FormatUSNumber/FormatUSNumber";
import { set } from "date-fns";

const ChatLeft = ({
  onSelectContact,
  selectedContact,
  contactList,
  currentPage,
  setSearchTerm,
  searchTerm,
  setSelectedType,
  selectedType,
  loading,
  scrollRef,
}) => {
  const dispatch = useDispatch();

  const [showFilter, setShowFilter] = useState(false);

  const handleMarkAllRead = () => {
    dispatch(MarkAllReadMessages({ buttonKey: "mark-all-read" }));
  };

  const handlePhoneSearchInput = (value) => {
    // Check if the value is purely numeric (or mostly digits)
    const digitsOnly = value.replace(/\D/g, "");

    if (digitsOnly.length >= 3) {
      // Format only if it's mostly a number (optional threshold: 3 digits)
      const formatted = formatPhoneNumber(digitsOnly);
      setSearchTerm(formatted);
    } else {
      // Otherwise, store the raw value (e.g., "John", "Caregiver", etc.)
      setSearchTerm(value);
    }
  };
  const filteredData = contactList
    .filter((contact) => (selectedType ? contact.Type === selectedType : true))
    .filter((contact) => {
      const input = searchTerm.toLowerCase().trim();
      if (!input) return true;
      const digitInput = input.replace(/\D/g, "");
      const formattedPhone = formatPhoneNumber(digitInput);
      const nameMatch = contact.Name?.toLowerCase().includes(input);
      const phoneMatch =
        contact.PhoneNumber?.includes(digitInput) ||
        contact.PhoneNumber?.includes(formattedPhone);
      return nameMatch || phoneMatch;
    });

  return (
    <div className="chat-leftsidebar">
      <div className="row align-items-center user-left-chat-option pt-3">
        <div className="col-6 ps-3 pe-0">
          <h4
            className={`text-dark ft-18 fw-bold chatBox mb-0 ${
              showFilter ? "d-none" : ""
            }`}
          >
            Chat
          </h4>
          <select
            className={`w-auto textFilterBy ${
              showFilter ? "" : "d-none"
            } ChatBoxShow form-select form-select-sm mb-2 text-start rounded-0 shadow-none`}
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="">Filter By Type</option>
            <option value="C">Filter By Caregiver</option>
            <option value="P">Filter By Patient</option>
          </select>
        </div>
        <div className="col-6 ms-auto ps-0">
          <ul className="list-inline user-chat-nav text-end mb-0">
            <li className="list-inline-item m-0 chatBoxMore">
              <div
                className={`${showFilter ? "d-none" : ""} dropdown dropdown1`}
              >
                <button
                  title="More options"
                  className={`btn btn-hover-none btn-ghost-secondary btn-icon`}
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="ft-21 text-dark ri-more-line text-[24px]"></i>
                </button>
                <div className="dropdown-menu dropdown-menu-end">
                  <button
                    className="dropdown-item ft-14 cursor-pointer text-[12px]"
                    onClick={handleMarkAllRead}
                  >
                    Mark all as read
                  </button>
                </div>
              </div>
            </li>
            <li
              className={`list-inline-item d-lg-inline-block m-0 chatBoxFilterList ${
                showFilter ? "!hidden" : ""
              }`}
            >
              <button
                type="button"
                className="btn p-2"
                title="Filter"
                onClick={() => setShowFilter(true)}
              >
                <i className="ft-18 ri-filter-3-line"></i>
              </button>
            </li>
            <li
              className={`list-inline-item m-0 ${
                showFilter ? "" : "d-none"
              } chatBoxMoreFilter`}
            ></li>
            <li
              className={`list-inline-item m-0 chatBoxNewChat ${
                showFilter ? "d-none" : ""
              }`}
            >
              <button
                type="button"
                className="btn"
                title="New chat"
                data-bs-toggle="modal"
                data-bs-target="#addNewContactChat"
              >
                <i className="ft-18 ri-file-add-line"></i>
              </button>
            </li>
            <li
              className={`list-inline-item ${
                showFilter ? "" : "d-none"
              } m-0 chatBoxClose`}
            >
              <button
                id="ShowChat"
                onClick={() => {
                  setShowFilter(false), setSearchTerm("");
                }}
                type="button"
                className="btn"
                title="Close Filter"
              >
                <i className="ft-18 ri-close-line text-[35px]"></i>
              </button>
            </li>
          </ul>
        </div>

        <div className="col-12">
          <div
            className={`list-block-item m-0 ${
              showFilter ? "" : "d-none"
            } chatBoxMoreFilter px-2`}
          >
            <div className="dropdown dropdown1">
              <div className="search-box mb-3">
                <input
                  type="text"
                  className="form-control form-control-sm bg-white border-light"
                  placeholder="Search here..."
                  value={searchTerm}
                  onChange={(e) => handlePhoneSearchInput(e.target.value)}
                />
                <i className="ri-search-2-line search-icon"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
      <hr className=" mb-1" />
      <div className="tab-content text-muted">
        <div className="tab-pane active" id="chats" role="tabpanel">
          <div
            Garcia
            className="chat-room-list simplebar-scrollable-y"
            data-simplebar="init"
          >
            <div className="simplebar-wrapper">
              <div className="simplebar-height-auto-observer-wrapper">
                <div className="simplebar-height-auto-observer" />
              </div>
              <div className="simplebar-mask">
                <div className="simplebar-offset">
                  <div
                    ref={scrollRef}
                    className="simplebar-content-wrapper h-auto overflow-y-scroll overflow-x-hidden"
                    tabIndex={0}
                    role="region"
                    aria-label="scrollable content"
                  >
                    <div className="simplebar-content">
                      {loading && currentPage === 1 ? (
                        <div className="text-center py-4">
                          <span className="spinner-border text-primary" />
                        </div>
                      ) : filteredData.length === 0 ? (
                        <div className="text-center text-muted py-4">
                          No contacts found
                        </div>
                      ) : (
                        <>
                          {filteredData.map((contact, index) => (
                            <div
                              key={index}
                              onClick={() => onSelectContact(contact)}
                              className={`chat-user-block d-flex align-items-center px-4 ${
                                selectedContact?.PhoneNumber ===
                                contact?.PhoneNumber
                                  ? "active"
                                  : ""
                              }`}
                            >
                              <div className="d-flex w-100">
                                <div className="flex-shrink-0">
                                  <span className="chatLeftUserName bg-info-subtle">
                                    {contact.Name?.substring(
                                      0,
                                      2
                                    )?.toUpperCase() || "NA"}
                                  </span>
                                </div>
                                <div className="flex-grow-1 ms-3 chat-user-content-left">
                                  <h5
                                    className={`ft-13 mb-0 ${
                                      selectedContact?.PhoneNumber ===
                                      contact?.PhoneNumber
                                        ? "text-white"
                                        : "text-dark"
                                    }`}
                                  >
                                    {contact.Name}
                                  </h5>
                                  <span className="ft-12 text-dark">
                                    {formatPhoneNumber(contact.PhoneNumber)}
                                  </span>
                                </div>
                                {contact.UnreadMessages > 0 && (
                                  <div className="ms-auto d-flex align-items-center">
                                    <span className="badge bg-primary rounded-pill ms-2">
                                      {contact.UnreadMessages}
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                          {loading && currentPage > 1 && (
                            <div className="text-center py-3">
                              <span className="spinner-border text-primary" />
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-[300px] h-[489px] simplebar-placeholder" />
            </div>
            <div className="simplebar-track simplebar-horizontal">
              <div className="simplebar-scrollbar" />
            </div>
            <div className="simplebar-track simplebar-vertical">
              <div className="simplebar-scrollbar" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatLeft;
