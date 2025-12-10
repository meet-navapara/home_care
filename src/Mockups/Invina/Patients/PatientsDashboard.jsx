import PatientsListing from "./PatientsListing";
import Filter from "./Filter";
import { Link } from "react-router-dom";

export default function PatientsDashboard() {
  return (
    <>
      <div className="main-content">
        <div className="page-content">
          <Filter />
          <div className="text-end mb-3">
            <Link
              to="/mockups/admin/patients-intake-portal/patients/add"
              className="btn btn-success mb-2 ms-auto"
            >
              + Add Patient
            </Link>
          </div>
          <PatientsListing />
        </div>
      </div>
    </>
  );
}
