/* eslint-disable unused-imports/no-unused-vars */
import { useEffect, useState } from "react";
import Filter from "./Filter";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux"; 
import {
  getTicketingSystemById,
  TicketingRootCategories,
  TicketingSetupCategories,
} from "../../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import Listing from "./Listing";
import DeleteModal from "./DeleteModal";
import EditTicketCategories from "./EditModal";
import Pagination from "../../../../../Utility/Pagination/Pagination";
import Loader from "../../../../../Utility/Loader/Loader";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";
import bootstrapBundleMin from "bootstrap/dist/js/bootstrap.bundle.min";

const Categories = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  const categoryData = useSelector((state) => state.ticketing?.categories);
  const categoryLoading = useSelector(
    (state) => state.ticketing?.loading?.TicketingSetupCategories
  );

  let selectedCategoryData = useSelector(
    (state) => state?.ticketing?.selectedData
  );
  const [filters, setFilters] = useState({
    CategoryName: searchParams.get("CategoryName") || "",
    Status: searchParams.get("Status") || "",  
    Page: searchParams.get("Page") || 1,  
  });

  const [updateCategory, setUpdateCategory] = useState({
    CategoryName: "",
  });
  const [categoryId, setCategoryId] = useState("");

  const getCategoriesData = (data) => {
    const newParams = {};
    Object.keys(data).forEach((key) => {
      const value = data[key];
      newParams[key] = value;
    });
    dispatch(TicketingSetupCategories(newParams));
    dispatch(TicketingRootCategories());
  };

  useEffect(() => {
    getCategoriesData(filters);
  }, []);

  useEffect(() => {
    if (selectedCategoryData) {
      setCategoryId(selectedCategoryData?.Id);
      // eslint-disable-next-line no-unused-vars
      const { Id, ...updatedData } = selectedCategoryData;
      setUpdateCategory(updatedData);
    }
  }, [selectedCategoryData]);

  const getCategoriesId = async (id) => {
    dispatch(getTicketingSystemById(id)).unwrap();
  };

  const handleUpdateChange = (e) => {
    const { name, value } = e.target;
    setUpdateCategory((prevFilter) => ({
      ...prevFilter,
      [name]: value,
    }));
  };

  const handlePageChange = (newPage) => {
    const updatedParams = new URLSearchParams(location.search);
    updatedParams.set("Page", newPage);
    navigate(`?${updatedParams.toString()}`);
    const paramsObject = {};
    updatedParams.forEach((value, key) => {
      paramsObject[key] = value;
    });
    getCategoriesData(paramsObject);
  };

  const [modalId, setModalId] = useState("");
  const [modalData, setModalData] = useState({});
  const OpenModal = (modelID, data) => {
    setModalId(modelID);
    setModalData(data);
  };

  // Bootstrap modal ko manually trigger karein jab modalId update ho jaye
  useEffect(() => {
    if (modalId) {
      const modalElement = document.getElementById(
        `ticketing-categories-delete-${modalId}`
      );
      if (modalElement) { 
        const modalInstance = new bootstrapBundleMin.Modal(modalElement);
        modalInstance.show();
      }
    }
  }, [modalId]);

  return (
    <>
     <UseTitle formattedTitle="Categories | Ticketing System" />
      <div className="main-content">
        <div className="page-content">
          {/* <Navbar /> */}
          <div className="container-fluid">
            <Filter
              setFilters={setFilters}
              filters={filters}
              setSearchParams={setSearchParams}
              searchParams={searchParams}
              getCategoriesData={getCategoriesData}
            />
            <div className="row gy-0 mb-1">
              <div className="col-12">
                <div className="text-end">
                  <Link
                    className="btn btn-success btn-success-new ft-13 btn-padding"
                    to="/admin/ticketing-system/categories/add-new"
                  >
                    {" "}
                    Add New
                  </Link>
                </div>
              </div>
            </div>
            <div>
              <div className="col-xl-12 mt-3">
                {categoryLoading ? (
                  <div className="col-xl-12 p-0 relative items-center justify-center h-[40vh]">
                    <Loader />
                  </div>
                ) : (
                  <div className="card mb-2">
                    <div className="card-body p-2">
                      <div className="live-preview">
                        <Listing
                          categoryData={categoryData}
                          OpenModal={OpenModal}
                          getCategoriesId={getCategoriesId}
                        />
                      </div>
                    </div>
                  </div>
                )}
                <Pagination
                  handlePageChange={handlePageChange}
                  listingData={categoryData?.data} 
                  totalResults={categoryData?.total}
                  totalPages={categoryData?.totalPages}
                  currentPage={categoryData?.currentPage}
                />
              </div>
            </div>
          </div>
          <EditTicketCategories
            updateCategory={updateCategory}
            handleUpdateChange={handleUpdateChange}
            categoryId={categoryId}
            filters={filters}
            getCategoriesData={getCategoriesData}
          />
          <DeleteModal
            id={modalId}
            data={modalData}
            filters={filters}
            getCategoriesData={getCategoriesData}
          />
        </div>
      </div>
    </>
  );
};

export default Categories;
