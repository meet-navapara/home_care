import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { AddAgencyUserSchema } from "../../../FormsValidations/Validations";
import PassswordInput from "../../../Utility/PasswordToggle/PassswordInput";
import useMediaQuery from "../../../Utility/MediaQuery/useMediaQuery";
import UseTitle from "../../../Utility/UseTitle/UseTitle";

export default function AddUserMaintenance() {
  const isTab = useMediaQuery("(max-width:991px)");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(AddAgencyUserSchema),
  });

  const onSubmit = () => {};

  return (
    <div>
      <UseTitle formattedTitle="Add User" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="row mt-3">
              <div className="col-lg-6">
                <h4 className="text-[1.21875rem] font-semibold">Add User</h4>
              </div>
              <div className="col-lg-6 text-end">
                <button
                  onClick={() => navigate(-1)}
                  className="ft-13 btn btn-danger btn-danger-new text-white btn-padding"
                >
                  Back to User
                </button>
              </div>
            </div>
            <div className="card mt-4 mb-[20px]">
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
                            <PassswordInput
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
                            <PassswordInput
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
                      </div>
                    </div>
                    <div className="col-lg-4 flex justify-end items-end">
                      <button
                        type="submit"
                        className="btn btn-success inline-block btn-success-new btn-sm-new text-white ft-14 btn-padding"
                      >
                        <>
                          <i className=" ri-add-circle-line" /> Add User
                        </>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
