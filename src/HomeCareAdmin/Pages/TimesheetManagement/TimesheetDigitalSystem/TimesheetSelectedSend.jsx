/* eslint-disable react/prop-types */
import moment from "moment";
import { RiDeleteBack2Fill } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { TimeSheetMgmtMultiSendSMS } from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";

export default function TimesheetSelectedSend({
  timesheetListFunc,
  filters,
  data,
  setSelectedItems,
  selectedItems,
  setSelectedData,
  selectedData,
  setSelectAll,
}) {
  const dispatch = useDispatch();

  const btnLoader = useSelector(
    (state) => state.apiStatus.loading?.["send-selected-timesheet-modal"]
  );

  // Function to handle removal of a specific row from selected items
  const handleRemove = (UniqueCode) => {
    // Remove the item from selectedItems
    const updatedSelectedItems = selectedItems.filter(
      (item) => item !== UniqueCode
    );
    setSelectedItems(updatedSelectedItems);
    setSelectAll(false);

    // Also update the selectedData by filtering out the removed item
    const updatedSelectedData = data.filter((item) =>
      updatedSelectedItems.includes(item.UniqueCode)
    );
    setSelectedData(updatedSelectedData);
  };

  const sendSelectedData = () => {
    let data = selectedData?.map((item) => {
      return { VisitId: item?.VisitID };
    });

    dispatch(
      TimeSheetMgmtMultiSendSMS({
        formData: data,
        buttonKey: "send-selected-timesheet-modal",
      })
    )
      .unwrap()
      .then(() => {
        document.getElementById("send-selected-btn-close").click();
        setSelectAll(false);
        setSelectedItems([]);
        timesheetListFunc(filters);
      });
  };
  return (
    <>
      <div
        className="modal fade zoomIn chatbox-modal"
        id="send-selected-timesheet-modal"
        tabIndex={-1}
        aria-labelledby="createFolderModalLabel"
        aria-hidden="true"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-success-subtle brn-bg">
              <h5 className="modal-title" id="#">
                Send SMS
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="send-selected-btn-close"
                aria-label="Close"
              />
            </div>
            <form className="relative" method="PUT">
              <div className="modal-body p-3">
                <div className="row">
                  <div className="col-lg-12 h-[50vh] overflow-y-scroll mb-3">
                    <table className=" w-full text-sm text-left rtl:text-right text-gray-500 ">
                      <thead className="text-[10px] bg-gray-100 ">
                        <tr>
                          <th className="p-1">VisitID</th>
                          <th className="p-1">VisitDate</th>
                          <th className="p-1">Caregiver Name</th>
                          <th className="p-1"></th>
                        </tr>
                      </thead>

                      <tbody className="text-[10px]">
                        {data?.map((item, i) => {
                          return (
                            <tr
                              key={i}
                              className="even:bg-white even:dark:bg-gray-100 odd:bg-white odd:dark:bg-white border-b dark:border-gray-300 border-gray-200"
                            >
                              <td className="p-1">{item?.VisitID}</td>
                              <td className="p-1">
                                {DateFromISOString(item?.VisitDate)}
                              </td>
                              <td className="p-1">{item?.CaregiverName}</td>
                              <td className="p-1">
                                <button
                                  type="button"
                                  className=""
                                  onClick={() => handleRemove(item.UniqueCode)}
                                >
                                  <RiDeleteBack2Fill />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="modal-footer m-0 bg-light">
                <div className="hstack gap-2 justify-content-end mt-3">
                  <button
                    type="button"
                    className="btn btn-danger btn-danger-new btn-padding"
                    data-bs-dismiss="modal"
                  >
                    <i className="ri-close-line align-bottom" />
                    Close
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-primary-new btn-padding"
                    id="addNewFolder"
                    onClick={() => sendSelectedData()}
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
                        Send
                      </div>
                    ) : (
                      <>
                        <i className="ri-send-plane-fill me-2" />
                        Send
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
