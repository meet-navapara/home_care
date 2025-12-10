import React, { useCallback, useState } from "react";
import { useDispatch } from "react-redux";
import { AsyncPaginate } from "react-select-async-paginate";
import { TimeSheetMgmt } from "../../../../Redux/Thunks/Admin/TimesheetThunks";

export default function TestSelectPagination() {
  const dispatch = useDispatch();
  const [key, setKey] = useState(0); // for resetting component

  const loadOptions = useCallback(
    async (search, loadedOptions, { page }) => {
      const res = await dispatch(TimeSheetMgmt({ page }));
      const data = res?.payload?.data || [];
      const totalCount = res?.payload?.total || 0;
      const options = data.map((item) => ({
        value: item.VisitID,
        label: item.CaregiverName,
      }));

      return {
        options,
        hasMore: loadedOptions.length + options.length < totalCount,
        additional: {
          page: page + 1,
        },
      };
    },
    [dispatch]
  );

  const handleMenuClose = () => {
    // reset component and clear value
    setKey((prevKey) => prevKey + 1);
  };


  return (
    <div>
      <AsyncPaginate
        key={key}
        name="PatientBranch"
        loadOptions={loadOptions}
        additional={{ page: 1 }}
        isClearable
           // update selected value
        onMenuClose={handleMenuClose} // reset on menu close
        placeholder="Select Caregiver"
      />
    </div>
  );
}
