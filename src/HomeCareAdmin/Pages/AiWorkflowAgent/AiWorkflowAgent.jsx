import React from "react";
import { Link } from "react-router-dom";
import visitVarifier from "../../../assets/images/ai-agent/Visit-Verifier.png";
import scheduler from "../../../assets/images/ai-agent/scheduler.png";
import InserviceManager from "../../../assets/images/ai-agent/Inservice-manager.png";
import timeSheetCollector from "../../../assets/images/ai-agent/time-sheet-collector.png";
import ComplianceManager from "../../../assets/images/ai-agent/Compliance-Manager-1.png";
import OvertimeCop from "../../../assets/images/ai-agent/Overtime-Cop.png";
import FraudMonitor from "../../../assets/images/ai-agent/Fraud-Monitor.png";
import SurveyCollector from "../../../assets/images/ai-agent/Survey-Collector-1.png";
import CallMonitor from "../../../assets/images/ai-agent/Call-Monitor.png";
import IncidentMonitoring from "../../../assets/images/ai-agent/Incident-Monitoring.png";
import CustomerService from "../../../assets/images/ai-agent/Customer-Service-Manager.png";
import SocialDirector from "../../../assets/images/ai-agent/Social-Director.png";
import AICompanion from "../../../assets/images/ai-agent/AI-Companion.png";
import AIRecruiter from "../../../assets/images/ai-agent/AI-Recruiter.png";

export default function AiWorkflowAgent() {
  const AiAgent = [
    {
      name: "Sarah",
      title: "Visit Verifier",
      image: visitVarifier,
    },
    {
      name: "Tina",
      title: "Your Auto Scheduler",
      image: scheduler,
    },
    {
      name: "Leah",
      title: "Inservice Manager",
      image: InserviceManager,
    },
    {
      name: "Randa",
      title: "Time Sheet Collector",
      image: timeSheetCollector,
    },
    {
      name: "Cari",
      title: "Compliance Manager",
      image: ComplianceManager,
    },
    {
      name: "Robert",
      title: "Overtime Cop",
      image: OvertimeCop,
    },
    {
      name: "Esther",
      title: "Fraud Monitor",
      image: FraudMonitor,
    },
    {
      name: "Rina",
      title: "Survey Collector",
      image: SurveyCollector,
    },
    {
      name: "David",
      title: "Call Monitor",
      image: CallMonitor,
    },
    {
      name: "Ruby",
      title: "Incident Monitoring",
      image: IncidentMonitoring,
    },
    {
      name: "Lina",
      title: "Customer Service",
      image: CustomerService,
    },
    {
      name: "Molly",
      title: "Social Director",
      image: SocialDirector,
    },
    {
      name: "Sally",
      title: "AI Companion",
      image: AICompanion,
    },
    {
      name: "Jennifer",
      title: "AI Recruiter",
      image: AIRecruiter,
    },
  ];
  return (
    <>
      <div className="main-content">
        <div className="page-content pb-[35px]">
          <div className="container-fluid mt-2">
            <div className="row mb-4">
              {AiAgent.map((item, index) => {
                return (
                  <div
                    key={index}
                    className="col-3 animate fadeInLeft animated"
                    data-animate="fadeInLeft"
                    data-duration="2.0s"
                    data-delay="0.2s"
                  >
                    <div className="aia-list-itm">
                      <h4 className="heading-typ2 mb-0 text-center">
                        {item.name}{" "}
                      </h4>
                      <p className="text-center mb-1 fs-18">{item.title}</p>
                      <div className="aia-list-itm-img text-center">
                        <img
                          className="img-fluid"
                          src={item.image}
                          alt="true"
                        />
                      </div>
                      <Link
                        to="/admin/ai-workflow-agent/dashboard/view-dashboard"
                        className="btnLearnMore"
                      >
                        View Dashboard{" "}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
