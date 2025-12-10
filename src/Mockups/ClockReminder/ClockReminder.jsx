import ClockReminderFilter from "./ClockReminderFilter";

const baseRows = [
  {
    Admission_id: "P001",
    patient_name: "Viv Richards",
    caregiver_Code: "CG101",
    caregiver_Name: "Joe Rogan",
    Caregiver_phone: "(555) 232-9090",
    clock_status: "Clocked In",
    message_Sent: "Yes",
    timestamp: "Nov 01, 2025 10:05 AM",
    visitTime: " 10:05 AM - 12:05 PM",
    scheduleTime: " 10:05 AM - 12:05 PM",
    visitDate: "Nov 01, 2025",
  },
  {
    Admission_id: "P001",
    patient_name: "Dwayne Johnson",
    caregiver_Code: "CG101",
    caregiver_Name: "Will Smith",
    Caregiver_phone: "(555) 232-9090",
    clock_status: "Clocked In",
    message_Sent: "Yes",
    timestamp: "Nov 01, 2025 10:05 AM",
    visitTime: " 10:05 AM - 12:05 PM",
    scheduleTime: " 10:05 AM - 12:05 PM",
    visitDate: "Nov 01, 2025",
  },
  {
    Admission_id: "P001",
    patient_name: "Peter Parker",
    caregiver_Code: "CG101",
    caregiver_Name: "Ammy Rose",
    Caregiver_phone: "(555) 232-9090",
    clock_status: "Clocked In",
    message_Sent: "Yes",
    timestamp: "Nov 01, 2025 10:05 AM",
    visitTime: " 10:05 AM - 12:05 PM",
    scheduleTime: " 10:05 AM - 12:05 PM",
    visitDate: "Nov 01, 2025",
  },
  {
    Admission_id: "P001",
    patient_name: "Van Hussein",
    caregiver_Code: "CG101",
    caregiver_Name: "Gilberto Hernandez",
    Caregiver_phone: "(555) 232-9090",
    clock_status: "Clocked In",
    message_Sent: "Yes",
    timestamp: "Nov 01, 2025 10:05 AM",
    visitTime: " 10:05 AM - 12:05 PM",
    scheduleTime: " 10:05 AM - 12:05 PM",
    visitDate: "Nov 01, 2025",
  },
];

export default function ClockReminder() {
  return (
    <div id="layout-wrapper">
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <ClockReminderFilter />
            <div className="mt-sm-0 mb-3 text-end">
              <button className="btn btn-primary py-1 btn-primary-new shadow merge_ticket">
                <i className="fa-solid fa-file-export"></i> Export
              </button>
            </div>
            <div className="row">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body p-2">
                    <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                      <thead className="table-light">
                        <tr>
                          <th>Patients Name</th>
                          <th>Admission ID</th>
                          <th>Caregiver Name</th>
                          <th>Caregiver Code</th>
                          <th>Caregiver Phone</th>
                          <th>Visit Date</th>
                          <th>Schedule Time</th>
                          <th>Visit Time</th>
                          <th>Message Sent</th>
                          <th>Timestamp</th>
                        </tr>
                      </thead>
                      <tbody>
                        {baseRows.map((row) => (
                          <tr key={row._id}>
                            <td>{row.patient_name}</td>
                            <td>{row.Admission_id}</td>
                            <td>{row.caregiver_Name}</td>
                            <td>{row.caregiver_Code}</td>
                            <td>{row.Caregiver_phone}</td>
                            <td>{row.visitDate}</td>
                            <td>{row.scheduleTime}</td>
                            <td>{row.visitTime}</td>
                            <td>{row.message_Sent}</td>
                            <td>{row.timestamp}</td>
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
      </div>
    </div>
  );
}
