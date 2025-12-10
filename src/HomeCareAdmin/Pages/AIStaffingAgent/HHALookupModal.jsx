import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { HhaLookup } from "../../../Redux/Thunks/Admin/AIStaffingAgentThunk";
import { DateTimeFromISOString } from "../../../Utility/DateTimeFromISOString/DateTimeFromISOString";
import NoDataFound from "../../../Utility/NoDataFound/NoDataFound";
import { DateFromISOString } from "../../../Utility/DateTimeFromISOString/DateFromISOString";

export default function HHALookupModal() {
  const dispatch = useDispatch();
  const [selectedType, setSelectedType] = useState("caregiver");
  const [codeValue, setCodeValue] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [errors, setErrors] = useState({ type: null, code: null });

  const HhaLookupResponse = useSelector(
    (state) => state?.ai_staffing_agent?.Hha_Lookup
  );
  const HhaLookupLoading = useSelector(
    (state) => state?.ai_staffing_agent?.loading?.HhaLookup || false
  );

  const firstRecord = HhaLookupResponse || null;

  const validateFields = () => {
    const next = { type: null, code: null };
    if (!selectedType) next.type = "Type is required.";
    if (!(codeValue ?? "").trim())
      next.code =
        selectedType === "patient"
          ? "Admission ID is required."
          : "Caregiver Code is required.";
    setErrors(next);
    return !next.type && !next.code;
  };

  const handleSearch = async (e) => {
    e?.preventDefault?.();
    setHasSearched(false);
    setErrors({ type: null, code: null });
    if (!validateFields()) return;
    setHasSearched(true);
    const params = {
      Type: selectedType,
      Code: (codeValue ?? "").trim(),
    };
    try {
      await dispatch(HhaLookup(params)).unwrap();
    } catch (err) {}
  };

  useEffect(() => {
    setCodeValue("");
    setHasSearched(false);
    setErrors({ type: null, code: null });
    const modalEl = document.getElementById("hhaLookupModal");
    if (!modalEl) return;
    const handler = () => {
      setErrors({ type: null, code: null });
      setCodeValue("");
      setHasSearched(false);
    };
    modalEl.addEventListener("hidden.bs.modal", handler);
    return () => {
      modalEl.removeEventListener("hidden.bs.modal", handler);
    };
  }, [selectedType]);

  return (
    <div
      className="modal fade"
      id="hhaLookupModal"
      tabIndex={-1}
      aria-labelledby="hhaLookupModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header py-2">
            <h5 className="modal-title" id="hhaLookupModalLabel">
              HHA Lookup
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="modal-body pb-1">
            <form className="row g-3 mb-3" onSubmit={handleSearch} noValidate>
              <div className="col-md-3">
                <label className="mb-0">Select Type</label>
                <select
                  className={`form-select form-select-sm ${
                    errors.type ? "is-invalid" : ""
                  }`}
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  <option value="">Select</option>
                  <option value="caregiver">Caregiver</option>
                  <option value="patient">Patient</option>
                </select>
                {errors.type && (
                  <div className="invalid-feedback d-block">{errors.type}</div>
                )}
              </div>
              <div className="col-md-3">
                <label className="form-label mb-0">
                  {selectedType === "patient"
                    ? "Admission ID"
                    : "Caregiver Code"}
                </label>
                <input
                  type="text"
                  pattern="\d*"
                  maxLength={10}
                  className={`form-control form-control-sm ${
                    errors.code ? "is-invalid" : ""
                  }`}
                  placeholder={
                    selectedType === "patient"
                      ? "Enter Admission ID"
                      : "Enter Caregiver Code"
                  }
                  value={codeValue?.replace(/\D/g, "")}
                  onChange={(e) => setCodeValue(e.target.value)}
                />
                {errors.code && (
                  <div className="invalid-feedback d-block">{errors.code}</div>
                )}
              </div>
              <div className="col-2 pt-[20px]">
                <button
                  type="submit"
                  className="btn btn-primary btn-sm"
                  disabled={HhaLookupLoading}
                >
                  Search
                </button>
              </div>
            </form>
            {HhaLookupLoading && hasSearched && (
              <div className="py-6 flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-gray-200 border-t-gray-600 rounded-full animate-spin" />
              </div>
            )}
            {/* Caregiver Information Display */}
            {!HhaLookupLoading &&
              hasSearched &&
              firstRecord &&
              selectedType === "caregiver" && (
                <div>
                  <h6 className="py-3 px-3 mt-3 mb-4 text-[20px] text-[#405189] caregiverheading">
                    Caregiver Information
                  </h6>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <strong>Code:</strong> {firstRecord.Code ?? "-"}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>Name:</strong> {firstRecord.FullName ?? "-"}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>Phone:</strong>{" "}
                      {firstRecord.Phone ?? firstRecord.Number ?? "-"}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>Gender:</strong> {firstRecord.Gender ?? "-"}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>Email:</strong> {firstRecord.Email ?? "-"}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>Zip:</strong>{" "}
                      {firstRecord.ZipCode ?? firstRecord.Zip ?? "-"}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>Language:</strong> {firstRecord.Language ?? "-"}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>Hire Date:</strong>{" "}
                      {firstRecord.HireDate
                        ? DateFromISOString(firstRecord.HireDate)
                        : "-"}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>Rehire Date:</strong>{" "}
                      {firstRecord.RehireDate
                        ? DateFromISOString(firstRecord.RehireDate)
                        : "-"}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>SSN:</strong>{" "}
                      {firstRecord.SSN ? firstRecord.SSN : "-"}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>Address:</strong> {firstRecord.Address ?? "-"}
                    </div>
                  </div>
                </div>
              )}
            {/* Patient Information Display */}
            {!HhaLookupLoading &&
              hasSearched &&
              firstRecord &&
              selectedType === "patient" && (
                <>
                  <h6 className="py-3 px-3 mt-3 mb-4 text-[20px] text-[#405189] caregiverheading">
                    Patient Information
                  </h6>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <strong>Admission ID:</strong>{" "}
                      {firstRecord.AdmissionID ?? "-"}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>Full Name:</strong>{" "}
                      {firstRecord.FullName ??
                        `${firstRecord.FirstName ?? "-"} ${
                          firstRecord.LastName ?? "-"
                        }`}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>Phone:</strong> {firstRecord.Phone ?? "-"}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>Language:</strong> {firstRecord.Language ?? "-"}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>Zip:</strong>{" "}
                      {firstRecord.Zip ?? firstRecord.ZipCode ?? "-"}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>Coordinate:</strong>{" "}
                      {firstRecord.Coordinate ?? "-"}
                    </div>
                    <div className="col-md-6 mb-3">
                      <strong>Address:</strong> {firstRecord.Address ?? "-"}
                    </div>
                  </div>
                </>
              )}
            {!HhaLookupLoading && hasSearched && !firstRecord && (
              <div className="py-4 text-center flex text-gray-500 text-[15px] border rounded justify-center caregiverheading">
                <NoDataFound />
              </div>
            )}
          </div>
          <div className="d-flex justify-content-end bg-light mb-0 py-2 pe-3">
            <button
              type="button"
              className="btn btn-info py-1"
              data-bs-dismiss="modal"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
