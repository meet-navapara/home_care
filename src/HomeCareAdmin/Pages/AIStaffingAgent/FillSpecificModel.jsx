import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Select from "react-select";
import {
  CaregiversMessageSend,
  GetCaregiverByShift,
  GetCaregiverLanguage,
  GetCordinators,
  GetCordinatorsFillMaster,
  GetEmploymentType,
  GetFillSpecificShifts,
  GetPatientsById,
} from "../../../Redux/Thunks/Admin/AIStaffingAgentThunk";
import { AsyncPaginate } from "react-select-async-paginate";
import {
  GoogleMap,
  Marker,
  MarkerClusterer,
  useLoadScript,
} from "@react-google-maps/api";
import Loader from "../../../Utility/Loader/Loader";
import NoDataFound from "../../../Utility/NoDataFound/NoDataFound";
import Pagination from "../../../Utility/Pagination/Pagination";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import { FillSpecificShiftschema } from "../../../FormsValidations/Validations";
import WeekPicker from "../../../Utility/DatePicker/WeekPicker";
import { TimeFromISOString } from "../../../Utility/DateTimeFromISOString/TimeFromISOString";
import { DateFromISOString } from "../../../Utility/DateTimeFromISOString/DateFromISOString";
import ConfirmationModal from "../../../Utility/ConfirmationModal/ConfirmationModal";
import MapView from "./MapView/MapView";
import SendMessageModal from "./SendMessageModal";
import { DayNameFromISOString } from "../../../Utility/DateTimeFromISOString/DayNameFromISOString";
import { debounce } from "../../../Utility/Debounce/Debounce";

const containerStyle = {
  width: "100%",
  height: "600px",
};
const center = { lat: 40.7128, lng: -74.006 };
const googleMap_key = import.meta.env.VITE_GOOGLE_MAP_KEY;

