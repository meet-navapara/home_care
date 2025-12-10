import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import DatePicker from "../../../Utility/DatePicker/DatePicker";

export default function SetupScriptModal() {
  // -------------------
  // Define validation schema using Yup
  // -------------------
  const validationSchema = Yup.object().shape({
    scriptTitle: Yup.string()
      .required("Script Title is required")
      .max(100, "Title cannot exceed 100 characters"),
    scriptContent: Yup.string()
      .required("Script Content is required")
      .max(1000, "Content cannot exceed 1000 characters"),
    callSchedule: Yup.date().required("Call Schedule is required"),
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    mode: "onBlur", // validate on blur
  });

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };

  // Watch datepicker value for controlled component
  const callScheduleValue = watch("callSchedule");

  return (
    <div
      className="offcanvas offcanvas-end"
      tabIndex={-1}
      id="setupScriptModal"
      aria-labelledby="setupScriptModalLabel"
      data-bs-backdrop="static"
    >
      <div className="offcanvas-header py-2 bg-[#9c1510] call-view-title">
        <h5 className="offcanvas-title text-white" id="setupScriptModalLabel">
          Setup
        </h5>
        <button
          type="button"
          className="btn-close opacity-100 invert btn-close-view-call"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        />
      </div>

      <div className="offcanvas-body">
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div
            className="accordion accordion-flush accordionSettings"
            id="accordionFlushExample"
          >
            {/* Accordion Item 1 */}
            <div className="accordion-item shadow-lg">
              <h2 className="accordion-header" id="headingOne">
                <button
                  className="accordion-button py-3"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#flush-collapseOne"
                  aria-expanded="true"
                  aria-controls="flush-collapseOne"
                >
                  AI Agent Script
                </button>
              </h2>
              <div
                id="flush-collapseOne"
                className="accordion-collapse show collapse visible"
                aria-labelledby="headingOne"
              >
                <div className="accordion-body">
                  <div className="row gap-y-3">
                    <div className="col-12 gap-2">
                      <label className="form-label">
                        Script Title <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className={`form-control form-control-sm ${
                          errors.scriptTitle ? "is-invalid" : ""
                        }`}
                        {...register("scriptTitle")}
                      />
                      {errors.scriptTitle && (
                        <div className="invalid-feedback">
                          {errors.scriptTitle.message}
                        </div>
                      )}
                    </div>

                    <div className="col-12 gap-2">
                      <label className="form-label">
                        Script Content <span className="text-danger">*</span>
                      </label>
                      <textarea
                        rows={4}
                        className={`form-control form-control-sm ${
                          errors.scriptContent ? "is-invalid" : ""
                        }`}
                        {...register("scriptContent")}
                      />
                      {errors.scriptContent && (
                        <div className="invalid-feedback">
                          {errors.scriptContent.message}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Accordion Item 2 */}
            <div className="accordion-item mt-3 shadow-lg">
              <h2 className="accordion-header" id="headingTwo">
                <button
                  className="accordion-button py-3"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#flush-collapseTwo"
                  aria-expanded="true"
                  aria-controls="flush-collapseTwo"
                >
                  Call Schedule
                </button>
              </h2>
              <div
                id="flush-collapseTwo"
                className="accordion-collapse collapse show  visible"
                aria-labelledby="headingTwo"
              >
                <div className="accordion-body">
                  <div className="row gap-y-3">
                    <div className="col-12 gap-2">
                      <label className="form-label">
                        Select Date & Time{" "}
                        <span className="text-danger">*</span>
                      </label>
                      <DatePicker
                        mode="datetime"
                        value={callScheduleValue || ""}
                        onChange={(val) => setValue("callSchedule", val)}
                        className={`form-control ${
                          errors.callSchedule ? "is-invalid" : ""
                        }`}
                      />
                      {errors.callSchedule && (
                        <div className="invalid-feedback">
                          {errors.callSchedule.message}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Accordion Item 3 */}
             <div className="accordion-item mt-3 shadow-lg">
              <h2 className="accordion-header" id="headingthree">
                <button
                  className="accordion-button py-3"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#flush-collapseThree"
                  aria-expanded="true"
                  aria-controls="flush-collapseThree"
                >
                  Should it call people one at a time or all at once?
                </button>
              </h2>
              <div
                id="flush-collapseThree"
                className="accordion-collapse collapse show  visible"
                aria-labelledby="headingthree"
              >
                <div className="accordion-body">
                  <div className="row gap-y-3">
                    <div className="col-12 gap-2">
                        <div className="flex items-center gap-6">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input type="radio" name="callMode" value="one" className="text-blue-600 focus:ring-blue-500" />
                              <span>One at a time</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input type="radio" name="callMode" value="all" className="text-blue-600 focus:ring-blue-500" />
                              <span>All at once</span>
                            </label>
                        </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Prompt Directives */}
            <div className="mt-3">
              <label htmlFor="prompt" className="block mb-2 font-medium">Prompt Directives</label>
               <textarea
                  id="prompt"
                  value={prompt}
                  placeholder="Your prompt directives"
                  className="w-full h-25 border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
                ></textarea>
            </div>
          </div>
          <button type="submit" className="btn float-end btn-success mt-3">
            Update
          </button>
        </form>
      </div>
    </div>
  );
}
