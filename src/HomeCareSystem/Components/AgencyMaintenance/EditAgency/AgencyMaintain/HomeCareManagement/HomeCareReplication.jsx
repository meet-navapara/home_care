import React, { useEffect, useState, useMemo } from "react";
import { RiArrowDownSLine, RiArrowUpSLine } from "react-icons/ri";
import CustomMultiSelect from "../../CustomMultiSelect/CustomMultiSelect";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { agencyHHAOffices } from "../../../../../../Redux/Thunks/EditAgencyThunks/AgencyMaintainThunks/HHAOfficesThunks";
import HomeCareTestConnection from "./HomeCareTestConnection";
import CustomMultiOfficeSelect from "../../CustomMultiSelect/CustomMultiOfficeSelect";
import { generateId } from "../../../../../../Utility/GenerateId/GenerateId";

export default function HomeCareReplication({
  register,
  updateHHAApis,
  setUpdateHHAApis,
  modulesList,
  apiErrors,
  setDeleteHHAReplicationRow,
  setDeleteOffices,
  setDeleteModules,
  updatedRows,
  setUpdatedRows,
  initialHHAApis,
}) {
  const AgencyId = useParams()?.id;
  const dispatch = useDispatch();
  const [showDropdown, setShowDropdown] = useState(true);
  const officeList = useSelector((state) => state.AgencyTab.offices);

  const HHAOffices = async () => {
    dispatch(agencyHHAOffices(AgencyId));
  };

  useEffect(() => {
    HHAOffices();
  }, []);

  const addHHAReplication = () => {
    const newId = generateId();
    setUpdateHHAApis((prev) => ({
      ...prev,
      HHAReplication: [
        ...(Array.isArray(prev.HHAReplication) ? prev.HHAReplication : []),
        {
          id: newId,
          Id: null,
          ModuleId: [],
          OfficeId: [],
          Database: "",
          Username: "",
          Password: "",
          Hostname: "",
        },
      ],
    }));
    setUpdatedRows((prev) => ({
      ...prev,
      HHAReplication: new Set([...prev.HHAReplication, newId]),
    }));
  };

  const removeHHAReplication = (id, dataId) => {
    setUpdateHHAApis((prev) => ({
      ...prev,
      HHAReplication: prev.HHAReplication.filter((item) => item.id !== id),
    }));
    if (dataId) {
      setDeleteHHAReplicationRow((prev) => [...prev, { Id: dataId }]);
      setDeleteModules((prev) => [
        ...prev,
        ...(updateHHAApis.HHAReplication.find(
          (item) => item.id === id
        )?.ModuleId?.map((module) => ({
          Id: module.Id,
          ParentId: id,
        })) || []),
      ]);
      setDeleteOffices((prev) => [
        ...prev,
        ...(updateHHAApis.HHAReplication.find(
          (item) => item.id === id
        )?.OfficeId?.map((office) => ({
          Id: office.Id,
          ParentId: id,
        })) || []),
      ]);
    }
    setUpdatedRows((prev) => {
      const newHHAReplication = new Set(prev.HHAReplication);
      newHHAReplication.delete(id);
      return { ...prev, HHAReplication: newHHAReplication };
    });
  };

  const handleHHAReplicationChange = (id, field, value) => {
    setUpdateHHAApis((prev) => {
      const updatedReplication = prev.HHAReplication.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      );
      const currentReplication = updatedReplication.find((r) => r.id === id);
      const initialReplication = initialHHAApis?.HHAReplication?.find(
        (r) => r.id === id
      );
      if (
        initialReplication &&
        JSON.stringify(currentReplication) ===
          JSON.stringify(initialReplication)
      ) {
        setUpdatedRows((prev) => {
          const newHHAReplication = new Set(prev.HHAReplication);
          newHHAReplication.delete(id);
          return { ...prev, HHAReplication: newHHAReplication };
        });
      } else {
        setUpdatedRows((prev) => ({
          ...prev,
          HHAReplication: new Set([...prev.HHAReplication, id]),
        }));
      }
      return { ...prev, HHAReplication: updatedReplication };
    });
  };

  const handleModuleSelection = (
    id,
    selectedModules,
    deletedModules,
    parentId
  ) => {
    if (deletedModules?.length > 0) {
      setDeleteModules((prev) => [
        ...prev,
        ...deletedModules.map((moduleId) => ({
          Id: moduleId,
          ParentId: parentId,
        })),
      ]);
    }
    handleHHAReplicationChange(
      id,
      "ModuleId",
      selectedModules.map((moduleId) => ({ Id: moduleId }))
    );
  };

  const handleOfficesSelection = (
    id,
    selectedOffices,
    deletedOffices,
    parentId
  ) => {
    const currentProvider = updateHHAApis.HHAReplication.find(
      (p) => p.id === id
    );
    const selectedModules = currentProvider?.ModuleId || [];

    const filteredModules = selectedModules.filter((mod) => {
      return !updateHHAApis.HHAReplication.some(
        (provider) =>
          provider.id !== id &&
          provider.ModuleId?.some((m) => m.Id === mod.Id) &&
          provider.OfficeId?.some((o) => selectedOffices.includes(o.Id))
      );
    });

    if (deletedOffices?.length > 0) {
      setDeleteOffices((prev) => [
        ...prev,
        ...deletedOffices.map((officeId) => ({
          Id: officeId,
          ParentId: parentId,
        })),
      ]);
    }

    setUpdateHHAApis((prev) => ({
      ...prev,
      HHAReplication: prev.HHAReplication.map((provider) =>
        provider.id === id
          ? {
              ...provider,
              OfficeId: selectedOffices.map((officeId) => ({ Id: officeId })),
              ModuleId: filteredModules,
            }
          : provider
      ),
    }));
    setUpdatedRows((prev) => ({
      ...prev,
      HHAReplication: new Set([...prev.HHAReplication, id]),
    }));
  };

  const getAvailableModules = (currentRowId, currentOfficeIds) => {
    const selectedOfficeModulePairs = updateHHAApis.HHAReplication?.filter(
      (provider) => provider.id !== currentRowId
    )
      ?.flatMap((provider) =>
        (provider.OfficeId || [])?.flatMap((office) =>
          (provider.ModuleId || [])?.map((module) => ({
            officeId: office.Id,
            moduleId: module.Id,
          }))
        )
      )
      ?.filter(Boolean);

    return modulesList.filter((module) => {
      return !currentOfficeIds?.some((officeId) =>
        selectedOfficeModulePairs?.some(
          (pair) => pair.officeId === officeId && pair.moduleId === module.Id
        )
      );
    });
  };

  const getAvailableOffices = () => {
    return officeList || [];
  };

  return (
    <div>
      <h4 className="mt-4 font-medium text-[1.21875rem] text-theme-red">
        HHA Exchange Replication Details
      </h4>
      <HomeCareTestConnection />
      <div className="table-responsive overflow-visible mt-4">
<table className="table table-bordered table-sm w-100">
          <thead className="bg-light">
            <tr>
              <th width="14%" className="py-1 align-middle">
                <label htmlFor="basiInput" className="form-label mb-0">
                  Office
                </label>
              </th>
              <th width="14%" className="py-1 align-middle">
                <label htmlFor="basiInput" className="form-label mb-0">
                  Module
                </label>
              </th>
              <th width="14%" className="p-1 align-middle">
                <label htmlFor="basiInput" className="form-label mb-0">
                  Hostname
                </label>
              </th>
              <th width="14%" className="py-1 align-middle">
                <label htmlFor="basiInput" className="form-label mb-0">
                  Username
                </label>
              </th>
              <th width="14%" className="p-1 align-middle">
                <label htmlFor="basiInput" className="form-label mb-0">
                  Password
                </label>
              </th>
              <th width="14%" className="py-1 align-middle">
                <label htmlFor="basiInput" className="form-label mb-0">
                  Database
                </label>
              </th>
              <th width="10%" className="p-1 text-center" min-width="150px">
                <button
                  aria-pressed="false"
                  data-target="hhaExchangeReplicationTable"
                  className="showTableBody btn p-0 leading-[0]"
                  type="button"
                  onClick={() => setShowDropdown(showDropdown ? false : true)}
                >
                  {showDropdown ? (
                    <RiArrowUpSLine className="text-[20px] m-auto" />
                  ) : (
                    <RiArrowDownSLine className="text-[20px] m-auto" />
                  )}
                </button>
              </th>
            </tr>
          </thead>
          <tbody
            className={`${showDropdown ? "" : "hidden"}`}
            id="hhaExchangeReplicationTable"
          >
            <tr>
              <td className="text-end p-2" colSpan={9}>
                <button
                  type="button"
                  className="btn btn-success btn-success-new ft-12 btn-round btn-sm-new green-btn"
                  onClick={addHHAReplication}
                >
                  <i className="ri-add-line" /> Add
                </button>
              </td>
            </tr>
            {updateHHAApis?.HHAReplication?.map((item) => (
              <tr key={item.id}>
                <td className="relative w-64 min-w-[250px]">
                  <div className="select2-new">
                    <CustomMultiOfficeSelect
                      options={getAvailableOffices()?.map((office) => ({
                        value: office.Id,
                        label: office.OfficeName,
                      }))}
                      selectedValues={
                        item.OfficeId
                          ? item.OfficeId.map((office) => office.Id)
                          : []
                      }
                      onChange={(selected) =>
                        handleOfficesSelection(item.id, selected, [])
                      }
                      onDelete={(deleted) => {
                        item?.Id &&
                          handleOfficesSelection(
                            item.id,
                            item.OfficeId?.map((o) => o.Id) || [],
                            deleted,
                            item.Id
                          );
                      }}
                    />
                  </div>
                </td>
                <td className="w-64 min-w-[250px] relative">
                  <CustomMultiSelect
                    options={getAvailableModules(
                      item.id,
                      item?.OfficeId?.map((o) => o?.Id)
                    )?.map((module) => ({
                      value: module.Id,
                      label: module.ModuleName,
                    }))}
                    selectedValues={item.ModuleId?.map((mod) => mod.Id)}
                    onChange={(selected) =>
                      handleModuleSelection(item.id, selected, [])
                    }
                    onDelete={(deleted) => {
                      item?.Id &&
                        handleModuleSelection(
                          item.id,
                          item.ModuleId?.map((m) => m.Id) || [],
                          deleted,
                          item.Id
                        );
                    }}
                  />
                </td>
                <td>
                  <input
                    autoComplete="off"
                    type="text"
                    {...register(`HHAReplication.${item.id}.Hostname`)}
                    value={item?.Hostname ?? ""}
                    onChange={(e) =>
                      handleHHAReplicationChange(
                        item.id,
                        "Hostname",
                        e.target.value
                      )
                    }
                    className="form-control form-control-sm w-100 w-100"
                    placeholder="Hostname"
                  />
                </td>
                <td>
                  <input
                    autoComplete="off"
                    type="text"
                    {...register(`HHAReplication.${item.id}.Username`)}
                    value={item?.Username ?? ""}
                    onChange={(e) =>
                      handleHHAReplicationChange(
                        item.id,
                        "Username",
                        e.target.value
                      )
                    }
                    className="form-control form-control-sm w-100 w-100"
                    placeholder="Username"
                  />
                </td>
                <td>
                  <input
                    autoComplete="off"
                    type="password"
                    {...register(`HHAReplication.${item.id}.Password`)}
                    value={item?.Password ?? ""}
                    onChange={(e) =>
                      handleHHAReplicationChange(
                        item.id,
                        "Password",
                        e.target.value
                      )
                    }
                    className="form-control form-control-sm w-100 w-100"
                    placeholder="Password"
                  />
                </td>
                <td>
                  <input
                    autoComplete="off"
                    type="text"
                    {...register(`HHAReplication.${item.id}.Database`)}
                    value={item?.Database ?? ""}
                    onChange={(e) =>
                      handleHHAReplicationChange(
                        item.id,
                        "Database",
                        e.target.value
                      )
                    }
                    className="form-control form-control-sm w-100 w-100"
                    placeholder="Database"
                  />
                </td>
                <td className="text-end">
                  <button
                    type="button"
                    className="btn btn-danger ft-12 btn-round btn-sm-new green-btn text-nowrap"
                    onClick={() => removeHHAReplication(item.id, item.Id)}
                  >
                    <i className="ri-delete-bin-fill label-icon align-middle me-1" />{" "}
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {apiErrors.HHAReplication && (
        <div className="invalid-feedback mt-0 block">
          {apiErrors.HHAReplication}
        </div>
      )}
    </div>
  );
}
