import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import UseTitle from "../../../Utility/UseTitle/UseTitle";
import { useDispatch, useSelector } from "react-redux";
import { SetUpAddFormBuilder } from "../../../Redux/Thunks/Admin/SetUpThunks";
import { Spinner } from "react-bootstrap";
import FormBuilder from "../../../FormBuilder/FormBuilder";

export default function AddForm() {
  const previewModalRef = useRef(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [previewMode, setPreviewMode] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [formData, setFormData] = useState([]);
  const [formName, setFormName] = useState("My Custom Form");
  const [formDesc, setFormDesc] = useState("");
  const [activeTab, setActiveTab] = useState("builder");
  const [fields, setFields] = useState([]);
  const [validateOnSubmit, setValidateOnSubmit] = useState(0);
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading?.addFormBuilder
  );

  const handleFormSubmit = (data) => {
    console.log(fields);
    // const updatedData = { ...data, Json: JSON.stringify(fields) };
    // console.log(updatedData);
    // dispatch(
    //   SetUpAddFormBuilder({ data: updatedData, buttonKey: "addFormBuilder" })
    // )
    //   .unwrap()
    //   .then(() => {
        // navigate("/admin/setup");
        localStorage.setItem("formFields", JSON.stringify(fields));
      // });
  };

  return (
    <div className="main-content">
      <UseTitle formattedTitle="Add Form | Setup" />
      <div className="page-content pb-[35px]">
        <div className="container-fluid">
          <div className="row mt-2">
            <div className="col-auto ms-auto">
              <Link
                className="ft-13 btn btn-danger btn-danger-new btn-padding"
                to="/admin/setup"
              >
                <i className="ri-arrow-left-line me-1" /> Back to Setup
              </Link>
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-xl-12">
              <div className="card z-auto card-bx m-b30">
                <div className="card-header px-3 py-2 bg-success">
                  <h4 className="title mb-0 text-white">Create Form</h4>
                </div>

                <div className="card-body px-3 pt-3 pb-2">
                  <div className="row">
                    <div className="col-12 mb-2">
                      <label className="form-label mb-0 text-dark">Title</label>
                      <input
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="form-control form-control-sm w-100"
                        type="text"
                      />
                    </div>
                    <div className="col-sm-12 mb-2">
                      <label className="form-label mb-0 text-dark">
                        Description
                      </label>
                      <textarea
                        rows={5}
                        value={formDesc}
                        onChange={(e) => setFormDesc(e.target.value)}
                        className="form-control p-2"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end mb-4">
                    <div className="glass-effect flex gap-2 p-1">
                      <button
                        type="button"
                        className={`btn ft-13 !bg-[#181e46] text-white rounded-md transition-all duration-200 px-4 py-2 `}
                        data-bs-toggle="modal"
                        data-bs-target="#previewModal"
                      >
                        <i className={`ri-eye-line  me-1`} />
                        Preview
                      </button>
                      <button
                        className="btn btn-success inline-flex gap-1 items-center text-white ft-13 px-4 py-2"
                        type="button"
                        onClick={() => handleFormSubmit({ formName, formDesc })}
                        disabled={btnLoader || fields.length === 0}
                      >
                        {btnLoader ? (
                          <Spinner size="sm" />
                        ) : (
                          <i className="ri-save-line" />
                        )}{" "}
                        Save
                      </button>
                    </div>
                  </div>

                  <FormBuilder
                    formName={formName}
                    activeTab={activeTab}
                    setFormData={setFormData}
                    formData={formData}
                    formDesc={formDesc}
                    setValidateOnSubmit={setValidateOnSubmit}
                    validateOnSubmit={validateOnSubmit}
                    setFields={setFields}
                    fields={fields}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
