import React, { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { show } from "../../../../../../Redux/Slices/AlertSlice";
import { useParams } from "react-router-dom";
import Loader from "../../../../../../Utility/Loader/Loader";
import {
  agencyAssignPermission,
  agencyAssignPermissionAddUpdate,
} from "../../../../../../Redux/Thunks/EditAgencyThunks/AgencyMaintainThunks/PermissionThunks";
import ReusableButton from "../../../../../../Utility/GloballyButton/ReusableButton";

export default function Permissions({
  getModulesList,
  activeTab,
  setShowAiTab,
  getCustomTabsData,
}) {
  const { id } = useParams();
  const check = useSelector((state) => state);
  console.log("check", check);

  let { loading, permission } = useSelector((state) => state.AgencyTab);

  let btnLoader = useSelector(
    (state) => state.apiStatus.loading?.["permissionAddUpdate"]
  );
  const dispatch = useDispatch();
  const [modules, setModules] = useState([]);
  const [selectedModuleIds, setSelectedModuleIds] = useState([]);
  const [unselectedModuleIds, setUnselectedModuleIds] = useState([]);

  const permissionData = async () => {
    dispatch(agencyAssignPermission(id)).unwrap();
  };
  useEffect(() => {
    permissionData();
  }, []);
  console.log("permission", permission);

  useEffect(() => {
    if (permission) {
      // Set modules and selected IDs based on checked status
      setModules(permission);

      setSelectedModuleIds(
        permission.filter((mod) => mod.checked).map((mod) => mod.Id)
      );
    }
  }, [permission]);

  // Handle individual checkbox selection
  const handleModuleChange = (moduleId, moduleName) => {
    setSelectedModuleIds(
      (prev) =>
        prev.includes(moduleId)
          ? prev.filter((id) => id !== moduleId) // Remove from selected
          : [...prev, moduleId] // Add to selected
    );

    // Maintain unselected array
    setUnselectedModuleIds(
      (prev) =>
        selectedModuleIds.includes(moduleId)
          ? [...prev, moduleId] // If unchecking, add to unselected
          : prev.filter((id) => id !== moduleId) // If checking, remove from unselected
    );

    if (moduleName === "AI Workflow Agent - main") {
      setShowAiTab(!selectedModuleIds.includes(moduleId));
    }
  };

  // Handle "Select All" functionality
  // Handle "Select All" functionality
const handleSelectAll = () => {
  if (selectedModuleIds.length === modules.length) {
    // Deselect all
    setSelectedModuleIds([]);
    setUnselectedModuleIds(modules.map((module) => module.Id)); // ✅ sab delete me chale jayenge
  } else {
    // Select all
    setSelectedModuleIds(modules.map((module) => module.Id));
    setUnselectedModuleIds([]); // ✅ delete list khali
  }
};


  // Submit selected IDs to API
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selectedModuleIds.length === 0) {
      // ReviewNotes:-P2- Remove normal Alert and Add a Bootstrap Modal
      alert("Please select at least one Permission.");
      return;
    }

    const requestBody = {
      Modules: selectedModuleIds.map((id) => ({ PermissionId: id })),
      DeleteModules: unselectedModuleIds.map((id) => ({ PermissionId: id })),
    };
    dispatch(
      agencyAssignPermissionAddUpdate({
        id: id,
        formData: requestBody,
        buttonKey: "permissionAddUpdate",
      })
    )
      .unwrap()
      .then(() => {
        getModulesList();
        getCustomTabsData();
      });
  };

  return (
    <>
      {loading["agencyAssignPermission"] ? (
        <Loader />
      ) : (
        <div
          className={`tab-pane fade show ${
            activeTab == "permission-tab" ? "active" : ""
          } `}
          id="permission-tab-pane"
          role="tabpanel"
          aria-labelledby="permission-tab"
          tabIndex={0}
        >
          <form onSubmit={handleSubmit}>
            <h3 className="mt-3 ft-w600 heading-api-title text-dark ft-18">
              Permissions
            </h3>
            <div className="row gy-1 premission-block mt-3">
              <div className="col-12 flex justify-between items-center py-2">
                <div className="d-flex align-items-center">
                  {" "}
                  <input
                    autoComplete="off"
                    className="form-check-input me-2 mt-0"
                    type="checkbox"
                    id="formCheckAll"
                    checked={selectedModuleIds?.length === modules?.length}
                    onChange={handleSelectAll}
                  />
                  <label htmlFor="formCheckAll"> All</label>
                </div>{" "}
                {/* Submit Button */}
                <div className=" text-end ">
                  <ReusableButton
                    type="submit"
                    label="Save Permissions"
                    isLoading={btnLoader}
                    isDisabled={btnLoader}
                    className="btn btn-success btn-success-new text-white ft-13 btn-padding"
                  />
                </div>
              </div>
              <hr className="my-1" />
              {modules.map((module, index) => (
                <>
                  <div className="col-12 py-2" key={index}>
                    <div className="d-flex align-items-center">
                      {" "}
                      <input
                        autoComplete="off"
                        className="form-check-input me-2 mt-0"
                        type="checkbox"
                        id={`formCheck-${module.Id}`}
                        checked={selectedModuleIds?.includes(module.Id)}
                        onChange={() =>
                          handleModuleChange(module.Id, module.ModuleName)
                        }
                      />
                      <label htmlFor={`formCheck-${module.Id}`}>
                        {module.ModuleName}
                      </label>
                    </div>
                  </div>
                  <hr className="my-1" />
                </>
              ))}
            </div>
          </form>
        </div>
      )}
    </>
  );
}
