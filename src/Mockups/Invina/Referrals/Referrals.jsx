import { useState } from "react";
import ReferralsFilter from "./ReferralsFilter";
import { Link, useNavigate } from "react-router-dom";

export default function Referrals() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    phone1: "",
    phone2: "",
    smsConsent: "",
    emailConsent: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleFilter = (e) => {
    e.preventDefault();
  };

  const handleReset = () => {
    setFilters({
      firstName: "",
      lastName: "",
      phone1: "",
      phone2: "",
      smsConsent: "",
      emailConsent: "",
    });
  };

  const patientData = [
    {
      id: "PT-1023",
      first: "Sophia",
      last: "Doe",
      phone: "(123) 865-7800",
      yes: "Yes",
      no: "No",
    },
    {
      id: "PT-1024",
      first: "Rahul",
      last: "Sharma",
      phone: "(987) 450-1122",
      yes: "No",
      no: "Yes",
    },
    {
      id: "PT-1025",
      first: "Aisha",
      last: "Khan",
      phone: "(555) 320-9988",
      yes: "Yes",
      no: "No",
    },
    {
      id: "PT-1026",
      first: "Emily",
      last: "Williams",
      phone: "(444) 276-5544",
      yes: "No",
      no: "No",
    },
    {
      id: "PT-1027",
      first: "Amit",
      last: "Verma",
      phone: "(888) 210-4433",
      yes: "Yes",
      no: "Yes",
    },
  ];

  return (
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid">
          <div className="d-flex justify-content-between align-items-center my-3">
            <h4 className="mb-0 fw-600">Referrals</h4>
            <Link
              to="/mockups/admin/patients-intake-portal/referrals/add"
              className="btn btn-sm btn-success"
            >
              + Add Referrals
            </Link>
          </div>
          <ReferralsFilter />
          <div className="card border-0 shadow-sm">
            <div className="card-body pt-2">
              <div className="table-responsive-sm">
                <table className="table table-striped table-bordered table-sm mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Intake ID</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Phone 1</th>
                      <th>Phone 2</th>
                      <th>Text Msg Consent</th>
                      <th>Email Consent</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patientData.map((p, index) => (
                      <tr key={index}>
                        <td>{p.id}</td>
                        <td>{p.first}</td>
                        <td>{p.last}</td>
                        <td>{p.phone}</td>
                        <td>-</td>
                        <td>{p.yes}</td>
                        <td>{p.no}</td>
                        <td className="text-end">
                          <div className="flex gap-2">
                            <button
                              onClick={() =>
                                navigate(
                                  "/mockups/admin/patients-intake-portal/referrals/edit"
                                )
                              }
                              className="btn btn-sm btn-primary"
                              data-tooltip="Edit"
                            >
                              <i className="ri-edit-line"></i>
                            </button>
                            <button
                              className="btn btn-sm btn-success btn-success-new "
                              data-tooltip="View"
                              onClick={() =>
                                navigate(
                                  "/mockups/admin/patients-intake-portal/referrals/view"
                                )
                              }
                            >
                              <i className="ri-eye-line"></i>
                            </button>
                            <button
                              className="btn btn-sm btn-danger btn-danger-new "
                              data-tooltip="Delete"
                            >
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
