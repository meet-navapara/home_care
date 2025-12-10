import React, { useState } from "react";
import caregiverList from "./CaregiverList.json";

import {
  GoogleMap,
  LoadScript,
  Marker,
  MarkerClusterer,
} from "@react-google-maps/api";
const containerStyle = {
  width: "100%",
  height: "600px",
};
const center = {
  lat: 40.7128,
  lng: -74.006,
};

const googleMap_key=import.meta.env.VITE_GOOGLE_MAP_KEY
export default function CaregiverList() { 
  const [selected, setSelected] = useState([]); // store checked caregiver indices
  const [allSelected, setAllSelected] = useState(false);
  const [showFull, setShowFull] = React.useState(false);
  const handleOpenBoth = () => {
    const modalEl = document.getElementById("caregiverMap");
    const offcanvasEl = document.getElementById("aiOffcanvas");

    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
    }
    if (offcanvasEl) {
      const offcanvas = new bootstrap.Offcanvas(offcanvasEl);
      offcanvas.show();
    }
  };

  // Select / Deselect All logic
  const handleSelectAll = () => {
    if (allSelected) {
      setSelected([]);
      setAllSelected(false);
    } else {
      const all = caregiverList?.photos?.map((_, i) => i) || [];
      setSelected(all);
      setAllSelected(true);
    }
  };

  // Individual checkbox handler
  const handleItemCheck = (index) => {
    let updated;
    if (selected.includes(index)) {
      updated = selected.filter((i) => i !== index);
    } else {
      updated = [...selected, index];
    }
    setSelected(updated);
    setAllSelected(updated.length === (caregiverList?.photos?.length || 0));
  };
  return (
    <>
      {/* Map view start   */}
      <div className="row">
        <div className="col-7">
          <div id="panel">
            <div className="bg-light mb-2 p-2">
              <span className="fw-semibold">Caregiver List</span>
            </div>
            <div className="input-group input-group-sm mb-1">
              <input
                type="text"
                className="form-control"
                placeholder="Search here"
                aria-label="Search here"
                aria-describedby="basic-addon1"
              />
              <span className="input-group-text" id="basic-addon1">
                <i className="ri-search-line" />
              </span>
            </div>
            <div className="row justify-between gap-3 my-3 mx-2">
              <button
                className="col-auto SelectBtn px-2 bg-light"
                type="button"
                onClick={handleSelectAll}
                fdprocessedid="xae42"
              >
                {allSelected ? "Deselect All" : "Select All"}
              </button>

              <div className="col-auto flex gap-2">
                <button
                  className="col-auto btn-info text-white btn-padding btn-info-new rounded"
                  data-bs-toggle="modal"
                  data-bs-target="#sendMailList"
                >
                  AI Call Agent
                </button>
                <button
                  className="col-auto btn-info text-white btn-padding btn-info-new rounded"
                  data-bs-toggle="modal"
                  data-bs-target="#sendMessageList"
                >
                  Send Message
                </button>
              </div>
            </div> 
            <div id="markerlist">
              <table className="table table-bordered table-striped table-hover table-responsive">
                <thead className="table-light">
                  <tr>
                    <th> 
                      <input
                        type="checkbox"
                        className="form-check-input"
                        checked={allSelected}
                        onChange={handleSelectAll}
                      />{" "}
                    </th>
                    
                    <th>Actions</th>
                    <th>Code</th>
                    <th>Name</th>
                    <th>ZIP</th>
                    <th>Mobile</th>
                    <th>Distance</th>
                    <th>Phone</th>
                    <th>Gender</th>
                    <th>Language</th>
                    <th>Employ. Type</th>
                  </tr>
                </thead>
                <tbody>
                  {caregiverList?.photos?.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <input
                          type="checkbox"
                          className="form-check-input"
                          value={item.photo_title}
                          name="selectedPhotos"
                          checked={selected.includes(index)}
                          onChange={() => handleItemCheck(index)}
                        />
                      </td>
                      <td>
                        <div className="d-flex  gap-1">
                          <button
                            type="button"
                            className="btn btn-sm btn-success"
                            data-bs-toggle="modal"
                            data-bs-target="#sendMessageList"
                            data-tooltip="Send Message"
                          >
                            <i className="ri-send-plane-line" />
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-primary"
                            data-bs-toggle="modal"
                            data-bs-target="#sendMailList"
                            data-tooltip="AI Call Agent"
                          >
                            <i className="ri-robot-2-line" />
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-danger"
                            data-bs-toggle="modal"
                            data-bs-target="#calllog"
                            data-tooltip="Call Logs"
                          >
                            <i className="ri-phone-line" />
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-warning"
                            data-bs-toggle="modal"
                            data-bs-target="#textlog"
                            data-tooltip="Text Logs"
                          >
                            <i className="ri-message-2-line" />
                          </button>
                        </div>
                      </td>
                      <td  className="p-1 text-[12px]">{item.code}</td>
                      <td  className="p-1 text-[12px]">
                        <span
                          dangerouslySetInnerHTML={{ __html: item.photo_title }}
                          className="w-full max-w-full flex flex-col whitespace-pre"
                        />
                      </td>
                      <td className="px-1 text-[12px]">{item.zip}</td>
                      <td className="px-1 text-[12px] text-nowrap">{item.mobile}</td>
                      <td className="px-1 text-[12px] text-nowrap">{item.Distance}</td>
                      <td className="text-[12px] text-nowrap px-1">{item.phone}</td>
                      <td className="text-[12px] px-1">{item.gender}</td>
                      <td className="text-[12px] px-1">{item.language}</td>
                      <td className="text-[12px] px-1">{item.employement_type}</td>
                      
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-5">
          <div className="p-0  relative rounded-lg overflow-hidden map-block h-100">
            {/* <div id="map" /> */}
            <LoadScript googleMapsApiKey={googleMap_key}>
              <GoogleMap
                mapContainerStyle={containerStyle}
                center={center}
                zoom={11}
              >
                <MarkerClusterer>
                  {(clusterer) =>
                    caregiverList?.photos.map((c, i) => (
                      <Marker
                        key={i}
                        position={{ lat: c.latitude, lng: c.longitude }}
                        clusterer={clusterer}
                      />
                    ))
                  }
                </MarkerClusterer>
              </GoogleMap>
            </LoadScript>
            <div className="card absolute top-[12px] left-[12px] showDataMap">
              <div className="card-body px-2 pt-2">
                <div className="form-check mb-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    defaultValue
                    id="Show Aides"
                  />
                  <label className="form-check-label" htmlFor="Show Aides">
                    Display Caregivers/Patients
                  </label>
                </div>
                <div className="form-check mb-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    defaultValue
                    id="Show Patients"
                  />
                  <label className="form-check-label" htmlFor="Show Patients">
                    Display Visits [8/9/2025]
                  </label>
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    defaultValue
                    id="IncludePA"
                  />
                  <label className="form-check-label" htmlFor="IncludePA">
                    Display Open Shifts Only
                  </label>
                </div>
                <div className="form-check mb-2 mt-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    defaultValue
                    id="Trains"
                  />
                  <label className="form-check-label" htmlFor="Trains">
                    Display Travel Routes
                  </label>
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    defaultValue
                    id="busTrains"
                  />
                  <label className="form-check-label" htmlFor="busTrains">
                    {" "}
                    Display Hospitals
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Map view end   */}

      {/* send message modal */}
      <div
        className="modal fade zoomIn"
        id="sendMessageList"
        tabIndex={-1}
        aria-labelledby="sendMessage"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered w-600">
          <div className="modal-content border-0">
            <div className="modal-header p-2 bg-light">
              <h5 className="modal-title text-white">Send Message</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="addFolderBtn-close"
                aria-label="Close"
              />
            </div>

            <div className="modal-body caregiverChatContet pb2">
              <div className="col-12">
                <textarea
                  rows={7}
                  className="form-control p-2"
                  name="comment"
                  placeholder="Type Message"
                  defaultValue={""}
                />
              </div>
            </div>

            <div className="modal-footer d-block bg-light pt-2 pb-2">
              <div className="row w-100">
                {/* ✅ Left side: Secure Message + Include Link Option */}
                <div className="col-auto ps-0">
                  <div className="text-start flex gap-3">
                    {/* Secure Message radio */}
                    <div className="flex gap-2 items-center">
                      <label className="form-label mb-0 d-block">
                        Secure Message?
                      </label>
                      <div
                        className="btn-group btn-group-sm"
                        role="group"
                        aria-label="Basic radio toggle button group"
                      >
                        <input
                          type="radio"
                          className="btn-check mb-0"
                          name="chatSecureMessage1"
                          id="chatSecureMessageYes1"
                          autoComplete="on"
                          defaultChecked
                        />
                        <label
                          className="btn btn-outline-primary mb-0"
                          htmlFor="chatSecureMessageYes1"
                        >
                          Yes
                        </label>
                        <input
                          type="radio"
                          className="btn-check mb-0"
                          name="chatSecureMessage1"
                          id="chatSecureMessageNo1"
                          autoComplete="off"
                        />
                        <label
                          className="btn btn-outline-primary mb-0"
                          htmlFor="chatSecureMessageNo1"
                        >
                          No
                        </label>
                      </div>
                    </div>
                    {/* ✅ Include Link Option checkbox */}
                    <div className="flex gap-2 items-center">
                      <input
                        type="checkbox"
                        className="form-check-input m-0"
                        id="sendMessageIncludeLink"
                        name="includeLink"
                      />
                      <label
                        htmlFor="sendMessageIncludeLink"
                        className="form-label mb-0"
                      >
                        Include Link
                      </label>
                    </div>
                  </div>
                </div>

                {/* ✅ Right side: Buttons */}
                <div className="col text-end">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm fs-13 px-3"
                  >
                    <i className="ri-send-plane-line me-2 align-middle" />
                    Send
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm fs-13 px-3 ms-1"
                    data-bs-dismiss="modal"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="modal fade zoomIn"
        id="sendMailList"
        tabIndex={-1}
        aria-labelledby="sendMail"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered w-600">
          <div className="modal-content border-0">
            <div className="modal-header p-2 bg-light">
              <h5 className="modal-title text-white">Send Mail</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="addFolderBtn-close"
                aria-label="Close"
              />
            </div>
            <div className="modal-body caregiverChatContet pb2">
              <div className="col-12">
                <textarea
                  rows={7}
                  className="form-control p-2"
                  name="comment"
                  placeholder="Type Message"
                  defaultValue={""}
                />
              </div>
            </div>

            <div className="modal-footer d-block bg-light pt-2 pb-2">
              <div className="flex justify-between items-center w-100">
                <div className="col-auto ps-0">
                  <div className="text-start flex gap-3">
                    {/* Secure Message radio */}
                    <div className="flex gap-2 items-center">
                      <label className="form-label mb-0 d-block">
                        Secure Message?
                      </label>
                      <div
                        className="btn-group btn-group-sm"
                        role="group"
                        aria-label="Basic radio toggle button group"
                      >
                        <input
                          type="radio"
                          className="btn-check mb-0"
                          name="chatSecureMessage1"
                          id="chatSecureMessageYes1"
                          autoComplete="on"
                          defaultChecked
                        />
                        <label
                          className="btn btn-outline-primary mb-0"
                          htmlFor="chatSecureMessageYes1"
                        >
                          Yes
                        </label>
                        <input
                          type="radio"
                          className="btn-check mb-0"
                          name="chatSecureMessage1"
                          id="chatSecureMessageNo1"
                          autoComplete="off"
                        />
                        <label
                          className="btn btn-outline-primary mb-0"
                          htmlFor="chatSecureMessageNo1"
                        >
                          No
                        </label>
                      </div>
                    </div>
                    {/* ✅ Include Link Option checkbox */}
                    <div className="flex gap-2 items-center">
                      <input
                        type="checkbox"
                        className="form-check-input m-0"
                        id="sendMailIncludeLink"
                        name="includeLink"
                      />
                      <label
                        htmlFor="sendMailIncludeLink"
                        className="form-label mb-0 flex items-center gap-2"
                      >
                        Include Link
                      </label>
                    </div>
                  </div>
                </div>

                <div className=" text-end">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm fs-13 px-3"
                  >
                    <i className="ri-send-plane-line me-2 align-middle" />
                    Send
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm fs-13 px-3 ms-1"
                    data-bs-dismiss="modal"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* text log modal*/}
      <div
        className="modal fade zoomIn"
        id="textlog"
        tabIndex={-1}
        aria-labelledby="sendMessage"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered w-600">
          <div className="modal-content border-0">
            <div className="modal-header p-2 bg-light">
              <h5 className="modal-title text-white">Text Logs</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="addFolderBtn-close"
                aria-label="Close"
              />
            </div>
            <div className="modal-body caregiverChatContet pb2">
              <div className="mb-3 border-bottom pb-2">
                <strong>Robert Brown (10010)</strong> — Code: 554422
                <div className="small text-muted">
                  Phone: 99784957620 | ZIP: 302033
                </div>
              </div>

              <div className="list-group">
                <div className="list-group-item">
                  <div className="d-flex justify-content-between">
                    <span>
                      <strong>Sent:</strong> 25 Sep 2025, 10:30 AM
                    </span>
                    <span className="badge bg-success pt-1">Delivered</span>
                  </div>
                  <div className="mt-1">
                    “Reminder: Your visit is scheduled for today at 2 PM.”
                  </div>
                </div>
                <div className="list-group-item">
                  <div className="d-flex justify-content-between">
                    <span>
                      <strong>Sent:</strong> 24 Sep 2025, 5:10 PM
                    </span>
                    <span className="badge bg-danger pt-1">Failed</span>
                  </div>
                  <div className="mt-1">
                    “Please confirm your availability for tomorrow.”
                  </div>
                </div>
                <div className="list-group-item">
                  <div className="d-flex justify-content-between">
                    <span>
                      <strong>Received:</strong> 24 Sep 2025, 5:15 PM
                    </span>
                    <span className="badge bg-info pt-1">Reply</span>
                  </div>
                  <div className="mt-1">“Yes, I’ll be available.”</div>
                </div>
              </div>
            </div>
            <div className="modal-footer d-block bg-light pt-2 pb-2">
              <div className="text-end">
                <button
                  type="button"
                  className="btn btn-danger btn-sm fs-13 px-3 ms-1"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* call log modal*/}
      <div
        className="modal fade zoomIn"
        id="calllog"
        tabIndex={-1}
        aria-labelledby="sendMessage"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered w-600">
          <div className="modal-content border-0">
            <div className="modal-header p-2 bg-light">
              <h5 className="modal-title text-white">Call Logs</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="addFolderBtn-close"
                aria-label="Close"
              />
            </div>
            <div className="modal-body caregiverChatContet pb2">
              <div className="mb-3 border-bottom pb-2">
                <strong>Robert Brown (10010)</strong> — Code: 554422
                <div className="small text-muted">
                  Phone: 99784957620 | ZIP: 302033
                </div>
              </div>
              <div className="list-group">
                <div className="list-group-item">
                  <div className="d-flex justify-content-between">
                    <span>
                      <strong>Outgoing:</strong> 25 Sep 2025, 11:00 AM
                    </span>
                    <span className="badge bg-success pt-1">Completed</span>
                  </div>
                  <div className="mt-1">Duration: 5m 23s</div>
                </div>
                <div className="list-group-item">
                  <div className="d-flex justify-content-between">
                    <span>
                      <strong>Incoming:</strong> 24 Sep 2025, 6:10 PM
                    </span>
                    <span className="badge bg-danger pt-1">Missed</span>
                  </div>
                  <div className="mt-1">Duration: 0s</div>
                </div>
                <div className="list-group-item">
                  <div className="d-flex justify-content-between">
                    <span>
                      <strong>Outgoing:</strong> 24 Sep 2025, 2:45 PM
                    </span>
                    <span className="badge bg-warning pt-1">Failed</span>
                  </div>
                  <div className="mt-1">Duration: 0s</div>
                </div>
              </div>
            </div>
            <div className="modal-footer d-block bg-light pt-2 pb-2">
              <div className="text-end">
                <button
                  type="button"
                  className="btn btn-danger btn-sm fs-13 px-3 ms-1"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
