import React from "react";

export default function DescriptionModelView({ data }) {
  return (
    <div
      className="modal fade zoomIn"
      id="description-view-modal"
      tabIndex="-1"
      aria-labelledby="mail-modal-Label"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-xl">
        <div className="modal-content border-0">
          <div className="modal-header p-2 px-3 bg-success-subtle brn-bg">
            <h4 className="modal-title" id="mail-modal-Label">
              Email Description
            </h4>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>

          <form
            autoComplete="off"
            className="needs-validation createfolder-form"
            id="createfolder-form"
          >
            <div className="col-xl-12 p-3 bg-[#fafafa] border-t">
              <div className="card mb-0 h-inherit">
                <div className="card-body p-2">
                  <div className="table-responsive">
                    <table className="table table-bordered table-sm mb-0">
                      <tbody>
                        <tr>
                          <th width="20%" className="bg-light px-2 py-1">
                            From
                          </th>
                          <td className="px-3 py-2">{data?.Email}</td>
                        </tr>
                        <tr>
                          <th className="bg-light px-2 py-1">Subject</th>

                          <td className="px-3 py-2">{data?.Subject}</td>
                        </tr>
                        {data?.attachments?.length > 0 && (
                          <tr>
                            <th className="bg-light px-2 py-1">Attachments</th>
                            <td className="px-3 py-2">
                              <>
                                {data?.attachments?.length > 0 &&
                                  data.attachments.map((file) => {
                                    return <div>{file.OriginalName}</div>;
                                  })}
                              </>
                            </td>
                          </tr>
                        )}
                        <tr>
                          <th className="bg-light px-2 py-1">Description</th>
                          <td className="px-3 py-2">
                            <div
                              className="max-h-[200px] max-w-[900px] overflow-auto whitespace-pre-wrap p-2 border rounded bg-white"
                              dangerouslySetInnerHTML={{
                                __html: data?.Description,
                              }}
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
