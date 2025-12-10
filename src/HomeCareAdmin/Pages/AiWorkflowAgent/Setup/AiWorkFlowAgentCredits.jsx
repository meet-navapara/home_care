import React, { useState } from "react";

import { motion, AnimatePresence } from "framer-motion";
// import General from "./General/General";
import Credits from "./Credits/Credits";
import General from "./General/General";

export default function AiWorkFlowAgentCredits() {
  const tabs = [
    {
      id: "tab1",
      title: "Credits",
      content: <Credits />,
    },
    // {
    //   id: "tab2",
    //   title: "General",
    //   content: <General />,
    // },
  ];

  const [activeTab, setActiveTab] = useState("tab1");
  const currentTab = tabs.find((tab) => tab.id === activeTab);
  return (
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid mt-2">
          {/* <div className="flex space-x-4 border-b border-gray-200 border-2 mb-2 border-[#cecece] rounded">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-4 font-medium text-[15px] ${
                  activeTab === tab.id
                    ? "text-blue-600 border-b-2 border-blue-600 bg-[#2563eb17]"
                    : "text-gray-500 hover:text-blue-500"
                }`}
              >
                {tab.title}
              </button>
            ))}
          </div> */}

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="my-4"
            >
              {currentTab.content}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      {/* end main content*/}
    </div>
  );
}

// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import AiWorkFlowAgentHeader from "../AiWorkFlowAgentHeader";
// import Pagination from "../../../Components/Pagination/Pagination";

// export default function AiWorkFlowAgentCalls() {
//   const [currentRecords, setCurrentRecords] = useState([]);

//   const agents = [
//     {
//       name: "Sarah",
//       description:
//         "Visit Verifier, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam.",
//     },
//     {
//       name: "Tina",
//       description:
//         "Your Auto Scheduler, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam.",
//     },
//     {
//       name: "Leah",
//       description:
//         "Inservice Manager, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam.",
//     },
//     {
//       name: "Randa",
//       description:
//         "Time Sheet Collector, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam.",
//     },
//     {
//       name: "Cari",
//       description:
//         "Compliance Manager, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam.",
//     },
//     {
//       name: "Robert",
//       description:
//         "Overtime Cop, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam.",
//     },
//     {
//       name: "Esther",
//       description:
//         "Fraud Monitor, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam.",
//     },
//     {
//       name: "Rina",
//       description:
//         "Survey Collector, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam.",
//     },
//     {
//       name: "David",
//       description:
//         "Call Monitor, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam.",
//     },
//     {
//       name: "Ruby",
//       description:
//         "Incident Monitoring, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam.",
//     },
//     {
//       name: "Lina",
//       description:
//         "Customer Service Manager, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam.",
//     },
//   ];

//   return (
//     <>
//       <div className="main-content">
//         <div className="page-content pb-[35px]">
//           <div className="container-fluid mt-2">
//             <div className="row">
//               <div className="col-xl-12">
//                 <div className="mb-2 d-block justify-content-between align-items-center mb-1">
//                   <div className=" mt-sm-0 mt-3 align-items-center text-right">
//                     <Link
//                       to="/admin/ai-workflow-agent/setup/add"
//                       className="btn btn-primary btn-primary-new shadow merge_ticket btn-padding me-1"
//                     >
//                       <i className="ri-file-add-line label-icon align-middle" />{" "}
//                       Add Setup
//                     </Link>
//                   </div>
//                 </div>
//                 <div className="card mb-0">
//                   <div className="card-body p-2">
//                     <div className="table-responsive">
//                       <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
//                         <thead className="table-light">
//                           <tr>
//                             <th className="text-start" width="20%">
//                               Agent Name
//                             </th>
//                             <th className="text-start">Description</th>
//                             <th className="w-110 text-center">Commands</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {currentRecords.map((agent, index) => (
//                             <tr key={index}>
//                               <td className="text-start">{agent.name}</td>
//                               <td className="text-start">
//                                 {agent.description}
//                               </td>
//                               <td className="sm-btn action-buttons text-center">
//                                 <Link
//                                   type="button"
//                                   to="/admin/ai-workflow-agent/setup/edit"
//                                   data-bs-title="Edit"
//                                   className="me-1 btn btn-primary btn-primary-new btn-sm"
//                                 >
//                                   <i className="ri-pencil-line label-icon align-middle" />
//                                 </Link>
//                                 <button
//                                   type="button"
//                                   className="btn btn-danger btn-danger-new btn-sm"
//                                 >
//                                   <Link
//                                     data-bs-toggle="tooltip"
//                                     data-bs-title="Delete"
//                                   >
//                                     <i className="ri-delete-bin-line label-icon align-middle" />
//                                   </Link>
//                                 </button>
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                     <div className="align-items-center mt-2 row text-center text-sm-start"></div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <div className="mb-5 align-items-center pt-2 justify-content-between row text-center text-sm-start">
//               <div className="col-sm">
//                 <div className="text-muted">
//                   Showing <span className="fw-semibold">11</span> of{" "}
//                   <span className="fw-semibold">25</span>
//                   Results
//                 </div>
//               </div>
//               <Pagination
//                 data={agents}
//                 recordsPerPage={5}
//                 setCurrentRecords={setCurrentRecords}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }
