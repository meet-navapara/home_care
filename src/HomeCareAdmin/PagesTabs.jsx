import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";

import DBCheckConfigureAlert from "../Utility/DBCheckConfigureAlert/DBCheckConfigureAlert";
import { createPopper } from "@popperjs/core";
import MockupPagesTabs from "../Mockups/MockupPagesTabs";

export default function PagesTabs() {
  const location = useLocation();
  const navigateSlug = location.pathname.split("/")[2]; // Get the navigateSlug
  const menuData = useSelector((state) => state.auth?.user_permission);

  const parent = menuData.find((menu) => menu.Slug === navigateSlug); // Find parent
  let childTabs = parent?.children || []; // Get child pages

  const [hoveredIndex, setHoveredIndex] = useState(null);
  const referenceRef = useRef(null);
  const popperRef = useRef(null);
  const popperInstanceRef = useRef(null);

  useEffect(() => {
    if (hoveredIndex !== null && referenceRef.current && popperRef.current) {
      popperInstanceRef.current = createPopper(
        referenceRef.current,
        popperRef.current,
        {
          placement: "bottom-start",
          modifiers: [
            {
              name: "preventOverflow",
              options: {
                boundary: "viewport",
              },
            },
          ],
        }
      );
    } else {
      if (popperInstanceRef.current) {
        popperInstanceRef.current.destroy();
        popperInstanceRef.current = null;
      }
    }
  }, [hoveredIndex]);

  const transformData = (input) => {
    const grouped = {};
    const output = [];

    input.forEach((item) => {
      if (item.Tab) {
        if (!grouped[item.Tab]) {
          grouped[item.Tab] = {
            ModuleName: item.Tab,
            dropdown: true,
            children: [],
          };
        }
        const { ...rest } = item;
        grouped[item.Tab].children.push(rest);
      } else {
        output.push(item);
      }
    });

    // Add grouped dropdowns to output
    Object.values(grouped).forEach((group) => output.push(group));

    return output;
  };

  let updatedChildTabs = transformData(childTabs);

  const isActive = (item) => {
    const currentPath = location.pathname;
    const isParentActive = currentPath.split("/")[3] === item.Slug;

    // Check if any subItem is active
    const isSubItemActive = item.subItems
      ? item.subItems.some((subItem) => currentPath === subItem.path)
      : false;

    return isParentActive || isSubItemActive;
  };

  const insideTabIcons = {
    "ticketing.system.dashboard": "ri-layout-4-line",
    "ticketing.system.tickets": "ri-bank-card-line",
    "ticketing.system.mytickets": "ri-bank-card-line",
    "ticketing.system.incomingticketmails": "ri-mail-unread-line",
    "ticketing.system.user": "ri-user-line",
    "ticketing.system.reports": "ri-file-list-line",
    "ticketing.system.setup": "ri-share-box-line",
    "compliance.dashboard": "ri-home-line",
    "compliance.overview": "ri-compass-4-line",
    "compliance.setup": "ri-file-settings-line",
    "notification.dashboard": "ri-home-line",
    "notification.chat": "ri-chat-1-line",
    "notification.caregiversmsblast": "ri-chat-4-line",
    "notification.caregiveremailblast": "ri-mail-line",
    "notification.compliancesmsblast": "ri-message-3-line",
    "notification.timesheetsmsblast": "ri-time-line",
    "notification.patientsmsblast": "ri-empathize-line",
    "notification.templates": "ri-pages-line",
    "notification.queues": "ri-pages-line",
    "multiLingualCallBlast.dashboard": "ri-home-line",
    "multiLingualCallBlast.blasts": "ri-message-2-line",
    "ptoSystem.dashboard": "ri-home-line",
    "ptoSystem.caregiverPTO": "ri-timer-line",
    "ptoSystem.officeStaffPTO": "ri-home-office-line",
    "ptoSystem.setup": "ri-user-line",
    "ptoSystem.reports": "ri-rhythm-line",
    "surveySystem.dashboard": "ri-home-line",
    "surveySystem.pendingPatientsSurvey": "ri-file-chart-line",
    "surveySystem.pendingCaregiverSurvey": "ri-file-chart-line",
    "surveySystem.patients": "ri-file-user-line",
    "surveySystem.caregivers": "ri-chat-4-line",
    "surveySystem.reports": "ri-folder-chart-line",
    "surveySystem.setup": "ri-file-settings-line",
    "aiWorkflowAgent.dashboard": "ri-home-line",
    "aiWorkflowAgent.setup": "ri-file-chart-line",
    "aiworkflowagent.compliance.agent": "ri-shield-user-line",
    "aiworkflowagent.credits": "ri-wallet-3-line",
    "recruitingOnboardingSystem.dashboard": "ri-home-line",
    "recruitingOnboardingSystem.management": "ri-file-list-line",
    "recruitingOnboardingSystem.hrApproval": " ri-bank-card-line",
    "recruitingOnboardingSystem.chat": "ri-layout-4-line",
    "recruitingOnboardingSystem.documentReceived": " ri-bank-card-line",
    "recruitingOnboardingSystem.reports": "ri-file-list-line",
    "recruitingOnboardingSystem.setup": "ri-chat-settings-fill",
    "caregiverAvailabilityWorkPool.dashboard": "ri-home-line",
    "caregiverAvailabilityWorkPool.blasts": "ri-message-line",
    "caregiverAvailabilityWorkPool.setup": "ri-file-settings-line",
    "incidentTracking.dashboard": "ri-layout-4-line",
    "incidentTracking.incidentTracking": " ri-bank-card-line",
    "incidentTracking.setup": "ri-file-settings-line",
    "caregiverRewardsSystem.dashboard": "ri-home-line",
    "caregiverRewardsSystem.referralsCaregivers": "ri-share-circle-line me-2",
    "caregiverRewardsSystem.referralsPatients": "ri-share-circle-line me-2",
    "caregiverRewardsSystem.caregiverPrizes": "ri-price-tag-line me-2",
    "caregiverRewardsSystem.notifications": "ri-notification-line me-2",
    "caregiverRewardsSystem.points": "ri-notification-line me-2",
    "caregiverRewardsSystem.reports": "ri-notification-line me-2",
    "caregiverRewardsSystem.setup": "ri-file-settings-line",
    "aiCallSentimentAnalyzer.dashboard": "ri-home-line",
    "aiCallSentimentAnalyzer.calls": " ri-phone-line",
    "aiCallSentimentAnalyzer.setup": "ri-file-settings-line",
    "timesheet.management.dashboard": "ri-home-line",
    "timesheet.management.index": " ri-compass-4-line",
    "timesheet.management.setup": "ri-file-settings-line",
  };

  return (
    <div className={`sticky z-50 top-[90px]  main-content`}>
      <div className="grid grid-col-1">
        <div className="col-span-1  inernl-nav">
          <ul>
      
            {console.log(updatedChildTabs)}
            {location.pathname.includes("ai-report")
              ? ""
              : updatedChildTabs?.map((item, index) => {
                  const itemKey = `tab-${item.ModuleID || item.Slug || index}`;
                  console.log(item);
                  if (item.dropdown && item.children) {
                    // Dropdown item
                    const isChildActive = item.children?.some((subItem) =>
                      location.pathname.includes(subItem.Slug)
                    );

                    return (
                      <li
                        key={itemKey}
                        className={`nav-item p-0 dropdown-new ${
                          isActive(item) || isChildActive ? "active" : ""
                        }`}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                      >
                        <Link
                          ref={referenceRef}
                          type="button"
                          className={`${
                            hoveredIndex === index ? "show" : ""
                          } nav-link p-2.5 menu-link flex gap-1 items-center dropdown-toggle after:ms-0 after:border-t-0 after:align-baseline after:content-['\\f0140']`}
                        >
                          <i className="ri-settings-4-line" />
                          <span>{item.ModuleName}</span>
                        </Link>

                        <div
                          ref={popperRef}
                          className={`menu-dropdown dropdown-menu ${
                            isActive(item) || hoveredIndex === index
                              ? "show"
                              : ""
                          }`}
                        >
                          <ul className="nav nav-sm flex-column">
                            {item.children.map((child, subIndex) => (
                              <li
                                key={`child-${
                                  child.ModuleID || child.Slug || subIndex
                                }`}
                              >
                                <Link
                                  to={`/${location.pathname.split("/")[1]}/${
                                    location.pathname.split("/")[2]
                                  }/${child.Slug}`}
                                  className="dropdown-item"
                                >
                                  {child.ModuleName}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </li>
                    );
                  } else {
                    // Non-dropdown item
                    const iconClass =
                      insideTabIcons[item.SystemName] || "ri-question-line";
                    const isChildActive = item.children?.some((subItem) =>
                      location.pathname.includes(subItem.Slug)
                    );
                    console.log("check");

                    return (
                      item.IsMenu == 1 && (
                        <li
                          key={itemKey}
                          className={`nav-item p-0 ${
                            isActive(item) || isChildActive ? "active" : ""
                          }`}
                        >
                          {console.log("item", item)}
                          <Link
                            className="nav-link p-2.5 menu-link flex gap-1 items-center"
                            to={`/${location.pathname.split("/")[1]}/${
                              location.pathname.split("/")[2]
                            }/${item.Slug}`}
                          >
                            <i className={iconClass} />
                            <span>{item.ModuleName}</span>
                          </Link>
                        </li>
                      )
                    );
                  }
                })}
          </ul>
        </div>
      </div>
      {(location.pathname.split("/")[2] != "dashboard" ||
        location.pathname.split("/")[1] != "profile" ||
        location.pathname.split("/")[2] != "mockups") && (
        <DBCheckConfigureAlert />
      )}
    </div>
  );
}