export default function FillSpecificShiftModal({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const [showAdvanceFilters, setShowAdvanceFilters] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const [showResults, setShowResults] = useState(false);

  const [selectedCaregiverId, setSelectedCaregiverId] = useState(null);

  const [selected, setSelected] = useState([]);
  const [allSelected, setAllSelected] = useState(false);
  const [callAgentIds, setCallAgentIds] = useState([]);
  const [openVisitIDs, setOpenVisitIDs] = useState([]);
  const [scheduleError, setScheduleError] = useState("");
  const [showCallAgentModal, setShowCallAgentModal] = useState(false);
  const [showSendMsgModal, setShowSendMsgModal] = useState(false);

  const initialFilters = {
    Coordinator: null,
    Patient: "",
    Week: "",
    OpenShiftsOnly: false,
    EmploymentType: "",
    Gender: "",
    Language: [],
    NoScheduledShifts: false,
    ShiftEnding: false,
    Page: Number(searchParams.get("Page")) || 1,
  };

  const [filterData, setFilterData] = useState(initialFilters);

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
    register,
    watch,
    reset,
  } = useForm({
    resolver: yupResolver(FillSpecificShiftschema),
    defaultValues: {
      Coordinator: filterData.Coordinator,
      Patient: filterData.Patient
        ? { value: filterData.Patient, label: filterData.PatientLabel }
        : null,
      Week: filterData.Week || "",
      OpenShiftsOnly: filterData.OpenShiftsOnly,
    },
  });

  const languageData = useSelector(
    (state) => state?.ai_staffing_agent?.Get_Caregiver_Language
  );
  const languageLoading = useSelector(
    (state) => state?.ai_staffing_agent?.loading?.Get_Caregiver_Language
  );
  const fillSpecificData = useSelector(
    (state) => state?.ai_staffing_agent?.Get_Fill_Specific_Shifts
  );
  const fillSpecificLoading = useSelector(
    (state) => state?.ai_staffing_agent?.loading?.GetFillSpecificShifts
  );
  const caregiverByShiftList = useSelector(
    (state) => state?.ai_staffing_agent?.Get_Caregiver_By_Shift
  );
  const caregiverByShiftLoading = useSelector(
    (state) => state?.ai_staffing_agent?.loading?.GetCaregiverByShift
  );

  const languageFunc = () => {
    dispatch(GetCaregiverLanguage());
  };

  const fetchCoordinatorOptions = debounce(
    async (inputValue, loadedOptions, { Page = 1 } = {}) => {
      try {
        const data = await dispatch(
          GetCordinatorsFillMaster({ searchTerm: inputValue, Page })
        ).unwrap();

        const newOptions = (data.data || []).map((c) => ({
          value: c.CoordinatorID,
          label: c.Coordinators,
        }));

        const existingValues = new Set(
          (loadedOptions || []).map((o) => o.value)
        );

        const filteredOptions = newOptions.filter(
          (opt) => !existingValues.has(opt.value)
        );

        return {
          options: filteredOptions,
          hasMore: Page < data.totalPages,
          additional: { Page: Page + 1 },
        };
      } catch (error) {
        return {
          options: [],
          hasMore: false,
          additional: { Page: 1 },
        };
      }
    },
    500 // 🔥 debounce delay (best: 400–600ms)
  );

  const [menuOpenCount, setMenuOpenCount] = useState(0);

  const fetchPatientsByIdOptions = debounce(
    async (inputValue, loadedOptions, { Page = 1 } = {}) => {
      const coordinatorId = filterData.Coordinator?.value;
      if (!coordinatorId) {
        return { options: [], hasMore: false, additional: { Page } };
      }
      try {
        const data = await dispatch(
          GetPatientsById({ id: coordinatorId, searchTerm: inputValue, Page })
        ).unwrap();
        const options = (data.data || []).map((p) => ({
          value: p.PatientID,
          label: `${p.FirstName} ${p.LastName}`,
          zip: p.zip,
          original: p,
        }));
        const existing = new Set((loadedOptions || []).map((o) => o.value));
        const newOptions = options.filter((opt) => !existing.has(opt.value));
        return {
          options: newOptions,
          hasMore: data.currentPage < data.totalPages,
          additional: { Page: Page + 1 },
        };
      } catch (err) {
        console.error("fetchPatientsByIdOptions error:", err);
        return { options: [], hasMore: false, additional: { Page } };
      }
    },
    500
  );

  const fetchEmploymentTypeOptions = debounce(
    async (inputValue, loadedOptions, { page = 1 } = {}) => {
      try {
        const data = await dispatch(
          GetEmploymentType({ searchTerm: inputValue, page })
        ).unwrap();
        const pageOptions = (data.data || []).map((row) => ({
          value: row.EmploymentType,
          label: row.EmploymentType,
        }));
        const existingValues = new Set(
          (loadedOptions || []).map((o) => o.value)
        );
        const newOptions = pageOptions.filter(
          (opt) => !existingValues.has(opt.value)
        );
        return {
          options: newOptions,
          hasMore: page < (data.totalPages || 1),
          additional: { page: page + 1 },
        };
      } catch (error) {
        console.error("fetchEmploymentTypeOptions error:", error);
        return {
          options: [],
          hasMore: false,
          additional: { page },
        };
      }
    },
    500
  );

  const handleInput = (e) => {
    const { name, value, type, checked } = e.target;
    setFilterData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
      ...(name === "OpenShiftsOnly" ? { NoScheduledShifts: checked } : {}),
      Page: 1,
    }));
  };

  const handleCoordinatorChange = (selected) => {
    setFilterData((prev) => ({
      ...prev,
      Coordinator: selected || null,
      Patient: "",
      PatientLabel: "",
      Page: 1,
    }));
    reset({ Coordinator: selected || null, Patient: "", PatientLabel: "" });
  };

  const handleLanguageChange = (selected) => {
    setFilterData((prev) => ({ ...prev, Language: selected || [], Page: 1 }));
  };

  const buildParams = (fd) => {
    const params = {
      Page: fd.Page || 1,
    };
    if (fd.Coordinator) params.CoordinatorID = fd.Coordinator.value;
    if (fd.Patient) params.PatientID = fd.Patient;
    if (fd.EmploymentType) params.EmploymentType = fd.EmploymentType;
    if (fd.Gender) params.Gender = fd.Gender;
    if (fd.Language && fd.Language.length > 0)
      params.Language = fd.Language.map((l) => l.value).join(",");
    if (fd.NoScheduledShifts) params.NoScheduledShifts = true;
    if (fd.ShiftEnding) params.CaregiversWhoseShiftIsEnding = true;
    return params;
  };

  // const fetchData = async (overrides = {}) => {
  //   const fd = { ...filterData, ...overrides };
  //   const params = buildParams(fd);
  //   dispatch(GetFillSpecificShifts(params));
  // };

  const getCaregiversByShift = async (data) => {
    console.log(data);
    const CoordinatorID = data.Coordinator?.value;
    const PatientObj = data.Patient;
    const PatientID = PatientObj?.value;
    const PatientZip = PatientObj?.zip || PatientObj?.original?.zip || "";
    const weekParts = data?.Week?.split(" - ");
    const StartDate = weekParts[0] || "";
    const EndDate = weekParts[1] || "";
    const DisplayCaregiversPatients = data?.DisplayCaregiversPatients;
    const params = {
      Page: data.Page || 1,
      CoordinatorID,
      PatientID,
      StartDate,
      EndDate,
      PatientZip,
      OpenShift: data.OpenShiftsOnly,
      DisplayCaregiversPatients,
    };

    const advanceFilters = showAdvanceFilters
      ? {
          EmploymentType: data.EmploymentType,
          Gender: data.Gender,
          Language: data.Language
            ? data.Language?.map((item) => item.value).join(",")
            : "",
          NoScheduledShifts: data.NoScheduledShifts,
          ShiftEnding: data.ShiftEnding,
        }
      : {};

    await dispatch(
      GetCaregiverByShift({ ...params, ...advanceFilters })
    ).unwrap();
  };

  useEffect(() => {
    const modalEl = document.getElementById("caregiverData");
    if (!modalEl) return;
    const onShow = () => {
      setFilterData((prev) => ({ ...prev, Page: 1 }));
      if (showResults) {
      }
    };
    modalEl.addEventListener("show.bs.modal", onShow);
    return () => {
      modalEl.removeEventListener("show.bs.modal", onShow);
    };
  }, []);

  const handlePageChange = (newPage) => {
    console.log(newPage);
    setFilterData((prev) => {
      const updated = { ...prev, Page: newPage };
      console.log(updated);
      getCaregiversByShift(updated);
      return updated;
    });
  };

  const handleClear = () => {
    setFilterData({ Coordinator: "", Patient: "", PatientLabel: "", Week: "" });
    reset({ Coordinator: "", Patient: "", PatientLabel: "", Week: "" });
    setShowResults(false);
    setShowAdvanceFilters(false);
  };

  const handleSelectAll = () => {
    const rows = caregiverByShiftList?.data || [];
    if (allSelected) {
      setSelected([]);
      setAllSelected(false);
    } else {
      const allIndexes = rows.map((_, i) => i);
      setSelected(allIndexes);
      setAllSelected(allIndexes.length > 0);
    }
  };

  const handleItemCheck = (index) => {
    let updated;
    if (selected.includes(index)) {
      updated = selected.filter((i) => i !== index);
    } else {
      updated = [...selected, index];
    }
    setSelected(updated);
    const totalRows = caregiverByShiftList?.data?.length || 0;
    setAllSelected(updated.length === totalRows && totalRows > 0);
  };

  // NEW: toggle a VisitID in openVisitIDs (add if absent, remove if present)
  const toggleOpenVisitId = (visitId) => {
    if (visitId === undefined || visitId === null) return;
    setOpenVisitIDs((prev) => {
      let next;
      if (prev.includes(visitId)) {
        next = prev.filter((id) => id !== visitId);
      } else {
        next = [...prev, visitId];
      }

      if (next.length > 0) {
        setScheduleError("");
      }

      return next;
    });
  };

  // UPDATED: getOpenVisitIDs now returns from local state
  const getOpenVisitIDs = () => {
    return openVisitIDs || [];
  };

  const advanceClear = () => {
    const clearFields = {
      EmploymentType: "",
      Gender: "",
      Language: "",
      NoScheduledShifts: false,
      ShiftEnding: false,
    };
    setFilterData((prev) => {
      const updated = {
        ...prev,
        ...clearFields,
      };
      getCaregiversByShift(updated);
      return updated;
    });
    reset((prev) => ({
      ...prev,
      ...clearFields,
    }));
  };
  const onSubmit = async (data) => {
    setShowResults(true);
    console.log(data);
    const CoordinatorID = data.Coordinator?.value;
    const PatientObj = data.Patient;
    const PatientID = PatientObj?.value;
    const PatientZip = PatientObj?.zip || PatientObj?.original?.zip || "";
    const weekParts = data?.Week?.split(" - ");
    const StartDate = weekParts[0] || "";
    const EndDate = weekParts[1] || "";
    const params = {
      Page: 1,
      CoordinatorID,
      PatientID,
      StartDate,
      EndDate,
      PatientZip,
      OpenShift: data.OpenShiftsOnly ? "true" : "false",
    };
    setFilterData((prev) => ({
      ...prev,
      Coordinator: data.Coordinator,
      Patient: data.Patient,
      Week: data.Week,
      Page: 1,
    }));
    await dispatch(GetFillSpecificShifts(params))
      .unwrap()
      .then((response) => {
        console.log(response);
        if (response?.scheduleDetails && response.scheduleDetails.length > 0) {
          getCaregiversByShift(data);
        }
      });
  };

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: googleMap_key,
  });

  const { Page, ...getParams } = Object.fromEntries(searchParams.entries());

  // if (!isLoaded) return <div>Loading...</div>;
  if (!isOpen) return null;
  return (
    <>
      <div className="modal-backdrop fade show" />
      <div
        className="modal fade show block"
        id="caregiverData"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabIndex={-1}
        aria-labelledby="staticBackdropLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog w-[90vw] max-w-none">
          <div className="modal-content">
            <div className="modal-header p-2 pe-3 bg-light">
              <h5 className="modal-title text-white" id="staticBackdropLabel">
                Fill Specific Shift
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={() => {
                  handleClear();
                  advanceClear();
                  setScheduleError("");
                  setSelected([]);
                  setAllSelected(false);
                  onClose();
                }}
              />
            </div>
            <div className="modal-body pt-2">
              <div className="col-12">
                <div className="row">
                  <div className="col-lg-auto col-md-6 mb-2 mt-2">
                    <label htmlFor="Coordinator" className="form-label mb-0 ">
                      Coordinator
                    </label>
                    <Controller
                      name="Coordinator"
                      control={control}
                      render={({ field }) => (
                        <AsyncPaginate
                          {...field}
                          isClearable
                          loadOptions={fetchCoordinatorOptions}
                          cacheUniqs={[filterData.Coordinator?.value]}
                          cacheOptions={false}
                          additional={{ Page: 1 }}
                          onChange={(selected) => {
                            field.onChange(selected);
                            handleCoordinatorChange(selected);
                          }}
                          styles={{
                            container: (provided) => ({
                              ...provided,
                              minWidth: 250,
                              height: 38,
                            }),
                            control: (provided) => ({
                              ...provided,
                              minHeight: 38,
                              height: 38,
                            }),
                            valueContainer: (provided) => ({
                              ...provided,
                              height: 38,
                              padding: "0 8px",
                            }),
                            indicatorsContainer: (provided) => ({
                              ...provided,
                              height: 38,
                            }),
                          }}
                        />
                      )}
                    />
                    {errors.Coordinator && (
                      <p className="text-red-500">
                        {errors.Coordinator.message}
                      </p>
                    )}
                  </div>
                  <div className="col-lg-auto col-md-6 mb-2 mt-2">
                    <label className="form-label mb-0 ">Patient</label>
                    <Controller
                      name="Patient"
                      control={control}
                      render={({ field }) => (
                        <AsyncPaginate
                          {...field}
                          isClearable
                          isDisabled={!watch("Coordinator")}
                          loadOptions={fetchPatientsByIdOptions}
                          cacheUniqs={[
                            menuOpenCount,
                            filterData.Coordinator?.value,
                          ]}
                          cacheOptions={false}
                          additional={{ Page: 1 }}
                          // defaultOptions={false}
                          // onMenuOpen={() => {
                          //   if (!field.value) {
                          //     setMenuOpenCount((c) => c + 1);
                          //   }
                          // }}
                          onChange={(selected) => {
                            field.onChange(selected);
                            setFilterData((prev) => ({
                              ...prev,
                              PatientLabel: selected ? selected.label : "",
                            }));
                          }}
                          value={field.value || null}
                          styles={{
                            container: (provided) => ({
                              ...provided,
                              minWidth: 250,
                              height: 38,
                            }),
                            control: (provided) => ({
                              ...provided,
                              minHeight: 38,
                              height: 38,
                            }),
                            valueContainer: (provided) => ({
                              ...provided,
                              height: 38,
                              padding: "0 8px",
                            }),
                            indicatorsContainer: (provided) => ({
                              ...provided,
                              height: 38,
                            }),
                          }}
                        />
                      )}
                    />
                    {errors.Patient && (
                      <p className="text-red-500">{errors.Patient.message}</p>
                    )}
                  </div>
                  <div className="col-lg-auto col-md-6 mb-2 mt-2">
                    <label className="form-label mb-0 ">Week</label>
                    <Controller
                      name="Week"
                      control={control}
                      render={({ field }) => (
                        <>
                          <WeekPicker
                            className="form-control"
                            value={field.value || ""}
                            onChange={(rangeObj) => {
                              const rangeString = `${rangeObj.startDate} - ${rangeObj.endDate}`;
                              field.onChange(rangeString);
                            }}
                          />
                        </>
                      )}
                    />
                    {errors.Week && (
                      <p className="text-red-500">{errors.Week.message}</p>
                    )}
                  </div>
                  <div className="col-lg-auto col-md-6 mt-4">
                    <label className="form-label flex mt-3 items-center gap-2 mb-0 ">
                      <input
                        className="form-check-input m-0"
                        type="checkbox"
                        {...register("OpenShiftsOnly")}
                        checked={filterData.OpenShiftsOnly}
                        onChange={handleInput}
                      />
                      Open Shifts
                    </label>
                  </div>
                  <div className="col-lg-auto col-md-6 mt-4">
                    <label
                      onClick={() => setShowAdvanceFilters(!showAdvanceFilters)}
                      className="form-label text-decoration-underline cursor-pointer text-blue-600 flex mt-3 items-center gap-2 mb-0"
                    >
                      Advance Filter
                    </label>
                  </div>
                  <div className="col-2 pt-[10px] items-center justify-center flex gap-2">
                    <button
                      className="btn btn-primary btn-sm btn-padding fs-13"
                      id="basic-addon1"
                      type="button"
                      onClick={handleSubmit(onSubmit)}
                    >
                      Search
                    </button>
                    <button
                      className="btn btn-sm fs-13 btn-danger"
                      type="button"
                      onClick={() => {
                        handleClear();
                        advanceClear();
                        setScheduleError("");
                        setSelected([]);
                        setAllSelected(false);
                      }}
                    >
                      Clear
                    </button>
                  </div>
                  {/* {showResults && ( */}
                  <div className="col-12 my-2">
                    <div className="card mb-0">
                      <div className="card-header caregiveravailabeheader">
                        <h4>Schedule Details</h4>
                      </div>

                      <div className="card-body p-2">
                        <div className=" tableHomecareList">
                          <div className="table table-striped align-middle mb-0">
                            <div className="">
                              {fillSpecificLoading ? (
                                <div className="relative h-[200px]">
                                  <Loader />
                                </div>
                              ) : fillSpecificData?.scheduleDetails?.length >
                                  0 && showResults ? (
                                <div className="grid grid-cols-7">
                                  {/* Render Actual Data Columns */}
                                  {fillSpecificData.scheduleDetails.map(
                                    (item, index) => (
                                      <div
                                        key={index}
                                        className="py-2 border bg-gray-500"
                                      >
                                        <label className="fw-semibold ScheduleLabel d-flex flex-column">
                                          <input
                                            type="checkbox"
                                            // defaultChecked={
                                            //   item.status == "Open" || false
                                            // }
                                            disabled={
                                              item.status == "Scheduled"
                                            }
                                            onChange={() =>
                                              toggleOpenVisitId(item.VisitID)
                                            }
                                          />

                                          <div className="mt-2">
                                            {DayNameFromISOString(
                                              item.visitDate
                                            )}
                                          </div>
                                          <div className="mt-2">
                                            {DateFromISOString(item.visitDate)}
                                          </div>

                                          {item.ScheduledStartTime &&
                                            item.ScheduledEndTime && (
                                              <div className="text-muted small">
                                                {TimeFromISOString(
                                                  item.ScheduledStartTime
                                                )}{" "}
                                                -
                                                {TimeFromISOString(
                                                  item.ScheduledEndTime
                                                )}
                                              </div>
                                            )}

                                          {item.CaregiverName && (
                                            <div className="text-muted small">
                                              {item.CaregiverName}
                                            </div>
                                          )}

                                          {item.status && (
                                            <span className="mt-1">
                                              {item.status}
                                            </span>
                                          )}
                                        </label>
                                      </div>
                                    )
                                  )}

                                  {/* Render Empty Columns to Fill Remaining Space */}
                                  {Array.from({
                                    length:
                                      7 -
                                      fillSpecificData.scheduleDetails.length,
                                  }).map((_, i) => (
                                    <td
                                      key={`empty-${i}`}
                                      className="py-2"
                                    ></td>
                                  ))}
                                </div>
                              ) : (
                                <div className="flex justify-center ">
                                  <NoDataFound className="border-0" />
                                </div>
                              )}
                              {scheduleError && (
                                <p className="text-danger mt-2">
                                  {scheduleError}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* )} */}
                  {showResults &&
                    fillSpecificData?.scheduleDetails?.length > 0 && (
                      <>
                        {showAdvanceFilters && (
                          <div className="col-12 my-3">
                            <div className="container-fluid bg-white  shadow">
                              <div className="row g-3  items-center">
                                <h3 className="bg-light p-2 rounded-lg text-lg m-0">
                                  Advance Filters
                                </h3>
                                <div className="col-lg-2 col-md-4 my-2">
                                  <label className="form-label mb-0">
                                    Employment Type
                                  </label>
                                  <AsyncPaginate
                                    name="EmploymentType"
                                    isClearable
                                    loadOptions={fetchEmploymentTypeOptions}
                                    additional={{ page: 1 }}
                                    value={
                                      filterData.EmploymentType
                                        ? {
                                            value: filterData.EmploymentType,
                                            label: filterData.EmploymentType,
                                          }
                                        : null
                                    }
                                    onChange={(selected) =>
                                      setFilterData((prev) => ({
                                        ...prev,
                                        EmploymentType: selected
                                          ? selected.value
                                          : "",
                                        Page: 1,
                                      }))
                                    }
                                  />
                                </div>
                                <div className="col my-2">
                                  <label className="form-label mb-0">
                                    Gender
                                  </label>
                                  <select
                                    className="form-select form-select-sm"
                                    name="Gender"
                                    value={filterData.Gender}
                                    onChange={handleInput}
                                  >
                                    <option value="">Select</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                  </select>
                                </div>
                                <div className="col-lg-2 col-md-4 my-2">
                                  <label className="form-label mb-0">
                                    Language
                                  </label>
                                  <Select
                                    isMulti
                                    name="Language"
                                    options={
                                      Array.isArray(languageData)
                                        ? languageData.map((lang) => ({
                                            value: lang.ShortName,
                                            label: lang.Name,
                                          }))
                                        : []
                                    }
                                    value={filterData.Language}
                                    className="basic-multi-select"
                                    classNamePrefix="select"
                                    onMenuOpen={languageFunc}
                                    onChange={handleLanguageChange}
                                    isLoading={languageLoading}
                                    loadingMessage={() =>
                                      "Loading languages..."
                                    }
                                  />
                                </div>
                                <div className="col-lg-2 col-md-4 w-18">
                                  <input
                                    className="form-check-input me-2"
                                    type="checkbox"
                                    name="NoScheduledShifts"
                                    checked={filterData.NoScheduledShifts}
                                    onChange={handleInput}
                                    id="noScheduledShifts"
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="noScheduledShifts"
                                  >
                                    No Scheduled Shifts
                                  </label>
                                </div>
                                <div className="col-lg-3 col-md-3 w-18">
                                  <input
                                    className="form-check-input me-2"
                                    type="checkbox"
                                    name="ShiftEnding"
                                    checked={filterData.ShiftEnding}
                                    onChange={handleInput}
                                    id="shiftEnding"
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="shiftEnding"
                                  >
                                    Caregivers whose shift is ending
                                  </label>
                                </div>
                                <div className="col-lg-3 col-md-3 mb-3 flex gap-2">
                                  <button
                                    onClick={() =>
                                      getCaregiversByShift(filterData)
                                    }
                                    className="btn btn-primary btn-sm btn-padding fs-13"
                                  >
                                    Search
                                  </button>
                                  <button
                                    onClick={() => advanceClear()}
                                    className="btn btn-sm fs-13 btn-danger"
                                  >
                                    Clear
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                        {caregiverByShiftLoading ? (
                          <div className="relative h-[50vh]">
                            <Loader />
                          </div>
                        ) : (
                          <div className="row">
                            <div className="col-7">
                              <div id="">
                                <h3 className="bg-light p-2 rounded-lg text-lg">
                                  Caregiver List
                                </h3>
                                <div className="row justify-between gap-3 my-3 mx-2">
                                  <button
                                    className="col-auto SelectBtn px-2 bg-light"
                                    type="button"
                                    onClick={handleSelectAll}
                                  >
                                    {allSelected
                                      ? "Deselect All"
                                      : "Select All"}
                                  </button>

                                  <div className="col-auto flex gap-2">
                                    <button
                                      className="col-auto btn-info btn text-white btn-padding btn-info-new rounded"
                                      // {...(openVisitIDs.length && {
                                      //   "data-bs-toggle": "modal",
                                      // })}
                                      // data-bs-target="#fillSpecificCallAgentModal"
                                      disabled={!selected.length}
                                      onClick={(e) => {
                                        const idsFromSelected =
                                          caregiverByShiftList?.data
                                            ?.map((c, idx) =>
                                              selected.includes(idx)
                                                ? c.CaregiverID
                                                : null
                                            )
                                            .filter(Boolean) || [];

                                        if (!idsFromSelected.length) {
                                          e.preventDefault();
                                          e.stopPropagation();
                                          return;
                                        }

                                        // 🔴  VisitID validation
                                        if (!openVisitIDs.length) {
                                          e.preventDefault();
                                          e.stopPropagation();
                                          setScheduleError(
                                            "Please select at least one schedule in Schedule Details."
                                          );
                                          return;
                                        }

                                        setCallAgentIds(idsFromSelected);
                                        setShowCallAgentModal(true);
                                      }}
                                    >
                                      AI Call Agent
                                    </button>
                                    <button
                                      className="col-auto btn-info btn text-white btn-padding btn-info-new rounded"
                                      // {...(openVisitIDs.length && {
                                      //   "data-bs-toggle": "modal",
                                      // })}
                                      // data-bs-target="#FillSpecificSendMessageList"
                                      disabled={!selected.length}
                                      onClick={(e) => {
                                        const idsFromSelected =
                                          caregiverByShiftList?.data
                                            ?.map((c, idx) =>
                                              selected.includes(idx)
                                                ? c.CaregiverID
                                                : null
                                            )
                                            .filter(Boolean) || [];

                                        if (!idsFromSelected.length) {
                                          e.preventDefault();
                                          e.stopPropagation();
                                          alert(
                                            "Please select at least one caregiver."
                                          );
                                          return;
                                        }

                                        // 🔴 yahan VisitID validation
                                        if (!openVisitIDs.length) {
                                          e.preventDefault();
                                          e.stopPropagation();
                                          setScheduleError(
                                            "Please select at least one schedule in Schedule Details."
                                          );
                                          return;
                                        }

                                        setSelectedCaregiverId(idsFromSelected);
                                        setShowSendMsgModal(true);
                                      }}
                                    >
                                      Send Message
                                    </button>
                                  </div>
                                </div>
                                <div className="table-responsive h-[60vh] overflow-y-scroll">
                                  <table className="table table-bordered table-striped table-hover">
                                    <thead className="table-light">
                                      <tr>
                                        <th>
                                          <input
                                            type="checkbox"
                                            className="form-check-input"
                                            checked={allSelected}
                                            onChange={handleSelectAll}
                                          />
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
                                        <th>Employment Type</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {fillSpecificLoading ? (
                                        <tr>
                                          <td colSpan={11}>
                                            <div className="relative h-[200px]">
                                              <Loader />
                                            </div>
                                          </td>
                                        </tr>
                                      ) : caregiverByShiftList?.data?.length >
                                        0 ? (
                                        caregiverByShiftList?.data.map(
                                          (item, index) => (
                                            <tr key={index}>
                                              <td>
                                                <input
                                                  type="checkbox"
                                                  className="form-check-input"
                                                  checked={selected.includes(
                                                    index
                                                  )}
                                                  onChange={() =>
                                                    handleItemCheck(index)
                                                  }
                                                />
                                              </td>
                                              <td>
                                                <div className="d-flex justify-center gap-1">
                                                  <button
                                                    type="button"
                                                    className="btn btn-sm btn-success"
                                                    // {...(openVisitIDs.length && {
                                                    //   "data-bs-toggle": "modal",
                                                    // })}
                                                    onClick={(e) => {
                                                      if (
                                                        !openVisitIDs.length
                                                      ) {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        setScheduleError(
                                                          "Please select at least one schedule in Schedule Details."
                                                        );
                                                        return;
                                                      }
                                                      setSelectedCaregiverId([
                                                        item?.CaregiverID,
                                                      ]);
                                                      setShowSendMsgModal(true);
                                                    }}
                                                    // data-bs-target="#FillSpecificSendMessageList"
                                                    data-tooltip="Send Message"
                                                  >
                                                    <i className="ri-send-plane-line" />
                                                  </button>
                                                  <button
                                                    type="button"
                                                    className="btn btn-sm btn-primary"
                                                    // {...(openVisitIDs.length && {
                                                    //   "data-bs-toggle": "modal",
                                                    // })}
                                                    // data-bs-target="#fillSpecificCallAgentModal"
                                                    data-tooltip="AI Call Agent"
                                                    onClick={(e) => {
                                                      if (
                                                        !openVisitIDs.length
                                                      ) {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        setScheduleError(
                                                          "Please select at least one schedule in Schedule Details."
                                                        );
                                                        return;
                                                      }
                                                      setCallAgentIds([
                                                        item.CaregiverID,
                                                      ]);
                                                      setShowCallAgentModal(
                                                        true
                                                      );
                                                    }}
                                                  >
                                                    <i className="ri-robot-2-line" />
                                                  </button>
                                                </div>
                                              </td>
                                              <td className="p-1 text-[12px]">
                                                {item.CaregiverCode}
                                              </td>
                                              <td className="p-1 text-[12px]">
                                                {item.CaregiverName}
                                              </td>
                                              <td className="px-1 text-[12px]">
                                                {item.Zip5}
                                              </td>
                                              <td className="px-1 text-[12px] text-nowrap">
                                                {item.Phone2 || "N/A"}
                                              </td>
                                              <td className="px-1 text-[12px] text-nowrap">
                                                {item.Distance || "N/A"}
                                              </td>
                                              <td className="text-[12px] text-nowrap px-1">
                                                {item.Phone2 || "N/A"}
                                              </td>
                                              <td className="text-[12px] px-1">
                                                {item.Gender}
                                              </td>
                                              <td className="text-[12px] px-1">
                                                {item.Language}
                                              </td>
                                              <td className="text-[12px] px-1">
                                                {item.EmploymentType}
                                              </td>
                                            </tr>
                                          )
                                        )
                                      ) : (
                                        <NoDataFound colSpan={11} />
                                      )}
                                    </tbody>
                                  </table>
                                </div>
                                <Pagination
                                  handlePageChange={handlePageChange}
                                  totalResults={caregiverByShiftList?.total}
                                  listingData={caregiverByShiftList?.data}
                                  totalPages={caregiverByShiftList?.totalPages}
                                  currentPage={
                                    caregiverByShiftList?.currentPage
                                  }
                                />
                              </div>
                            </div>
                            {console.log(filterData)}
                            <div className="col-5">
                              <MapView
                                caregiverList={caregiverByShiftList}
                                filterData={filterData}
                                setFilterData={setFilterData}
                                getCaregiverList={getCaregiversByShift}
                                TabType={2}
                              />
                            </div>
                          </div>
                        )}
                      </>
                    )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {console.log(filterData)}
      {console.log(getParams)}
      <ConfirmationModal
        id="caregiver-call-agent"
        modalId="fillSpecificCallAgentModal"
        entityId={{
          ...(allSelected
            ? { ...getParams, TabType: 2, IsSelectedAll: true }
            : ""),
          CaregiverId: callAgentIds,
          VisitId: openVisitIDs,
          Type: "call",
          FillType: 1,
          PatientId: filterData?.Patient?.original?.PatientID,
          PatientZip: filterData?.Patient?.zip,
        }}
        entityName={
          callAgentIds?.length > 1
            ? `${callAgentIds.length} caregivers`
            : "this caregiver"
        }
        title="AI Call Agent"
        message={
          callAgentIds?.length > 1
            ? `Do you want to start AI calls for ${
                allSelected ? caregiverByShiftList?.total : callAgentIds.length
              } caregivers?`
            : "Do you want to start an AI call for this caregiver?"
        }
        action={CaregiversMessageSend}
        payloadKey="data"
        buttonKey="caregiversCallAgent"
        confirmButtonText="Yes"
        cancelButtonText="No"
        confirmButtonClass="btn btn-primary btn-primary-new btn-padding"
        cancelButtonClass="btn btn-danger btn-danger-new btn-padding"
        parentModalId="caregiverData"
        reopenParentOnClose={true}
        handleSelectAll={handleSelectAll}
        setShowCallAgentModal={setShowCallAgentModal}
        showCallAgentModal={showCallAgentModal}
      />
      <SendMessageModal
        filterData={filterData}
        modalId="FillSpecificSendMessageList"
        selectedCaregiverId={selectedCaregiverId}
        setSelectedCaregiverId={setSelectedCaregiverId}
        parentModalId="caregiverData"
        getOpenVisitIDs={getOpenVisitIDs}
        handleSelectAll={handleSelectAll}
        setShowSendMsgModal={setShowSendMsgModal}
        showSendMsgModal={showSendMsgModal}
        searchParams={
          allSelected ? { ...getParams, TabType: 2, IsSelectedAll: true } : ""
        }
      />
    </>
  );
}
