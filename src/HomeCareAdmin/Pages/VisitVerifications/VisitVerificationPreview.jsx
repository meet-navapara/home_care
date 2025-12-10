import React, { useRef, useState } from "react";
import ReactSignatureCanvas from "react-signature-canvas";

export default function VisitVerificationPreview() {
    const visitData = [
        { visitDate: "11/1", startTime: "12:00 PM", endTime: "2:00 PM" },
        { visitDate: "11/2", startTime: "1:00 PM", endTime: "3:00 PM" },
        { visitDate: "11/3", startTime: "10:00 AM", endTime: "12:00 PM" },
        { visitDate: "11/4", startTime: "2:00 PM", endTime: "4:00 PM" },
    ];

    const sigPadRef = useRef(null);
    const [signature, setSignature] = useState(null);

    const clearSignature = () => {
        sigPadRef.current.clear();
        setSignature(null);
    };


    return (
        <div className="main-content mt-12">
            <div className="page-content">
                <div id="layout-wrapper">
                    <div className="container">
                        <div className="card card-bx mt-1 mb-3">
                            <div className="card-header px-3 bg-success">
                                <h4 className="title mb-0 text-white">Visit Verification View</h4>
                            </div>
                            <form className="profile-form">
                                <div className="card-body px-3 pt-1 pb-2">
                                    <div className="row mb-3 align-items-center">
                                        <div className="col-12">
                                            <table className="table table-bordered w-100">
                                                <tbody>
                                                    <tr>
                                                        <td width="40%">Caregiver Name</td>
                                                        <th width="60%">Michael</th>
                                                    </tr>
                                                    <tr>
                                                        <td width="40%">Patient Name</td>
                                                        <th width="60%">John</th>
                                                    </tr>
                                                    <tr>
                                                        <td width="40%">Patient Address</td>
                                                        <th width="60%">123 Main Street</th>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>

                                    <div className="table-responsive">
                                        <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 caregiver-smslog-height">
                                            <thead className="table-light">
                                                <tr className="bg-green">
                                                    <th width="15%" className="fw-medium">Visit Date</th>
                                                    <th width="20%" className="fw-medium">Scheduled Start Time</th>
                                                    <th width="20%" className="fw-medium">Scheduled End Time</th>
                                                    <th width="20%" className="fw-medium text-center">Confirmed</th>
                                                    <th width="25%" className="fw-medium text-center">Comments</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {visitData.map((visit, index) => (
                                                    <tr key={index}>
                                                        <td width="15%" className="px-2">{visit.visitDate}</td>
                                                        <td width="20%" className="px-2">{visit.startTime}</td>
                                                        <td width="20%" className="px-2">{visit.endTime}</td>
                                                        <td width="20%" className="align-middle text-center">
                                                            <input type="checkbox" />
                                                        </td>
                                                        <td width="25%">
                                                            <textarea className="form-control" rows={2} defaultValue={""} />
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>

                                    <div className="col-12 mt-4 mb-1">
                                        <div className="form-group text-center">
                                            <h4>Signature</h4>
                                            <label className="form-label">Name</label>
                                            <input
                                                type="text"
                                                name="form-title"
                                                className="form-control signature-name"
                                                placeholder="Enter your name"
                                            />
                                            <div className="text-center mt-2">
                                                <ReactSignatureCanvas
                                                    ref={sigPadRef}
                                                    penColor="black"
                                                    canvasProps={{
                                                        width: 820,
                                                        height: 200,
                                                        className: "signature-canvas border border-dark",
                                                    }}
                                                />
                                                <div className="clearfix mt-2">
                                                    <button
                                                        type="button"
                                                        className="btn btn-danger signature-btn me-2"
                                                        onClick={clearSignature}
                                                    >
                                                        Clear Signature
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="modal-footer m-0 bg-light py-2">
                                        <button type="button" className="btn btn-lg btn-danger btn-danger-new fs-14 btn-padding m-1">
                                            Cancel
                                        </button>
                                        <button type="submit" className="btn btn-lg btn-success btn-success-new fs-14 btn-padding m-1" id="addNewFolder">
                                            Save
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
