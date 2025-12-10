import AdvanceFilter from "./MainFilters/AdvanceFilter";
import MapMetrics from "./MapView/MapMetrics";
import CaregiverList from "./MapView/CaregiverList";
import { useSelector, useDispatch } from "react-redux";
import Loader from "../../../Utility/Loader/Loader";
import { DashboardCardsGet } from "../../../Redux/Thunks/Admin/AIStaffingAgentThunk";
import { useEffect } from "react";

export default function Dashboard({
  caregiverPatientsChange,
  getCaregiverList,
  setFilterData,
  filterData,
  setSearchParams,
  searchParams,
  setSelectedCaregiverId,
  selectedCaregiverId,
  hasLocation,
  showFillMasterWeek,
  setShowFillMasterWeek,
  showFillSpecific,
  setShowFillSpecific,
  // isLoaded,
  // error,
}) {
  const dispatch = useDispatch();
  const cardsLoading = useSelector(
    (state) => state?.ai_staffing_agent?.loading?.DashboardCardsGet
  );

  const fetchCards = async (data) => {
    if (data && data.tab) {
      delete data.tab;
    }
    await dispatch(DashboardCardsGet(data)).unwrap();
  };
  useEffect(() => {
    if (hasLocation) {
      fetchCards(filterData);
    }
  }, [setFilterData]);

  return (
    <>
      {cardsLoading ? (
        <div className="relative h-[80vh]">
          <Loader />
        </div>
      ) : (
        <>
          <AdvanceFilter
            getCaregiverList={getCaregiverList}
            fetchCards={fetchCards}
            setFilterData={setFilterData}
            filterData={filterData}
            setSearchParams={setSearchParams}
            searchParams={searchParams}
            showFillMasterWeek={showFillMasterWeek}
            setShowFillMasterWeek={setShowFillMasterWeek}
            showFillSpecific={showFillSpecific}
            setShowFillSpecific={setShowFillSpecific}
            // isLoaded={isLoaded}
            // error={error}
          />
          {/* {hasLocation && ( */}
          <>
            <MapMetrics
              caregiverPatientsChange={caregiverPatientsChange}
              setFilterData={setFilterData}
              hasLocation={hasLocation}
            />

            <CaregiverList
              getCaregiverList={getCaregiverList}
              setFilterData={setFilterData}
              filterData={filterData}
              setSearchParams={setSearchParams}
              searchParams={searchParams}
              setSelectedCaregiverId={setSelectedCaregiverId}
              selectedCaregiverId={selectedCaregiverId}
              hasLocation={hasLocation}
            />
          </>
          {/* )} */}
        </>
      )}
    </>
  );
}
