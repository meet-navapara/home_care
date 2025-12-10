import React from "react";
import Filters from "./Filters";
import { Link } from "react-router-dom";

export default function InterestedCaregivers() {
  const data = [
    {
      "User": "John Smith",
      "Blast Name": "Visit Change",
      "Blast Message": "Lorem, ipsum dolor sit amet consectetur adipisicing elit.",
      "Time": "10:00 AM",
      "Number of Caregivers": "10",
    },
    {
      "User": "Emily Davis",
      "Blast Name": "Shift Reminder",
      "Blast Message": "Reminder: Your assigned shift starts at 2 PM today.",
      "Time": "09:45 AM",
      "Number of Caregivers": "8"
    },
    {
      "User": "Michael Johnson",
      "Blast Name": "New Policy Update",
      "Blast Message": "Please review the updated caregiver policy in your dashboard.",
      "Time": "11:30 AM",
      "Number of Caregivers": "15"
    },
    {
      "User": "Sophia Williams",
      "Blast Name": "Training Session",
      "Blast Message": "Mandatory caregiver training scheduled for Monday at 3 PM.",
      "Time": "02:15 PM",
      "Number of Caregivers": "12"
    },
    {
      "User": "David Brown",
      "Blast Name": "Client Feedback",
      "Blast Message": "Please submit your feedback reports by end of day.",
      "Time": "04:50 PM",
      "Number of Caregivers": "7"
    }

    
  ];

  return (
    
      
        <div>
          <div className="row justify-content-between">
            <div className="col-auto">
              <h3 className="text-[1.2671875rem] text-[#495057] font-[500] mb-0">
               Log
              </h3>
            </div>
          </div>
          <Filters />

          <div className="row mt-3">
            <div className="col live-preview">
              <div className="card">
                <div className="card-body">
            <div className="table-responsive">
                <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                  {" "}
                  <thead className="table-light">
                    <tr>
                      <th>User</th>
                      <th>Blast Name</th>
                      <th>Blast Message</th>
                      <th>Time</th>
                      <th>Number of Caregivers</th>
                      {/* <th>Action</th> */}
                    </tr>
                  </thead>
                  <tbody className="bg-white">
                    {data.map((item, index) => (
                      <tr key={index}>
                        <td className="">{item["User"]}</td>
                        <td className="">{item["Blast Name"]}</td>
                        <td className="">{item["Blast Message"]}</td>
                        <td className="">{item["Time"]}</td>
                        <td className="text-info fw-semibold cursor-pointer">
                          <span data-bs-toggle="modal" data-bs-target="#sendMessageList">
                            {item["Number of Caregivers"]}</span>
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

          {/* text log modal*/}
          <div
            className="modal fade zoomIn"
            id="sendMessageList"
            tabIndex={-1}
            aria-labelledby="sendMessage"
            aria-hidden="true"
          >
    <div className="modal-dialog modal-dialog-centered modal-xl">
       <div className="modal-content border-0">
        <div className="modal-header p-2 bg-light">
        <h5 className="modal-title text-white">Log Details</h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
          id="addFolderBtn-close"
          aria-label="Close"
        />
      </div>
      <div className="modal-body caregiverChatContet pb2">
        <div className="table-responsive">
          <table className="table table-bordered align-middle mb-0">
            <thead>
              <tr>
                <th >Name</th>
                <th>Caregiver Code</th>
                <th>Message</th>
                <th>Response</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
           <tbody>
  <tr>
    <td>Emma Johnson</td>
    <td>CG-201</td>
    <td>Reviewing updated documentation for client feedback.</td>
    <td>Pending</td>
    <td className="text-center">
      <button
        type="button"
        className="btn btn-success btn-sm fs-13 px-3 me-1"
      >
        <i className="ri-share-forward-fill label-icon align-middle"></i>
      </button>
      <button
        type="button"
        className="btn btn-danger btn-sm fs-13 px-3"
      >
        <i className="ri-delete-bin-fill label-icon align-middle"></i>
      </button>
    </td>
  </tr>
  <tr>
    <td>Liam Martinez</td>
    <td>CG-202</td>
    <td>Testing system performance and collecting reports.</td>
    <td>In progress</td>
    <td className="text-center">
      <button
        type="button"
        className="btn btn-success btn-sm fs-13 px-3 me-1"
      >
        <i className="ri-share-forward-fill label-icon align-middle"></i>
      </button>
      <button
        type="button"
        className="btn btn-danger btn-sm fs-13 px-3"
      >
        <i className="ri-delete-bin-fill label-icon align-middle"></i>
      </button>
    </td>
  </tr>
  <tr>
    <td>Olivia Davis</td>
    <td>CG-203</td>
    <td>Coordinating with the QA team for validation results.</td>
    <td>Completed</td>
    <td className="text-center">
      <button
        type="button"
        className="btn btn-success btn-sm fs-13 px-3 me-1"
      >
        <i className="ri-share-forward-fill label-icon align-middle"></i>
      </button>
      <button
        type="button"
        className="btn btn-danger btn-sm fs-13 px-3"
      >
        <i className="ri-delete-bin-fill label-icon align-middle"></i>
      </button>
    </td>
  </tr>
  <tr>
    <td>Noah Wilson</td>
    <td>CG-204</td>
    <td>Prepared and submitted client response summary.</td>
    <td>Awaiting review</td>
    <td className="text-center">
      <button
        type="button"
        className="btn btn-success btn-sm fs-13 px-3 me-1"
      >
        <i className="ri-share-forward-fill label-icon align-middle"></i>
      </button>
      <button
        type="button"
        className="btn btn-danger btn-sm fs-13 px-3"
      >
        <i className="ri-delete-bin-fill label-icon align-middle"></i>
      </button>
    </td>
  </tr>
</tbody>

          </table>
        </div>
      </div>
    </div>
  </div>
</div>


        </div>
      
    
  );
}
