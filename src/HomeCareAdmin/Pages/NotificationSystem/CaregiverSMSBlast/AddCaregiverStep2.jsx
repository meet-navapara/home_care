import { useContext, useEffect, useState } from "react";
import { useMultiStepFormContext } from "../../../../Utility/NextPrevPage/NextPrevPage";
import Step2Filter from "./Step2Filter";
import Step2Listing from "./Step2Listing";
import Pagination from "../../../../Utility/Pagination/Pagination";
import {
  ComplianceSMSGetCaregivers,
  SecondPageListing,
  SecondPagePatient,
  TimesheetSMSGetCaregivers,
} from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { FormContext } from "./Context/FormContext";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import formatPhoneNumber from "../../../../Utility/FormatUSNumber/FormatUSNumber";
import { step2FilterSchema } from "../../../../FormsValidations/Validations";

export default function AddCaregiverStep2() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();
  const isEmailBlast = location.pathname.includes(
    "/admin/notification-system/caregiver-email-blast"
  );
  const isPatientSMSBlast = location.pathname.includes("/patient-sms-blast");
  const isComplianceSMSBlast = location.pathname.includes(
    "/compliance-sms-blast"
  );
  const isTimesheetSMSBlast = location.pathname.includes(
    "/timesheet-sms-blast"
  );
  const error = useSelector((state) => state?.notification?.error);

  const { formData, updateFormData } = useContext(FormContext);
  const [isAddedAll, setIsAddedAll] = useState(false);
  const { next, prev } = useMultiStepFormContext();

  const defaultFilters = {
    Code: "",
    Name: "",
    ...(isEmailBlast ? { NotificationEmail: "" } : { PhoneNumber: "" }),
    ZipCode: "",
    Gender: "",
    ...(isComplianceSMSBlast
      ? {
          DueComplianceItems: "",
          DueComplianceDateStart: "",
          DueComplianceDateEnd: "",
        }
      : {}),
    LanguageId: "",
    Radius: "",
    EmploymentType: "",
    City: "",
    BlastType: isEmailBlast ? "Email" : "SMS",
    Page: 1,
  };

  const [filters, setFilters] = useState(defaultFilters);

  const AddSecondPageListing = useSelector(
    (state) => state?.notification?.SMS_Get_Caregivers
  );

  const Page2AddLoading = useSelector(
    (state) => state?.notification?.loading?.SMSGetCaregivers
  );

  const secondPageListingFunc = (data) => {
    if (isPatientSMSBlast) {
      dispatch(SecondPagePatient(data || filters));
    } else if (isComplianceSMSBlast) {
      dispatch(ComplianceSMSGetCaregivers(data || filters));
    } else if (isTimesheetSMSBlast) {
      dispatch(TimesheetSMSGetCaregivers(data || filters));
    } else {
      dispatch(SecondPageListing(data || filters));
    }
  };

  useEffect(() => {
    secondPageListingFunc();
  }, []);

  const formMethods = useForm({
    resolver: yupResolver(step2FilterSchema),
    mode: "onBlur",
    defaultValues: {
      NotificationEmail: filters.NotificationEmail,
      ZipCode: filters.ZipCode,
    },
  });

  const {
    register,
    formState: { errors },
    setValue,
    trigger,
  } = formMethods;

  const onFilterSubmit = async (data) => {
    const valid = await trigger();
    if (!valid) return;
    console.log("data", data);
    const combinedFilters = { ...filters, ...data };
    setFilters(combinedFilters);
    console.log("combinedFilters", combinedFilters);
    secondPageListingFunc(combinedFilters);
  };

  const handleChange = (e) => {
    if (e?.target) {
      setFilters({ ...filters, [e.target.name]: e.target.value });
      setValue(e.target.name, e.target.value);
    }
  };

  const handleReset = () => {
    setFilters(defaultFilters);
    secondPageListingFunc(defaultFilters);
    setValue("NotificationEmail", "");
    setValue("ZipCode", "");
  };

  const handlePageChange = (newPage) => {
    const data = {
      ...filters,
      Page: newPage,
    };
    secondPageListingFunc(data);
  };

  const handleAdd = (item) => {
    const contactValue = isEmailBlast ? item.Email : item.Number;
    const newContact = {
      Contact: contactValue,
      PhoneNumber: isEmailBlast ? "" : item.Number,
      Email: isEmailBlast ? item.Email : "",
      Id: item.Code,
      CaregiverName: item?.FullName,
    };

    const existingIds = new Set(formData.Contacts.map((c) => c.Id));
    if (!existingIds.has(newContact.Id)) {
      updateFormData({
        Contacts: [...formData.Contacts, newContact],
      });
    }
  };

  useEffect(() => {
    const currentPageIds =
      AddSecondPageListing?.data?.map((item) => item.Code) || [];
    const allAdded = currentPageIds.every((id) =>
      formData.Contacts.some((c) => c.Id === id)
    );
    setIsAddedAll(allAdded);
  }, [formData.Contacts, AddSecondPageListing?.data]);

  const handleAddAll = () => {
    const currentPageData = AddSecondPageListing?.data || [];
    const existingIds = new Set(formData.Contacts.map((c) => c.Id));
    const newContacts = currentPageData
      .filter((item) => !existingIds.has(item.Code))
      .map((item) => ({
        Contact: isEmailBlast ? item.Email : item.Number,
        PhoneNumber: isEmailBlast ? "" : item.Number,
        Email: isEmailBlast ? item.Email : "",
        Id: item.Code,
        CaregiverName: item?.FullName,
      }));

    if (newContacts.length > 0) {
      updateFormData({
        Contacts: [...formData.Contacts, ...newContacts],
      });
      setIsAddedAll(true);
    }
  };

  const handleRemoveContact = (id) => {
    const updatedContacts = formData.Contacts.filter((c) => c.Id !== id);
    updateFormData({ Contacts: updatedContacts });

    const currentPageIds =
      AddSecondPageListing?.data?.map((item) => item.Code) || [];
    const allAdded = currentPageIds.every((id) =>
      updatedContacts.some((c) => c.Id === id)
    );
    setIsAddedAll(allAdded);
  };

  useEffect(() => {
    setValue("Contacts", formData.Contacts);
  }, [formData.Contacts, setValue]);

  const handleNext = async () => {
    const isValid = await trigger();
    if (isValid) {
      next();
    }
  };

  return (
    <fieldset>
      <div className="form-card">
        <div className="add-caregiver-step-number">
          <div className="row">
            <div className="col-7">
              <h4 className="fs-title mb-0 text-white">Recipient Selection</h4>
            </div>
            <div className="col-5">
              <h2 className="steps text-white mb-0">Step 2 - 3</h2>
            </div>
          </div>
        </div>
        <Step2Filter
          filters={filters}
          setFilters={setFilters}
          handleChange={handleChange}
          handleFilter={onFilterSubmit}
          handleReset={handleReset}
          isEmailBlast={isEmailBlast}
          isPatientSMSBlast={isPatientSMSBlast}
          isComplianceSMSBlast={isComplianceSMSBlast}
          isTimesheetSMSBlast={isTimesheetSMSBlast}
          register={register}
          errors={errors}
        />
        <div className="mb-3 mt-2 d-block justify-content-between align-items-center mb-1 text-right mb-[10px]">
          <div className="mt-sm-0 mt-3 align-items-center text-right">
            <button
              type="button"
              className={`btn-xs btn ${
                isAddedAll ? "btn-secondary" : "btn-success btn-success-new"
              }`}
              onClick={handleAddAll}
              disabled={isAddedAll || Page2AddLoading}
            >
              <i className="ri-add-circle-line" /> Add All
            </button>
          </div>
        </div>
        <Step2Listing
          AddSecondPageListing={AddSecondPageListing}
          Page2AddLoading={Page2AddLoading}
          handleAdd={handleAdd}
          addedContacts={formData.Contacts}
          isEmailBlast={isEmailBlast}
          isPatientSMSBlast={isPatientSMSBlast}
          isComplianceSMSBlast={isComplianceSMSBlast}
          isTimesheetSMSBlast={isTimesheetSMSBlast}
        />
        <Pagination
          handlePageChange={handlePageChange}
          listingData={AddSecondPageListing?.data}
          totalResults={AddSecondPageListing?.total}
          totalPages={AddSecondPageListing?.totalPages}
          currentPage={AddSecondPageListing?.currentPage}
        />

        <div
          className={`form-control min-h-[150px] max-h-[200px] overflow-y-auto  ${
            errors.Contacts ? "is-invalid" : ""
          } rounded p-1 `}
        >
          <div className="flex flex-wrap gap-2">
            {formData.Contacts?.map((c) => (
              <div
                key={c.Id}
                className="flex items-center h-[30px] bg-blue-600 text-white text-[13px] rounded pl-3 pr-3"
              >
                <span className="leading-none truncate max-w-[150px]">
                  {isEmailBlast ? c.Contact : formatPhoneNumber(c.Contact)}
                </span>
                <button
                  type="button"
                  className="text-white hover:text-red-300 focus:outline-none text-[20px] leading-none ml-1"
                  onClick={() => handleRemoveContact(c.Id)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
        {errors?.Contacts && (
          <div className="invalid-feedback block">
            {errors.Contacts?.message}
          </div>
        )}
      </div>
      <button
        type="button"
        name="next"
        className="next action-button fs-13"
        value="Next"
        onClick={handleNext}
      >
        Next <i className="ri-arrow-right-line pe-2" />
      </button>
      <button
        type="button"
        name="previous"
        className="previous action-button-previous"
        value="Previous"
        onClick={prev}
      >
        <i className="ri-arrow-left-line pe-2" /> Previous
      </button>
    </fieldset>
  );
}
