import React, { useCallback, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useLocation, useSearchParams } from "react-router-dom";
import DateRangePicker from "../../../../Utility/DatePicker/DateRangePicker";
import {
  AllUsersTickets,
  GetAssignedUsers,
  TicketsAddCategories,
  TicketsUser,
} from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { useDispatch, useSelector } from "react-redux";
import { SystemMaster } from "../../../../Redux/Thunks/AuthThunks";
import moment from "moment";
import { AsyncPaginate } from "react-select-async-paginate";

const Filter = ({ onFilter, tickets }) => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const defaultValues = {
    Search: searchParams.get("Search") || "",
    Type: searchParams.get("Type") || "",
    Category: searchParams.get("Category") || "",
    SubCategory: searchParams.get("SubCategory") || "",
    DaysOpen: searchParams.get("DaysOpen") || "",
    Status: searchParams.get("Status") || "",
    Priority: searchParams.get("Priority") || "",
    LastModifiedStartDate: searchParams.get("LastModifiedStartDate")
      ? moment(searchParams.get("LastModifiedStartDate")).format("MM/DD/YYYY")
      : null,
    LastModifiedEndDate: searchParams.get("LastModifiedEndDate")
      ? moment(searchParams.get("LastModifiedEndDate")).format("MM/DD/YYYY")
      : null,
    LastModifiedBy: searchParams.get("LastModifiedBy") || "",
    CreatedStartDate: searchParams.get("CreatedStartDate")
      ? moment(searchParams.get("CreatedStartDate")).format("MM/DD/YYYY")
      : null,
    CreatedEndDate: searchParams.get("CreatedEndDate")
      ? moment(searchParams.get("CreatedEndDate")).format("MM/DD/YYYY")
      : null,
    CreatedBy: searchParams.get("CreatedBy") || "",
    Page: searchParams.get("Page") || "",
    AssignUser: searchParams.get("AssignUser") || "", // Add AssignUser to defaultValues
  };

  const currentPath = location.pathname?.split("/")[3];
  console.log(currentPath);
  const { register, handleSubmit, reset, control, setValue, watch } = useForm({
    defaultValues,
  });
  const dispatch = useDispatch();
  const categoryIdFromURL = searchParams.get("Category");

  const hasFilters = Array.from(searchParams.entries()).some(([_, v]) => v);
  const users = useSelector((state) => state?.ticketing?.ticketsUsers);
  const categories = useSelector(
    (state) => state?.ticketing?.addCategories?.data
  );
  const assignUser = useSelector((state) => state?.ticketing?.assign_users);

  const categoryOptions = categories?.map((category) => ({
    value: category.id,
    label: category.name,
  }));
  const userOptions = users?.data?.map((user) => ({
    value: user?.Id,
    label: `${user?.FirstName} ${user?.LastName}`,
  }));

  const selectedCategoryId = watch("Category");
  const selectedCategory = categories?.find((cat) =>
    categoryIdFromURL
      ? cat.id === categoryIdFromURL
      : cat.id === selectedCategoryId
  );
  const subCategoryOptions =
    selectedCategory?.children?.map((child) => ({
      label: child.name,
      value: child.id,
    })) ||
    tickets.selected
      ?.find((item) => item.id === categoryIdFromURL)
      ?.children?.map((child) => ({
        label: child.value,
        value: child.id,
      }));

  const static_fields = useSelector((state) => state?.auth?.static_fields);
  const Priority = static_fields?.filter((item) => item?.Type == "Priority");
  const Status = static_fields?.filter((item) => item?.Type == "Status");
  const TicketType = static_fields?.filter(
    (item) => item?.Type == "TicketType"
  );

  const [key, setKey] = useState(0); // for resetting component

  const selectCategoryData = useCallback(
    async (search, loadedOptions, { page }) => {
      const res = await dispatch(
        TicketsAddCategories({ Page: page, CategoryName: search })
      );
      const data = res?.payload?.data || [];
      const totalCount = res?.payload?.total || 0;

      const options = data.map((item) => ({
        value: item.id,
        label: item.name,
      }));

      return {
        options,
        hasMore: loadedOptions.length + options.length < totalCount,
        additional: {
          page: page + 1,
        },
      };
    },
    [dispatch]
  );

  const loadSubCategoryOptions = async (search, loadedOptions, { page }) => {
    const ITEMS_PER_PAGE = 25;
    const filtered = subCategoryOptions.filter((option) =>
      option.label.toLowerCase().includes(search.toLowerCase())
    );
    const paginated = filtered.slice(
      (page - 1) * ITEMS_PER_PAGE,
      page * ITEMS_PER_PAGE
    );

    return {
      options: paginated,
      hasMore: page * ITEMS_PER_PAGE < filtered.length,
      additional: {
        page: page + 1,
      },
    };
  };

  // New function for AssignUser pagination
  const loadAssignUserOptions = useCallback(
    async (search, loadedOptions, { page }) => {
      const res = await dispatch(
        GetAssignedUsers({ Page: page, Search: search })
      );
      const data = res?.payload?.data || [];
      const totalCount = res?.payload?.total || 0;

      const options = data.map((item) => ({
        value: item.Id,
        label: `${item.FirstName} ${item.LastName}`,
      }));

      return {
        options,
        hasMore: loadedOptions.length + options.length < totalCount,
        additional: {
          page: page + 1,
        },
      };
    },
    [dispatch]
  );

  const handleMenuClose = () => {
    setKey((prevKey) => prevKey + 1);
  };

  useEffect(() => {
    reset(defaultValues);
  }, [searchParams, reset]);

  const static_Fields = () => {
    dispatch(SystemMaster());
  };

  useEffect(() => {
    static_Fields();
  }, [dispatch]);

  const onSubmit = (data) => {
    const filteredParams = {};
    Object.entries(data).forEach(([key, value]) => {
      if (value) filteredParams[key] = value;
    });
    if (filteredParams.CreatedBy) {
      const selectedUser = users?.data?.find(
        (user) => user?.Id === filteredParams.CreatedBy
      );
      if (selectedUser) {
        filteredParams.CreatedBy = selectedUser?.Id;
      }
    }
    if (filteredParams.LastModifiedBy) {
      const selectedUser = users?.data?.find(
        (user) => user?.Id === filteredParams.LastModifiedBy
      );
      if (selectedUser) {
        filteredParams.LastModifiedBy = selectedUser?.Id;
      }
    }
    if (filteredParams.AssignUser) {
      const selectedUser = assignUser?.data?.find(
        (user) => user?.Id === filteredParams.AssignUser
      );
      if (selectedUser) {
        filteredParams.AssignUser = selectedUser?.Id;
      }
    }

    setSearchParams(filteredParams);
    onFilter(filteredParams);
  };

  const handleReset = () => {
    reset();
    setSearchParams({});
    onFilter({});
    setValue("Category", "");
    setValue("SubCategory", "");
    setValue("LastModifiedBy", "");
    setValue("CreatedBy", "");
    setValue("AssignUser", "");
  };

  const userTicket = useCallback(
    async (search, loadedOptions, { page }) => {
      const res = await dispatch(TicketsUser({ Page: page }));
      const data = res?.payload?.data || [];
      const totalCount = res?.payload?.total || 0;

      const options = data.map((item) => ({
        value: item?.Id,
        label: `${item?.FirstName} ${item?.LastName}`,
      }));

      return {
        options,
        hasMore: loadedOptions.length + options.length < totalCount,
        additional: {
          page: page + 1,
        },
      };
    },
    [dispatch]
  );

  return (
    <div className="card mb-2">
      <div
        className="card-body accordion accordion-flush sm-pad p-0 filter-block-list"
        id="accordionFlushExample"
      >
        <div className="accordion-item">
          <div className="accordion-header" id="flush-heading1">
            <button
              className={`accordion-button ${
                hasFilters ? "" : "collapsed"
              } pading-filter-heading border`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#flush-collapse1"
              aria-expanded="false"
              aria-controls="flush-collapse1"
            >
              <h5 className="mb-0">Filter</h5>
            </button>
          </div>
          <div
            id="flush-collapse1"
            className={`accordion-collapse collapse visible ${
              hasFilters ? "show" : ""
            }`}
            aria-labelledby="flush-heading2"
            data-bs-parent="#accordionFlushExample"
          >
            <div className="accordion-body">
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="row gy-1">
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0">Search by Subject</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      {...register("Search")}
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0">Type</label>
                    <select
                      className="form-select form-select-sm"
                      {...register("Type")}
                    >
                      <option value="" selected>
                        Select...
                      </option>
                      {TicketType?.map((item, i) => (
                        <option key={i + 1} value={item?.FieldValue}>
                          {item?.FieldLabel}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0">Category</label>
                    <Controller
                      control={control}
                      name="Category"
                      defaultValue={categoryIdFromURL || null}
                      render={({ field }) => {
                        const selectedOption =
                          categoryOptions?.find(
                            (opt) => opt.value === field.value
                          ) ||
                          tickets.selected
                            ?.filter((opt) => opt.label === "Category")
                            .map((opt) => ({
                              label: opt.value,
                              value: opt.id,
                            }))
                            .find((opt) => opt.value === field.value) ||
                          null;

                        return (
                          <AsyncPaginate
                            key={key}
                            loadOptions={selectCategoryData}
                            additional={{ page: 1 }}
                            isClearable
                            onMenuClose={handleMenuClose}
                            value={selectedOption}
                            onChange={(selectedOption) => {
                              field.onChange(selectedOption?.value || null);
                            }}
                            menuPortalTarget={document.body}
                            styles={{
                              menuPortal: (base) => ({ ...base, zIndex: 9 }),
                            }}
                          />
                        );
                      }}
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0">Sub Category</label>
                    <Controller
                      control={control}
                      name="SubCategory"
                      render={({ field }) => {
                        const selectedOption =
                          subCategoryOptions?.find(
                            (opt) => opt.value === field.value
                          ) ||
                          tickets.selected
                            ?.filter((opt) => opt.label === "Category")
                            ?.filter((opt) => opt.id === categoryIdFromURL)?.[0]
                            ?.children.map((opt) => ({
                              label: opt.value,
                              value: opt.id,
                            }))
                            .find((opt) => opt.value === field.value) ||
                          null;

                        return (
                          <AsyncPaginate
                            key={key}
                            className="react-select-container"
                            classNamePrefix="react-select"
                            value={selectedOption}
                            onChange={(selectedOption) =>
                              setValue("SubCategory", selectedOption?.value)
                            }
                            loadOptions={loadSubCategoryOptions}
                            onMenuClose={() => setKey((prevKey) => prevKey + 1)}
                            additional={{ page: 1 }}
                            isClearable
                            menuPortalTarget={document.body}
                            styles={{
                              menuPortal: (base) => ({ ...base, zIndex: 9 }),
                            }}
                          />
                        );
                      }}
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0">Last Modified</label>
                    <DateRangePicker
                      startDate={watch("LastModifiedStartDate")}
                      endDate={watch("LastModifiedEndDate")}
                      onChange={({ startDate, endDate }) => {
                        setValue("LastModifiedStartDate", startDate);
                        setValue("LastModifiedEndDate", endDate);
                      }}
                      selectsRange
                      className="form-control w-full form-control-sm"
                      dateFormat="MM/DD/YYYY"
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1 form-select-new">
                    <label className="mb-0">Last Modified By</label>
                    <Controller
                      control={control}
                      name="LastModifiedBy"
                      defaultValue={null}
                      render={({ field }) => {
                        const selectedOption =
                          userOptions?.find(
                            (opt) => opt.value === field.value
                          ) ||
                          tickets.selected
                            ?.filter((opt) => opt.label === "LastModifiedBy")
                            .map((opt) => ({
                              label: opt.value,
                              value: opt.id,
                            }))
                            .find((opt) => opt.value === field.value) ||
                          null;

                        return (
                          <AsyncPaginate
                            key={key}
                            loadOptions={userTicket}
                            additional={{ page: 1 }}
                            isClearable
                            onMenuClose={handleMenuClose}
                            value={selectedOption}
                            onChange={(selectedOption) => {
                              field.onChange(selectedOption?.value || null);
                            }}
                            menuPortalTarget={document.body}
                            styles={{
                              menuPortal: (base) => ({ ...base, zIndex: 9 }),
                            }}
                          />
                        );
                      }}
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0">Days Open</label>
                    <input
                      type="text"
                      maxLength={10}
                      className="form-control form-control-sm"
                      {...register("DaysOpen")}
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0">Status</label>
                    <select
                      className="form-select form-select-sm"
                      {...register("Status")}
                    >
                      <option value="">select...</option>
                      {Status?.map((option) => (
                        <option key={option.Id} value={option.FieldValue}>
                          {option.FieldLabel}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0">Priority</label>
                    <select
                      type="text"
                      className="form-select form-select-sm"
                      {...register("Priority")}
                    >
                      <option value="">select...</option>
                      {Priority?.map((priority) => (
                        <option key={priority.Id} value={priority.FieldValue}>
                          {priority.FieldLabel}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0">Created Date</label>
                    <DateRangePicker
                      placeholderText="dd/mm/yyyy - dd/mm/yyyy"
                      startDate={watch("CreatedStartDate")}
                      endDate={watch("CreatedEndDate")}
                      onChange={({ startDate, endDate }) => {
                        setValue("CreatedStartDate", startDate);
                        setValue("CreatedEndDate", endDate);
                      }}
                      className="form-control form-control-sm"
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0">Created By</label>
                    <Controller
                      control={control}
                      name="CreatedBy"
                      defaultValue={null}
                      render={({ field }) => {
                        const selectedOption =
                          userOptions?.find(
                            (opt) => opt.value === field.value
                          ) ||
                          tickets.selected
                            ?.filter((opt) => opt.label === "CreatedBy")
                            .map((opt) => ({
                              label: opt.value,
                              value: opt.id,
                            }))
                            .find((opt) => opt.value === field.value) ||
                          null;

                        return (
                          <AsyncPaginate
                            key={key}
                            loadOptions={userTicket}
                            additional={{ page: 1 }}
                            isClearable
                            onMenuClose={handleMenuClose}
                            value={selectedOption}
                            onChange={(selectedOption) => {
                              field.onChange(selectedOption?.value || null);
                            }}
                            menuPortalTarget={document.body}
                            styles={{
                              menuPortal: (base) => ({ ...base, zIndex: 9 }),
                            }}
                          />
                        );
                      }}
                    />
                  </div>
                  {currentPath == "my-tickets" ? (
                    ""
                  ) : (
                    <div className="col-xl-2 col-sm-6 mb-1 form-select-new">
                      <label className="mb-0">Assign User By</label>
                      <Controller
                        control={control}
                        name="AssignUser"
                        defaultValue={null}
                        render={({ field }) => {
                          const selectedOption =
                            assignUser?.data
                              ?.map((item) => ({
                                value: item.Id,
                                label: `${item.FirstName} ${item.LastName}`,
                              }))
                              ?.find((opt) => opt.value === field.value) ||
                            tickets.selected
                              ?.filter((opt) => opt.label === "AssignUser")
                              .map((opt) => ({
                                label: opt.value,
                                value: opt.id,
                              }))
                              .find((opt) => opt.value === field.value) ||
                            null;

                          return (
                            <AsyncPaginate
                              key={key}
                              loadOptions={loadAssignUserOptions}
                              additional={{ page: 1 }}
                              isClearable
                              onMenuClose={handleMenuClose}
                              value={selectedOption}
                              onChange={(selectedOption) => {
                                field.onChange(selectedOption?.value || null);
                              }}
                              menuPortalTarget={document.body}
                              styles={{
                                menuPortal: (base) => ({ ...base, zIndex: 9 }),
                              }}
                            />
                          );
                        }}
                      />
                    </div>
                  )}
                  <div className="col-xl-auto col-sm-6">
                    <div className="mt-3">
                      <button
                        type="submit"
                        className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"
                      >
                        Filter
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm fs-13 btn-danger btn-danger-new"
                        onClick={handleReset}
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filter;
