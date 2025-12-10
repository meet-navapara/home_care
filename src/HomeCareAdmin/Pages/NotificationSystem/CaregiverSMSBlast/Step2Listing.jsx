import { useLocation } from "react-router-dom";
import formatPhoneNumber from "../../../../Utility/FormatUSNumber/FormatUSNumber";
import Loader from "../../../../Utility/Loader/Loader";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";

export default function Step2Listing({
  AddSecondPageListing,
  Page2AddLoading,
  handleAdd,
  addedContacts = [],
  isEmailBlast,
  isPatientSMSBlast,
  isComplianceSMSBlast,
  isTimesheetSMSBlast,
}) {
  const hasData =
    AddSecondPageListing &&
    Array.isArray(AddSecondPageListing?.data) &&
    AddSecondPageListing?.data?.length > 0;

  return (
    <div className="table-responsive mt-3">
      <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
        <thead className="table-light">
          <tr className="bg-green">
            <th width="20%">
              {isPatientSMSBlast ? "Admission Id" : "Caregiver Code"}
            </th>
            <th width="50%">
              {isPatientSMSBlast ? "Patient Name" : "Caregiver Name"}
            </th>
            <th width="15%" className="text-start">
              {isEmailBlast ? "Email" : "Phone Number"}
            </th>
            <th width="15%"></th>
          </tr>
        </thead>
        <tbody>
          {Page2AddLoading ? (
            <tr>
              <td colSpan={4} className="text-center relative h-[200px]">
                <Loader />
              </td>
            </tr>
          ) : hasData ? (
            AddSecondPageListing.data.map((item) => {
              const isAdded = addedContacts.some((c) => c.Id === item.Code);
              return (
                <tr key={item.row_num}>
                  <td className="px-2">{item.Code}</td>
                  <td className="px-2">{item.FullName}</td>
                  <td className="px-2 text-start">
                    {isEmailBlast ? item.Email : formatPhoneNumber(item.Number)}
                  </td>
                  <td className="text-end">
                    <div className="d-flex justify-content-end">
                      <button
                        type="button"
                        className="btn btn-primary btn-primary-new btn-sm "
                        onClick={() => handleAdd(item)}
                        disabled={isAdded}
                      >
                        <i className="ri-add-line" />
                        <span>{isAdded ? "Added" : "Add"}</span>
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <NoDataFound colSpan={4} />
          )}
        </tbody>
      </table>
    </div>
  );
}
