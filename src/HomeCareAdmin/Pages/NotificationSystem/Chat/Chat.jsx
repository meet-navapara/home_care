import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import ChatLeft from "./ChatLeft";
import ChatContent from "./ChatContent";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import { useDispatch, useSelector } from "react-redux";
import {
  addContact,
  AddNewContact,
  GetContact,
} from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { AsyncPaginate } from "react-select-async-paginate";
import { clearError } from "../../../../Redux/Slices/ApiStatusSlice";
import { useLocation, useSearchParams } from "react-router-dom";
import { set } from "date-fns";
import debounce from "lodash.debounce";

// ReviewNotes :- P1- Discuss with Vishnu sir about this Why we are using translated API on typing message

const Chat = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [key, setKey] = useState(0);
  const scrollRef = useRef(null);
  const [selectedCaregiverByCode, setSelectedCaregiverByCode] = useState(null);
  const [selectedCaregiverByName, setSelectedCaregiverByName] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [type, setType] = useState("");
  const [name, setName] = useState("");
  const loadedByCodeRef = useRef([]);
  const loadedByNameRef = useRef([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [loading, setLoading] = useState(false);
  const isFetchingRef = useRef(false);
  const [contactList, setContactList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("");

  const chatLimit = useSelector(
    (state) => state?.notification?.Get_Contact?.totalPages
  );

  const errorMessage = useSelector((state) => state.apiStatus.error);
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading["add-contact"]
  );

  // ReviewNotes :- P1- Remove this formatPhoneNumber and use this Globally
  const formatPhoneNumber = (value) => {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length <= 3) return cleaned;
    if (cleaned.length <= 6)
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3)}`;
    if (cleaned.length <= 10)
      return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(
        6
      )}`;
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(
      6,
      10
    )}`;
  };
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500); // 500ms debounce

    return () => clearTimeout(handler);
  }, [searchTerm]);

  const fetchContacts = useCallback(async () => {
    isFetchingRef.current = true;
    setLoading(true);

    try {
      const res = await dispatch(
        GetContact({
          Page: currentPage,
          Type: selectedType || undefined,
          Search: debouncedSearchTerm || undefined,
        })
      ).unwrap();

      const newContacts = res?.data || [];
      const totalPages = res?.TotalPages || 1;

      setContactList((prev) =>
        currentPage === 1 ? newContacts : [...prev, ...newContacts]
      );
      setHasMore(currentPage > totalPages);
    } catch (err) {
      console.error("Failed to fetch contacts:", err);
      setHasMore(false);
    } finally {
      setLoading(false);
      isFetchingRef.current = false;
    }
  }, [currentPage, debouncedSearchTerm, selectedType]);

  useEffect(() => {
    if (currentPage > chatLimit && chatLimit !== 0) return;
    fetchContacts();
  }, [currentPage, debouncedSearchTerm, selectedType]);

  const handleScroll = useCallback(() => {
    const scrollElement = scrollRef.current;

    const { scrollTop, scrollHeight, clientHeight } = scrollElement;
    const bottomReached = scrollHeight - scrollTop <= clientHeight + 100;
    if (bottomReached && !loading && currentPage <= chatLimit) {
      isFetchingRef.current = true;
      setCurrentPage((prev) => prev + 1);
    }
  }, [currentPage, loading, chatLimit]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", handleScroll);
    return () => {
      el.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  useEffect(() => {
    setCurrentPage(1);
    setContactList([]);
    setHasMore(true);
    isFetchingRef.current = false;
  }, [selectedType, searchTerm]);

  const handleMenuClose = () => {
    setKey((prevKey) => prevKey + 1);
  };

  const debouncedLoadByCode = useMemo(() => {
    return debounce(async (search, loadedOptions, additional, callback) => {
      const res = await dispatch(
        AddNewContact({ Page: additional.page, Search: search })
      );
      const data = res?.payload?.data || [];
      const totalCount = res?.payload?.total || 0;

      const options = data.map((item) => ({
        value: item.Code,
        label: item.Code,
        Name: item.Name,
        Mobile: item.Mobile,
        Type: item.Type,
      }));

      loadedByCodeRef.current = [...loadedByCodeRef.current, ...options];

      callback({
        options,
        hasMore: loadedByCodeRef.current.length < totalCount,
        additional: { page: additional.page + 1 },
      });
    }, 500);
  }, [dispatch]);

  const loadByCode = useCallback(
    (search, loadedOptions, additional) => {
      return new Promise((resolve) => {
        debouncedLoadByCode(search, loadedOptions, additional, resolve);
      });
    },
    [debouncedLoadByCode]
  );

  const debouncedLoadByName = useMemo(() => {
    return debounce(async (search, loadedOptions, additional, callback) => {
      const res = await dispatch(
        AddNewContact({ Page: additional.page, Search: search })
      );
      const data = res?.payload?.data || [];
      const totalCount = res?.payload?.total || 0;

      const existingOptions = data.map((item) => ({
        value: item.Code,
        label: item.Name,
        Name: item.Name,
        Mobile: item.Mobile,
        Type: item.Type,
        isNew: false,
      }));

      const exists = existingOptions.some(
        (opt) => opt.label.toLowerCase() === search.toLowerCase()
      );

      const options = exists
        ? existingOptions
        : [
            ...existingOptions,
            {
              value: search,
              label: `Add "${search}" as new name`,
              Name: search,
              Mobile: "",
              isNew: true,
            },
          ];

      loadedByNameRef.current = [
        ...loadedByNameRef.current,
        ...existingOptions,
      ];

      callback({
        options,
        hasMore: loadedByNameRef.current.length < totalCount,
        additional: { page: additional.page + 1 },
      });
    }, 500);
  }, [dispatch]);

  const loadByName = useCallback(
    (search, loadedOptions, additional) => {
      return new Promise((resolve) => {
        debouncedLoadByName(search, loadedOptions, additional, resolve);
      });
    },
    [debouncedLoadByName]
  );

  const handleSelectByCode = (selected) => {
    setSelectedCaregiverByCode(selected);
    if (selected) {
      setSelectedCaregiverByName(selected);
      setName(selected.Name || "");
      setPhoneNumber(selected.Mobile || "");
      setType(selected.Type || "");
    } else {
      setSelectedCaregiverByName(null);
      setName("");
      setPhoneNumber("");
      setType("");
    }
  };

  const handleSelectByName = (selected) => {
    setSelectedCaregiverByName(selected);
    if (selected?.isNew) {
      setSelectedCaregiverByCode(null);
      setName(selected?.Name || "");
      setPhoneNumber("");
      setType("");
    } else {
      setSelectedCaregiverByCode(selected);
      setName(selected?.Name || "");
      setPhoneNumber(selected?.Mobile || "");
      setType(selected?.Type || "");
    }
  };

  // ReviewNotes :- P0- Apply Client side Validation here
  const handleAddContact = async () => {
    const data = {
      Code: selectedCaregiverByCode?.value || "",
      Name: name,
      PhoneNumber: phoneNumber,
      Type: type,
    };

    const res = await dispatch(
      addContact({ __: null, data, buttonKey: "add-contact" })
    ).unwrap();
    if (res?.message) {
      fetchContacts();
      document.getElementById("add_chat_contact_close").click();
      resetForm();
    }
  };

  const resetForm = () => {
    setSelectedCaregiverByCode(null);
    setSelectedCaregiverByName(null);
    setName("");
    setPhoneNumber("");
    setType("");
    setKey((prevKey) => prevKey + 1);
    dispatch(GetContact());
    dispatch(clearError());
    loadedByCodeRef.current = [];
    loadedByNameRef.current = [];
  };

  const handleContactClick = (contact) => {
    setSelectedContact(contact);
    setSearchParams({ contact: contact.PhoneNumber });
    localStorage.setItem("lastSelectedContact", contact.PhoneNumber);
  };

  useEffect(() => {
    const contactParam =
      searchParams.get("contact") ||
      localStorage.getItem("lastSelectedContact");
    if (contactParam && contactList.length > 0) {
      const contact = contactList.find((c) => c.PhoneNumber === contactParam);
      if (contact) {
        setSelectedContact(contact);
        setSearchParams({ contact: contact.PhoneNumber });
      }
    }
  }, [searchParams, contactList]);

  return (
    <>
      <UseTitle formattedTitle="Chat | Notification System" />
      <div className="main-content">
        <div className="page-content recruitingChat">
          <div className="container-fluid chat-container">
            <div>
              <div className="row">
                <div className="col">
                  <div className="h-100">
                    <div className="row">
                      <div className="col-xl-12">
                        <div className="chat-wrapper d-lg-flex gap-1 mx-n4 p-1">
                          <ChatLeft
                            onSelectContact={handleContactClick}
                            selectedContact={selectedContact}
                            contactList={contactList}
                            currentPage={currentPage}
                            setSearchTerm={setSearchTerm}
                            searchTerm={searchTerm}
                            setSelectedType={setSelectedType}
                            selectedType={selectedType}
                            loading={loading}
                            scrollRef={scrollRef}
                          />
                          <div className="user-chat w-100 overflow-hidden">
                            <ChatContent selectedContact={selectedContact} />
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

      {/*add new contact modal start*/}
      <div
        className="modal fade zoomIn"
        id="addNewContactChat"
        tabIndex={-1}
        aria-labelledby="createFolderModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered max-w-[600px]">
          <div className="modal-content border-0">
            <div className="modal-header px-3 py-2 bg-success-subtle brn-bg">
              <h4 className="modal-title fw-medium" id="createFolderModalLabel">
                Add New Contact
              </h4>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="add_chat_contact_close"
                aria-label="Close"
                onClick={resetForm}
              />
            </div>
            <div className="modal-body py-4">
              <div className="row">
                <div className="mb-3 col-6">
                  <label className="form-label mb-0 text-dark ft-16">
                    Caregiver Code/Admission ID{" "}
                  </label>
                  <AsyncPaginate
                    key={key}
                    loadOptions={loadByCode}
                    additional={{ page: 1 }}
                    isClearable
                    value={
                      selectedCaregiverByCode?.value
                        ? {
                            value: selectedCaregiverByCode.value,
                            label: selectedCaregiverByCode.value,
                            Name: selectedCaregiverByCode.Name,
                            Mobile: selectedCaregiverByCode.Mobile,
                          }
                        : null
                    }
                    onChange={handleSelectByCode}
                    onMenuClose={handleMenuClose}
                    classNamePrefix="react-select"
                  />
                </div>
                <div className="mb-3 col-6">
                  <label className="form-label mb-0 text-dark ft-16">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <AsyncPaginate
                    key={key + "-name"}
                    className={`react-select-container ${
                      errorMessage.Name ? "is-invalid" : ""
                    }`}
                    loadOptions={loadByName}
                    additional={{ page: 1 }}
                    isClearable
                    value={
                      selectedCaregiverByName?.Name
                        ? {
                            value: selectedCaregiverByName.value,
                            label: selectedCaregiverByName.Name,
                            Name: selectedCaregiverByName.Name,
                            Mobile: selectedCaregiverByName.Mobile,
                          }
                        : null
                    }
                    onChange={handleSelectByName}
                    onMenuClose={handleMenuClose}
                    classNamePrefix="react-select"
                  />
                  {errorMessage?.Name && (
                    <div className="invalid-feedback">{errorMessage.Name}</div>
                  )}
                </div>
                <div className="col-6">
                  <label className="form-label mb-0 text-dark ft-16">
                    Phone Number
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control form-control-sm w-100 w-100 ${
                      errorMessage.PhoneNumber ? "is-invalid" : ""
                    }`}
                    value={formatPhoneNumber(phoneNumber)}
                    onChange={(e) => {
                      const formatted = formatPhoneNumber(e.target.value);
                      setPhoneNumber(formatted);
                    }}
                  />
                  {errorMessage?.PhoneNumber && (
                    <div className="invalid-feedback">
                      {errorMessage.PhoneNumber}
                    </div>
                  )}
                </div>
                <div className="col-6">
                  <label className="form-label mb-0 text-dark ft-16">
                    Type
                    <span className="text-red-500">*</span>
                  </label>
                  <select
                    className={`form-select form-select-sm w-100 w-100 ${
                      errorMessage?.Type ? "is-invalid" : ""
                    }`}
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    disabled={!!type && !selectedCaregiverByName?.isNew}
                  >
                    <option>Select...</option>
                    <option value="C">Caregiver</option>
                    <option value="P">Patient</option>
                  </select>
                  {errorMessage?.Type && (
                    <div className="invalid-feedback">{errorMessage.Type}</div>
                  )}
                </div>
              </div>
            </div>
            <div className="modal-footer bg-light pt-2 pb-2">
              <button
                type="button"
                className="btn btn-danger btn-danger-new ft-13 btn-padding"
                data-bs-dismiss="modal"
                onClick={resetForm}
              >
                Close
              </button>
              <button
                type="button"
                className="btn btn-info btn-info-new ft-13 btn-padding"
                onClick={handleAddContact}
                disabled={btnLoader ? true : false}
              >
                {btnLoader ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm"
                      role="status"
                      aria-hidden="true"
                    ></span>
                    Loading...
                  </>
                ) : (
                  "Add Contact"
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Chat;
