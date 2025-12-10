
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Pagination from '../../Components/Pagination/Pagination';
import UseTitle from '../../../Utility/UseTitle/UseTitle';

export default function OnlineFormData() {

    const [currentRecords, setCurrentRecords] = useState([]);



    const formsData = [
        { name: "EVV Assentation", description: "Lorem ipsum dolor sit amet.", viewLink: "/admin/online-form-data-collector/view" },
        { name: "Address Change Form", description: "Lorem ipsum dolor sit amet.", viewLink: "/admin/online-form-data-collector/view" },
        { name: "Caregiver Confirmation Form", description: "Lorem ipsum dolor sit amet.", viewLink: "/admin/online-form-data-collector/view" },
        { name: "Caregiver Agreement Form", description: "Lorem ipsum dolor sit amet.", viewLink: "/admin/online-form-data-collector/view" },
        { name: "Medical Assessment Form", description: "Lorem ipsum dolor sit amet.", viewLink: "/admin/online-form-data-collector/view" },
        { name: "Incident Report Form", description: "Lorem ipsum dolor sit amet.", viewLink: "/admin/online-form-data-collector/view" },
        { name: "Training Completion Form", description: "Lorem ipsum dolor sit amet.", viewLink: "/admin/online-form-data-collector/view" },
        { name: "Shift Acknowledgment Form", description: "Lorem ipsum dolor sit amet.", viewLink: "/admin/online-form-data-collector/view" },
        { name: "Performance Evaluation", description: "Lorem ipsum dolor sit amet.", viewLink: "/admin/online-form-data-collector/view" },


    ];

    const questions = [
        {
            id: 1,
            question: "What is full name",
            answerType: "Textbox",
            disabled: true
        },
        {
            id: 2,
            question: "Enter Title",
            answerType: "Select Option",
            disabled: false
        }
    ];

    const caregivers = [
        { id: 1, label: "Caregiver Code", name: "caregiverCode" },
        { id: 2, label: "Caregiver Name", name: "caregiverName" },
        { id: 3, label: "Caregiver Phone", name: "caregiverPhone" }
    ];

    const caregiverLogs = [
        { id: 1, code: "25EDRA96Q839", name: "Michael", phone: "213-125-8590", sent: "Yes", sentAt: "11/11/2024 11:10 AM" },
        { id: 2, code: "52EDRA96Q859", name: "Robert", phone: "325-452-8590", sent: "Yes", sentAt: "11/11/2024 11:10 AM" },
        { id: 3, code: "25EDRA96Q839", name: "Michael", phone: "963-125-8590", sent: "Yes", sentAt: "11/11/2024 11:10 AM" }
    ];



    return (
        <>
<UseTitle formattedTitle="Online Form Data Collector" />
            <div className="main-content">
                <div className="page-content">
                    <div className="container-fluid">
                        <div className="card mt-3 mb-2">
                            <div className="card-body accordion  accordion-flush p-0 filter-block-list" id="accordionFlushExample">
                                <div className="accordion-item ">
                                    <div className="accordion-header " id="flush-heading1">
                                        <button className="accordion-button  collapsed pading-filter-heading border" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapse1" aria-expanded="false" aria-controls="flush-collapse1">
                                            <h5 className="mb-0">Filter</h5>
                                        </button>
                                    </div>
                                    <div id="flush-collapse1" className="accordion-collapse visible collapse" aria-labelledby="flush-heading2" data-bs-parent="#accordionFlushExample">
                                        <div className="accordion-body">
                                            <div className="row gy-2">
                                                <div className="col-xxl-3 col-md-6">
                                                    <div>
                                                        <label htmlFor="basiInput" className="form-label mb-0">Form Name</label>
                                                        <input type="text" className="form-control form-control-sm w-100 w-100" id="basiInput" />
                                                    </div>
                                                </div>
                                                <div className="col-xxl-4 col-md-6">
                                                    <div>
                                                        <label htmlFor="basiInput" className="form-label mb-0">Form Description</label>
                                                        <input type="text" className="form-control form-control-sm w-100 w-100" id="basiInput" />
                                                    </div>
                                                </div>
                                                <div className="col-xxl-2 col-md-6">
                                                    <div className="pt-lg-mn-18">
                                                        <button type="submit" className="btn btn-primary btn-primary-new btn-sm fs-13 me-3">Filter</button>
                                                        <button type="submit" className="btn btn-sm btn-danger btn-danger-new fs-13">Reset</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="row gy-0 mb-2">
                                <div className="col-xxl-12 col-md-12">
                                    <div className="text-end">
                                        <Link className="btn btn-success btn-success-new text-white ft-13 btn-padding" data-bs-toggle="modal" data-bs-target="#AddTemplates">
                                            <i className="ri-add-line" /> Add Form </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-12">
                            <div className="card mb-2">
                                <div className="card-body p-2">
                                    <div className="live-preview">
                                        <div className="table-responsive">
                                            <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                                                <thead className="table-light">
                                                    <tr>
                                                        <th className="text-start">Form Name</th>
                                                        <th className="text-start">Form Description</th>
                                                        <th className="w-195 text-center">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {currentRecords.map((form, index) => (
                                                        <tr key={index}>
                                                            <td className="text-start">{form.name}</td>
                                                            <td className="text-start">{form.description}</td>
                                                            <td className="sm-btn text-center">
                                                                <Link className="btn btn-info btn-info-new btn-sm me-1" to={form.viewLink}>
                                                                    <i className="ri-eye-line" data-tooltip="View" />
                                                                </Link>
                                                                <Link type="button" className="btn me-1 btn-warning btn-warning-new  btn-sm" data-bs-toggle="modal" data-bs-target="#sendFrom">
                                                                    <i  data-tooltip="Send" className="ri-send-plane-line label-icon align-middle"></i></Link>
                                                                <Link type="button" className="btn me-1 btn-primary btn-primary-new  btn-sm" data-bs-toggle="modal" data-bs-target="#logForm">
                                                                    <i  data-tooltip="Log" className="ri-login-box-line label-icon align-middle"></i></Link>
                                                                <Link type="button" className="btn me-1 btn7  btn-sm btn-log text-white"  data-tooltip="Download">
                                                                    <i className="ri-download-line label-icon align-middle"></i>
                                                                </Link>
                                                                <Link type="button" className="btn btn9 btn-sm btn-log text-white"  data-tooltip="Email">
                                                                    <i className="ri-mail-line label-icon align-middle"></i>
                                                                </Link>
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
                        <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start mb-4">
                            <div className="col-sm">
                                <div className="text-muted">
                                    Showing <span className="fw-semibold">3</span> of <span className="fw-semibold">25</span>
                                    Results
                                </div>
                            </div>
                            <Pagination data={formsData} recordsPerPage={5} setCurrentRecords={setCurrentRecords} />
                        </div>
                    </div>
                </div>
            </div>


            {/* model start  */}

            <div className="modal fade zoomIn chatbox-modal" id="AddTemplates" tabIndex={-1} aria-labelledby="createFolderModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content border-0">
                        <div className="modal-header p-2 bg-success-subtle brn-bg">
                            <h5 className="modal-title" id="#">Create Form</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" id="addFolderBtn-close" aria-label="Close" />
                        </div>
                        <div className="modal-body p-2">
                            <form className="profile-form">
                                <div className="card-body px-2 pt-2 pb-0">
                                    <div className="row">
                                        <div className="col-12 mb-2">
                                            <div className="compliance-content-block px-3 py-2 border">
                                                <div className="row">
                                                    <div className="col-12 mb-1">
                                                        <label className="form-label mb-0 text-dark ft-14 ">Form Title</label>
                                                        <input type="text" id="form-title" name="form-title" className="form-control form-control-sm w-100 w-100" placeholder="Enter Title" />
                                                    </div>
                                                    <div className="col-12 mb-1">
                                                        <label className="form-label mb-0 text-dark ft-14 ">Form Description</label>
                                                        <textarea type="text" id="form-desc" name="form-desc" className="form-control form-control-sm w-100 w-100" placeholder="Enter Description" defaultValue={""} />
                                                    </div>
                                                    <div className="col-12 mt-3 mb-3">
                                                        <div className="text-end">
                                                            <Link className="btn btn-success btn-success-new text-white ft-13 btn-padding" data-bs-toggle="modal" data-bs-target="#AddTemplates">
                                                                <i className="ri-add-line" /> Add Question </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="row">
                                                    <div className="col-12">
                                                        <div className="other-content-block bg-light">
                                                            <table className="table table-bordered w-100">
                                                                <thead>
                                                                    <tr>
                                                                        <th width="4%">#</th>
                                                                        <th width="54%">Question</th>
                                                                        <th width="30%">Answer Type</th>
                                                                        <th width="12%" className="text-center">Action</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {questions.map((question, index) => (
                                                                        <tr key={question.id}>
                                                                            <td>{index + 1}.</td>
                                                                            <td>
                                                                                <input
                                                                                    type="text"
                                                                                    className="form-control form-control-sm w-100 w-100"
                                                                                    placeholder={question.question}
                                                                                    disabled={question.disabled}
                                                                                />
                                                                            </td>
                                                                            <td>
                                                                                <div className="form-select-new">
                                                                                    <select
                                                                                        className="form-select form-select-sm"
                                                                                        aria-label="Default select example"
                                                                                        disabled={question.disabled}
                                                                                    >
                                                                                        <option selected>{question.answerType}</option>
                                                                                        <option value="Checkbox">Checkbox</option>
                                                                                        <option value="Number">Number</option>
                                                                                        <option value="Signature">Signature</option>
                                                                                        <option value="Radio">Radio</option>
                                                                                        <option value="Textbox">Textbox</option>
                                                                                    </select>
                                                                                </div>
                                                                            </td>
                                                                            <td className="text-center">
                                                                                <button
                                                                                    type="button"
                                                                                    className="btn btn-danger btn-danger-new btn-sm p-1"
                                                                                    
                                                                                    data-tooltip="Delete"
                                                                                    onClick={() => handleDelete(question.id)}
                                                                                >
                                                                                    <i className="ri-delete-bin-6-line label-icon align-middle fs-12" /> Delete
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
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div className="modal-footer m-0 bg-light py-2">
                            <button type="button" className="btn btn-danger btn-danger-new btn-padding me-2" data-bs-dismiss="modal">
                                Cancel</button>
                            <button type="submit" className="btn btn-success btn-success-new btn-padding" id="addNewFolder">Save</button>
                        </div>
                    </div>
                </div>
            </div>



            {/* model end  */}


            {/* model start  */}
            <div className="modal fade zoomIn chatbox-modal" id="sendFrom" tabIndex={-1} aria-labelledby="createFolderModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-md">
                    <div className="modal-content border-0">
                        <div className="modal-header p-2 bg-success-subtle brn-bg">
                            <h5 className="modal-title" id="#">Send</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" id="addFolderBtn-close" aria-label="Close" />
                        </div>
                        <div className="modal-body p-1">
                            <form className="profile-form">
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-12 mb-3">
                                            <div className="compliance-content-block px-3 pt-3">
                                                <div className="row">
                                                    {caregivers.map((field) => (
                                                        <div className="col-4 mb-1" key={field.id}>
                                                            <label className="form-label mb-0 text-dark ft-14">{field.label}</label>
                                                            <input type="text" name={field.name} className="form-control form-control-sm w-100 w-100" />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div className="modal-footer m-0 bg-light py-2">
                            <button type="button" className="btn btn-danger btn-danger-new btn-padding" data-bs-dismiss="modal">
                                Cancel</button>
                            <button type="submit" className="btn btn-success btn-success-new btn-padding" id="addNewFolder">Send</button>
                        </div>
                    </div>
                </div>
            </div>


            {/* model end  */}


            {/* model stqrt */}

            <div className="modal fade zoomIn chatbox-modal" id="logForm" tabIndex={-1} aria-labelledby="createFolderModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content border-0">
                        <div className="modal-header p-2 bg-success-subtle brn-bg">
                            <h5 className="modal-title fw-medium" id="#">Log</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" id="addFolderBtn-close" aria-label="Close" />
                        </div>
                        <div className="modal-body p-3">
                            <div className="table-responsive">
                                <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0">
                                    <thead className="table-light">
                                        <tr className="bg-green">
                                            <th width="15%" className="fw-medium">Caregiver Code</th>
                                            <th width="20%" className="fw-medium">Caregiver Name</th>
                                            <th width="30%" className="fw-medium">Caregiver Phone</th>
                                            <th width="15%" className="fw-medium">Sent</th>
                                            <th width="20%" className="fw-medium">Sent At</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {caregiverLogs.map((log) => (
                                            <tr key={log.id}>
                                                <td width="15%" className="px-2">{log.code}</td>
                                                <td width="20%" className="px-2">{log.name}</td>
                                                <td width="30%" className="px-2">{log.phone}</td>
                                                <td width="15%" className="align-middle">
                                                    <span className="badge text-dark bg-danger-subtle p-1">{log.sent}</span>
                                                </td>
                                                <td width="20%" className="align-middle">{log.sentAt}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div className="modal-footer m-0 bg-light">
                            <div className="row w-100 pt-2">
                                <div className="col-sm ps-0">
                                    <div className="text-muted">
                                        Showing <span className="fw-semibold">3</span> of <span className="fw-semibold">25</span>
                                        Results
                                    </div>
                                </div>
                                <Pagination data={formsData} recordsPerPage={3} setCurrentRecords={setCurrentRecords} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* model end  */}

        </>
    )
}
