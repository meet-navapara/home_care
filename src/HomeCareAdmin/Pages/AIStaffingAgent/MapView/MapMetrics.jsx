import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function MapMetrics({ caregiverPatientsChange, hasLocation }) {
  const cardsData = useSelector(
    (state) => state?.ai_staffing_agent?.Dashboard_Cards_Get
  );

  return (
    <>
      {hasLocation && (
        <div className=" grid grid-cols-5 gap-3  mb-3">
          <div className="col-span-1 p-0">
            <div className="d-flex align-items-center bg5 py-1 border rounded-[10px] patientsCards">
              <div className="flex-grow-1">
                <h4 className="!text-[15px] mb-1">Patients</h4>
                <Link
                  className="!text-[20px] text-[#405189] fw-semibold"
                  type="button"
                  data-bs-toggle="modal"
                  data-bs-target="#searchResult"
                  onClick={() => caregiverPatientsChange("Patients")}
                >
                  {cardsData?.patientCount||0}
                </Link>
              </div>
              <div className="flex-shrink-0 patientsInfo">
                <i className="ri-map-pin-user-line" />
              </div>
            </div>
          </div>
          <div className="col-span-1 p-0">
            <div className="d-flex align-items-center bg2 py-1 px-3 border rounded-[10px] patientsCards">
              <div className="flex-grow-1">
                <h4 className="!text-[15px] mb-1">Caregivers</h4>
                <Link
                  className="!text-[20px] text-[#405189] fw-semibold"
                  type="button"
                  data-bs-toggle="modal"
                  data-bs-target="#searchResult"
                  onClick={() => caregiverPatientsChange("Caregivers")}
                >
                  {cardsData?.caregiverCount||0}
                </Link>
              </div>
              <div className="flex-shrink-0 patientsInfo">
                <i className="ri-shield-user-line" />
              </div>
            </div>
          </div>
          <div className="col-span-1 p-0">
            <div className="d-flex align-items-center bg3 py-1 px-3 border rounded-[10px] patientsCards">
              <div className="flex-grow-1">
                <h4 className="!text-[15px] mb-1">Authorized Hours</h4>
                <span className="!text-[20px] text-[#405189] fw-semibold">
                  {cardsData?.authorizedHours||0}
                </span>
              </div>
              <div className="flex-shrink-0 patientsInfo">
                <i className="ri-timer-line" />
              </div>
            </div>
          </div>
          <div className="col-span-1 p-0">
            <div className="d-flex align-items-center bg4 py-1 px-3 border rounded-[10px] patientsCards">
              <div className="flex-grow-1">
                <h4 className="!text-[15px] mb-1">Scheduled Hours</h4>
                <span className="!text-[20px] text-[#405189] fw-semibold">
                  {cardsData?.scheduledHours||0}
                </span>
              </div>
              <div className="flex-shrink-0 patientsInfo">
                <i className="ri-time-line" />
              </div>
            </div>
          </div>
          <div className="col-span-1 p-0">
            <div className="d-flex align-items-center bg5 py-1 px-3 border rounded-[10px] patientsCards">
              <div className="flex-grow-1">
                <h4 className="!text-[15px] mb-1">Available Hours</h4>
                <span className="!text-[20px] text-[#405189] fw-semibold">
                  {cardsData?.availableHours||0}
                </span>
              </div>
              <div className="flex-shrink-0 patientsInfo">
                <i className="ri-history-fill" />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
