import { useDispatch, useSelector } from "react-redux";
import {
  CaregiverFilterLanguage,
  DueComplianceItems,
  EmploymentType,
} from "../../../../Redux/Thunks/Admin/NotificationThunks";
import Select from "react-select";
import formatPhoneNumber from "../../../../Utility/FormatUSNumber/FormatUSNumber";
import DateRangePicker from "../../../../Utility/DatePicker/DateRangePicker";

export default function Step2Filter({
  filters,
  setFilters,
  handleChange,
  handleFilter,
  handleReset,
  isEmailBlast,
  isPatientSMSBlast,
  isComplianceSMSBlast,
  register,
  errors,
}) {
  const dispatch = useDispatch();
  const languageDropdown = useSelector(
    (state) => state?.notification?.Caregiver_Filter_Language
  );
  const languageLoading = useSelector(
    (state) => state?.notification?.loading?.CaregiverFilterLanguage
  );
  const employmentDropdown = useSelector(
    (state) => state?.notification?.Employment_Type
  );

  const employmentLoading = useSelector(
    (state) => state?.notification?.loading?.EmploymentType
  );
  const DueComplianceDropdown = useSelector(
    (state) => state?.notification?.Due_Compliance_Items
  );
  const DueComplianceLoading = useSelector(
    (state) => state?.notification?.loading?.DueComplianceItems
  );

  const handleTimelyDateRangeChange = ({ startDate, endDate }) => {
    setFilters({
      ...filters,
      DueComplianceDateStart: startDate,
      DueComplianceDateEnd: endDate,
    });
  };
  return (
    <div
      className="card-body accordion accordion-flush shadow-lg border border-info p-0 digital-card-body"
      id="accordionFlushExample"
    >
      <div className="accordion-item ">
        <div className="accordion-header" id="flush-heading1">
          <button
            className="bg-light accordion-button collapsed pading-filter-heading border"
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
          className="accordion-collapse visible collapse show"
          aria-labelledby="flush-heading2"
          data-bs-parent="#accordionFlushExample"
        >
          <div className="accordion-body digital-card-row">
            <div className="row gy-2">
              <div className="col-xl-2 col-sm-6 mb-1">
                <label className="mb-0 " htmlFor="Code">
                  {isPatientSMSBlast ? "Admission Id" : " Caregiver Code"}
                </label>
                <input
                  type="text"
                  className="form-control form-control-sm w-100"
                  id="Code"
                  name="Code"
                  maxLength={10}
                  value={filters.Code}
                  onChange={handleChange}
                />
              </div>
              <div className="col-xl-2 col-sm-6 mb-1">
                <label className="mb-0 " htmlFor="Name">
                  Name
                </label>
                <input
                  type="text"
                  className="form-control form-control-sm w-100"
                  id="Name"
                  name="Name"
                  maxLength={100}
                  value={filters.Name}
                  onChange={handleChange}
                />
              </div>
              {isEmailBlast ? (
                <div className="col-xl-2 col-sm-6 mb-1">
                  <label className="mb-0 " htmlFor="NotificationEmail">
                    Email
                  </label>
                  <input
                    type="email"
                    className={`form-control form-control-sm w-100 ${
                      errors.NotificationEmail ? "is-invalid" : ""
                    }`}
                    id="NotificationEmail"
                    name="NotificationEmail"
                    {...register("NotificationEmail")}
                    value={filters.NotificationEmail}
                    onChange={(e) => {
                      handleChange(e);
                    }}
                  />
                  {errors.NotificationEmail && (
                    <div className="invalid-feedback">
                      {errors.NotificationEmail.message}
                    </div>
                  )}
                </div>
              ) : (
                <div className="col-xl-2 col-sm-6 mb-1">
                  <label className="mb-0 " htmlFor="PhoneNumber">
                    Number
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-sm w-100"
                    id="PhoneNumber"
                    name="PhoneNumber"
                    value={formatPhoneNumber(filters.PhoneNumber)}
                    onChange={(e) => {
                      const rawDigits = e.target.value.replace(/\D/g, "");
                      handleChange({
                        target: {
                          name: "PhoneNumber",
                          value: rawDigits,
                        },
                      });
                    }}
                  />
                </div>
              )}

              <div className="col-xl-2  col-sm-6  mb-1">
                <label className="mb-0 " htmlFor="LanguageId">
                  Language
                </label>
                <Select
                  classNamePrefix="react-select"
                  className="w-100"
                  options={languageDropdown?.map((lang) => ({
                    value: lang?.Id,
                    label: lang?.Name,
                  }))}
                  onMenuOpen={() => dispatch(CaregiverFilterLanguage())}
                  value={
                    languageDropdown?.find(
                      (option) => option.Id === filters.LanguageId
                    )
                      ? {
                          value: filters.LanguageId,
                          label: languageDropdown.find(
                            (option) => option.Id === filters.LanguageId
                          )?.Name,
                        }
                      : null
                  }
                  onChange={(selectedOption) =>
                    handleChange({
                      target: {
                        name: "LanguageId",
                        value: selectedOption?.value || "",
                      },
                    })
                  }
                  isClearable
                  isLoading={languageLoading}
                />
              </div>
              <div className="col-xl-2  col-sm-6  mb-1">
                <label className="mb-0 " htmlFor="Gender">
                  Gender
                </label>
                <select
                  className="form-select form-select-sm"
                  aria-label="Default select example"
                  name="Gender"
                  value={filters.Gender}
                  onChange={handleChange}
                >
                  <option value="">Select..</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              {!isPatientSMSBlast && (
                <div className="col-xl-2 col-sm-6 mb-1">
                  <label className="mb-0" htmlFor="EmploymentType">
                    Employment Type
                  </label>
                  <Select
                    classNamePrefix="react-select"
                    className="w-100"
                    value={
                      filters.EmploymentType
                        ? {
                            value: filters.EmploymentType,
                            label: filters.EmploymentType,
                          }
                        : null
                    }
                    onChange={(selectedOption) =>
                      handleChange({
                        target: {
                          name: "EmploymentType",
                          value: selectedOption?.value || "",
                        },
                      })
                    }
                    onMenuOpen={() => {
                      dispatch(EmploymentType());
                    }}
                    options={
                      Array.isArray(employmentDropdown?.EmployeeType)
                        ? employmentDropdown.EmployeeType.map((item) => ({
                            value: item,
                            label: item,
                          }))
                        : []
                    }
                    isClearable
                    isLoading={employmentLoading}
                  />
                </div>
              )}

              {isComplianceSMSBlast && (
                <>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0" htmlFor="DueComplianceItems">
                      Due Items
                    </label>
                    <Select
                      classNamePrefix="react-select"
                      className="w-100"
                      value={
                        filters.DueComplianceItems
                          ? {
                              value: filters.DueComplianceItems,
                              label: filters.DueComplianceItems,
                            }
                          : ""
                      }
                      onChange={(selectedOption) =>
                        handleChange({
                          target: {
                            name: "DueComplianceItems",
                            value: selectedOption?.value || "",
                          },
                        })
                      }
                      onMenuOpen={() => {
                        dispatch(DueComplianceItems());
                      }}
                      options={
                        Array.isArray(DueComplianceDropdown?.data)
                          ? DueComplianceDropdown?.data?.map((item) => ({
                              value: item.ExpirationItem,
                              label: item.ExpirationItem,
                            }))
                          : []
                      }
                      isClearable
                      isLoading={DueComplianceLoading}
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0" htmlFor="DueComplianceDateStart">
                      Due Start/End Date
                    </label>
                    <DateRangePicker
                      onChange={handleTimelyDateRangeChange}
                      startDate={filters.DueComplianceDateStart}
                      endDate={filters.DueComplianceDateEnd}
                      selectsRange
                      className="form-control w-full form-control-sm"
                      dateFormat="MM/DD/YYYY"
                    />
                  </div>
                </>
              )}
              <div className="col-xl-2 col-sm-6 mb-1">
                <label className="mb-0 " htmlFor="ZipCode">
                  Zip Code
                </label>
                <input
                  type="text"
                  className={`px-2 form-control form-control-sm w-100 ${
                    errors.ZipCode ? "is-invalid" : ""
                  }`}
                  id="ZipCode"
                  name="ZipCode"
                  {...register("ZipCode")}
                  value={filters.ZipCode}
                  maxLength={10}
                  onChange={(e) => {
                    let value = e.target.value.replace(/\D/g, "").slice(0, 9);
                    if (value.length > 5) {
                      value = value.slice(0, 5) + "-" + value.slice(5);
                    }
                    handleChange({
                      target: {
                        name: "ZipCode",
                        value: value,
                      },
                    });
                  }}
                />
                {errors.ZipCode && (
                  <div className="invalid-feedback">
                    {errors.ZipCode.message}
                  </div>
                )}
              </div>
              <div className="col-xl-2 col-sm-6 mb-1 ">
                <label className="mb-0 " htmlFor="Radius">
                  Radius
                </label>
                <input
                  type="text"
                  className="px-2 form-control form-control-sm w-100"
                  id="Radius"
                  name="Radius"
                  value={filters.Radius}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (/^\d{0,10}$/.test(value)) {
                      handleChange(e);
                    }
                  }}
                  maxLength={10}
                />
              </div>
              <div className="col-xl-2 col-sm-6 mb-1 ">
                <label className="mb-0 " htmlFor="City">
                  City
                </label>
                <input
                  type="text"
                  className="px-2 form-control form-control-sm w-100"
                  id="City"
                  name="City"
                  value={filters.City}
                  maxLength={100}
                  onChange={handleChange}
                />
              </div>
              <div className="col-xl-auto col-sm-6">
                <div className="pt-3">
                  <button
                    type="button"
                    className="btn btn-primary btn-primary-new btn-sm-new"
                  onClick={() => handleFilter(filters)}
                  >
                    Filter
                  </button>
                  &nbsp;&nbsp;
                  <button
                    type="button"
                    className="btn btn-sm-new btn-danger btn-danger-new"
                    onClick={handleReset}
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
  );
}
