import React from 'react'

const Listing = () => {
  return (
    <>
      <div className="table-responsive">
        <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
          <thead className="table-light">
            <tr className="bg-green">
              <th>ID</th>
              <th>Last Name</th>
              <th>First Name</th>
              <th>Phone Number</th>
              <th>Date Survey Completed</th>
              <th>Completed By</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>586393</td>
              <td>Michael</td>
              <td>James</td>
              <td>125-963-9636</td>
              <td>14/12/2024</td>
              <td>John Thomas</td>
            </tr>
            <tr>
              <td>852963</td>
              <td>Joseph</td>
              <td>William</td>
              <td>852-111-9636</td>
              <td>12/12/2024</td>
              <td>Joseph Smith</td>
            </tr>
            <tr>
              <td>852147</td>
              <td>Andrew</td>
              <td>Robert</td>
              <td>528-222-9636</td>
              <td>11/12/2024</td>
              <td>Daniel Brown</td>
            </tr>
            <tr>
              <td>147258</td>
              <td>Thomas</td>
              <td>Charles</td>
              <td>789-222-9636</td>
              <td>10/18/2024</td>
              <td>Christopher Smith</td>
            </tr>
            <tr>
              <td>369147</td>
              <td>Daniel</td>
              <td>Thomas </td>
              <td>121-222-9636</td>
              <td>11/16/2024</td>
              <td>Joseph Susan</td>
            </tr>
            <tr>
              <td>586393</td>
              <td>Michael</td>
              <td>Wilson</td>
              <td>185-222-9636</td>
              <td>12/16/2024</td>
              <td>Paul White</td>
            </tr>
            <tr>
              <td>852963</td>
              <td>Joseph</td>
              <td>William</td>
              <td>522-636-9636</td>
              <td>12/18/2024</td>
              <td>Edward White</td>
            </tr>
            <tr>
              <td>852147</td>
              <td>Andrew</td>
              <td>Robert</td>
              <td>522-636-9636</td>
              <td>12/18/2024</td>
              <td>Edward White</td>
            </tr>
            <tr>
              <td>147258</td>
              <td>Thomas</td>
              <td>Charles</td>
              <td>854-636-9636</td>
              <td>12/18/2024</td>
              <td>Brian White</td>
            </tr>
            <tr>
              <td>369147</td>
              <td>Daniel</td>
              <td>Thomas </td>
              <td>854-636-9636</td>
              <td>12/18/2024</td>
              <td>Brian White</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Listing
