import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import {
  TimesheetAddNotes,
  TimesheetDeleteNotes,
} from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import Loader from "../../../../Utility/Loader/Loader";
import bootstrapBundleMin from "bootstrap/dist/js/bootstrap.bundle.min";

// ✅ Validation Schema
const schema = yup.object().shape({
  Notes: yup.string().trim().required("Notes is required"),
});

export default function AddTimesheetNoteModal({
  timesheetListFunc,
  sendData,
  filters,
}) {
  const dispatch = useDispatch();

  const btnLoader = useSelector(
    (state) => state?.apiStatus?.loading?.[`note-btn-${sendData?.UniqueCode}`]
  );
  const loading = useSelector(
    (state) =>
      state?.timesheet?.loading?.TimesheetGetNotes ||
      state?.timesheet?.loading?.GetNoteTemplates
  );
  const apiErrors = useSelector((state) => state?.apiStatus?.error);
  const notes = useSelector((state) => state?.timesheet?.getNotes);
  const TemplateNotes = useSelector((state) =>
    state?.timesheet?.note_templates?.data?.filter((t) => t.StatusFlag == true)
  );
  const btnLoader2 = useSelector(
    (state) => state?.apiStatus?.loading?.[`delete-note-btn-${notes?.Id}`]
  );

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
    setError,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      Notes: notes?.Notes || "",
      TemplateId: notes?.TemplateId || "",
    },
  });

  useEffect(() => {
    reset({
      Notes: notes?.Notes || "",
      TemplateId: notes?.TemplateId || "",
    });
  }, [notes]);

  const selectedTemplateId = watch("TemplateId");

  // Track last selected template
  const [lastSelectedTemplateId, setLastSelectedTemplateId] =
    React.useState(null);

  useEffect(() => {
    if (
      selectedTemplateId &&
      selectedTemplateId !== lastSelectedTemplateId // ✅ only when a new template is selected
    ) {
      const selectedTemplate = TemplateNotes?.find(
        (t) => t.Id === selectedTemplateId
      );

      if (selectedTemplate?.TemplateContent) {
        setValue("Notes", selectedTemplate.TemplateContent); // ✅ overwrite only when template changes
        setLastSelectedTemplateId(selectedTemplateId); // update last selected
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTemplateId, TemplateNotes]);

  // ✅ Add Note API Call
  const onClick = async (data) => {
    const payload = {
      VisitId: sendData?.UniqueCode,
      Notes: data?.Notes,
      TemplateId: data?.TemplateId,
    };

    try {
      await dispatch(
        TimesheetAddNotes({
          data: payload,
          buttonKey: `note-btn-${sendData?.UniqueCode}`,
        })
      )
        .unwrap()
        .then(() => {
          document.getElementById("add-timesheet-note-modal-close").click();
          // timesheetListFunc(filters || "");
          reset();
        });
    } catch (err) {
      if (apiErrors?.Notes) {
        setError("Notes", {
          type: "manual",
          message: apiErrors?.Notes,
        });
      }
    }
  };

  // ✅ Delete Note API Call
  const deleteNote = async () => {
    await dispatch(
      TimesheetDeleteNotes({
        id: notes?.Id,
        buttonKey: `delete-note-btn-${notes?.Id}`,
      })
    )
      .unwrap()
      .then(() => {
        // Close current modals
        document.getElementById("delete-note-confirm-close2").click();
        // document.getElementById("add-timesheet-note-modal-close").click();

        // timesheetListFunc(filters || "");
        reset();
      });
  };

  return (
    <>
      {/* ✅ Main Add Note Modal */}
      <div
        className="modal fade zoomIn chatbox-modal"
        id="add-timesheet-note-modal"
        tabIndex={-1}
        aria-hidden="true"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-info-subtle">
              <h5 className="modal-title">Add Note</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                disabled={btnLoader}
                id="add-timesheet-note-modal-close"
                aria-label="Close"
                onClick={() => reset()}
              />
            </div>

            {loading ? (
              <div className="relative h-[300px]">
                <Loader className="mt-5" />
              </div>
            ) : (
              <div>
                <div className="modal-body p-3">
                  {/* Template Dropdown */}
                  <div className="mb-2 form-select-new">
                    <label className="mb-0">Select Template</label>
                    <select className="form-select" {...register("TemplateId")}>
                      <option value="">Select Template</option>
                      {TemplateNotes?.map((item) => (
                        <option key={item.Id} value={item.Id}>
                          {item.TemplateTitle}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Notes Field */}
                  <div className="mb-3">
                    <label htmlFor="notes" className="form-label">
                      Notes <span className="text-danger">*</span>
                    </label>
                    <textarea
                      id="notes"
                      className={`form-control h-[150px] ${
                        errors?.Notes ? "is-invalid" : ""
                      }`}
                      placeholder="Enter notes"
                      rows={1}
                      {...register("Notes")}
                    />
                    {(errors?.Notes || apiErrors?.Notes) && (
                      <div className="invalid-feedback d-block">
                        {errors?.Notes?.message || apiErrors?.Notes}
                      </div>
                    )}
                  </div>
                </div>

                <div className="modal-footer m-0 bg-light">
                  <div className="hstack gap-2 justify-content-end mt-3">
                    {/* Delete Button */}
                    {notes?.Id && (
                      <button
                        type="button"
                        className="btn btn-danger btn-padding flex items-center gap-1"
                        data-bs-toggle="modal"
                        data-bs-target="#delete-note-confirm"
                        disabled={btnLoader}
                      >
                        <i className="ri-delete-bin-line"></i>
                        Delete Note
                      </button>
                    )}

                    {/* Cancel Button */}
                    <button
                      type="button"
                      className="btn btn-danger btn-danger-new btn-padding flex items-center gap-1"
                      data-bs-dismiss="modal"
                      disabled={btnLoader}
                      onClick={() => reset()}
                    >
                      <i className="ri-close-line"></i>
                      Cancel
                    </button>

                    {/* Save Button */}
                    <button
                      type="submit"
                      className="btn btn-primary btn-padding flex items-center gap-1"
                      disabled={btnLoader}
                      onClick={handleSubmit(onClick)}
                    >
                      {btnLoader ? (
                        <div className="flex items-center gap-2">
                          <div
                            className="spinner-border h-[15px] w-[15px] text-light"
                            role="status"
                          >
                            <span className="sr-only">Loading...</span>
                          </div>
                          Saving...
                        </div>
                      ) : (
                        <>
                          <i className="ri-draft-line"></i>
                          Save Note
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ✅ Confirmation Modal */}
      <div
        className="modal fade"
        id="delete-note-confirm"
        tabIndex={-1}
        aria-labelledby="deleteNoteConfirmLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-success-subtle brn-bg">
              <h5 className="modal-title" id="deleteNoteConfirmLabel">
                Confirm Delete
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
                aria-label="Close"
                id="delete-note-confirm-close"
                disabled={btnLoader2}
                onClick={() => {
                  reset();

                  // ✅ Reopen Approve/Reject modal when cancel clicked
                  const approveModal = document.getElementById(
                    "add-timesheet-note-modal"
                  );
                  if (approveModal) {
                    const modal = new bootstrapBundleMin.Modal(approveModal);
                    modal.show();
                  }
                }}
              ></button>
              <button
                className="btn hidden"
                id="delete-note-confirm-close2"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body text-center">
              <h1 className="text-center text-[20px]  my-5">
                Are you sure you want to delete this note?
              </h1>
            </div>
            <div className="modal-footer   m-0 bg-light justify-content-end">
              <div className="hstack gap-2 justify-content-end mt-3">
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new btn-padding flex items-center"
                  data-bs-dismiss="modal"
                  disabled={btnLoader2}
                  onClick={() => {
                    reset();

                    // ✅ Reopen Approve/Reject modal when cancel clicked
                    const approveModal = document.getElementById(
                      "add-timesheet-note-modal"
                    );
                    if (approveModal) {
                      const modal = new bootstrapBundleMin.Modal(approveModal);
                      modal.show();
                    }
                  }}
                >
                  <i className="ri-close-line "></i>
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-danger  btn-padding flex items-center"
                  onClick={deleteNote}
                  disabled={btnLoader2}
                >
                  {btnLoader2 && (
                    <div
                      className="spinner-border h-[15px] w-[15px] text-light me-1"
                      role="status"
                    >
                      <span className="sr-only">Loading...</span>
                    </div>
                  )}{" "}
                  Yes, Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
