import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { UserPermissionAssign } from "../../../../../Services/Agency/AgencyServices";
import Loader from "../../../../../Utility/Loader/Loader";
import { addAgencyUser } from "../../../../../Redux/Thunks/AgencyUserThunk/AgencyUserThunk";
import PasswordInput from "../../../../../Utility/PasswordToggle/PassswordInput";
import useMediaQuery from "../../../../../Utility/MediaQuery/useMediaQuery";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";
import { AddAgencyUserSchema } from "../../../../../FormsValidations/Validations";
import { yupResolver } from "@hookform/resolvers/yup";

export default function AddAgencyUser() {
  const isTab = useMediaQuery("(max-width:991px)");
  const { id } = useParams();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(AddAgencyUserSchema),
  });
  const AgencyId = useParams()?.id;

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  let prevPath = location.state?.previousPath;

  const userId = useSelector((state) => state?.auth?.profile?.OrgId);

  let loading = useSelector((state) => state.apiStatus?.loading?.addUser);
  let error = useSelector((state) => state.apiStatus);

  const [modules, setModules] = useState([]);
  const [loader, setLoader] = useState(false);

  const modulesAPI = async () => {
    setLoader(true);
    try {
      let response = await UserPermissionAssign(AgencyId || userId || "");
      setModules(response.data);
      setValue("Modules", []);
    } catch (error) {}
    setLoader(false);
  };

  useEffect(() => {
    if (AgencyId || userId) {
      modulesAPI();
    }
  }, [AgencyId, userId]);

  const [selectedPermissions, setSelectedPermissions] = useState([]);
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

      setValue("Modules", updatedPermissions); // Update form data
      return updatedPermissions;
    });
  };

  // Handle "Select All"
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allIds = modules.flatMap((module) => [
        { Id: module.Id },
        ...(module.children
          ? module.children.map((child) => ({
              Id: child.Id,
            }))
          : []),
      ]);
      setSelectedPermissions(allIds);
      setValue("Modules", allIds);
    } else {
      setSelectedPermissions([]);
      setValue("Modules", []);
    }
  };

  // Check if all permissions are selected
  const isAllSelected =
    selectedPermissions.length ===
    modules.flatMap((module) => [
      module.Id,
      ...(module.children ? module.children.map((child) => child.Id) : []),
    ]).length;

  const onSubmit = async (data) => {
    let updatedData = Object.fromEntries(
      Object.entries({ ...data, AgencyId: id || userId }).map(
        ([key, value]) => [
          key,
          typeof value === "string" ? value?.trim() : value,
        ]
      )
    );

    dispatch(addAgencyUser({ formData: updatedData, buttonKey: "addUser" }))
      ?.unwrap()
      .then(() => {
        reset();
        setTimeout(() => {
          navigate(prevPath || `/agency/users/${id}`);
        }, 1000);
      });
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
      <UseTitle formattedTitle="Add User" />
      {/* Start right Content here */}
      {/* ============================================================== */}
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="row mt-3">
              <div className="col-lg-6">
                <h4 className="text-[1.21875rem] font-[500]">Add User</h4>
              </div>
              <div className="col-lg-6 text-end">
                <Link
                  to={prevPath || `/agency/users/${id}`}
                  className="ft-13 btn btn-danger btn-danger-new text-white btn-padding"
                >
                  Back to User
                </Link>
              </div>
            </div>
            {/* search filter start */}
            <div className="card mt-2 mb-[20px]">
              <div className="card-body  card-body-user-add ">
                <form onSubmit={handleSubmit(onSubmit)} action="">
                  <div className={`row ${isTab ? "flex-column-reverse" : ""}`}>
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
                            <label htmlFor="true" className="form-label mb-0">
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

                        <div className="col-xxl-4 col-md-6 mb-2">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            Password
                          </label>
                          <div className="input-group">
                            <PasswordInput
                              apiErrors={errors?.Password}
                              register={register}
                              name="Password"
                              placeholder="Password"
                            />
                          </div>
                          {errors.Password && (
                            <p className="invalid-feedback block leading-[normal]">
                              {errors.Password?.message}
                            </p>
                          )}
                        </div>
                        <div className="col-xxl-4 col-md-6 mb-2">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            Confirm Password
                          </label>
                          <div className="input-group">
                            <PasswordInput
                              apiErrors={errors?.ConfirmPassword}
                              register={register}
                              name="ConfirmPassword"
                              placeholder="ConfirmPassword"
                            />
                          </div>
                          {errors.ConfirmPassword && (
                            <p className="invalid-feedback block leading-[normal]">
                              {errors.ConfirmPassword?.message}
                            </p>
                          )}
                        </div>
                        <div className="col-xxl-6 col-md-6 mb-2">
                         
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
                    <div className="col-lg-4 flex justify-end items-start">
                      <button
                        type="submit"
                        className="btn btn-success inline-block btn-success-new btn-sm-new text-white ft-14 btn-padding"
                        disabled={loading ? true : false}
                      >
                        {loading ? (
                          <div className="flex items-center gap-2">
                            <div
                              className="spinner-border h-[15px] w-[15px] text-light"
                              role="status"
                            >
                              <span className="sr-only">Loading...</span>
                            </div>
                            Add User
                          </div>
                        ) : (
                          <>
                            {" "}
                            <i className=" ri-add-circle-line" /> Add User
                          </>
                        )}
                      </button>
                    </div>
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
                    <div className={`relative ${loader ? "h-[300px]" : ""}`}>
                      {loader ? (
                        <Loader />
                      ) : modules?.length > 0 ? (
                        <>
                          <div className="mt-3 d-flex align-items-center">
                            {" "}
                            <input
                              className="form-check-input me-2 mt-0"
                              type="checkbox"
                              id="selectAll"
                              onChange={handleSelectAll}
                              checked={isAllSelected}
                            />
                            <label htmlFor="selectAll"> All</label>
                          </div>

                          <hr className="my-2" />
                          <div className="row gy-1">
                            {modules?.map((item) => {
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
                                        id={`module-${item.Id}`}
                                        checked={isChecked}
                                        onChange={() =>
                                          handlePermissionChange(
                                            item.Id,
                                            null,
                                            childIds
                                          )
                                        }
                                      />
                                      <label htmlFor={`module-${item.Id}`}>
                                        {item.ModuleName}
                                      </label>{" "}
                                    </div>
                                  </div>
                                  {item?.children?.length > 0 && (
                                    <div className="col-lg-9 py-2 px-5">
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
                                              id={`child-${childItem.Id}`}
                                              checked={isChildChecked}
                                              onChange={() =>
                                                handlePermissionChange(
                                                  childItem.Id,
                                                  item.Id
                                                )
                                              }
                                            />
                                            <label
                                              htmlFor={`child-${childItem.Id}`}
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
                      ) : (
                        <h1 className="flex justify-center items-center h-[30vh] text-[16px]">
                          No Permissions Found.
                        </h1>
                      )}
                    </div>
                  </div>
                </form>
              </div>
            </div>
            {/* search filter end */}
          </div>
        </div>
        {/* container-fluid */}
      </div>
    </div>
  );
}
