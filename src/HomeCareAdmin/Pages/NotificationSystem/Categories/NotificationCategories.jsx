import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import CategoriesFilter from "./CategoriesFilter";
import Pagination from "../../../../Utility/Pagination/Pagination";
import NotificationCategoriesDelete from "./NotificationCategoriesDelete";
import NotificationCategoriesEdit from "./NotificationCategoriesEdit";
import { useDispatch, useSelector } from "react-redux";
import { CategoriesListing } from "../../../../Redux/Thunks/Admin/NotificationThunks";
import Loader from "../../../../Utility/Loader/Loader";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";

const NotificationCategories = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [editData, setEditData] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const listingData = useSelector(
    (state) => state?.notification?.Categories_Listing
  );
  const Loading = useSelector(
    (state) => state?.notification?.loading?.CategoriesListing
  );
  const hasData =
    Array.isArray(listingData?.data) && listingData.data.length > 0;

  const fetchCategories = () => {
    const searchParams = new URLSearchParams(location.search);
    const filters = {
      Page: searchParams.get("Page") || 1,
      CategoryName: searchParams.get("CategoryName") || "",
      Status: searchParams.get("Status") || "",
    };
    dispatch(CategoriesListing(filters));
  };

  useEffect(() => {
    fetchCategories();
  }, [dispatch, location.search]);

  const handlePageChange = (newPage) => {
    const updatedParams = new URLSearchParams(location.search);
    updatedParams.set("Page", newPage);
    navigate(`?${updatedParams.toString()}`);
  };

  return (
    <>
      <UseTitle formattedTitle="Categories | Ticketing System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <CategoriesFilter />
            <div className="row gy-0 mb-1">
              <div className="col-12">
                <div className="text-end">
                  <Link
                    className="btn btn-success btn-success-new ft-13 btn-padding"
                    to="/admin/notification-system/category/add-new-notification-category"
                  >
                    Add New
                  </Link>
                </div>
              </div>
            </div>
            <div>
              <div className="col-xl-12 mt-3">
                <div className="card mb-2">
                  <div className="card-body p-2">
                    <div className="live-preview">
                      <div className="table-responsive">
                        <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0">
                          <thead className="table-light">
                            <tr>
                              <th scope="col">Category</th>
                              <th scope="col">Status</th>
                              <th className=" text-center" scope="col">
                                Action
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {Loading ? (
                              <tr>
                                <td
                                  colSpan="4"
                                  className="text-center relative h-[200px]"
                                >
                                  <Loader />
                                </td>
                              </tr>
                            ) : hasData ? (
                              listingData?.data?.map((item) => (
                                <tr key={item.Id}>
                                  <td className="max-h-[60px] overflow-y-auto whitespace-normal break-words">
                                    {item.Category}
                                  </td>
                                  <td>
                                    <span
                                      className={`badge rounded-pill ${
                                        item.Status ? "bg-success" : "bg-danger"
                                      }`}
                                    >
                                      {item.Status ? "Active" : "Inactive"}
                                    </span>
                                  </td>
                                  <td className="sm-btn text-center">
                                    <button
                                      type="button"
                                      className="btn btn-primary btn-primary-new btn-sm me-1"
                                      data-bs-toggle="modal"
                                      data-bs-target="#editNotificationCategories"
                                      onClick={() => setEditData(item.Id)}
                                    >
                                      <i
                                        className="ri-pencil-line label-icon align-middle"
                                        title="Edit"
                                      />
                                    </button>
                                    <button
                                      type="button"
                                      className="btn btn-danger btn-danger-new btn-sm"
                                      data-bs-toggle="modal"
                                      data-bs-target="#notificationCategoriesDelete"
                                      onClick={() => setDeleteId(item.Id)}
                                    >
                                      <i
                                        className="ri-delete-bin-6-line label-icon align-middle"
                                        title="Delete"
                                      />
                                    </button>
                                  </td>
                                </tr>
                              ))
                            ) : (
                              <NoDataFound colSpan={4} />
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
                <Pagination
                  handlePageChange={handlePageChange}
                  listingData={listingData?.data}
                  totalResults={listingData?.total}
                  totalPages={listingData?.totalPages}
                  currentPage={listingData?.currentPage}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <NotificationCategoriesDelete
        deleteId={deleteId}
        fetchCategories={fetchCategories}
      />
      <NotificationCategoriesEdit
        editData={editData}
        fetchCategories={fetchCategories}
      />
    </>
  );
};

export default NotificationCategories;
