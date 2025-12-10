import React, { useState } from "react";

import cargiver from "../../../assets/images/cargiver-chat.png";
import Pagination from "../../Components/Pagination/Pagination";
import UseTitle from "../../../Utility/UseTitle/UseTitle";

export default function AiCallSentimentCalls() {
  const [currentRecords, setCurrentRecords] = useState([]);

  const callData = [
    {
      name: "John Smith",
      department: "Coordination",
      ext: 200,
      number: "718–888–8888",
      datetime: "12/19/2024 - 11:00 AM",
      duration: "20 min",
      rating: 4,
    },
    {
      name: "Robert Daniel",
      department: "HR",
      ext: 200,
      number: "718–888–8888",
      datetime: "12/19/2024 - 11:00 AM",
      duration: "20 min",
      rating: 3,
    },
    {
      name: "William Stanley",
      department: "NHTD",
      ext: 200,
      number: "718–888–8888",
      datetime: "12/19/2024 - 11:00 AM",
      duration: "20 min",
      rating: 5,
    },
  ];

  const filterFields = [
    { label: "Name", type: "text", id: "name" },
    { label: "Ext", type: "text", id: "inp-ext" },
    {
      label: "Date",
      type: "text",
      id: "daterange",
      defaultValue: "01/01/2024 - 03/15/2024",
    },
    { label: "Call Duration", type: "text", id: "call-duration" },
    { label: "From/ To Number", type: "number", id: "form-to-num" },
  ];

  const timeOptions = [
    "09:00 AM",
    "09:15 AM",
    "09:30 AM",
    "09:45 AM",
    "10:00 AM",
    "10:15 AM",
    "10:30 AM",
    "10:45 AM",
    "11:00 AM",
    "11:15 AM",
    "11:30 AM",
    "11:45 AM",
    "12:00 PM",
    "12:15 PM",
    "12:30 PM",
    "12:45 PM",
    "01:00 PM",
    "01:15 PM",
    "01:30 PM",
    "01:45 PM",
    "02:00 PM",
    "02:15 PM",
    "02:30 PM",
    "02:45 PM",
    "03:00 PM",
    "03:15 PM",
    "03:30 PM",
    "03:45 PM",
    "04:00 PM",
    "04:15 PM",
    "04:30 PM",
    "04:45 PM",
    "05:00 PM",
  ];

  return (
    <>
      <UseTitle formattedTitle="Calls | Ai Call Sentiment Analyzer" />

      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="card mb-2 mt-3">
              <div
                className="card-body accordion accordion-flush sm-pad p-0 filter-block-list"
                id="accordionFlushExample"
              >
                <div className="accordion-item">
                  <div className="accordion-header" id="flush-heading1">
                    <button
                      className="accordion-button collapsed p-2 pading-filter-heading border"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapse1"
                      aria-expanded="false"
                      aria-controls="flush-collapse1"
                    >
                      <h5 className="mb-0">Filter</h5>
                    </button>
                  </div>
                  <div
                    id="flush-collapse1"
                    className="accordion-collapse collapse visible"
                    aria-labelledby="flush-heading2"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div className="accordion-body">
                      <div className="row gy-1">
                        {filterFields.map(
                          ({ label, type, id, defaultValue }) => (
                            <div className="col-xl-2 col-sm-6 mb-1" key={id}>
                              <label className="mb-0" htmlFor={id}>
                                {label}
                              </label>
                              <input
                                type={type}
                                className="form-control form-control-sm w-100 w-100"
                                id={id}
                                placeholder=""
                                defaultValue={defaultValue || ""}
                              />
                            </div>
                          )
                        )}

                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-time">
                            Time
                          </label>
                          <select
                            className="form-select form-select-sm"
                            id="inp-time"
                          >
                            <option value="">--Select Time--</option>
                            {timeOptions.length > 0 &&
                              timeOptions.map((time, index) => (
                                <option key={index} value={time}>
                                  {time}
                                </option>
                              ))}
                          </select>
                        </div>

                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="category">
                            AI Analysis
                          </label>
                          <select className="form-select form-select-sm">
                            <option value="Positive">Positive</option>
                            <option value="Negative">Negative</option>
                          </select>
                        </div>

                        <div className="col-xl-auto col-sm-6">
                          <div className="mt-3">
                            <button
                              type="submit"
                              className="btn btn-primary btn-primary-new btn-sm fs-13"
                            >
                              Filter
                            </button>
                            <button
                              type="reset"
                              className="btn btn-sm fs-13 btn-danger btn-danger-new"
                            >
                              Reset
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* search filter end */}
            <div className="row">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body p-2">
                    <div className="table-responsive">
                      <table className="table table-tickets table-bordered table-responsive-sm table-sm mb-0 main-table">
                        <thead>
                          <tr className="bg-green">
                            <th>Name</th>
                            <th>Department</th>
                            <th className="text-center w-120">Ext</th>
                            <th>From/ To Number</th>
                            <th>Date/ Time</th>
                            <th>Call Duration</th>
                            <th className="text-center w-140">
                              Overall AI Rating
                            </th>
                            <th className="w-120 text-center width-action-block">
                              Commands
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentRecords.map((call, index) => (
                            <tr key={index}>
                              <td>{call.name}</td>
                              <td>{call.department}</td>
                              <td className="text-end pe-3">{call.ext}</td>
                              <td className="text-end pe-3">{call.number}</td>
                              <td>{call.datetime}</td>
                              <td>{call.duration}</td>
                              <td className="text-end pe-3">{call.rating}</td>
                              <td className="sm-btn text-end">
                                <button
                                  type="button"
                                  className="btn btn-warning btn-warning-new btn-sm me-1"
                                  data-bs-toggle="modal"
                                  data-bs-target="#transcription-callModal"
                                >
                                  <i
                                    className="ri-phone-line label-icon align-middle"
                                    
                                    data-tooltip="Transcription of call"
                                  />
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-primary btn-primary-new btn-sm"
                                  data-bs-toggle="modal"
                                  data-bs-target="#ai-analysisModal"
                                >
                                  <i
                                    className="ri-line-chart-line label-icon align-middle"
                                    
                                    data-tooltip="AI Analysis"
                                  />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start">
              <div className="col-sm">
                <div className="text-muted">
                  Showing <span className="fw-semibold">5</span> of{" "}
                  <span className="fw-semibold">25</span>
                  Results
                </div>
              </div>
              <Pagination
                data={callData}
                recordsPerPage={2}
                setCurrentRecords={setCurrentRecords}
              />
            </div>
            <br />
          </div>
        </div>
      </div>

      {/* model start  */}

      <div
        className="modal chatbox-modal fade zoomIn transcription-callModal"
        id="transcription-callModal"
        tabIndex={-1}
        aria-labelledby="transcription-callModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-success-subtle brn-bg">
              <h5 className="modal-title" id="transcription-callModalLabel">
                Transcription of the call{" "}
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="addFolderBtn-close"
                aria-label="Close"
              />
            </div>
            <div className="modal-body p-3">
              <div className="transcriptions-call-recording">
                <audio controls>
                  <source src="sample.mp3" type="audio/mpeg" />
                </audio>
              </div>
              <div className="transcriptions-call">
                <div className="transcriptions-call-itm transcription-sender">
                  <div className="call-time">00:01</div>
                  <div className="transcription-send">
                    <div className="person-info">
                      <span className="personImg">
                        <img src={cargiver} alt="true" />
                      </span>
                      <span className="personName fw-semibold fs-16">
                        James Smith
                      </span>
                    </div>
                    <div className="call-msg">
                      <p>
                        Lorem ipsum dolor sit amet voluptatem qui ipsa
                        laudantium nemo, maxime dignissimos deleniti facilis
                        illo!
                      </p>
                    </div>
                  </div>
                </div>
                <div className="transcriptions-call-itm transcription-reciever mt-2 ">
                  <div className="call-time">00:05</div>
                  <div className="transcription-reply">
                    <div className="person-info">
                      <span className="personImg">
                        <img src={cargiver} alt="true" />
                      </span>
                      <span className="personName fw-semibold fs-16">
                        Robert Daniel
                      </span>
                    </div>
                    <div className="call-msg">
                      <p>
                        Lorem ipsum dolor sit amet laudantium nemo, maximeamet
                        laudantium nemo, maxime dignissimos deleniti facilis
                        illo!
                      </p>
                    </div>
                  </div>
                </div>
                <div className="transcriptions-call-itm transcription-sender mt-2 ">
                  <div className="call-time">00:01</div>
                  <div className="transcription-send">
                    <div className="person-info">
                      <span className="personImg">
                        <img src={cargiver} alt="true" />
                      </span>
                      <span className="personName fw-semibold fs-16">
                        James Smith
                      </span>
                    </div>
                    <div className="call-msg">
                      <p>
                        Lorem ipsum dolor sit amet voluptatem qui ipsa
                        laudantium sit amet voluptatem qui ipsa laudantium nemo,
                        maxime dignissimos deleniti facilis illo!
                      </p>
                    </div>
                  </div>
                </div>
                <div className="transcriptions-call-itm transcription-reciever mt-2 ">
                  <div className="call-time">00:05</div>
                  <div className="transcription-reply">
                    <div className="person-info">
                      <span className="personImg">
                        <img src={cargiver} alt="true" />
                      </span>
                      <span className="personName fw-semibold fs-16">
                        Robert Daniel
                      </span>
                    </div>
                    <div className="call-msg">
                      <p>
                        Lorem ipsum dolor sit amet laudantium nemo, maxime
                        dignissimosdolor sit amet laudantium nemo, maxime
                        dignissimos deleniti facilis illo!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hstack gap-2 justify-content-end bg-light py-2 px-3">
              <button
                type="button"
                className="btn btn-danger btn-danger-new btn-padding"
                data-bs-dismiss="modal"
              >
                <i className="ri-close-line align-bottom" />
                Close
              </button>
              <button
                type="submit"
                className="btn btn-primary btn-primary-new btn-padding"
              >
                <i className="ri-download-line" /> Download
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* model end  */}

      {/* model start  */}

      <div
        className="modal fade zoomIn ai-analysisModal"
        id="ai-analysisModal"
        tabIndex={-1}
        aria-labelledby="ai-analysisModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-success-subtle brn-bg">
              <h5 className="modal-title" id="ai-analysisModalLabel">
                AI Analysis of Call
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="addFolderBtn-close"
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              <h3 className="fs-16 border-bottom pb-2">
                Overall Analysis :{" "}
                <span className="badge text-bg-secondary ms-2">4</span>{" "}
              </h3>
              <ul className="ps-0 mb-0">
                <li className="row py-2">
                  <label className="form-label mb-0 custom-label col-3 text-dark">
                    Clarity and Tone:
                  </label>
                  <p className="mb-0 col-9"> kjehfr jwehkfj</p>
                </li>
                <li className="row bg-light py-2">
                  <label className="form-label mb-0 custom-label col-3 text-dark">
                    Listening Skills:
                  </label>
                  <p className="mb-0 col-9"> ejhwjehrkj</p>
                </li>
                <li className="row py-2">
                  <label className="form-label mb-0 custom-label col-3 text-dark">
                    Language Barriers:
                  </label>
                  <p className="mb-0 col-9"> lewkjrlkwejrk</p>
                </li>
                <li className="row bg-light py-2">
                  <label className="form-label mb-0 custom-label col-3 text-dark">
                    Response Time:
                  </label>
                  <p className="mb-0 col-9"> lewkjrlkwejrk</p>
                </li>
                <li className="row py-2">
                  <label className="form-label mb-0 custom-label col-3 text-dark">
                    Resolution Effectiveness:
                  </label>
                  <p className="mb-0 col-9">welkrhlkwejrlkw</p>
                </li>
                <li className="row bg-light py-2">
                  <label className="form-label mb-0 custom-label col-3 text-dark">
                    Follow-up Action:
                  </label>
                  <p className="mb-0 col-9"> welkrhlkwejrlkw</p>
                </li>
                <li className="row py-2">
                  <label className="form-label mb-0 custom-label col-3 text-dark">
                    Empathy Level:
                  </label>
                  <p className="mb-0 col-9"> wlkeklwejrk</p>
                </li>
                <li className="row bg-light py-2">
                  <label className="form-label mb-0 custom-label col-3 text-dark">
                    Conflict Management:
                  </label>
                  <p className="mb-0 col-9"> welkrlkwejrl</p>
                </li>
                <li className="row py-2">
                  <label className="form-label mb-0 custom-label col-3 text-dark">
                    Problem-Solving Skills:
                  </label>
                  <p className="mb-0 col-9">wekjhrlkwejrlkw</p>
                </li>
                <li className="row bg-light py-2">
                  <label className="form-label mb-0 custom-label col-3 text-dark">
                    Outcome:
                  </label>
                  <p className="mb-0 col-9"> wejrlkwejrlkw</p>
                </li>
              </ul>
            </div>
            <div className="hstack gap-2 justify-content-end bg-light py-2 px-3">
              <button
                type="button"
                className="btn btn-danger btn-danger-new btn-padding"
                data-bs-dismiss="modal"
              >
                <i className="ri-close-line align-bottom" />
                Close
              </button>
              <button
                type="submit"
                className="btn btn-primary btn-primary-new btn-padding"
              >
                <i className="ri-download-line" /> Download
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* model end  */}
    </>
  );
}
