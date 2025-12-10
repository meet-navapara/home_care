import { Link } from "react-router-dom";
import Pagination from "../../Utility/Pagination/Pagination";

export default function Listing() {
  const AiCompliance = [
    {
      caregiverName: "Sophia Doe",
      code: "PT-1023",
      phone: "(123) 865-7800",
      complianceItem: "Annual Physical",
      dueDate: "2025-12-05",
      status: "Not Sent",
      aiScore: "78%",
      hhaStatus: "Pending",
    },
    {
      caregiverName: "Johnson Smith",
      code: "PT-1024",
      phone: "(555) 666-7777",
      complianceItem: "TB Test",
      dueDate: "2025-11-20",
      status: "Link Sent",
      aiScore: "74%",
      hhaStatus: "Not Pushed",
    },
    {
      caregiverName: "Robert Brown",
      code: "PT-1025",
      phone: "(456) 123-7800",
      complianceItem: "CPR Certification",
      dueDate: "2025-12-15",
      status: "Approved",
      aiScore: "96%",
      hhaStatus: "Pushed",
    },
    {
      caregiverName: "John Miller",
      code: "PT-1026",
      phone: "(123) 865-7800",
      complianceItem: "Background Check",
      dueDate: "2025-12-30",
      status: "Rejected",
      aiScore: "85%",
      hhaStatus: "Pending",
    },
  ];

  const AiComplianceList = Array(3).fill(AiCompliance).flat();

  return (
    <>
      <div className="col-span-1 bg-white rounded-lg shadow-lg p-2 mb-2">
        <table className="table table-striped table-bordered table-responsive-sm table-sm">
          <thead className="table-light">
            <tr>
              <th>Caregiver Name</th>
              <th className="w-[100px]">Code</th>
              <th>Phone number</th>
              <th>Compliance item name</th>
              <th className="w-[100px]">Due date</th>
              <th>Upload Status</th>
              <th>AI Score</th>
              <th>HHA Status</th>
              <th class="w-[180px]"></th>
            </tr>
          </thead>

          <tbody>
            {AiComplianceList.map((item, index) => (
              <tr key={index}>
                <td className="py-1 px-2">{item.caregiverName}</td>
                <td className="py-1 px-2">{item.code}</td>
                <td className="py-1 px-2">{item.phone}</td>
                <td className="py-1 px-2">{item.complianceItem}</td>
                <td className="py-1 px-2">{item.dueDate}</td>
                <td className="py-1 px-2">{item.status}</td>
                <td className="py-1 px-2">{item.aiScore}</td>
                <td className="py-1 px-2">{item.hhaStatus}</td>
                <td className="actions w-[120px] p-2">
                  <Link
                    class="btn btn-info btn-info-new  btn-sm me-1 mb-1"
                    data-bs-toggle="modal"
                    data-bs-target="#sendMessageList"
                    data-tooltip="View Document"
                  >
                    <i class="ri-eye-line"></i>
                  </Link>
                  <Link
                    class="btn btn-sm btn-success btn-success-new me-1 mb-1"
                    data-bs-toggle="modal"
                    data-bs-target="#sendMessageList"
                    data-tooltip="Approve"
                  >
                    <i class="ri-check-line"></i>
                  </Link>
                  <Link
                    class="btn btn-sm btn-danger btn-danger-new me-1 mb-1"
                    data-bs-toggle="modal"
                    data-bs-target="#sendMessageList"
                    data-tooltip="Reject"
                  >
                    <i class="ri-close-line"></i>
                  </Link>
                  <Link
                    class="btn btn-success btn6  btn-success-new btn-sm me-1 mb-1"
                    data-bs-toggle="modal"
                    data-bs-target="#sendMessageList"
                    data-tooltip="View Communication Log"
                  >
                    <i class="ri-refresh-line"></i>
                  </Link>
                  <Link
                    class="btn btn6 btn-sm me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#sendMessageList"
                    data-tooltip="View AI Analysis"
                  >
                    <i class="ri-user-line text-white"></i>
                  </Link>
                  <Link
                    class="btn btn-sm btn-primary me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#sendMessageList"
                    data-tooltip="Download copy of uploaded documents"
                  >
                    <i class="ri-file-download-line"></i>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination />
      </div>
    </>
  );
}
