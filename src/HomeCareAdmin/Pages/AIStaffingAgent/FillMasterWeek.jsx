import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  CaregiversMessageSend,
  GetCaregiverLanguage,
  GetCordinatorsFillMaster,
  GetEmploymentType,
  GetFillMasterWeek,
  GetFillMasterWeekSchedule,
  GetPatientsById,
  GetPatientsFillMasterById,
} from "../../../Redux/Thunks/Admin/AIStaffingAgentThunk";
import { AsyncPaginate } from "react-select-async-paginate";
import {
  GoogleMap,
  Marker,
  MarkerClusterer,
  InfoWindow,
} from "@react-google-maps/api";
import Loader from "../../../Utility/Loader/Loader";
import NoDataFound from "../../../Utility/NoDataFound/NoDataFound";
import Pagination from "../../../Utility/Pagination/Pagination";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import { FillMasterWeekschema } from "../../../FormsValidations/Validations";

import { TimeFromISOString } from "../../../Utility/DateTimeFromISOString/TimeFromISOString";
import { DateFromISOString } from "../../../Utility/DateTimeFromISOString/DateFromISOString";
import ConfirmationModal from "../../../Utility/ConfirmationModal/ConfirmationModal";
import SendMessageModal from "./SendMessageModal";
import MapView from "./MapView/MapView";
import { debounce } from "../../../Utility/Debounce/Debounce";
import Select from "react-select";

const containerStyle = {
  width: "100%",
  height: "600px",
};
const center = { lat: 40.7128, lng: -74.006 };
const googleMap_key = import.meta.env.VITE_GOOGLE_MAP_KEY;

