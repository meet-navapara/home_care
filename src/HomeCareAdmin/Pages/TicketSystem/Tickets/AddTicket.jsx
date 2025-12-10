import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Select from "react-select";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
  TicketAdd,
  TicketsAddCategories,
  TicketsUser,
} from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { SystemMaster } from "../../../../Redux/Thunks/AuthThunks";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import { clearError } from "../../../../Redux/Slices/ApiStatusSlice";
import { AsyncPaginate } from "react-select-async-paginate";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { yupResolver } from "@hookform/resolvers/yup";
import { AddTicketSchema } from "../../../../FormsValidations/Validations";
import { generateId } from "../../../../Utility/GenerateId/GenerateId";

const AddTicket = () => {
  const {
    handleSubmit,
    control,
    setValue,
    setError,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(AddTicketSchema),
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
      GrantOwner: "",
      Subject: "",
      Note: "",
      Description: "",
      MultipleAssignments: [],
      Attachments: [],
      InCommingAttachments: [],
    },
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const btnLoader = useSelector((state) => state.apiStatus?.loading?.addTicket);
  const apiErrors = useSelector((state) => state.apiStatus?.error?.addTicket);
  const locationCheck = location.pathname?.split("/")[3];
  const { state } = location || {};
  const {
    Subject,
    Description,
    IncomingEmailId,
    attachments,
    redirectTo,
    previousPath,
  } = state || {};
  let prevPath = location.state?.previousPath;

  const [data, setData] = useState({
    Type: "1",
    PatientName: "",
    AdmissionID: "",
    ContractName: "",
    CaregiverName: "",
    CaregiverCode: "",
    Category: "",
    SubCategory: "",
    IncomingEmailId: IncomingEmailId || "",
    Priority: "1",
    GrantOwner: "",
    Subject: Subject || "",
    Note: "",
    Description: Description || "",
    Attachments: [],
    MultipleAssignments: [],
    InCommingAttachments: attachments || [],
  });
  const [subCategories, setSubCategories] = useState([]);

  const users = useSelector((state) => state?.ticketing?.ticketsUsers);
  const categories = useSelector((state) => state?.ticketing?.addCategories);

  const formattedUsers = users?.data?.map((user) => ({
    value: user.Id,
    label: `${user.FirstName} ${user.LastName}`,
  }));

  const static_fields = useSelector((state) => state?.auth?.static_fields);
  const Priority = static_fields?.filter((item) => item?.Type === "Priority");
  const TicketType = static_fields?.filter(
    (item) => item?.Type === "TicketType"
  );

  const categoryOptions = categories?.data?.map((category) => ({
    value: category.id,
    label: category.name,
  }));

  const selectUser = () => {
    dispatch(TicketsUser());
  };

  const static_Fields = () => {
    dispatch(SystemMaster());
  };

  useEffect(() => {
    selectUser();
    static_Fields();
  }, []);

  const [key, setKey] = useState(0);
  const [subCatKey, setSubCatKey] = useState(0);

  const selectCategoryData = useCallback(
    async (search, loadedOptions, { page }) => {
      const res = await dispatch(
        TicketsAddCategories({ Page: page, CategoryName: search })
      );
      const data = res?.payload?.data || [];
      const totalCount = res?.payload?.total || 0;
      const options = data.map((item) => ({
        value: item.id,
        label: item.name,
      }));
      return {
        options,
        hasMore: loadedOptions.length + options.length < totalCount,
        additional: { page: page + 1 },
      };
    },
    [dispatch]
  );

  const handleMenuClose = () => {
    setKey((prevKey) => prevKey + 1);
  };

  const selectSubCategoryData = async (search, loadedOptions, { page }) => {
    const parentCat = categories?.data?.find((cat) => cat.id === data.Category);
    const allSubCategories = parentCat?.children || [];
    const pageSize = 10;
    const startIndex = (page - 1) * pageSize;
    const pageData = allSubCategories.slice(startIndex, startIndex + pageSize);
    const options = pageData.map((item) => ({
      label: item.name,
      value: item.id,
    }));
    return {
      options,
      hasMore: startIndex + pageSize < allSubCategories.length,
      additional: { page: page + 1 },
    };
  };

  useEffect(() => {
    if (state) {
      setValue("Subject", Subject || "");
      setValue("Description", Description || "");
      setValue("IncomingEmailId", IncomingEmailId || "");
      setValue("InCommingAttachments", attachments || []);
      setData((prev) => ({
        ...prev,
        Subject: Subject || "",
        Description: Description || "",
        IncomingEmailId: IncomingEmailId || "",
        InCommingAttachments: attachments || [],
      }));
    }
  }, [state, setValue]);

  useEffect(() => {
    const defaultSelectedUser = formattedUsers?.find(
      (user) => users?.data?.find((u) => u.Id === user.value)?.loggedUser
    );
    if (defaultSelectedUser) {
      setValue("GrantOwner", defaultSelectedUser.value);
      setData((prev) => ({ ...prev, GrantOwner: defaultSelectedUser.value }));
    }
  }, [users, setValue]);

  useEffect(() => {
    if (apiErrors && typeof apiErrors === "object") {
      Object.entries(apiErrors).forEach(([field, message]) => {
        if (field === "MultipleAssignments" && Array.isArray(message)) {
          message.forEach((err, index) => {
            Object.entries(err).forEach(([subField, subMessage]) => {
              setError(`MultipleAssignments[${index}].${subField}`, {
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
    const selectedCat = categories?.data?.find((cat) => cat.id === value);
    const newSubCategories = selectedCat ? selectedCat.children : [];
    setSubCategories(newSubCategories);
    setData((prev) => ({
      ...prev,
      Category: value || "",
      SubCategory: "",
    }));
    setValue("Category", value || "");
    setValue("SubCategory", "");
    setSubCatKey((prev) => prev + 1);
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
    setData((prev) => ({
      ...prev,
      MultipleAssignments: [...prev.MultipleAssignments, newAssignment],
    }));
    setValue("MultipleAssignments", [
      ...data.MultipleAssignments,
      newAssignment,
    ]);
  };

  const removeUser = (id) => {
    const updatedAssignments = data.MultipleAssignments.filter(
      (provider) => provider.id !== id
    );
    setData((prev) => ({
      ...prev,
      MultipleAssignments: updatedAssignments,
    }));
    setValue("MultipleAssignments", updatedAssignments);
  };

  const handleMultiUserChange = (id, field, value) => {
    const updatedAssignments = data.MultipleAssignments.map((provider) =>
      provider.id === id ? { ...provider, [field]: value } : provider
    );
    setData((prev) => ({
      ...prev,
      MultipleAssignments: updatedAssignments,
    }));
    setValue("MultipleAssignments", updatedAssignments, {
      shouldValidate: true,
    });
  };

  const onSubmit = async (formData) => {
    const formDataPayload = new FormData();
    Object.keys(formData).forEach((key) => {
      if (key === "MultipleAssignments") {
        formData.MultipleAssignments.forEach((assignment, index) => {
          formDataPayload.append(
            `MultipleAssignments[${index}][AssignUser]`,
            assignment.AssignUser
          );
          formDataPayload.append(
            `MultipleAssignments[${index}][Description]`,
            assignment.Description || ""
          );
        });
      } else if (key === "Attachments") {
        if (Array.isArray(formData.Attachments)) {
          formData.Attachments.forEach((file) => {
            formDataPayload.append(`Attachments`, file);
          });
        }
      } else if (key === "InCommingAttachments") {
        if (Array.isArray(formData.InCommingAttachments)) {
          formData.InCommingAttachments.forEach((file) => {
            formDataPayload.append(
              `InCommingAttachments`,
              JSON.stringify(file)
            );
          });
        }
      } else {
        formDataPayload.append(key, formData[key] ?? "");
      }
    });

    await dispatch(TicketAdd({ data: formDataPayload, buttonKey: "addTicket" }))
      .unwrap()
      .then(() => {
        navigate(
          previousPath || redirectTo || "/admin/ticketing-system/tickets"
        );
      });
  };

  let backToPath = "";
  if (prevPath) {
    backToPath = prevPath;
  } else if (locationCheck === "my-tickets") {
    backToPath = "/admin/ticketing-system/my-tickets";
  }

  return (
    <>
      <UseTitle formattedTitle="Add Ticket | Tickets | Ticketing System" />
      <div className="main-content">
        <div className="page-content">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="container-fluid mt-2">
              <div className="row mt-2">
                <div className="col-auto ms-auto">
                  <Link
                    className="ft-13 btn btn-danger btn-danger-new btn-padding me-1"
                    to={backToPath || previousPath || redirectTo}
                    onClick={() => dispatch(clearError())}
                  >
                    Back to Tickets
                  </Link>
                  <button
                    className="btn btn-success btn-success-new text-white ft-13 btn-padding"
                    disabled={btnLoader}
                  >
                    {btnLoader ? (
                      <div className="flex items-center gap-2">
                        <div
                          className="spinner-border h-[15px] w-[15px] text-light"
                          role="status"
                        >
                          <span className="sr-only">Loading...</span>
                        </div>
                        Add Ticket
                      </div>
                    ) : (
                      <>
                        <i className="ri-file-add-line" /> Add Ticket
                      </>
                    )}
                  </button>
                </div>
              </div>
              <div className="row mt-2 relative z-[2]">
                <div className="col-xl-12">
                  <div className="card card-bx m-b30">
                    <div className="card-header px-3 py-2 bg-success">
                      <h4 className="title mb-0 text-white">Add Ticket</h4>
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
                                      {TicketType.map((type) => (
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
                              {data.Type === "1" && (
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
                              {data.Type === "2" && (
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
                              {data.Type === "3" && (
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
                              <AsyncPaginate
                                key={key}
                                loadOptions={selectCategoryData}
                                additional={{ page: 1 }}
                                isClearable
                                onMenuClose={handleMenuClose}
                                value={
                                  categoryOptions?.find(
                                    (opt) => opt.value === field.value
                                  ) || null
                                }
                                onChange={(selectedOption) => {
                                  field.onChange(selectedOption?.value || "");
                                  handleCategoryChange(
                                    selectedOption?.value || ""
                                  );
                                }}
                                menuPortalTarget={document.body}
                                styles={{
                                  menuPortal: (base) => ({
                                    ...base,
                                    zIndex: 9,
                                  }),
                                }}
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
                            Sub-Category <span className="text-red-500">*</span>
                          </label>
                          <Controller
                            name="SubCategory"
                            control={control}
                            render={({ field }) => (
                              <AsyncPaginate
                                key={subCatKey}
                                value={
                                  field.value
                                    ? {
                                        label:
                                          subCategories.find(
                                            (sub) => sub.id === field.value
                                          )?.name || "",
                                        value: field.value,
                                      }
                                    : null
                                }
                                loadOptions={selectSubCategoryData}
                                defaultOptions
                                additional={{ page: 1 }}
                                onChange={(selectedOption) => {
                                  field.onChange(selectedOption?.value || "");
                                  setData((prev) => ({
                                    ...prev,
                                    SubCategory: selectedOption?.value || "",
                                  }));
                                }}
                                onMenuClose={() => setSubCatKey(0)}
                                menuPortalTarget={document.body}
                                styles={{
                                  menuPortal: (base) => ({
                                    ...base,
                                    zIndex: 9999,
                                  }),
                                }}
                                isClearable
                              />
                            )}
                          />
                          {errors.SubCategory && (
                            <div className="invalid-feedback d-block">
                              {errors.SubCategory.message}
                            </div>
                          )}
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
                                {Priority?.map((priority) => (
                                  <option
                                    key={priority.Id}
                                    value={priority.FieldValue}
                                  >
                                    {priority.FieldLabel}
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
                          <label className="form-label mb-0">
                            Grant Owner <span className="text-red-500">*</span>
                          </label>
                          <Controller
                            name="GrantOwner"
                            control={control}
                            render={({ field }) => (
                              <Select
                                options={formattedUsers}
                                value={
                                  formattedUsers?.find(
                                    (user) => user.value === field.value
                                  ) || null
                                }
                                onChange={(selected) => {
                                  field.onChange(selected?.value || "");
                                  setData((prev) => ({
                                    ...prev,
                                    GrantOwner: selected?.value || "",
                                  }));
                                }}
                                isSearchable
                                className={`form-select form-select-sm p-0 ${
                                  errors.GrantOwner ? "is-invalid" : "border-0"
                                }`}
                              />
                            )}
                          />
                          {errors.GrantOwner && (
                            <div className="invalid-feedback">
                              {errors.GrantOwner.message}
                            </div>
                          )}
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
                          <div className="example mb-2">
                            <label className="form-label mb-0 text-dark">
                              Add Attachments{" "}
                              <span className="text-xs text-gray-500 font-normal">
                                (Allowed: .jpg, .jpeg, .png, .pdf, .doc, .docx, .xlsx, .csv, .txt)
                              </span>
                            </label>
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
                                    field.onChange(Array.from(e.target.files));
                                    trigger("Attachments"); // Trigger validation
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
                          {Array.isArray(data?.InCommingAttachments) &&
                            data.InCommingAttachments.length > 0 && (
                              <div className="mb-2">
                                <label className="form-label mb-1 text-dark">
                                  Incoming Attachments
                                </label>
                                <div className="border rounded p-3 text-dark">
                                  {data.InCommingAttachments.map(
                                    (item, index) => (
                                      <div key={index} className="mb-2">
                                        <span className="d-block">
                                          📎{" "}
                                          <a href="#" rel="noopener noreferrer">
                                            {item?.OriginalName ||
                                              `Attachment ${index + 1}`}
                                          </a>
                                        </span>
                                      </div>
                                    )
                                  )}
                                </div>
                              </div>
                            )}
                        </div>
                        <div className="col-sm-12 mb-2">
                          <table className="table table-replicationd-etails mb-0">
                            <thead>
                              <tr>
                                <th width="20%" className="py-1 align-middle">
                                  Assign User{" "}
                                  <span className="text-red-500">*</span>
                                </th>
                                <th className="py-1 align-middle">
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
                                  {errors.MultipleAssignments && (
                                    <div className="invalid-feedback d-block">
                                      {errors.MultipleAssignments.message}
                                    </div>
                                  )}
                                </td>
                                <td className="text-end p-2" colSpan={4}>
                                  <button
                                    type="button"
                                    className="btn btn-success btn-success-new ft-12 btn-round btn-sm-new green-btn"
                                    onClick={addUser}
                                  >
                                    + Add
                                  </button>
                                </td>
                              </tr>
                              {data?.MultipleAssignments.map((item, i) => (
                                <tr key={item.id}>
                                  <td>
                                    <Controller
                                      name={`MultipleAssignments[${i}].AssignUser`}
                                      control={control}
                                      render={({ field }) => (
                                        <Select
                                          className={`react-select-container ${
                                            errors.MultipleAssignments?.[i]
                                              ?.AssignUser
                                              ? "is-invalid"
                                              : ""
                                          }`}
                                          options={formattedUsers.filter(
                                            (userOption) =>
                                              !data.MultipleAssignments.some(
                                                (assign, idx) =>
                                                  idx !== i &&
                                                  assign.AssignUser ===
                                                    userOption.value
                                              )
                                          )}
                                          value={
                                            formattedUsers.find(
                                              (u) => u.value === field.value
                                            ) || null
                                          }
                                          onChange={(selected) => {
                                            field.onChange(
                                              selected ? selected.value : ""
                                            );
                                            handleMultiUserChange(
                                              item.id,
                                              "AssignUser",
                                              selected ? selected.value : ""
                                            );
                                          }}
                                          isClearable
                                        />
                                      )}
                                    />
                                    {errors.MultipleAssignments?.[i]
                                      ?.AssignUser && (
                                      <div className="invalid-feedback d-block mt-1">
                                        {
                                          errors.MultipleAssignments[i]
                                            .AssignUser.message
                                        }
                                      </div>
                                    )}
                                  </td>
                                  <td>
                                    <Controller
                                      name={`MultipleAssignments[${i}].Description`}
                                      control={control}
                                      render={({ field }) => (
                                        <input
                                          {...field}
                                          autoComplete="off"
                                          type="text"
                                          className={`form-control form-control-sm w-100 ${
                                            errors.MultipleAssignments?.[i]
                                              ?.Description
                                              ? "is-invalid"
                                              : ""
                                          }`}
                                          placeholder="Description"
                                          onChange={(e) => {
                                            field.onChange(e);
                                            handleMultiUserChange(
                                              item.id,
                                              "Description",
                                              e.target.value
                                            );
                                          }}
                                        />
                                      )}
                                    />
                                    {errors.MultipleAssignments?.[i]
                                      ?.Description && (
                                      <div className="invalid-feedback d-block mt-1">
                                        {
                                          errors.MultipleAssignments[i]
                                            .Description.message
                                        }
                                      </div>
                                    )}
                                  </td>
                                  <td>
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
        </div>
      </div>
    </>
  );
};

export default AddTicket;
