import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AddCaregiverStep1 from "./AddCaregiverStep1";
import AddCaregiverStep2 from "./AddCaregiverStep2";
import AddCaregiverStep3 from "./AddCaregiverStep3";
import ShortCodes from "./ShortCodes";
import useMultiStepForm from "../../../../Utility/NextPrevPage/NextPrevPage";
import { FormProvider } from "./Context/FormContext";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm, FormProvider as RHFormProvider } from "react-hook-form";
import {
  AddCaregiverStep1Schema,
  AddCaregiverStep2Schema,
} from "../../../../FormsValidations/Validations";

const AddCaregiverSMSBlast = () => {
  const steps = [
    {
      title: "General Information",
      component: <AddCaregiverStep1 />,
      schema: AddCaregiverStep1Schema,
    },
    {
      title: "Recipient Selection",
      component: <AddCaregiverStep2 />,
      schema: AddCaregiverStep2Schema,
    },
    { title: "Confirm Information", component: <AddCaregiverStep3 /> },
  ];

  const location = useLocation();
  const navigate = useNavigate();

  const step1Methods = useForm({
    resolver: yupResolver(AddCaregiverStep1Schema),
  });

  const step2Methods = useForm({
    resolver: yupResolver(AddCaregiverStep2Schema),
  });

  const {
    currentStepIndex,
    step,
    steps: formSteps,
    gotoIndex,
    MultiStepFormProvider,
    stepErrors,
  } = useMultiStepForm(steps);

  const getCurrentMethods = () => {
    switch (currentStepIndex) {
      case 0:
        return step1Methods;
      case 1:
        return step2Methods;
      default:
        return step1Methods;
    }
  };

  const currentMethods = getCurrentMethods();

  return (
    <FormProvider>
      <RHFormProvider {...currentMethods}>
        <div className="main-content">
          <div className="page-content">
            <div className="container-fluid">
              <div className="row mt-3">
                <div className="col-12 text-end">
                  <button
                    className="btn btn-danger btn-danger-new ft-13 text-white btn-padding"
                    onClick={() => {
                      if (
                        location.pathname.includes("/caregiver-email-blast")
                      ) {
                        navigate(
                          `/admin/notification-system/caregiver-email-blast`
                        );
                      } else if (
                        location.pathname.includes("/patient-sms-blast")
                      ) {
                        navigate(
                          `/admin/notification-system/patient-sms-blast`
                        );
                      } else if (
                        location.pathname.includes("/compliance-sms-blast")
                      ) {
                        navigate(
                          `/admin/notification-system/compliance-sms-blast`
                        );
                      } else if (
                        location.pathname.includes("/timesheet-sms-blast")
                      ) {
                        navigate(
                          `/admin/notification-system/timesheet-sms-blast`
                        );
                      } else {
                        navigate(
                          `/admin/notification-system/caregiver-sms-blast`
                        );
                      }
                    }}
                  >
                    {location.pathname.includes("/caregiver-email-blast")
                      ? "Back to Caregiver Email Blast"
                      : location.pathname.includes("/patient-sms-blast")
                      ? "Back to Patient SMS Blast"
                      : location.pathname.includes("/compliance-sms-blast")
                      ? "Back to Compliance SMS Blast"
                      : location.pathname.includes("/timesheet-sms-blast")
                      ? "Back to Timesheet SMS Blast"
                      : "Back to Caregiver SMS Blast"}
                  </button>
                </div>
              </div>
              <div className="row justify-content-center">
                <div className="col-12 text-center mb-2">
                  <form id="msform">
                    <div className="card shadow-lg">
                      <div className="card-body">
                        <ul
                          id="progressbar"
                          className="mb-0 flex justify-between relative"
                        >
                          {formSteps.map((step, index) => (
                            <li
                              key={index}
                              className={` relative text-center flex-1
                            ${index <= currentStepIndex ? "active" : ""}
                            ${index === formSteps.length - 1 ? "last" : ""}`}
                            >
                              <div
                                className={`w-12 h-12 mx-auto mb-2 rounded-full flex items-center justify-center
                              ${
                                index <= currentStepIndex
                                  ? "bg-blue-600"
                                  : "bg-gray-300"
                              } relative z-10`}
                              >
                                <span
                                  className={`text-white text-xl
                                ${
                                  index <= currentStepIndex ? "font-bold" : ""
                                }`}
                                >
                                  {step.icon || index + 1}
                                </span>
                              </div>
                              <strong
                                className={`block text-sm${
                                  index <= currentStepIndex
                                    ? "text-blue-600 font-semibold"
                                    : "text-gray-500"
                                } `}
                              >
                                {step.title}
                              </strong>
                              {index < formSteps.length - 1 && (
                                <div
                                  className={` absolute top-6 left-1/2 w-full h-0.5 -z-10
                                ${
                                  index < currentStepIndex
                                    ? "bg-blue-600"
                                    : "bg-gray-300"
                                } `}
                                ></div>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="progress mb-3">
                      <div
                        className={`progress-bar progress-bar-striped progress-bar-animated w-[${
                          ((currentStepIndex + 1) / formSteps.length) * 100
                        }%] `}
                        role="progressbar"
                        aria-valuenow={
                          ((currentStepIndex + 1) / formSteps.length) * 100
                        }
                        aria-valuemin={0}
                        aria-valuemax={100}
                      />
                    </div>
                    <div className="card z-auto">
                      <div className="card-body">
                        <MultiStepFormProvider>
                          {React.cloneElement(step.component, {
                            errors: currentMethods.formState.errors,
                            formMethods: currentMethods,
                          })}
                        </MultiStepFormProvider>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RHFormProvider>
      <ShortCodes />
    </FormProvider>
  );
};

export default AddCaregiverSMSBlast;
