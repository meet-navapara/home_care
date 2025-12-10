import React, { useState } from "react";

export default function CallConfiguration() {
  const [toggles, setToggles] = useState({
    toggle1: false,
    toggle2: false,
    toggle3: false,
    toggle4: false,
    toggle5: false,
    toggle6: false,
  });

  const handleToggle = (id) => {
    setToggles((prevState) => ({
      ...prevState,
      [id]: !prevState[id],
    }));
  };

  const handleSave = () => {
    const activeToggles = Object.entries(toggles)
      .filter(([_, value]) => value)
      .map(([key]) => key);
      // ReviewNotes:-P2- Remove normal Alert and Add a Bootstrap Modal
    alert(`Saved active toggles: ${activeToggles.join(", ")}`);
  };
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 w-full  mx-auto">
      <table className="table table-striped table-bordered table-responsive-sm table-sm">
        <thead className="table-light">
          <tr className="bg-gray-100">
            <th> Compliance Name </th>
            <th>Status</th>
            <th> View</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Flu Vaccine</td>
            <td>
              {" "}
              <div className="form-check form-switch ">
                <input
                  className="form-check-input !w-[40px] !h-[20px]"
                  type="checkbox"
                  id="toggle1"
                  checked={toggles.toggle1}
                  onChange={() => handleToggle("toggle1")}
                />
              </div>
            </td>
            <td>
              {" "}
              <button
                data-tooltip="View Details"
                className="btn-sm btn-primary text-[#fff] btn"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasCallConfiguaration"
                aria-controls="offcanvasCallConfiguaration"
              >
                <i className="ri-eye-line"></i>
              </button>
            </td>
          </tr>
          <tr>
            <td>Annual Health Assessment</td>
            <td>
              {" "}
              <div className="form-check form-switch ">
                <input
                  className="form-check-input !w-[40px] !h-[20px]"
                  type="checkbox"
                  id="toggle1"
                  checked={toggles.toggle2}
                  onChange={() => handleToggle("toggle2")}
                />
              </div>
            </td>
            <td>
              {" "}
              <button
                data-tooltip="View Details"
                className="btn-sm btn-primary text-[#fff] btn"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasCallConfiguaration"
                aria-controls="offcanvasCallConfiguaration"
              >
                <i className="ri-eye-line"></i>
              </button>
            </td>
          </tr>
          <tr>
            <td>Flu Vaccine</td>
            <td>
              {" "}
              <div className="form-check form-switch ">
                <input
                  className="form-check-input !w-[40px] !h-[20px]"
                  type="checkbox"
                  id="toggle1"
                  checked={toggles.toggle3}
                  onChange={() => handleToggle("toggle3")}
                />
              </div>
            </td>
            <td>
              {" "}
              <button
                data-tooltip="View Details"
                className="btn-sm btn-primary text-[#fff] btn"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasCallConfiguaration"
                aria-controls="offcanvasCallConfiguaration"
              >
                <i className="ri-eye-line"></i>
              </button>
            </td>
          </tr>
          <tr>
            <td>Annual Health Assessment</td>
            <td>
              {" "}
              <div className="form-check form-switch ">
                <input
                  className="form-check-input !w-[40px] !h-[20px]"
                  type="checkbox"
                  id="toggle1"
                  checked={toggles.toggle4}
                  onChange={() => handleToggle("toggle4")}
                />
              </div>
            </td>
            <td>
              {" "}
              <button
                data-tooltip="View Details"
                className="btn-sm btn-primary text-[#fff] btn"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasCallConfiguaration"
                aria-controls="offcanvasCallConfiguaration"
              >
                <i className="ri-eye-line"></i>
              </button>
            </td>
          </tr>
       
        </tbody>
      </table>
      <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start mb-4">
        <div className="col-sm">
          <div className="text-muted">
            Showing <span className="fw-semibold">5</span> of{" "}
            <span className="fw-semibold">25</span>Results
          </div>
        </div>
        <div className="col-sm-auto mt-3 mt-sm-0">
          <ul className="pagination pagination-sm mb-0 ">
            <li className="page-item disabled">
              <button className="page-link me-1 rounded">←</button>
            </li>
            <li className="page-item active">
              <button className="page-link me-1 rounded">1</button>
            </li>
            <li className="page-item disabled">
              <button className="page-link">→</button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
