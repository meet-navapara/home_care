import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { AiStaffingSetupSchema } from "../../../FormsValidations/Validations";
import { useDispatch, useSelector } from "react-redux";
import {
  AiStaffingSetup,
  SetUpGet,
} from "../../../Redux/Thunks/Admin/AIStaffingAgentThunk";
import Loader from "../../../Utility/Loader/Loader";
import { TimeFromISOString } from "../../../Utility/DateTimeFromISOString/TimeFromISOString";

export default function SetupScript() {
  const dispatch = useDispatch();
  const btnLoading = useSelector((state) => state?.apiStatus?.loading?.aiSetup);
  const getSetipLoading = useSelector(
    (state) => state?.ai_staffing_agent?.loading?.SetUpGet
  );
  const SetupDataGet = useSelector(
    (state) => state?.ai_staffing_agent?.setup_get
  );
  const getSetUpFunc = async () => await dispatch(SetUpGet());

  useEffect(() => {
    getSetUpFunc();
  }, []);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(AiStaffingSetupSchema),
    mode: "onBlur",
    defaultValues: {
      scriptTitle: "",
      scriptContent: "",
      startTime: "",
      endTime: "",
      callMode: "one",
    },
  });

  const timeHHMMToIso = (hhmm) => {
    if (!hhmm) return null;
    const parts = hhmm.split(":");
    if (parts.length < 2) return null;
    const hh = Number(parts[0]);
    const mm = Number(parts[1]);
    return new Date(Date.UTC(1970, 0, 1, hh, mm, 0)).toISOString();
  };

  const setup =
    SetupDataGet?.data &&
    typeof SetupDataGet.data === "object" &&
    Object.keys(SetupDataGet.data).length > 0
      ? SetupDataGet.data
      : SetupDataGet &&
        typeof SetupDataGet === "object" &&
        Object.keys(SetupDataGet).length > 0
      ? SetupDataGet
      : null;

  useEffect(() => {
    if (!setup) return;

    setValue("scriptTitle", setup.ScriptTitle ?? "");
    setValue("scriptContent", setup.ScriptContent ?? "");
    setValue("callMode", setup.CallMode === 1 ? "one" : "all");
    if (setup.StartTime)
      setValue("startTime", TimeFromISOString(setup.StartTime, "24h"));
    if (setup.EndTime)
      setValue("endTime", TimeFromISOString(setup.EndTime, "24h"));
  }, [setup, setValue]);

  const onSubmit = async (form) => {
    const payload = {
      ScriptTitle: form.scriptTitle,
      ScriptContent: form.scriptContent,
      StartTime: timeHHMMToIso(form.startTime),
      EndTime: timeHHMMToIso(form.endTime),
      CallMode: form.callMode === "one" ? 1 : 2,
    };
    try {
      await dispatch(
        AiStaffingSetup({ data: payload, buttonKey: "aiSetup" })
      ).unwrap();
    } catch (err) {
      console.error("AiStaffingSetup failed:", err);
    }
  };

  return (
    <>
      {getSetipLoading ? (
        <div className="relative h-[50vh]">
          <Loader />
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="row">
            <div className="col-8 mx-auto">
              <div
                className="accordion accordion-flush accordionSettings"
                id="accordionFlushExample"
              >
                <div className="accordion-item shadow-lg">
                  <h2 className="accordion-header" id="headingOne">
                    <button
                      className="accordion-button py-3"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseOne"
                      aria-expanded="true"
                      aria-controls="flush-collapseOne"
                    >
                      AI Agent Script
                    </button>
                  </h2>
                  <div
                    id="flush-collapseOne"
                    className="accordion-collapse show collapse visible"
                    aria-labelledby="headingOne"
                  >
                    <div className="accordion-body">
                      <div className="row gap-y-3">
                        <div className="col-12 gap-2">
                          <label className="form-label">
                            Script Title <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className={`form-control form-control-sm ${
                              errors.scriptTitle ? "is-invalid" : ""
                            }`}
                            {...register("scriptTitle")}
                          />
                          {errors.scriptTitle && (
                            <div className="invalid-feedback">
                              {errors.scriptTitle.message}
                            </div>
                          )}
                        </div>
                        <div className="col-12 gap-2">
                          <label className="form-label">
                            Script Content{" "}
                            <span className="text-danger">*</span>
                          </label>
                          <textarea
                            rows={4}
                            className={`form-control form-control-sm ${
                              errors.scriptContent ? "is-invalid" : ""
                            }`}
                            {...register("scriptContent")}
                          />
                          {errors.scriptContent && (
                            <div className="invalid-feedback">
                              {errors.scriptContent.message}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item mt-3 shadow-lg">
                  <h2 className="accordion-header" id="headingTwo">
                    <button
                      className="accordion-button py-3"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseTwo"
                      aria-expanded="true"
                      aria-controls="flush-collapseTwo"
                    >
                      Call Schedule
                    </button>
                  </h2>
                  <div
                    id="flush-collapseTwo"
                    className="accordion-collapse collapse show visible"
                    aria-labelledby="headingTwo"
                  >
                    <div className="accordion-body">
                      <div className="row g-3">
                        {" "}
                        <div className="col-6">
                          {" "}
                          <label className="form-label">
                            Start Time <span className="text-danger">*</span>
                          </label>
                          <input
                            type="time"
                            className={`form-control ${
                              errors.startTime ? "is-invalid" : ""
                            }`}
                            {...register("startTime")}
                          />
                          {errors.startTime && (
                            <div className="invalid-feedback">
                              {errors.startTime.message}
                            </div>
                          )}
                        </div>
                        <div className="col-6">
                          {" "}
                          <label className="form-label">
                            End Time <span className="text-danger">*</span>
                          </label>
                          <input
                            type="time"
                            className={`form-control ${
                              errors.endTime ? "is-invalid" : ""
                            }`}
                            {...register("endTime")}
                          />
                          {errors.endTime && (
                            <div className="invalid-feedback">
                              {errors.endTime.message}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="accordion-item mt-3 shadow-lg">
                  <h2 className="accordion-header" id="headingthree">
                    <button
                      className="accordion-button py-3"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseThree"
                      aria-expanded="true"
                      aria-controls="flush-collapseThree"
                    >
                      Should it call people one at a time or all at once?
                    </button>
                  </h2>
                  <div
                    id="flush-collapseThree"
                    className="accordion-collapse collapse show visible"
                    aria-labelledby="headingthree"
                  >
                    <div className="accordion-body">
                      <div className="row gap-y-3">
                        <div className="col-12 gap-2">
                          <div className="flex items-center gap-6">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="radio"
                                {...register("callMode")}
                                value="one"
                                className="text-blue-600 focus:ring-blue-500"
                              />
                              <span>One at a time</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="radio"
                                {...register("callMode")}
                                value="all"
                                className="text-blue-600 focus:ring-blue-500"
                              />
                              <span>All at once</span>
                            </label>
                          </div>
                          {errors.callMode && (
                            <div className="text-danger mt-1">
                              {errors.callMode.message}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <button
                type="submit"
                className="btn float-end btn-success mt-3 "
                disabled={btnLoading}
              >
                {btnLoading ? (
                  <div className="flex items-center gap-2">
                    <div
                      className="spinner-border h-[15px] w-[15px] text-light"
                      role="status"
                    >
                      <span className="sr-only">Loading...</span>
                    </div>
                    <span>Saving...</span>
                  </div>
                ) : (
                  "Update"
                )}
              </button>
            </div>
          </div>
        </form>
      )}
    </>
  );
}
