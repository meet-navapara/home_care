import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteAssignUser,
  TicketEdit,
  TicketsAddCategories,
  TicketsGetById,
  TicketsUser,
} from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { SystemMaster } from "../../../../Redux/Thunks/AuthThunks";
import Loader from "../../../../Utility/Loader/Loader";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import Select from "react-select";
import moment from "moment";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { EditTicketSchema } from "../../../../FormsValidations/Validations";
import { generateId } from "../../../../Utility/GenerateId/GenerateId";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import { TimeFromISOString } from "../../../../Utility/DateTimeFromISOString/TimeFromISOString";

// Validation schema for assignUser state
const assignUserSchema = yup.array().of(
  yup.object().shape({
    AssignUser: yup.string().required("Assign User is required"),
    Description: yup.string().trim().notRequired(),
  })
);

const EditTicket = () => {
  const {
    handleSubmit,
    control,
    setValue,
    setError,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(EditTicketSchema),
    defaultValues: {
      Type: "1",
      PatientName: "",
      AdmissionID: "",
      ContractName: "",
      CaregiverName: "",
      CaregiverCode: "",
      Category: "",
      SubCategory: "",
      Priority: "1",
      Status: "1",
      Subject: "",
      Note: "",
      Description: "",
      Attachments: [],
    },
  });
  const { id } = useParams();
  const dispatch = useDispatch();
  const location = useLocation();
  const locationCheck = location.pathname?.split("/")[3];
  const prevPath = location.state?.previousPath;

  const btnLoader = useSelector(
    (state) => state.apiStatus?.loading?.editTicket
  );
  const apiErrors = useSelector((state) => state.apiStatus?.error?.editTicket);
  const [assignUser, setAssignUser] = useState([]);
  const [data, setData] = useState({
    Type: "1",
    PatientName: "",
    AdmissionID: "",
    ContractName: "",
    CaregiverName: "",
    CaregiverCode: "",
    Category: "",
    SubCategory: "",
    Priority: "1",
    Status: "1",
    Subject: "",
    Note: "",
    Description: "",
    Attachments: [],
    AssignUser: [],
  });

  const [subCategories, setSubCategories] = useState([]);
  const users = useSelector((state) => state?.ticketing?.ticketsUsers);
  const categories = useSelector(
    (state) => state?.ticketing?.addCategories?.data
  );
  const dataLoading = useSelector(
    (state) => state?.ticketing?.loading?.TicketsGetById
  );

  const categoryOptions =
    categories?.length > 0
      ? categories.map((cat) => ({
          value: cat.id,
          label: cat.name,
        }))
      : [];
  const subCategoryOptions =
    subCategories?.length > 0
      ? subCategories.map((subCat) => ({
          value: subCat.id,
          label: subCat.name,
        }))
      : [];

  const formattedUsers = users?.data?.map((user) => ({
    value: user.Id,
    label: `${user.FirstName} ${user.LastName}`,
  }));

  const static_fields = useSelector((state) => state?.auth?.static_fields);
  const Priority = static_fields?.filter((item) => item?.Type === "Priority");
  const TicketType = static_fields?.filter(
    (item) => item?.Type === "TicketType"
  );
  const Status = static_fields?.filter((item) => item?.Type === "Status");

  const selectUser = () => {
    dispatch(TicketsUser());
  };

  const selectCategoryData = () => {
    dispatch(TicketsAddCategories());
  };

  const static_Fields = () => {
    dispatch(SystemMaster());
  };

  useEffect(() => {
    selectUser();
    selectCategoryData();
    static_Fields();
  }, []);

  const fetchTicketDetails = async () => {
    if (id) {
      const response = await dispatch(TicketsGetById(id)).unwrap();
      const ticketData = response?.data;
      if (ticketData) {
        setData({
          ...data,
          ...ticketData,
          Category: ticketData.Category?.Id || ticketData.Category || "",
          SubCategory:
            ticketData.SubCategory?.Id || ticketData.SubCategory || "",
          AssignUser: ticketData.AssignUser?.data || [],
        });
        setValue("Type", ticketData.Type || "1");
        setValue("PatientName", ticketData.PatientName || "");
        setValue("AdmissionID", ticketData.AdmissionID || "");
        setValue("ContractName", ticketData.ContractName || "");
        setValue("CaregiverName", ticketData.CaregiverName || "");
        setValue("CaregiverCode", ticketData.CaregiverCode || "");
        setValue(
          "Category",
          ticketData.Category?.Id || ticketData.Category || ""
        );
        setValue(
          "SubCategory",
          ticketData.SubCategory?.Id || ticketData.SubCategory || ""
        );
        setValue("Priority", ticketData.Priority || "1");
        setValue("Status", ticketData.Status || "1");
        setValue("Subject", ticketData.Subject || "");
        setValue("Note", ticketData.Note || "");
        setValue("Description", ticketData.Description || "");
        setValue("Attachments", ticketData.Attachments || []);
        if (ticketData.Category?.Id || ticketData.Category) {
          const selectedCat = categories?.find(
            (cat) => cat.id === (ticketData.Category?.Id || ticketData.Category)
          );
          setSubCategories(selectedCat?.children || []);
        }
      }
    }
  };

  useEffect(() => {
    fetchTicketDetails();
  }, [id]);

  useEffect(() => {
    const defaultSelectedUser = formattedUsers?.find(
      (user) => users?.data?.find((u) => u.Id === user.value)?.loggedUser
    );
    if (defaultSelectedUser) {
      setValue("GrantOwner", defaultSelectedUser.value);
      setData((prev) => ({ ...prev, GrantOwner: defaultSelectedUser.value }));
    }
  }, [users]);

  useEffect(() => {
    if (apiErrors && typeof apiErrors === "object") {
      Object.entries(apiErrors).forEach(([field, message]) => {
        if (field === "MultipleAssignments" && Array.isArray(message)) {
          message.forEach((err, index) => {
            Object.entries(err).forEach(([subField, subMessage]) => {
              setError(`AssignUser[${index}].${subField}`, {
                type: "manual",
                message: subMessage,
              });
            });
          });
        } else {
          setError(field, { type: "manual", message });
        }
      });
    }
  }, [apiErrors, setError]);

  const handleCategoryChange = (value) => {
    const selectedCat = categories?.find((cat) => cat.id === value);
    const newSubCategories = selectedCat ? selectedCat.children : [];
    setSubCategories(newSubCategories);
    setData((prev) => ({
      ...prev,
      Category: value || "",
      SubCategory: "",
    }));
    setValue("Category", value || "");
    setValue("SubCategory", "");
  };

  const handleSubCategoryChange = (value) => {
    setData((prev) => ({
      ...prev,
      SubCategory: value || "",
    }));
    setValue("SubCategory", value || "");
  };

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    const allowedExtensions = [
      ".jpg",
      ".jpeg",
      ".png",
      ".pdf",
      ".doc",
      ".docx",
      ".xlsx",
      ".csv",
      ".txt",
    ];
    const unsupportedFiles = files.filter(
      (file) =>
        !allowedExtensions.includes(
          `.${file.name.split(".").pop().toLowerCase()}`
        )
    );

    if (unsupportedFiles.length > 0) {
      setError("Attachments", {
        type: "manual",
        message: `Unsupported file types detected. Only ${allowedExtensions.join(
          ", "
        )} are allowed.`,
      });
      return; // Stop further processing if unsupported files are found
    }

    setData((prev) => ({
      ...prev,
      Attachments: [...(prev.Attachments || []), ...files],
    }));
    setValue("Attachments", [...(data.Attachments || []), ...files]);
    trigger("Attachments"); // Trigger validation for Attachments
  };

  const addUser = () => {
    const newAssignment = { id: generateId(), AssignUser: "", Description: "" };
    setAssignUser((prev) => [...prev, newAssignment]);
  };

  const removeUser = (id) => {
    const updatedAssignments = assignUser.filter((user) => user.id !== id);
    setAssignUser(updatedAssignments);
  };

  const handleMultiUserChange = (id, field, value) => {
    const updatedAssignments = assignUser.map((provider) =>
      provider.id === id ? { ...provider, [field]: value } : provider
    );
    setAssignUser(updatedAssignments);
  };

  const onSubmit = async (formData) => {
    // Validate assignUser state
    try {
      await assignUserSchema.validate(assignUser, { abortEarly: false });
    } catch (validationError) {
      validationError.inner.forEach((error) => {
        const index = error.path.match(/\[(\d+)\]/)?.[1];
        const field = error.path.split(".").pop();
        if (index && field) {
          setError(`AssignUser[${index}].${field}`, {
            type: "manual",
            message: error.message,
          });
        }
      });
      return;
    }

    // Ensure at least one assigned user (API-fetched or new)
    if (!data.AssignUser?.length && !assignUser.length) {
      setError("AssignUser", {
        type: "manual",
        message: "At least one assigned user is required",
      });
      return;
    }

    const formDataPayload = new FormData();
    const excludedKeys = [
      "Id",
      "CreatedAt",
      "CreateBy",
      "LastModified",
      "LastModifiedBy",
      "DaysOpen",
      "GrantOwner",
    ];
    const payload = {
      Type: formData.Type,
      PatientName: formData.PatientName,
      AdmissionID: formData.AdmissionID,
      ContractName: formData.ContractName,
      CaregiverName: formData.CaregiverName,
      CaregiverCode: formData.CaregiverCode,
      Category: formData.Category,
      SubCategory: formData.SubCategory,
      Priority: formData.Priority,
      Status: formData.Status,
      Subject: formData.Subject,
      Note: formData.Note,
      Description: formData.Description,
      AssignUser: assignUser,
      Attachments: formData.Attachments,
    };
    Object.keys(payload).forEach((key) => {
      if (excludedKeys.includes(key)) return;
      if (key === "AssignUser") {
        payload.AssignUser.forEach((assignment, index) => {
          formDataPayload.append(
            `MultipleAssignments[${index}][AssignUser]`,
            assignment.AssignUser || ""
          );
          formDataPayload.append(
            `MultipleAssignments[${index}][Description]`,
            assignment.Description || ""
          );
        });
      } else if (key === "Attachments") {
        if (Array.isArray(payload.Attachments)) {
          payload.Attachments.forEach((file) => {
            formDataPayload.append("Attachments", file);
          });
        }
      } else {
        formDataPayload.append(key, payload[key] ?? "");
      }
    });

    await dispatch(
      TicketEdit({ id, data: formDataPayload, buttonKey: "editTicket" })
    )
      .unwrap()
      .then(() => {
        fetchTicketDetails();
        setAssignUser([]);
      });
  };

  const assignedUserIds = data?.AssignUser?.map((user) => user.Id) || [];
  const filteredUsers =
    users?.data
      ?.filter((user) => !assignedUserIds.includes(user.Id))
      .map((user) => ({
        value: user.Id,
        label: `${user.FirstName} ${user.LastName}`,
      })) || [];

  const [assignUserToDelete, setAssignUserToDelete] = useState({
    ticketId: null,
    assignUserId: null,
  });

  const handleDeleteAssignUser = async (TicketId, AssignUserId) => {
    await dispatch(
      deleteAssignUser({
        ticketId: TicketId,
        assignUserId: AssignUserId,
        buttonKey: "deleteButton",
      })
    )
      .unwrap()
      .then(() => {
        fetchTicketDetails();
      });
  };

  const deleteLoading = useSelector(
    (state) => state.apiStatus.loading?.deleteButton
  );

  return (
    <>
      <UseTitle formattedTitle="Edit Ticket | Tickets | Ticketing System" />
      <div className="main-content">
        <div className="page-content">
          {dataLoading ? (
            <Loader />
          ) : (
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="container-fluid mt-2">
                <div className="row mt-2">
                  <div className="col-auto ms-auto">
                    <Link
                      className="ft-13 btn btn-danger btn-danger-new btn-padding me-1"
                      to={
                        prevPath
                          ? prevPath
                          : locationCheck === "my-tickets"
                          ? "/admin/ticketing-system/my-tickets"
                          : "/admin/ticketing-system/tickets"
                      }
                    >
                      Back to Tickets
                    </Link>
                    <button
                      type="submit"
                      className="btn btn-success btn-success-new text-white ft-13 btn-padding"
                      disabled={btnLoader}
                    >
                      {btnLoader ? (
                        <div className="flex items-center gap-2">
                          <div className="spinner-border h-[15px] w-[15px] text-light">
                            <span className="sr-only">Loading...</span>
                          </div>
                          Update Ticket
                        </div>
                      ) : (
                        <>
                          <i className="ri-file-add-line" /> Update Ticket
                        </>
                      )}
                    </button>
                  </div>
                </div>
                <div className="row mt-2 relative z-[2]">
                  <div className="col-xl-12">
                    <div className="card card-bx m-b30">
                      <div className="card-header px-3 py-2 bg-success">
                        <h4 className="title mb-0 text-white">Edit Ticket</h4>
                      </div>
                      <div className="card-body px-3 pt-3 pb-2">
                        <div className="row">
                          <div className="col-12 mb-3">
                            <div className="compliance-content-block bg-light px-3 py-3 border">
                              <div className="row">
                                <div className="col-sm-3 mb-1">
                                  <label className="form-label mb-0 text-dark">
                                    Type <span className="text-red-500">*</span>
                                  </label>
                                  <Controller
                                    name="Type"
                                    control={control}
                                    render={({ field }) => (
                                      <select
                                        {...field}
                                        className={`form-select form-select-sm ${
                                          errors.Type ? "is-invalid" : ""
                                        }`}
                                        onChange={(e) => {
                                          field.onChange(e);
                                          setData((prev) => ({
                                            ...prev,
                                            Type: e.target.value,
                                          }));
                                        }}
                                      >
                                        {TicketType?.map((type) => (
                                          <option
                                            key={type.Id}
                                            value={type.FieldValue}
                                          >
                                            {type.FieldLabel}
                                          </option>
                                        ))}
                                      </select>
                                    )}
                                  />
                                  {errors.Type && (
                                    <div className="invalid-feedback">
                                      {errors.Type.message}
                                    </div>
                                  )}
                                </div>
                                {data.Type == "1" && (
                                  <>
                                    <div className="col-sm-3">
                                      <label className="form-label mb-0 text-dark">
                                        Patient Name{" "}
                                        <span className="text-red-500">*</span>
                                      </label>
                                      <Controller
                                        name="PatientName"
                                        control={control}
                                        render={({ field }) => (
                                          <input
                                            {...field}
                                            maxLength={100}
                                            placeholder="Patient Name"
                                            className={`form-control form-control-sm ${
                                              errors.PatientName
                                                ? "is-invalid"
                                                : ""
                                            }`}
                                            onChange={(e) => {
                                              field.onChange(e);
                                              setData((prev) => ({
                                                ...prev,
                                                PatientName: e.target.value,
                                              }));
                                            }}
                                          />
                                        )}
                                      />
                                      {errors.PatientName && (
                                        <div className="invalid-feedback">
                                          {errors.PatientName.message}
                                        </div>
                                      )}
                                    </div>
                                    <div className="col-sm-3">
                                      <label className="form-label mb-0 text-dark">
                                        Admission Id{" "}
                                        <span className="text-red-500">*</span>
                                      </label>
                                      <Controller
                                        name="AdmissionID"
                                        control={control}
                                        render={({ field }) => (
                                          <input
                                            {...field}
                                            maxLength={100}
                                            placeholder="Admission ID"
                                            className={`form-control form-control-sm ${
                                              errors.AdmissionID
                                                ? "is-invalid"
                                                : ""
                                            }`}
                                            onChange={(e) => {
                                              field.onChange(e);
                                              setData((prev) => ({
                                                ...prev,
                                                AdmissionID: e.target.value,
                                              }));
                                            }}
                                          />
                                        )}
                                      />
                                      {errors.AdmissionID && (
                                        <div className="invalid-feedback">
                                          {errors.AdmissionID.message}
                                        </div>
                                      )}
                                    </div>
                                  </>
                                )}
                                {data.Type == "2" && (
                                  <div className="col-sm-3">
                                    <label className="form-label mb-0 text-dark">
                                      Contract Name{" "}
                                      <span className="text-red-500">*</span>
                                    </label>
                                    <Controller
                                      name="ContractName"
                                      control={control}
                                      render={({ field }) => (
                                        <input
                                          {...field}
                                          maxLength={100}
                                          placeholder="Contract Name"
                                          className={`form-control form-control-sm ${
                                            errors.ContractName
                                              ? "is-invalid"
                                              : ""
                                          }`}
                                          onChange={(e) => {
                                            field.onChange(e);
                                            setData((prev) => ({
                                              ...prev,
                                              ContractName: e.target.value,
                                            }));
                                          }}
                                        />
                                      )}
                                    />
                                    {errors.ContractName && (
                                      <div className="invalid-feedback">
                                        {errors.ContractName.message}
                                      </div>
                                    )}
                                  </div>
                                )}
                                {data.Type == "3" && (
                                  <>
                                    <div className="col-sm-3">
                                      <label className="form-label mb-0 text-dark">
                                        Caregiver Name{" "}
                                        <span className="text-red-500">*</span>
                                      </label>
                                      <Controller
                                        name="CaregiverName"
                                        control={control}
                                        render={({ field }) => (
                                          <input
                                            {...field}
                                            maxLength={100}
                                            placeholder="Caregiver Name"
                                            className={`form-control form-control-sm ${
                                              errors.CaregiverName
                                                ? "is-invalid"
                                                : ""
                                            }`}
                                            onChange={(e) => {
                                              field.onChange(e);
                                              setData((prev) => ({
                                                ...prev,
                                                CaregiverName: e.target.value,
                                              }));
                                            }}
                                          />
                                        )}
                                      />
                                      {errors.CaregiverName && (
                                        <div className="invalid-feedback">
                                          {errors.CaregiverName.message}
                                        </div>
                                      )}
                                    </div>
                                    <div className="col-sm-3">
                                      <label className="form-label mb-0 text-dark">
                                        Caregiver Code{" "}
                                        <span className="text-red-500">*</span>
                                      </label>
                                      <Controller
                                        name="CaregiverCode"
                                        control={control}
                                        render={({ field }) => (
                                          <input
                                            {...field}
                                            maxLength={100}
                                            placeholder="Caregiver Code"
                                            className={`form-control form-control-sm ${
                                              errors.CaregiverCode
                                                ? "is-invalid"
                                                : ""
                                            }`}
                                            onChange={(e) => {
                                              field.onChange(e);
                                              setData((prev) => ({
                                                ...prev,
                                                CaregiverCode: e.target.value,
                                              }));
                                            }}
                                          />
                                        )}
                                      />
                                      {errors.CaregiverCode && (
                                        <div className="invalid-feedback">
                                          {errors.CaregiverCode.message}
                                        </div>
                                      )}
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="col-3">
                            <label className="form-label mb-0 text-dark">
                              Category <span className="text-red-500">*</span>
                            </label>
                            <Controller
                              name="Category"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  classNamePrefix="react-select"
                                  options={categoryOptions}
                                  value={
                                    categoryOptions.find(
                                      (option) => option.value === field.value
                                    ) || null
                                  }
                                  onChange={(selectedOption) => {
                                    field.onChange(selectedOption?.value || "");
                                    handleCategoryChange(
                                      selectedOption?.value || ""
                                    );
                                  }}
                                  onMenuOpen={() => selectCategoryData()}
                                  isClearable
                                  className={
                                    errors.Category ? "is-invalid" : ""
                                  }
                                />
                              )}
                            />
                            {errors.Category && (
                              <div className="invalid-feedback d-block">
                                {errors.Category.message}
                              </div>
                            )}
                          </div>
                          <div className="col-3 mb-2">
                            <label className="form-label mb-0 text-dark">
                              Sub-Category{" "}
                              <span className="text-red-500">*</span>
                            </label>
                            <Controller
                              name="SubCategory"
                              control={control}
                              render={({ field }) => (
                                <Select
                                  classNamePrefix="react-select"
                                  options={subCategoryOptions}
                                  value={
                                    subCategoryOptions.find(
                                      (option) => option.value === field.value
                                    ) || null
                                  }
                                  onChange={(selectedOption) => {
                                    field.onChange(selectedOption?.value || "");
                                    handleSubCategoryChange(
                                      selectedOption?.value || ""
                                    );
                                  }}
                                  isClearable
                                  className={
                                    errors.SubCategory ? "is-invalid" : ""
                                  }
                                  styles={{
                                    control: (base) => ({
                                      ...base,
                                      minHeight: "25px",
                                      fontSize: "0.75rem",
                                      height: "27px",
                                      borderColor: errors.SubCategory
                                        ? "#dc3545"
                                        : base.borderColor,
                                      boxShadow: "none",
                                    }),
                                  }}
                                />
                              )}
                            />
                            {errors.SubCategory && (
                              <div className="invalid-feedback d-block">
                                {errors.SubCategory.message}
                              </div>
                            )}
                          </div>
                          <div className="col-6 row">
                            <div className="col-4 mb-2">
                              <label className="form-label mb-0 text-dark">
                                Last Modified{" "}
                                <span className="text-red-500">*</span>
                              </label>
                              {console.log(data.LastModified)}
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                disabled
                                value={
                                  DateFromISOString(data.LastModified) +
                                    " " +
                                    TimeFromISOString(data.LastModified) || ""
                                }
                              />
                            </div>
                            <div className="col-4 mb-2">
                              <label className="form-label mb-0 text-dark">
                                Last Modified by{" "}
                                <span className="text-red-500">*</span>
                              </label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                disabled
                                value={data.LastModifiedBy || ""}
                              />
                            </div>
                            <div className="col-4 mb-2">
                              <label className="form-label mb-0 text-dark">
                                Date Created{" "}
                                <span className="text-red-500">*</span>
                              </label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                disabled
                                value={
                                  DateFromISOString(data.CreatedAt) +
                                    " " +
                                    TimeFromISOString(data.CreatedAt) || ""
                                }
                              />
                            </div>
                          </div>
                          <div className="col-3 mb-2">
                            <label className="form-label mb-0 text-dark">
                              Priority <span className="text-red-500">*</span>
                            </label>
                            <Controller
                              name="Priority"
                              control={control}
                              render={({ field }) => (
                                <select
                                  {...field}
                                  className={`form-select form-select-sm ${
                                    errors.Priority ? "is-invalid" : ""
                                  }`}
                                  onChange={(e) => {
                                    field.onChange(e);
                                    setData((prev) => ({
                                      ...prev,
                                      Priority: e.target.value,
                                    }));
                                  }}
                                >
                                  {Priority.map((option) => (
                                    <option
                                      key={option.Id}
                                      value={option.FieldValue}
                                    >
                                      {option.FieldLabel}
                                    </option>
                                  ))}
                                </select>
                              )}
                            />
                            {errors.Priority && (
                              <div className="invalid-feedback">
                                {errors.Priority.message}
                              </div>
                            )}
                          </div>
                          <div className="col-3 mb-2">
                            <label className="form-label mb-0 text-dark">
                              Status <span className="text-red-500">*</span>
                            </label>
                            <Controller
                              name="Status"
                              control={control}
                              render={({ field }) => (
                                <select
                                  {...field}
                                  className={`form-select form-select-sm ${
                                    errors.Status ? "is-invalid" : ""
                                  }`}
                                  onChange={(e) => {
                                    field.onChange(e);
                                    setData((prev) => ({
                                      ...prev,
                                      Status: e.target.value,
                                    }));
                                  }}
                                >
                                  {Status?.map((option) => (
                                    <option
                                      key={option.Id}
                                      value={option.FieldValue}
                                    >
                                      {option.FieldLabel}
                                    </option>
                                  ))}
                                </select>
                              )}
                            />
                            {errors.Status && (
                              <div className="invalid-feedback">
                                {errors.Status.message}
                              </div>
                            )}
                          </div>
                          <div className="col-6 row">
                            <div className="col-4 mb-2">
                              <label className="form-label mb-0">
                                Days Open{" "}
                                <span className="text-red-500">*</span>
                              </label>
                              <input
                                type="text"
                                value={data.DaysOpen || ""}
                                disabled
                                className="form-control form-control-sm"
                              />
                            </div>
                            <div className="col-4 mb-2">
                              <label className="form-label mb-0">
                                Created By{" "}
                                <span className="text-red-500">*</span>
                              </label>
                              <input
                                type="text"
                                value={data.CreateBy || ""}
                                disabled
                                className="form-control form-control-sm"
                              />
                            </div>
                            <div className="col-4 mb-2">
                              <label className="form-label mb-0">
                                Grant Owner{" "}
                                <span className="text-red-500">*</span>
                              </label>
                              <input
                                type="text"
                                disabled
                                value={data.GrantOwner || ""}
                                className="form-control form-control-sm"
                              />
                            </div>
                          </div>
                          <div className="col-sm-6 mb-2">
                            <label className="form-label mb-0 text-dark">
                              Subject <span className="text-red-500">*</span>
                            </label>
                            <Controller
                              name="Subject"
                              control={control}
                              render={({ field }) => (
                                <textarea
                                  {...field}
                                  rows={5}
                                  className={`form-control p-2 ${
                                    errors.Subject ? "is-invalid" : ""
                                  }`}
                                  placeholder="Subject"
                                  onChange={(e) => {
                                    field.onChange(e);
                                    setData((prev) => ({
                                      ...prev,
                                      Subject: e.target.value,
                                    }));
                                  }}
                                />
                              )}
                            />
                            {errors.Subject && (
                              <div className="invalid-feedback">
                                {errors.Subject.message}
                              </div>
                            )}
                          </div>
                          <div className="col-sm-6 mb-2">
                            <label className="form-label mb-0 text-dark">
                              Latest Note
                            </label>
                            <Controller
                              name="Note"
                              control={control}
                              render={({ field }) => (
                                <textarea
                                  {...field}
                                  rows={5}
                                  className={`form-control p-2 ${
                                    errors.Note ? "is-invalid" : ""
                                  }`}
                                  placeholder="Note"
                                  onChange={(e) => {
                                    field.onChange(e);
                                    setData((prev) => ({
                                      ...prev,
                                      Note: e.target.value,
                                    }));
                                  }}
                                />
                              )}
                            />
                            {errors.Note && (
                              <div className="invalid-feedback">
                                {errors.Note.message}
                              </div>
                            )}
                          </div>
                          <div className="col-sm-6 mb-2">
                            <label className="form-label mb-0 text-dark">
                              Description
                            </label>
                            <Controller
                              name="Description"
                              control={control}
                              render={({ field }) => (
                                <ReactQuill
                                  value={field.value || ""}
                                  onChange={(value) => {
                                    field.onChange(value);
                                    setData((prev) => ({
                                      ...prev,
                                      Description: value,
                                    }));
                                  }}
                                  className={
                                    errors.Description ? "is-invalid" : ""
                                  }
                                />
                              )}
                            />
                            {errors.Description && (
                              <div className="invalid-feedback">
                                {errors.Description.message}
                              </div>
                            )}
                          </div>
                          <div className="col-sm-6 mb-2">
                            <div className="example">
                              <label className="form-label mb-0 text-dark">
                                Add Attachments{" "}
                                <span className="text-xs text-gray-500 font-normal">
                                  (Allowed: .jpg, .jpeg, .png, .pdf, .doc,
                                  .docx, .xlsx, .csv, .txt)
                                </span>
                              </label>
                              {data?.Attachments?.length > 0 && (
                                <div className="mb-2">
                                  <span className="text-primary me-2">
                                    Current File :
                                  </span>
                                  {console.log(data.Attachments)}
                                  <span className="text-decoration-underline text-dark">
                                    {data.Attachments.length === 1
                                      ? data.Attachments[0].OriginalName
                                      : `${data.Attachments.length} files`}
                                  </span>
                                </div>
                              )}
                              <Controller
                                name="Attachments"
                                control={control}
                                render={({ field }) => (
                                  <input
                                    type="file"
                                    className={`form-control p-2 ${
                                      errors.Attachments ? "is-invalid" : ""
                                    }`}
                                    onChange={(e) => {
                                      handleFileChange(e);
                                      field.onChange(
                                        Array.from(e.target.files)
                                      );
                                    }}
                                    multiple
                                    accept=".jpg, .jpeg, .png, .pdf, .doc, .docx, .xlsx, .csv, .txt"
                                  />
                                )}
                              />
                              {errors.Attachments && (
                                <div className="invalid-feedback d-block">
                                  {errors.Attachments.message}
                                </div>
                              )}
                            </div>
                          </div>
                          {data?.AssignUser?.length > 0 && (
                            <div className="col-sm-12 mb-2">
                              <table className="table table-replicationd-etails mb-0">
                                <thead>
                                  <tr>
                                    <th
                                      width="20%"
                                      className="py-1 align-middle"
                                    >
                                      Assign User
                                    </th>
                                    <th className="py-1 align-middle">
                                      Description
                                    </th>
                                    <th className="py-1 align-middle text-center">
                                      Actions
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {data?.AssignUser?.map((item) => (
                                    <tr key={item.Id}>
                                      <td width="20%">
                                        <input
                                          type="text"
                                          className="form-control form-control-sm"
                                          value={`${item.FirstName} ${item.LastName}`}
                                          readOnly
                                        />
                                      </td>
                                      <td width="65%">
                                        <input
                                          autoComplete="off"
                                          type="text"
                                          value={item.Description || ""}
                                          className="form-control form-control-sm"
                                          readOnly
                                        />
                                      </td>
                                      <td className="text-center" width="15%">
                                        <button
                                          type="button"
                                          className="btn btn-danger btn-danger-new btn-sm"
                                          data-bs-target="#deleteAssignUserEdit"
                                          data-bs-toggle="modal"
                                          onClick={() =>
                                            setAssignUserToDelete({
                                              ticketId: data.Id,
                                              assignUserId: item.Id,
                                            })
                                          }
                                          disabled={
                                            data?.AssignUser?.length <= 1
                                          }
                                        >
                                          <i className="ri-delete-bin-6-line label-icon align-middle" />
                                        </button>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                          <div className="col-sm-12 mb-2">
                            <table className="table table-replicationd-etails mb-0">
                              <thead>
                                <tr>
                                  <th width="20%" className="py-1 align-middle">
                                    Assign User{" "}
                                    <span className="text-red-500">*</span>
                                  </th>
                                  <th className="py-1 align-middle" width="65%">
                                    Description
                                  </th>
                                  <th className="py-1 text-center cursor-pointer w-[150px] min-w-[150px]">
                                    Actions
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td colSpan={2}>
                                    {errors.AssignUser && (
                                      <div className="invalid-feedback d-block">
                                        {errors.AssignUser.message}
                                      </div>
                                    )}
                                  </td>
                                  <td className="text-end p-2">
                                    <button
                                      type="button"
                                      className="btn btn-success btn-success-new ft-12 btn-round btn-sm-new green-btn"
                                      onClick={addUser}
                                    >
                                      + Add
                                    </button>
                                  </td>
                                </tr>
                                {assignUser?.map((item, i) => (
                                  <tr key={item.id}>
                                    <td>
                                      <Select
                                        options={filteredUsers}
                                        value={
                                          filteredUsers.find(
                                            (user) =>
                                              user.value === item.AssignUser
                                          ) || null
                                        }
                                        onChange={(selected) => {
                                          handleMultiUserChange(
                                            item.id,
                                            "AssignUser",
                                            selected ? selected.value : ""
                                          );
                                        }}
                                        className={
                                          errors.AssignUser?.[i]?.AssignUser
                                            ? "is-invalid"
                                            : ""
                                        }
                                        isClearable
                                        isSearchable
                                      />
                                      {errors.AssignUser?.[i]?.AssignUser && (
                                        <div className="invalid-feedback d-block">
                                          {
                                            errors.AssignUser[i]?.AssignUser
                                              ?.message
                                          }
                                        </div>
                                      )}
                                    </td>
                                    <td>
                                      <input
                                        autoComplete="off"
                                        type="text"
                                        value={item.Description || ""}
                                        className={`form-control form-control-sm ${
                                          errors.AssignUser?.[i]?.Description
                                            ? "is-invalid"
                                            : ""
                                        }`}
                                        placeholder="Description"
                                        onChange={(e) =>
                                          handleMultiUserChange(
                                            item.id,
                                            "Description",
                                            e.target.value
                                          )
                                        }
                                      />
                                      {errors.AssignUser?.[i]?.Description && (
                                        <div className="invalid-feedback d-block">
                                          {
                                            errors.AssignUser[i]?.Description
                                              ?.message
                                          }
                                        </div>
                                      )}
                                    </td>
                                    <td className="text-end">
                                      <button
                                        type="button"
                                        className="btn text-nowrap btn-danger ft-12 btn-round btn-sm-new green-btn"
                                        onClick={() => removeUser(item.id)}
                                      >
                                        <i className="ri-delete-bin-fill label-icon align-middle me-1" />{" "}
                                        Remove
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
          )}
          <div
            className="modal fade"
            id="deleteAssignUserEdit"
            tabIndex="-1"
            aria-labelledby="delete_Assign_User_Edit"
            aria-hidden="true"
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content rounded-md overflow-hidden shadow-lg border-0 bg-transparent">
                <div className="bg-green-600 px-3 py-2 flex items-center justify-between">
                  <h5 className="text-white text-lg font-semibold">
                    Delete Assign User
                  </h5>
                  <button
                    type="button"
                    className="text-white text-4xl"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>
                <div className="px-5 py-4 text-center bg-white">
                  <p className="text-gray-700 text-lg font-medium">
                    Do you want to delete this AssignUser?
                  </p>
                </div>
                <div className="px-6 py-3 bg-gray-100 flex justify-end items-center gap-2">
                  <button
                    type="button"
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded flex items-center gap-1"
                    data-bs-dismiss="modal"
                    disabled={deleteLoading}
                  >
                    <i className="ri-close-line align-bottom" /> No
                  </button>
                  <button
                    type="button"
                    className="bg-teal-500 hover:bg-teal-600 text-white px-3 py-2 rounded flex items-center gap-1"
                    onClick={async () => {
                      if (
                        assignUserToDelete.ticketId &&
                        assignUserToDelete.assignUserId
                      ) {
                        await handleDeleteAssignUser(
                          assignUserToDelete.ticketId,
                          assignUserToDelete.assignUserId
                        );
                        setAssignUserToDelete({
                          ticketId: null,
                          assignUserId: null,
                        });
                        document
                          .getElementById(
                            "close-delete-assignUserEdit-modal-btn"
                          )
                          ?.click();
                      }
                    }}
                    disabled={deleteLoading}
                  >
                    {deleteLoading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm text-white"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        <span className="ms-2">Deleting...</span>
                      </>
                    ) : (
                      <>
                        <i className="ri-check-line me-1" /> Yes
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    id="close-delete-assignUserEdit-modal-btn"
                    data-bs-dismiss="modal"
                    className="hidden"
                  ></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditTicket;
