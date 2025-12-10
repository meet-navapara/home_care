import { Link, useNavigate } from "react-router-dom";

export default function PatientsListing() {
  const navigate = useNavigate();
  const intakeList = [
    {
      intakeId: "PT-1023",
      firstName: "Sophia",
      middleName: "Doe",
      lastName: "Doe",
      dob: "1990-02-10",
      gender: "Female",
      primaryLanguage: "English",
      address: "123 Main St, NY",
      phone: "(123) 865-7800",
      email: "john@example.com",
    },
    {
      intakeId: "PT-1024",
      firstName: "Johnson",
      middleName: "Smith",
      lastName: "Smith",
      dob: "1992-06-15",
      gender: "Female",
      primaryLanguage: "Spanish",
      address: "45 Park Ave, CA",
      phone: "(555) 666-7777",
      email: "emily@example.com",
    },
    {
      intakeId: "PT-1025",
      firstName: "Robert",
      middleName: "Smith",
      lastName: "Brown",
      dob: "1988-01-20",
      gender: "Male",
      primaryLanguage: "French",
      address: "78 Green Road, TX",
      phone: "(456) 123-7800",
      email: "robert@example.com",
    },
    {
      intakeId: "PT-1026",
      firstName: "John",
      middleName: "Thomas",
      lastName: "Miller",
      dob: "1995-09-05",
      gender: "Female",
      primaryLanguage: "English",
      address: "56 Lake View, FL",
      phone: "(123) 865-7800",
      email: "sophia@example.com",
    },
  ];

  const repeatedList = Array(3).fill(intakeList).flat();

  return (
    <>
      <div className="col-span-1 bg-white rounded-lg shadow-lg mb-5 p-3">
        <div className="card-header card-header-title"></div>
        <table className="table table-striped table-bordered table-responsive-sm table-sm">
          <thead className="table-light">
            <tr>
              <th>Intake ID</th>
              <th>First Name</th>
              <th>Middle Name</th>
              <th>Last Name</th>
              <th className="w-[100px]">DOB</th>
              <th>Gender</th>
              <th>Primary Language</th>
              <th>Address</th>
              <th className="w-[130px]">Phone</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {repeatedList.map((item, index) => (
              <tr key={item.intakeId + "-" + index}>
                <td>{item.intakeId}</td>
                <td>{item.firstName}</td>
                <td>{item.middleName}</td>
                <td>{item.lastName}</td>
                <td>{item.dob}</td>
                <td>{item.gender}</td>
                <td>{item.primaryLanguage}</td>
                <td>{item.address}</td>
                <td>{item.phone}</td>
                <td>{item.email}</td>
                <td className="actions w-[120px]">
                  <Link
                    className="btn btn-success btn-success-new btn-sm my-1 me-1"
                    data-tooltip="Edit"
                    to="/mockups/admin/patients-intake-portal/patients/edit"
                  >
                    <i className="ri-pencil-line label-icon align-middle" />
                  </Link>
                  <Link
                    className="btn btn-warning btn-warning -new btn-sm me-1"
                    data-tooltip="View"
                    to="/mockups/admin/patients-intake-portal/patients/view"
                  >
                    <i class="ri-eye-line label-icon align-middle" />
                  </Link>
                  <Link
                    className="btn btn-sm btn-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#sendMessageList"
                    data-tooltip="Send Message"
                  >
                    <i className="ri-send-plane-line" />
                  </Link>
                  <Link
                    className="btn btn-sm btn-danger"
                    data-bs-toggle="modal"
                    data-bs-target="#calllog"
                    data-tooltip="Call Log"
                  >
                    <i className="ri-phone-line" />
                  </Link>
                  <button
                    type="button"
                    className="btn btn-danger btn-danger-new btn-sm ms-1"
                    data-tooltip="Delete User"
                  >
                    <i className="ri-delete-bin-line align-middle" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