export default function FillMasterWeek({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showAdvanceFilters, setShowAdvanceFilters] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [selected, setSelected] = useState([]);
  const [allSelected, setAllSelected] = useState(false);
  const [callAgentIds, setCallAgentIds] = useState([]);
  const [coordinatorPage, setCoordinatorPage] = useState(1);
  const [patientPage, setPatientPage] = useState(1);
  const [menuOpenCount, setMenuOpenCount] = useState(0);
  const [selectedCaregiverId, setSelectedCaregiverId] = useState(null);
  const [openVisitIDs, setOpenVisitIDs] = useState([]);
  const [showCallAgentModal, setShowCallAgentModal] = useState(false);
  const [showSendMsgModal, setShowSendMsgModal] = useState(false);

  const initialFilters = {
    Coordinator: null,
    Patient: "",
    Week: "",
    OpenShiftsOnly: false,
    EmploymentType: "",
    Gender: "",
    LanguageID: [],
    NoScheduledShifts: false,
    ShiftEnding: false,
    Page: Number(searchParams.get("Page")) || 1,
  };

  const [filterData, setFilterData] = useState(initialFilters);

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm({
    resolver: yupResolver(FillMasterWeekschema),
    defaultValues: {
      Coordinator: filterData.Coordinator,
      Patient: filterData.Patient
        ? { value: filterData.Patient, label: filterData.PatientLabel }
        : null,
      Week: filterData.Week || "",
    },
  });

  const languageData = useSelector(
    (state) => state?.ai_staffing_agent?.Get_Caregiver_Language
  );
  const languageLoading = useSelector(
    (state) => state?.ai_staffing_agent?.loading?.Get_Caregiver_Language
  );

  const fillMasterWeekData = useSelector(
    (state) => state?.ai_staffing_agent?.Get_Fill_Master_Week
  );
  const fillMasterWeekLoading = useSelector(
    (state) => state?.ai_staffing_agent?.loading?.GetFillMasterWeek
  );
  const fillMasterWeekScheduleLoading = useSelector(
    (state) => state?.ai_staffing_agent?.loading?.GetFillMasterWeekSchedule
  );
  console.log(fillMasterWeekScheduleLoading);

  const fillMasterWeekSchedule = useSelector(
    (state) => state?.ai_staffing_agent?.Get_Fill_Master_Week_Schedule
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
    500
  );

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
    setFilterData((prev) => ({ ...prev, LanguageID: selected || [], Page: 1 }));
  };

  // const buildParams = (fd) => {
  //   const params = {
  //     Page: fd.Page || 1,
  //   };
  //   if (fd.Coordinator) params.CoordinatorID = fd.Coordinator.value;
  //   if (fd.Patient) params.PatientID = fd.Patient;
  //   if (fd.EmploymentType) params.EmploymentType = fd.EmploymentType;
  //   if (fd.Gender) params.Gender = fd.Gender;
  //   if (fd.Language && fd.Language.length > 0)
  //     params.Language = fd.Language.map((l) => l.value).join(",");
  //   if (fd.NoScheduledShifts) params.NoScheduledShifts = true;
  //   if (fd.ShiftEnding) params.CaregiversWhoseShiftIsEnding = true;
  //   return params;
  // };

  // const fetchData = async (overrides = {}) => {
  //   const fd = { ...filterData, ...overrides };
  //   const params = buildParams(fd);
  //   dispatch(GetFillMasterWeekSchedule(params));
  // };

  const getCaregiversByMasterWeek = async (data) => {
    const CoordinatorID = data.Coordinator?.value;
    const PatientObj = data.Patient;
    const PatientID = PatientObj?.value;
    const PatientZip = PatientObj?.zip || PatientObj?.original?.zip || "";

    const DisplayCaregiversPatients = data?.DisplayCaregiversPatients;
    let params = {
      Page: data.Page || 1,
      CoordinatorID,
      PatientID,

      PatientZip,

      DisplayCaregiversPatients,
    };
    console.log(data);
    const advanceFilters = showAdvanceFilters
      ? {
          EmploymentType: data.EmploymentType,
          Gender: data.Gender,
          Language: data.LanguageID
            ? data.LanguageID?.map((item) => item.value).join(",")
            : "",
          NoScheduledShifts: data.NoScheduledShifts,
          ShiftEnding: data.ShiftEnding,
        }
      : {};
    params = {
      ...params,
      ...advanceFilters,
    };

    await dispatch(GetFillMasterWeek(params)).unwrap();
  };

  // WHEN schedule from API changes, populate openVisitIDs from scheduleDetails
  useEffect(() => {
    if (fillMasterWeekSchedule && Array.isArray(fillMasterWeekSchedule.data)) {
      const openIds = fillMasterWeekSchedule.data
        .filter((item) => item.AideStatus == "Open")
        .map((item) => item.VisitID)
        .filter((id) => id !== undefined && id !== null);
      setOpenVisitIDs(openIds);
    } else {
      // no schedule or empty -> clear
      setOpenVisitIDs([]);
    }
  }, [fillMasterWeekSchedule]);
  useEffect(() => {
    const modalEl = document.getElementById("FillMasterWeek");
    if (!modalEl) return;
    const onShow = () => {
      setFilterData((prev) => ({ ...prev, Page: 1 }));
      if (showResults) {
        // fetchData({ Page: 1 });
      }
    };
    modalEl.addEventListener("show.bs.modal", onShow);
    return () => {
      modalEl.removeEventListener("show.bs.modal", onShow);
    };
  }, []);

  const handlePageChange = (newPage) => {
    setFilterData((prev) => {
      const updated = { ...prev, Page: newPage };
      getCaregiversByMasterWeek(updated);
      return updated;
    });
    // fetchData({ Page: newPage });
  };

  const handleClear = () => {
    setFilterData({ Coordinator: null, Patient: null });
    reset({ Coordinator: null, Patient: null });
    setShowResults(false);
    setShowAdvanceFilters(false);
  };
  const handleSelectAll = () => {
    const rows = fillMasterWeekData?.data || [];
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
    const totalRows = fillMasterWeekData?.data?.length || 0;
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
      LanguageID: "",
      NoScheduledShifts: false,
      ShiftEnding: false,
    };
    setFilterData((prev) => {
      const updated = {
        ...prev,
        ...clearFields,
      };
      getCaregiversByMasterWeek(updated);
      return updated;
    });
    reset((prev) => ({
      ...prev,
      ...clearFields,
    }));
  };
  const onSubmit = async (data) => {
    setShowResults(true);
    const CoordinatorID = data.Coordinator?.value;
    const PatientObj = data.Patient;
    const PatientID = PatientObj?.value;
    const PatientZip = PatientObj?.zip || PatientObj?.original?.zip || "";

    const params = {
      CoordinatorID,
      PatientID,

      PatientZip,
    };
    setFilterData((prev) => ({
      ...prev,
      Coordinator: data.Coordinator,
      Patient: data.Patient,
    }));
    await dispatch(GetFillMasterWeekSchedule(params))
      .unwrap()
      .then((response) => {
        console.log(response);
        if (response?.data && response.data.length > 0) {
          getCaregiversByMasterWeek(data);
        }
      });
  };
  console.log("fillMasterWeekSchedule", fillMasterWeekSchedule);
  const { Page, ...getParams } = Object.fromEntries(searchParams.entries());
  if (!isOpen) return null;
  return (
    <>
      <div className="modal-backdrop fade show" />
      <div
        className="modal fade show block"
        // id="FillMasterWeek"
        // tabIndex={-1}
        // aria-labelledby="staticBackdropLabel"
        // aria-hidden="true"
        // data-bs-backdrop="static"
        // data-bs-keyboard="false"
      >
        <div className="modal-dialog w-[90vw] max-w-none">
          <div className="modal-content">
            <div className="modal-header p-2 pe-3 bg-light">
              <h5 className="modal-title text-white" id="staticBackdropLabel">
                Fill Master Week
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={() => {
                  handleClear();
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
                          additional={{ Page: 1 }}
                          cacheOptions={false}
                          defaultOptions={false}
                          cacheUniqs={[
                            menuOpenCount,
                            filterData.Coordinator?.value,
                          ]}
                          onMenuOpen={() => {
                            if (!field.value) {
                              setMenuOpenCount((c) => c + 1);
                            }
                          }}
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
                  <div className="col-lg-auto col-md-6 mt-4">
                    <label
                      onClick={() => setShowAdvanceFilters(!showAdvanceFilters)}
                      className="form-label text-decoration-underline cursor-pointer text-blue-600 flex mt-3 items-center gap-2 mb-0"
                    >
                      Advance Filter
                    </label>
                  </div>
                  <div
                    className={`col-2 pt-[10px] ${
                      Object.keys(errors).length > 0
                        ? "mb-2 items-center"
                        : "items-end mb-[12px]"
                    }   flex gap-2`}
                  >
                    <button
                      className="btn btn-primary btn-sm btn-padding fs-13"
                      id="basic-addon1"
                      type="button"
                      onClick={handleSubmit(onSubmit)}
                    >
                      Search
                    </button>
                    <button
                      className="btn btn-sm btn-padding fs-13 btn-danger"
                      type="button"
                      onClick={() => {
                        handleClear();

                        setSelected([]);
                        setAllSelected(false);
                      }}
                    >
                      Clear
                    </button>
                  </div>
                  <>
                    <div className="col-12 my-2">
                      <div className="card mb-0">
                        <div className="card-header caregiveravailabeheader">
                          <h4>Schedule Details</h4>
                        </div>
                        <div className="card-body p-2">
                          <div className=" tableHomecareList">
                            <div className="table table-striped align-middle mb-0">
                              <div>
                                {fillMasterWeekScheduleLoading ? (
                                  <div className="relative h-[200px]">
                                    <Loader />
                                  </div>
                                ) : (
                                  <>
                                    {fillMasterWeekSchedule?.data?.length > 0 &&
                                    showResults ? (
                                      <div className="grid grid-cols-7">
                                        {fillMasterWeekSchedule.data.map(
                                          (item, index) => (
                                            <div
                                              key={index}
                                              className="py-2 border flex items-center justify-center bg-gray-500"
                                            >
                                              <label className="fw-semibold ScheduleLabel d-flex flex-column">
                                                {item?.AideID != null && (
                                                  <input
                                                    type="checkbox"
                                                    defaultChecked={
                                                      item.AideStatus ==
                                                        "Open" || false
                                                    }
                                                    onClick={(e) =>
                                                      e.preventDefault()
                                                    }
                                                    // checked={openVisitIDs.includes(
                                                    //   item.VisitID
                                                    // )}
                                                    // onChange={() =>
                                                    //   toggleOpenVisitId(
                                                    //     item.VisitID
                                                    //   )
                                                    // }
                                                  />
                                                )}
                                                <div className="mt-2">
                                                  {item.WeekDay}
                                                </div>
                                                {item?.AideID != null && (
                                                  <>
                                                    {item.FromTime &&
                                                      item.ToTime && (
                                                        <div className="text-muted small">
                                                          {item.FromTime} -{" "}
                                                          {item.ToTime}
                                                        </div>
                                                      )}
                                                    {item.CaregiverName && (
                                                      <div className="text-muted small">
                                                        {item.CaregiverName}
                                                      </div>
                                                    )}
                                                    {item.AideStatus && (
                                                      <span className="mt-1">
                                                        {item.AideStatus}
                                                      </span>
                                                    )}
                                                  </>
                                                )}
                                              </label>
                                            </div>
                                          )
                                        )}
                                      </div>
                                    ) : (
                                      <div className="flex justify-center ">
                                        <NoDataFound className="border-0" />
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
                    {showResults && (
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
                                    name="LanguageID"
                                    options={
                                      Array.isArray(languageData)
                                        ? languageData.map((lang) => ({
                                            value: lang.LanguageID,
                                            label: lang.Name,
                                          }))
                                        : []
                                    }
                                    value={filterData.LanguageID}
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
                                      getCaregiversByMasterWeek(filterData)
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
                        {fillMasterWeekLoading ? (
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
                                      // data-bs-toggle="modal"
                                      // })}
                                      // data-bs-target="#fillMasterWeekCallAgentModal"
                                      disabled={!selected.length}
                                      onClick={(e) => {
                                        const idsFromSelected =
                                          fillMasterWeekData?.data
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

                                        setCallAgentIds(idsFromSelected);
                                        setShowCallAgentModal(true);
                                      }}
                                    >
                                      AI Call Agent
                                    </button>
                                    <button
                                      className="col-auto btn-info btn text-white btn-padding btn-info-new rounded"
                                      // {...(openVisitIDs.length && {
                                      // data-bs-toggle="modal"
                                      // // })}
                                      // data-bs-target="#FillMasterWeekSendMessageList"
                                      disabled={!selected.length}
                                      onClick={(e) => {
                                        const idsFromSelected =
                                          fillMasterWeekData?.data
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

                                        setSelectedCaregiverId(idsFromSelected);
                                        setShowSendMsgModal(true);
                                      }}
                                    >
                                      Send Message
                                    </button>
                                  </div>
                                </div>
                                <div className="table-responsive max-h-[60vh] overflow-y-scroll">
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
                                      {fillMasterWeekData?.data?.length > 0 ? (
                                        fillMasterWeekData?.data.map(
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
                                                    // data-bs-toggle="modal"
                                                    // // })}
                                                    // data-bs-target="#FillMasterWeekSendMessageList"
                                                    data-tooltip="Send Message"
                                                    onClick={() => {
                                                      setSelectedCaregiverId([
                                                        item?.CaregiverID,
                                                      ]);
                                                      setShowSendMsgModal(true);
                                                    }}
                                                  >
                                                    <i className="ri-send-plane-line" />
                                                  </button>
                                                  <button
                                                    type="button"
                                                    className="btn btn-sm btn-primary"
                                                    // {...(openVisitIDs.length && {
                                                    // data-bs-toggle="modal"
                                                    // })}
                                                    // data-bs-target="#fillMasterWeekCallAgentModal"
                                                    data-tooltip="AI Call Agent"
                                                    onClick={() => {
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
                                                {" "}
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
                                  totalResults={fillMasterWeekData?.total}
                                  listingData={fillMasterWeekData?.listingData}
                                  totalPages={fillMasterWeekData?.totalPages}
                                  currentPage={fillMasterWeekData?.currentPage}
                                />
                              </div>
                            </div>

                            <div className="col-5">
                              <MapView
                                caregiverList={fillMasterWeekData}
                                filterData={filterData}
                                setFilterData={setFilterData}
                                getCaregiverList={getCaregiversByMasterWeek}
                                TabType={2}
                              />
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {console.log(filterData)}
      <ConfirmationModal
        id="caregiver-call-agent"
        modalId="fillMasterWeekCallAgentModal"
        entityId={{
          ...(allSelected ? { ...getParams, TabType: 3,IsSelectedAll: true } : ""),
          CaregiverId: callAgentIds,

          Type: "call",
          FillType: 2,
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
                allSelected ? fillMasterWeekData?.total : callAgentIds.length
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
        parentModalId="FillMasterWeek"
        reopenParentOnClose={true}
        setShowCallAgentModal={setShowCallAgentModal}
        showCallAgentModal={showCallAgentModal}
      />
      {console.log(getOpenVisitIDs())}

      <SendMessageModal
        filterData={filterData}
        modalId="FillMasterWeekSendMessageList"
        selectedCaregiverId={selectedCaregiverId}
        setSelectedCaregiverId={setSelectedCaregiverId}
        parentModalId="FillMasterWeek"
        getOpenVisitIDs={getOpenVisitIDs}
        handleSelectAll={handleSelectAll}
        setShowSendMsgModal={setShowSendMsgModal}
        showSendMsgModal={showSendMsgModal}
        searchParams={allSelected ? { ...getParams, TabType: 3,IsSelectedAll: true } : ""}
      />
    </>
  );
}
