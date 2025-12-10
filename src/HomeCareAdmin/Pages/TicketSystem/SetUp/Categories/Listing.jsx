/* eslint-disable react/prop-types */
import React from "react";
import NoDataFound from "../../../../../Utility/NoDataFound/NoDataFound";

const Listing = ({ categoryData, OpenModal, getCategoriesId }) => {
  
  return (
   
      <div className="table-responsive">
        <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0">
          <thead className="table-light">
            <tr>
              <th scope="col">Parent Category</th>
              <th scope="col">Sub Category</th>
              <th scope="col">Status</th>
              <th className="w-90 text-center" scope="col">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {categoryData?.data?.length > 0 ? (
              categoryData?.data?.map((category, index) => (
                <tr key={index+1}>
                  <td>
                    {category.ParentCategory ? category.ParentCategory : "Root"}
                  </td>
                  <td>{category.Category}</td>
                  <td>
                    <td>
                      <span
                        className={`badge rounded-pill ${
                          category.Status === true ? "bg-success" : "bg-danger"
                        }`}
                      >
                        {category.Status === true ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </td>
                  <td className="sm-btn text-end">
                    <button
                      type="button"
                      className="btn btn-primary btn-primary-new btn-sm me-1"
                      data-bs-toggle="modal"
                      data-bs-target={`#editCategories`}
                      onClick={() => {
                        getCategoriesId(category.Id);
                      }}
                    >
                      <i
                        
                        data-tooltip="Edit"
                        className="ri-pencil-line label-icon align-middle "
                      />
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-danger-new btn-sm"
                      data-bs-toggle="modal"
                      data-bs-target={`#ticketing-categories-delete-${category.Id}`}
                      onClick={() => OpenModal(category.Id, category)}
                    >
                      <i className="ri-delete-bin-6-line label-icon align-middle " />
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
    
  );
};

export default Listing;
