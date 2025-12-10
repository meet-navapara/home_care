import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import UseTitle from "../Utility/UseTitle/UseTitle";
import {
  getProfile,
  MFAVarifyPost,
  UserMFASetupPost,
  UserMFADisablePost,
  changePasswordPost,
  getActiveSessions,
  logoutSession,
  logoutAllSessions,
  SetNewProfile,
  SetNewProfileDetails,
} from "../Redux/Thunks/AuthThunks";
import { getBackgroundColor } from "../Utility/ProfileAvatar/ProfileAvatar";
import { jwtDecode } from "jwt-decode";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  ProfilePersonalDetailsSchema,
  ProfilePictureSchema,
} from "../FormsValidations/Validations";
import PassswordInput from "../Utility/PasswordToggle/PassswordInput";
import { use } from "react";

export default function Profile() {
  const navigate = useNavigate();
  const location = useLocation();
  const profileData = useSelector((state) => state?.auth?.profile);
  const sessions =
    useSelector((state) => state?.auth?.get_Active_Sessions) || [];
  const [showModal, setShowModal] = useState(false);
  const [qrData, setQrData] = useState(null);
  const [copied, setCopied] = useState(false);
  const [modalMode, setModalMode] = useState("enable");
  const [previewUrl, setPreviewUrl] = useState(null);

  const {
    register,
    setValue,
    trigger,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(ProfilePictureSchema),
  });

  // ✅ react-hook-form for Personal Details
  const {
    register: pdRegister,
    handleSubmit: pdHandleSubmit,
    formState: { errors: pdErrors },
    reset: pdReset,
    setValue: pdSetValue,
  } = useForm({
    resolver: yupResolver(ProfilePersonalDetailsSchema),
    defaultValues: {
      FirstName: profileData?.FirstName || "",
      LastName: profileData?.LastName || "",
    },
  });

  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    ConfirmPassword: "",
  });

  const [passwordErrors, setPasswordErrors] = useState({
    oldPassword: "",
    newPassword: "",
    ConfirmPassword: "",
  });
  const dispatch = useDispatch();
  const inputRefs = useRef([]);
  const [verificationCode, setVerificationCode] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);

  const enableMfaLoading = useSelector(
    (state) => state?.apiStatus?.loading?.enableMfaButton
  );

  const verifyMfaLoading = useSelector(
    (state) => state?.apiStatus?.loading?.mfaVerifyBtn
  );

  const disableMfaLoading = useSelector(
    (state) => state?.apiStatus?.loading?.mfaDisableBtn
  );

  const changePasswordLoading = useSelector(
    (state) => state?.apiStatus?.loading?.changePasswordBtn
  );
  const sessionsLoading = useSelector(
    (state) => state.auth?.loading?.getActiveSessions
  );

  const logoutSessionLoading = useSelector(
    (state) => state?.apiStatus?.loading?.logout_session
  );

  const isUploading = useSelector(
    (state) => state.apiStatus.loading?.["profile-picture-update"]
  );
  const updateProfileLoading = useSelector(
    (state) => state.apiStatus.loading?.update_profile
  );

  const clearVerificationCode = () => {
    setVerificationCode(["", "", "", "", "", ""]);
    inputRefs.current.forEach((input) => {
      if (input) input.value = "";
    });
  };
  // Auto-update form values when profileData changes
  useEffect(() => {
    if (profileData) {
      pdSetValue("FirstName", profileData.FirstName || "");
      pdSetValue("LastName", profileData.LastName || "");
    }
  }, [profileData, pdSetValue]);

  const HandleProfile = () => {
    dispatch(getProfile());
  };
  const getSessions = () => {
    dispatch(getActiveSessions());
  };

  const handleCodeChange = (index, value) => {
    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);
  };

  const handleEnableMfaSetup = async () => {
    try {
      setModalMode("enable");
      const result = await dispatch(
        UserMFASetupPost({
          data: {},
          buttonKey: "enableMfaButton",
        })
      );
      if (result?.payload?.qrCode) {
        setQrData({
          qrCode: result.payload.qrCode,
          base32: result.payload.base32,
        });
        setShowModal(true);
        clearVerificationCode();
      }
    } catch (error) {
      console.error("MFA setup failed:", error);
    }
  };

  const handleDisableMfaSetup = () => {
    setModalMode("disable");
    setQrData(null);
    setShowModal(true);
    clearVerificationCode();
  };

  const handleConfirmAuthenticate = () => {
    if (modalMode === "enable") {
      dispatch(
        MFAVarifyPost({
          mfa_code: verificationCode.join(""),
          buttonKey: "mfaVerifyBtn",
        })
      )
        .unwrap()
        .then((response) => {
          setShowModal(false);
          HandleProfile();
          clearVerificationCode();
        })
        .catch((error) => {
          console.warn("Verification failed:", error);
        });
    } else {
      dispatch(
        UserMFADisablePost({
          mfa_code: verificationCode.join(""),
          buttonKey: "mfaDisableBtn",
        })
      )
        .unwrap()
        .then((response) => {
          setShowModal(false);
          HandleProfile();
          clearVerificationCode();
        })
        .catch((error) => {
          console.warn("Disable failed:", error);
        });
    }
  };

  const handleCopy = () => {
    if (navigator?.clipboard?.writeText && qrData?.base32) {
      navigator.clipboard.writeText(qrData.base32).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1000);
      });
    }
  };

  const getInitials = (firstName, lastName) => {
    const f = firstName?.charAt(0)?.toUpperCase() || "";
    const l = lastName?.charAt(0)?.toUpperCase() || "";
    return f + l;
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    setValue("ProfilePictureUrl", [file]);
    const isValid = await trigger("ProfilePictureUrl");

    if (isValid) {
      const preview = URL.createObjectURL(file);
      setPreviewUrl(preview);
      const formData = new FormData();
      formData.append("ProfilePictureUrl", file);

      await dispatch(
        SetNewProfile({
          data: formData,
          buttonKey: "profile-picture-update",
        })
      ).unwrap();

      HandleProfile();
    }
  };

  const initials = getInitials(profileData?.FirstName, profileData?.LastName);
  const bgColor = getBackgroundColor(initials);

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (passwordErrors[name]) {
      setPasswordErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validatePasswordForm = () => {
    const errors = {};
    let isValid = true;

    if (!passwordForm.oldPassword) {
      errors.oldPassword = "Old password is required";
      isValid = false;
    }

    if (!passwordForm.newPassword) {
      errors.newPassword = "New password is required";
      isValid = false;
    } else if (passwordForm.newPassword.length < 8) {
      errors.newPassword = "Password must be at least 8 characters";
      isValid = false;
    }

    if (!passwordForm.ConfirmPassword) {
      errors.ConfirmPassword = "Please confirm your password";
      isValid = false;
    } else if (passwordForm.newPassword !== passwordForm.ConfirmPassword) {
      errors.ConfirmPassword = "Passwords do not match";
      isValid = false;
    }
    setPasswordErrors(errors);
    return isValid;
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!validatePasswordForm()) {
      return;
    }
    const data = {
      oldPassword: passwordForm.oldPassword,
      newPassword: passwordForm.newPassword,
      ConfirmPassword: passwordForm.ConfirmPassword,
    };
    dispatch(
      changePasswordPost({
        data,
        buttonKey: "changePasswordBtn",
      })
    )
      .unwrap()
      .then(() => {
        setPasswordForm({
          oldPassword: "",
          newPassword: "",
          ConfirmPassword: "",
        });
        setPasswordErrors({
          oldPassword: "",
          newPassword: "",
          ConfirmPassword: "",
        });
        localStorage.removeItem("authToken");
        navigate("/login", {
          state: {
            from: location, // 👈 store where they came from
          },
        });
      })
      .catch((error) => {
        console.error("Password change failed:", error);
        const newErrors = {
          oldPassword: "",
          newPassword: "",
          ConfirmPassword: "",
        };

        if (error?.newPassword) {
          newErrors.newPassword = error.newPassword;
        } else if (error?.oldPassword) {
          newErrors.oldPassword = error.oldPassword;
        } else if (error?.message) {
          if (error.message.includes("Old password is incorrect")) {
            newErrors.oldPassword = error.message;
          } else {
            newErrors.newPassword = error.message;
          }
        } else if (typeof error === "string") {
          if (error.includes("Old password is incorrect")) {
            newErrors.oldPassword = error;
          } else {
            newErrors.newPassword = error;
          }
        } else {
          newErrors.newPassword = "Password change failed. Please try again.";
        }
        setPasswordErrors(newErrors);
      });
  };

  const getDeviceIcon = (deviceType) => {
    switch (deviceType.toLowerCase()) {
      case "desktop":
        return "ri-computer-line";
      case "mobile":
        return "ri-smartphone-line";
      case "tablet":
        return "ri-tablet-line";
      default:
        return "ri-device-line";
    }
  };

  const handleLogoutAllSessions = async () => {
    const sessionId = jwtDecode(
      JSON.parse(localStorage.getItem("authToken"))?.access_token
    )?.sessionId;
    await dispatch(
      logoutAllSessions({ id: sessionId, buttonKey: "logout_session" })
    ).unwrap();
    getSessions();
  };
  const handleLogoutSession = async (id) => {
    await dispatch(logoutSession({ id, buttonKey: "logout_session" })).unwrap();
    getSessions();
  };

  const handleUpdateProfile = (data) => {
    dispatch(SetNewProfileDetails({ data, buttonKey: "update_profile" }))
      .unwrap()
      .then(() => {
        HandleProfile();
      })
      .catch((error) => {
        console.error("Update failed:", error);
      });
  };

  return (
    <div>
      {/* <UseTitle formattedTitle={firstName + lastName} /> */}
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="position-relative mx-n4 mt-n4">
              <div className="profile-wid-bg profile-setting-img">
                <img
                  src="assets/images/profile-bg.jpg"
                  className="profile-wid-img"
                  alt=""
                />
              </div>
            </div>
            <div className="row">
              <div className="col-xxl-3">
                <div className="card mt-n5">
                  <div className="card-body p-4">
                    <div className="text-center">
                      <div className="profile-user position-relative d-inline-block mx-auto">
                        {profileData?.ProfilePictureUrl ? (
                          <img
                            src={profileData.ProfilePictureUrl}
                            className={`${
                              errors?.ProfilePictureUrl ? "is-invalid" : ""
                            } form-control p-0 rounded-circle avatar-xl img-thumbnail user-profile-image material-shadow`}
                            alt="Profile"
                          />
                        ) : (
                          <div
                            className={`rounded-circle avatar-xl d-flex align-items-center justify-content-center border material-shadow text-[25px] font-semibold text-[#000] bg-[${bgColor}] `}
                          >
                            {initials}
                          </div>
                        )}
                        {isUploading && (
                          <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center bg-white bg-opacity-60 rounded-full">
                            <div
                              className="spinner-border text-primary"
                              role="status"
                            />
                          </div>
                        )}
                        <div className="avatar-xs p-0 rounded-circle profile-photo-edit">
                          <input
                            type="file"
                            id="profile-img-file-input"
                            accept="image/*"
                            className="profile-img-file-input"
                            {...register("ProfilePictureUrl")}
                            onChange={handleImageChange}
                          />
                          <label
                            htmlFor="profile-img-file-input"
                            className="profile-photo-edit avatar-xs"
                          >
                            <span className="avatar-title rounded-circle bg-light text-body material-shadow">
                              <i className="ri-camera-fill" />
                            </span>
                          </label>
                        </div>
                      </div>
                      {errors.ProfilePictureUrl && (
                        <div className="invalid-feedback block">
                          {errors.ProfilePictureUrl.message}
                        </div>
                      )}
                      <h5 className="fs-16 mb-1 capitalize mt-3">
                        {`${profileData?.FirstName || ""} ${
                          profileData?.LastName || ""
                        }`}
                      </h5>
                      <p className="text-muted mb-0">
                        {JSON.parse(localStorage.getItem("authToken"))?.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xxl-9">
                <div className="card mt-xxl-n5">
                  <div className="card-header">
                    <ul
                      className="nav nav-tabs-custom rounded card-header-tabs border-bottom-0"
                      role="tablist"
                    >
                      <li className="nav-item" role="presentation">
                        <Link
                          className="nav-link active"
                          data-bs-toggle="tab"
                          to="#personalDetails"
                          role="tab"
                          aria-selected="true"
                        >
                          <i className="fas fa-home" /> Personal Details
                        </Link>
                      </li>
                      <li className="nav-item" role="presentation">
                        <Link
                          className="nav-link"
                          data-bs-toggle="tab"
                          to="#changePassword"
                          role="tab"
                          aria-selected="false"
                          tabIndex={-1}
                          onClick={() => getSessions()}
                        >
                          <i className="far fa-user" /> Change Password
                        </Link>
                      </li>
                      <li className="nav-item" role="presentation">
                        <Link
                          className="nav-link"
                          data-bs-toggle="tab"
                          to="#multiFactorAuthentication"
                          role="tab"
                          aria-selected="false"
                          tabIndex={-1}
                        >
                          <i className="fas fa-shield-alt" /> Security
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="card-body p-4">
                    <div className="tab-content">
                      <div
                        className="tab-pane active"
                        id="personalDetails"
                        role="tabpanel"
                      >
                        <form onSubmit={pdHandleSubmit(handleUpdateProfile)}>
                          <div className="row">
                            <div className="col-lg-6 mb-3">
                              <label
                                htmlFor="firstnameInput"
                                className="form-label"
                              >
                                First Name
                              </label>
                              <input
                                type="text"
                                id="firstnameInput"
                                className={`form-control ${
                                  pdErrors.FirstName ? "is-invalid" : ""
                                }`}
                                {...pdRegister("FirstName")}
                                autoComplete="off"
                              />
                              {pdErrors.FirstName && (
                                <div className="invalid-feedback">
                                  {pdErrors.FirstName.message}
                                </div>
                              )}
                            </div>

                            <div className="col-lg-6 mb-3">
                              <label
                                htmlFor="lastnameInput"
                                className="form-label"
                              >
                                Last Name
                              </label>
                              <input
                                type="text"
                                id="lastnameInput"
                                className={`form-control ${
                                  pdErrors.LastName ? "is-invalid" : ""
                                }`}
                                {...pdRegister("LastName")}
                                autoComplete="off"
                              />
                              {pdErrors.LastName && (
                                <div className="invalid-feedback">
                                  {pdErrors.LastName.message}
                                </div>
                              )}
                            </div>

                            <div className="col-lg-6 mb-3">
                              <label
                                htmlFor="emailInput"
                                className="form-label"
                              >
                                Email Address
                              </label>
                              <input
                                type="email"
                                id="emailInput"
                                className="form-control"
                                value={profileData?.Email || ""}
                                readOnly
                              />
                            </div>

                            <div className="col-lg-12">
                              <div className="hstack gap-2 justify-content-end">
                                <button
                                  type="submit"
                                  className="btn btn-primary"
                                  disabled={updateProfileLoading}
                                >
                                  {updateProfileLoading && (
                                    <span
                                      className="spinner-border spinner-border-sm me-2"
                                      role="status"
                                      aria-hidden="true"
                                    ></span>
                                  )}
                                  Update Details
                                </button>
                              </div>
                            </div>
                          </div>
                        </form>
                      </div>
                      <div
                        className="tab-pane"
                        id="changePassword"
                        role="tabpanel"
                      >
                        <form onSubmit={handlePasswordSubmit}>
                          <div className="row g-2">
                            <div className="col-lg-4">
                              <div>
                                <label
                                  htmlFor="oldpasswordInput"
                                  className="form-label"
                                >
                                  Old Password*
                                </label>
                                <PassswordInput
                                  type="password"
                                  className={`form-control ${
                                    passwordErrors.oldPassword
                                      ? "is-invalid"
                                      : ""
                                  }`}
                                  id="oldpasswordInput"
                                  name="oldPassword"
                                  value={passwordForm.oldPassword}
                                  onChange={handlePasswordChange}
                                  placeholder="Enter current password"
                                />
                                {passwordErrors.oldPassword && (
                                  <div className="invalid-feedback block">
                                    {passwordErrors.oldPassword}
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="col-lg-4">
                              <div>
                                <label
                                  htmlFor="newpasswordInput"
                                  className="form-label"
                                >
                                  New Password*
                                </label>
                                <PassswordInput
                                  type="password"
                                  className={`form-control ${
                                    passwordErrors.newPassword
                                      ? "is-invalid"
                                      : ""
                                  }`}
                                  id="newpasswordInput"
                                  name="newPassword"
                                  value={passwordForm.newPassword}
                                  onChange={handlePasswordChange}
                                  placeholder="Enter new password"
                                />
                                {passwordErrors.newPassword && (
                                  <div className="invalid-feedback block">
                                    {passwordErrors.newPassword}
                                  </div>
                                )}
                                <small className="form-text text-muted">
                                  Must be at least 8 characters
                                </small>
                              </div>
                            </div>
                            <div className="col-lg-4">
                              <div>
                                <label
                                  htmlFor="confirmpasswordInput"
                                  className="form-label"
                                >
                                  Confirm Password*
                                </label>
                                <PassswordInput
                                  type="password"
                                  className={`form-control ${
                                    passwordErrors.ConfirmPassword
                                      ? "is-invalid"
                                      : ""
                                  }`}
                                  id="confirmpasswordInput"
                                  name="ConfirmPassword"
                                  value={passwordForm.ConfirmPassword}
                                  onChange={handlePasswordChange}
                                  placeholder="Confirm password"
                                />
                                {passwordErrors.ConfirmPassword && (
                                  <div className="invalid-feedback block">
                                    {passwordErrors.ConfirmPassword}
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="col-lg-12">
                              <div className="text-end">
                                <button
                                  type="submit"
                                  className="btn btn-success"
                                  disabled={changePasswordLoading}
                                >
                                  {changePasswordLoading
                                    ? "Changing..."
                                    : "Change Password"}
                                </button>
                              </div>
                            </div>
                          </div>
                        </form>
                        <div className="mt-4 mb-3 border-bottom pb-2">
                          <div className="float-end">
                            <button
                              onClick={handleLogoutAllSessions}
                              className="link-primary btn btn-link p-0"
                              disabled={logoutSessionLoading}
                            >
                              {logoutSessionLoading
                                ? "Processing..."
                                : "All Logout"}
                            </button>
                          </div>
                          <h5 className="card-title">Login History</h5>
                        </div>
                        <div className="max-h-[300px] overflow-y-auto pe-4">
                          {sessionsLoading ? (
                            <div className="text-center py-3">
                              Loading sessions...
                            </div>
                          ) : sessions.length === 0 ? (
                            <div className="text-center py-3">
                              No active sessions found
                            </div>
                          ) : (
                            sessions.map((session) => (
                              <div
                                className="d-flex align-items-center mb-3"
                                key={session.Id}
                              >
                                <div className="flex-shrink-0 avatar-sm">
                                  <div className="avatar-title bg-light text-primary rounded-3 fs-18 material-shadow">
                                    <i
                                      className={getDeviceIcon(
                                        session.DeviceType
                                      )}
                                    />
                                  </div>
                                </div>
                                <div className="flex-grow-1 ms-3">
                                  <h6>
                                    {session.DeviceModel} ({session.DeviceType})
                                  </h6>
                                  <p className="text-muted mb-0">
                                    {session.IpAddress} -{" "}
                                    {new Date(
                                      session.CreatedAt
                                    ).toLocaleString()}
                                  </p>
                                  <small className="text-muted">
                                    {session.OS} • {session.Browser}
                                  </small>
                                </div>
                                <div>
                                  <button
                                    onClick={() =>
                                      handleLogoutSession(session.Id)
                                    }
                                    className="btn btn-sm btn-danger"
                                    disabled={logoutSessionLoading}
                                  >
                                    {logoutSessionLoading
                                      ? "Logging out..."
                                      : "Logout"}
                                  </button>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                      <div
                        className="tab-pane"
                        id="multiFactorAuthentication"
                        role="tabpanel"
                      >
                        <div className="d-flex flex-column flex-sm-row mb-4 mb-sm-0">
                          <div className="flex-grow-1">
                            <h6 className="fs-14 mb-1">
                              Two-factor Authentication
                            </h6>
                            <p className="text-muted">
                              Two-factor authentication is an enhanced security
                              meansur. Once enabled, you'll be required to give
                              two types of identification when you log into
                              Google Authentication and SMS are Supported.
                            </p>
                          </div>
                          <div className="flex-shrink-0 ms-sm-3">
                            {!profileData?.IsMfaEnabled ? (
                              <button
                                onClick={handleEnableMfaSetup}
                                disabled={enableMfaLoading}
                                className="btn btn-sm btn-primary"
                              >
                                {enableMfaLoading ? (
                                  <>
                                    <span
                                      className="spinner-border spinner-border-sm me-1"
                                      role="status"
                                      aria-hidden="true"
                                    ></span>
                                    Enabling...
                                  </>
                                ) : (
                                  "Enable Two-Factor Authentication"
                                )}
                              </button>
                            ) : (
                              <button
                                onClick={handleDisableMfaSetup}
                                disabled={disableMfaLoading}
                                className="btn btn-sm btn-danger"
                              >
                                {disableMfaLoading ? (
                                  <>
                                    <span
                                      className="spinner-border spinner-border-sm me-1"
                                      role="status"
                                      aria-hidden="true"
                                    ></span>
                                    Disabling...
                                  </>
                                ) : (
                                  "Disable Two-Factor Authentication"
                                )}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {showModal && (
        <div className="min-h-screen bg-gray-50 fixed z-[10000] inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-start">
                <h2 className="text-xl font-semibold text-gray-800">
                  {modalMode === "enable"
                    ? "Setup Authenticator App"
                    : "Disable Two-Factor Authentication"}
                </h2>
                <button
                  className="text-gray-400 hover:text-gray-700 text-xl leading-none"
                  onClick={() => setShowModal(false)}
                >
                  <i className="ri-close-line text-[24px]" />
                </button>
              </div>

              {modalMode === "enable" ? (
                <>
                  <p className="text-sm text-gray-600 mt-2">
                    Each time you log in, in addition to your password, you'll
                    use an authenticator app to generate a one-time code.
                  </p>
                  <div className="mt-6">
                    <p className="text-sm font-medium text-gray-800 mb-2">
                      Step 1: <span className="font-normal">Scan QR code</span>
                    </p>
                    <div className="flex justify-center">
                      <img
                        src={qrData?.qrCode}
                        alt="QR Code"
                        className="w-36 h-36 border rounded"
                      />
                    </div>
                    <p className="text-sm text-center text-gray-500 mt-3">
                      Can't scan QR code?
                    </p>
                    <div className="bg-gray-100 text-gray-800 text-sm rounded px-3 py-2 mt-2 flex items-center justify-between">
                      <span className="truncate">{qrData?.base32}</span>
                      <button
                        className="text-blue-600 text-xs font-medium px-2 py-1 hover:underline"
                        onClick={handleCopy}
                      >
                        <i className="ri-file-copy-line"></i>
                      </button>
                      {copied && (
                        <span className="text-green-600 text-xs ml-2">
                          Copy
                        </span>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-sm text-gray-600 mt-2">
                  To disable two-factor authentication, please enter the 6-digit
                  code from your authenticator app.
                </p>
              )}

              <div className="mt-6">
                <p className="text-sm font-medium text-gray-800 mb-2">
                  {modalMode === "enable" ? "Step 2: " : ""}
                  <span className="font-normal">Get verification code</span>
                </p>
                <p className="text-sm text-gray-600 mb-2">
                  Enter the 6-digit code you see in your authenticator app.
                </p>

                <div className="flex justify-between gap-2 mb-4">
                  {[...Array(6)].map((_, idx) => (
                    <input
                      key={idx}
                      type="text"
                      inputMode="numeric"
                      pattern="\d*"
                      maxLength={1}
                      ref={(el) => (inputRefs.current[idx] = el)}
                      onChange={(e) => {
                        const value = e.target.value;

                        if (!/^[0-9]?$/.test(value)) return;

                        handleCodeChange(idx, value);

                        if (value && idx < inputRefs.current.length - 1) {
                          inputRefs.current[idx + 1].focus();
                        }
                      }}
                      onKeyDown={(e) => {
                        if (
                          e.key === "Backspace" &&
                          !e.target.value &&
                          idx > 0
                        ) {
                          inputRefs.current[idx - 1].focus();
                        }
                      }}
                      className="w-10 h-12 text-lg text-center border border-gray-300 rounded-lg bg-white focus:outline-none"
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  className="px-4 py-2 rounded-lg bg-gray-200 text-sm text-gray-800 hover:bg-gray-300 transition"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  className={`px-4 py-2 rounded-lg text-sm text-white hover:bg-opacity-90 transition ${
                    modalMode === "enable"
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-red-600 hover:bg-red-700"
                  }`}
                  onClick={handleConfirmAuthenticate}
                  disabled={
                    modalMode === "enable"
                      ? verifyMfaLoading
                      : disableMfaLoading
                  }
                >
                  {modalMode === "enable" ? (
                    verifyMfaLoading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-1"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Verifying...
                      </>
                    ) : (
                      "Confirm"
                    )
                  ) : disableMfaLoading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-1"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Disabling...
                    </>
                  ) : (
                    "Disable"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
