import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { Link, useLocation, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../../../../Utility/Loader/Loader";

import {
  agencyUserGetById,
  editAgencyUser,
} from "../../../../../Redux/Thunks/AgencyUserThunk/AgencyUserThunk";
import useMediaQuery from "../../../../../Utility/MediaQuery/useMediaQuery";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";
import { EditAgencyUserSchema } from "../../../../../FormsValidations/Validations";
import { yupResolver } from "@hookform/resolvers/yup";

export default function EditAgencyUser() {
  const isTab = useMediaQuery("(max-width:991px)");
  const { id } = useParams();
  const {
    register,
    handleSubmit,
    reset,
    setError,

    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      FirstName: "",
      LastName: "",
      Email: "",
      Status: true,
      TimesheetMarkAsCompleted: false,
      modules: [],
    },
    resolver: yupResolver(EditAgencyUserSchema),
  });

  const dispatch = useDispatch();

  const location = useLocation();
  let prevPath = location.state?.previousPath;

  let { loading, agencyUser } = useSelector((state) => state.agencyUser);
  let btnLoader = useSelector(
    (state) => state.apiStatus.loading[`agencyUserEdit-${id}`]
  );
  let error = useSelector((state) => state.apiStatus);
  useEffect(() => {
    if (agencyUser) {
      const { FirstName, LastName, Email, Status, modules, TimesheetMarkAsCompleted } = agencyUser;

      reset({
        FirstName: FirstName || "",
        LastName: LastName || "",
        Email: Email || "",
        Status: Status || false,
        TimesheetMarkAsCompleted: TimesheetMarkAsCompleted || false,
        modules: modules || [],
      });
      const allSelectedPermissions = getSelectedPermissions(modules);
      setSelectedPermissions(allSelectedPermissions);
    }
  }, [agencyUser, reset]);

  const modules = watch("modules");

  const [selectedPermissions, setSelectedPermissions] = useState([]);
  const userDataAPI = async () => {
    await dispatch(agencyUserGetById(id)).unwrap();
  };

  useEffect(() => {
    userDataAPI();
  }, []);

  // Extract selected permissions (those with checked = true)
  const getSelectedPermissions = (modules) => {
    let selectedPermissions = [];
    modules?.forEach((module) => {
      if (module.checked) {
        selectedPermissions.push({ Id: module.Id });
      }

      // Check if children are selected as well
      if (module.children) {
        module.children.forEach((child) => {
          if (child.checked) {
            selectedPermissions.push({ Id: child.Id });
          }
        });
      }
    });

    return selectedPermissions;
  };

  // Handle permission selection
  const handlePermissionChange = (id, parentId = null, children = []) => {
    setSelectedPermissions((prev) => {
      let updatedPermissions = [...prev];

      const isAlreadySelected = prev.some((perm) => perm.Id === id);
      const isParentSelected = parentId
        ? prev.some((perm) => perm.Id === parentId)
        : false;

      if (isAlreadySelected) {
        // Remove the selected permission and its children
        updatedPermissions = updatedPermissions.filter(
          (perm) => perm.Id !== id && !children.includes(perm.Id)
        );

        // Check if the parent still has any selected children
        if (parentId) {
          const hasOtherChildrenSelected = modules
            ?.find((module) => module.Id === parentId)
            ?.children?.some((child) =>
              updatedPermissions.some((perm) => perm.Id === child.Id)
            );

          // If no children are selected, remove the parent too
          if (!hasOtherChildrenSelected) {
            updatedPermissions = updatedPermissions.filter(
              (perm) => perm.Id !== parentId
            );
          }
        }
      } else {
        // Add the permission
        updatedPermissions.push({ Id: id });

        // If selecting a child, ensure the parent is also selected
        if (parentId && !isParentSelected) {
          updatedPermissions.push({ Id: parentId });
        }

        // If selecting a parent, add all its children
        if (children.length > 0) {
          children.forEach((childId) => {
            if (!updatedPermissions.some((perm) => perm.Id === childId)) {
              updatedPermissions.push({ Id: childId });
            }
          });
        }
      }

      return updatedPermissions;
    });
  };

  // Handle "Select All"
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allIds = modules?.flatMap((module) => [
        { Id: module.Id },
        ...(module.children
          ? module.children.map((child) => ({
              Id: child.Id,
            }))
          : []),
      ]);
      setSelectedPermissions(allIds);
    } else {
      setSelectedPermissions([]);
    }
  };

  // Check if all permissions are selected
  const isAllSelected =
    selectedPermissions.length ===
    modules?.flatMap((module) => [
      module.Id,
      ...(module.children ? module.children.map((child) => child.Id) : []),
    ]).length;

  // Handle form input changes dynamically

  const onSubmit = async (data) => {
    // Filter out unneeded keys
    const { modules, ...restData } = data;

    // Prepare the payload to send
    const trimValues = (obj) => {
      return Object.fromEntries(
        Object.entries(obj).map(([key, value]) => {
          return [key, typeof value === "string" ? value.trim() : value];
        })
      );
    };

    const payload = {
      ...trimValues(restData),
      Modules: selectedPermissions, // Append the selected permissions
    };

    dispatch(
      editAgencyUser({ id, payload, buttonKey: `agencyUserEdit-${id}` })
    );
  };

  useEffect(() => {
    if (error) {
      const errorMessages = error?.error;

      if (typeof errorMessages == "object") {
        Object.entries(errorMessages).forEach(([field, message]) => {
          setError(field, { type: "manual", message });
        }); // ✅ Store errors in state instead of setError()
      }
    }
  }, [error]);

  return (
    <div>
      <UseTitle formattedTitle={"Edit User | Agency Maintenance"} />
      {/* Start right Content here */}
      {/* ============================================================== */}
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <form onSubmit={handleSubmit(onSubmit)} action="">
              <div className="row mt-3">
                <div className="col-lg-6">
                  <h4 className="text-[1.21875rem] font-[500]">Edit User</h4>
                </div>
                <div className="col-lg-6 flex gap-2 justify-end text-end">
                  <Link
                    to={prevPath || `/agency/users/${agencyUser?.AgencyId}`}
                    className="ft-13 btn btn-danger btn-danger-new text-white btn-padding"
                  >
                    Back to User
                  </Link>
                  <button
                    type="submit"
                    className="btn btn-success inline-block btn-success-new btn-sm-new text-white ft-14 btn-padding"
                    disabled={btnLoader ? true : false}
                  >
                    {btnLoader ? (
                      <div className="flex items-center gap-2">
                        <div
                          className="spinner-border h-[15px] w-[15px] text-light"
                          role="status"
                        >
                          <span className="sr-only">Loading...</span>
                        </div>
                        Update
                      </div>
                    ) : (
                      <> Update</>
                    )}
                  </button>
                </div>
              </div>
              {/* search filter start */}
              <div className="card mt-2 mb-[20px]">
                <div className="card-body  card-body-user-add ">
                  {loading[`agencyUserGetById-${id}`] ? (
                    <div className="h-[300px]">
                      <Loader />
                    </div>
                  ) : (
                    <>
                      <div
                        className={`row ${isTab ? "flex-column-reverse" : ""}`}
                      >
                        <div className="col-lg-8">
                          <div className="row gy-1">
                            <div className="col-xxl-4 col-md-6 mb-2">
                              <label
                                htmlFor="basiInput"
                                className="form-label mb-0"
                              >
                                First Name
                              </label>
                              <div className="input-group">
                                <input
                                  type="text"
                                  {...register("FirstName")}
                                  className={`form-control form-control-sm w-100 w-100 ${
                                    errors.FirstName ? "is-invalid" : ""
                                  }`}
                                  id="inlineFormInputGroupUsername"
                                  placeholder="First Name"
                                />
                              </div>
                              {errors.FirstName && (
                                <p className="invalid-feedback block leading-[normal]">
                                  {errors.FirstName?.message}
                                </p>
                              )}
                            </div>
                            <div className="col-xxl-4 col-md-6 mb-2">
                              <label
                                htmlFor="basiInput"
                                className="form-label mb-0"
                              >
                                Last Name
                              </label>
                              <div className="input-group">
                                <input
                                  type="text"
                                  {...register("LastName")}
                                  className={`form-control form-control-sm w-100 w-100 ${
                                    errors.LastName ? "is-invalid" : ""
                                  }`}
                                  id="inlineFormInputGroupUsername"
                                  placeholder="Last Name"
                                />
                              </div>
                              {errors.LastName && (
                                <p className="invalid-feedback block leading-[normal]">
                                  {errors.LastName?.message}
                                </p>
                              )}
                            </div>
                            <div className="col-xxl-4 col-md-6 mb-2">
                              <label
                                htmlFor="basiInput"
                                className="form-label mb-0"
                              >
                                Email
                              </label>
                              <div className="input-group">
                                <input
                                  type="text"
                                  {...register("Email")}
                                  className={`form-control form-control-sm w-100 w-100 ${
                                    errors.Email ? "is-invalid" : ""
                                  }`}
                                  id="inlineFormInputGroupUsername"
                                  placeholder="Email"
                                />
                              </div>
                              {errors.Email && (
                                <p className="invalid-feedback block leading-[normal]">
                                  {errors.Email?.message}
                                </p>
                              )}
                            </div>

                            <div className="col-xxl-4 col-md-6 mb-2"> 
                              <div className="form-select-new">
                                <label
                                  htmlFor="true"
                                  className="form-label mb-0"
                                >
                                  Status
                                </label>
                                <select
                                  className={`form-select form-select-sm ${
                                    errors.Status ? "is-invalid" : ""
                                  }`}
                                  aria-label="Default select example"
                                  {...register("Status")}
                                >
                                  <option value={true}>Active</option>
                                  <option value={false}>In-active</option>
                                </select>
                              </div>
                              {errors.Status && (
                                <p className="invalid-feedback block leading-[normal]">
                                  {errors.Status?.message}
                                </p>
                              )}
                            </div>
                            <div className="col-xxl-6 col-md-6 mb-2">
                              <label
                                  htmlFor="basiInput"
                                  className="form-label mb-0"
                                >
                                  &nbsp;
                                </label>
                                <div className="form-check form-switch mt-1">
                                  <input
                                    type="checkbox"
                                    className="form-check-input h-[20px] w-[40px]"
                                    id="TimesheetMarkAsCompleted"
                                    {...register("TimesheetMarkAsCompleted")}
                                  />
                                  <label
                                    className="form-check-label ms-2"
                                    htmlFor="TimesheetMarkAsCompleted"
                                  >
                                    Timesheet Mark as Completed
                                  </label>
                                </div>

                                {errors.TimesheetMarkAsCompleted && (
                                  <p className="invalid-feedback block leading-[normal]">
                                    {errors.TimesheetMarkAsCompleted?.message}
                                  </p>
                                )}
                              </div>
                          </div>
                        </div>
                        <div className="col-lg-4 flex justify-end items-start"></div>
                      </div>
                      <hr className="mb-4 mt-4" />
                      <div className="row gy-1">
                        <h3 className="mb-0 text-[1.21875rem] fw-semibold text-theme-red">
                          Permissions
                        </h3>
                        {errors?.Modules && (
                          <td className="ps-3 p-2">
                            <div className="invalid-feedback block">
                              {errors?.Modules?.message}
                            </div>
                          </td>
                        )}
                        <div className="mt-3 d-flex align-items-center">
                          {" "}
                          <input
                            className="form-check-input me-2 mt-0"
                            type="checkbox"
                            id="selectAllPermissions"
                            onChange={handleSelectAll}
                            checked={isAllSelected}
                          />
                          <label htmlFor="selectAllPermissions">All</label>
                        </div>
                      </div>
                      <hr className="my-2" />
                      <div className="row gy-1">
                        {modules?.map((item, index) => {
                          const isChecked = selectedPermissions.some(
                            (perm) => perm.Id === item.Id
                          );

                          const childIds = item.children
                            ? item.children.map((child) => child.Id)
                            : [];
                          return (
                            <>
                              <div
                                className={`${
                                  item?.children?.length > 0
                                    ? "col-lg-3"
                                    : "col-12"
                                } py-2`}
                              >
                                <div className="d-flex align-items-center">
                                  {" "}
                                  <input
                                    className="form-check-input me-2 mt-0"
                                    type="checkbox"
                                    id={`module-${index + 1}-${item.Id}`}
                                    checked={isChecked}
                                    onChange={() =>
                                      handlePermissionChange(
                                        item.Id,
                                        null,
                                        childIds
                                      )
                                    }
                                  />
                                  <label
                                    htmlFor={`module-${index + 1}-${item.Id}`}
                                  >
                                    {item.ModuleName}
                                  </label>
                                </div>
                              </div>
                              {item?.children?.length > 0 && (
                                <div className="col-lg-9 py-2">
                                  {item?.children?.map((childItem) => {
                                    const isChildChecked =
                                      selectedPermissions.some(
                                        (perm) => perm.Id === childItem.Id
                                      );
                                    return (
                                      <div className="d-flex align-items-center mb-2">
                                        {" "}
                                        <input
                                          className="form-check-input me-2 mt-0"
                                          type="checkbox"
                                          id={`child-${index + 1}-${
                                            childItem.Id
                                          }`}
                                          checked={isChildChecked}
                                          onChange={() =>
                                            handlePermissionChange(
                                              childItem.Id,
                                              item.Id
                                            )
                                          }
                                        />
                                        <label
                                          htmlFor={`child-${index + 1}-${
                                            childItem.Id
                                          }`}
                                        >
                                          {childItem?.ModuleName}
                                        </label>
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                              <hr className="my-1" />
                            </>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </form>
            {/* search filter end */}
          </div>
        </div>
        {/* container-fluid */}
      </div>
    </div>
  );
}
