import React from "react";
import { Link } from "react-router-dom";

export default function MultiLingualAddBlasts() {
  return (
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid">
          <div className="row mt-3">
            <div className="col-6">
              <h4>Add Blast</h4>
            </div>
            <div className="col-6 text-end">
              <Link
                className={`btn btn-danger btn-danger-new shadow  btn-xs ft-13 btn-padding`}
                to="/admin/multi-lingual-call-blast/blasts"
              >
                Back to Blast
              </Link>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-12 text-center mb-2">
              <form id="msform">
                {/* <!-- progressbar --> */}
                <div className="card shadow-lg">
                  <div className="card-body">
                    <ul id="progressbar" className="mb-0 pl-[2rem]">
                      <li className="active" id="account">
                        <strong>General Information</strong>
                      </li>
                      <li id="payment">
                        <strong>Recipient Selection</strong>
                      </li>
                      <li id="confirm">
                        <strong>Confirm Information</strong>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="progress mb-3">
                  <div
                    className="progress-bar progress-bar-striped progress-bar-animated"
                    role="progressbar"
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
                {/* <!-- fieldsets start--> */}
                <div className="card">
                  <div className="card-body">
                    {/* <!-- first setp--> */}
                    <fieldset>
                      <div className="row">
                        <div className="col-12 text-start">
                          <div className="card p-3 bg-white">
                            <form>
                              <div className="row g-3">
                                <div className="col-12">
                                  <label className="form-label mb-0">
                                    Select Voice{" "}
                                    <span className="text-danger">*</span>
                                  </label>
                                  <select
                                    name="select"
                                    className="form-select"
                                    id=""
                                  >
                                    <option value="">--Select--</option>
                                    <option value="">Voice 1</option>
                                    <option value="">Voice 2</option>
                                    <option value="">Voice 3</option>
                                  </select>
                                </div>
                                <div className="col-12">
                                  <label className="form-label mb-0">
                                    Message{" "}
                                    <span className="text-danger">*</span>
                                  </label>
                                  <textarea
                                    className="form-control"
                                    placeholder="Enter Message"
                                  >
                                    {" "}
                                  </textarea>
                                </div>
                                <div className="col-12">
                                  <button
                                    type="submit"
                                    className="btn btn-success btn-success-new btn-padding me-1"
                                  >
                                    Generate Audio File
                                  </button>
                                  <button
                                    type="reset"
                                    className="btn btn-danger btn-danger-new btn-padding"
                                  >
                                    Reset
                                  </button>
                                </div>
                              </div>
                            </form>
                          </div>
                          <div className="p-3 bg-light">
                            <h6 className="text-uppercase">
                              View Sample Files
                            </h6>
                            <form>
                              <div className="row align-items-center g-3">
                                <div className="col-2 ">
                                  <div className="rounded-pill bg-white shadow p-2 px-3">
                                    <div className="d-flex align-items-center gap-2">
                                      <img
                                        src="assets/images/mp3-file-icon.svg"
                                        alt=""
                                        width-="22"
                                        height="22"
                                        className="text-primary"
                                      />
                                      <span className="fs-15">English</span>
                                      <span className="play-pause-button ri-play-fill ms-auto bg-primary-subtle rounded-circle p-2 d-flex justify-content-center align-items-center"></span>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-2 ">
                                  <div className="rounded-pill bg-white shadow p-2 px-3">
                                    <div className="d-flex align-items-center gap-2">
                                      <img
                                        src="assets/images/mp3-file-icon.svg"
                                        alt=""
                                        width-="22"
                                        height="22"
                                        className="text-primary"
                                      />
                                      <span className="fs-15">Spanish</span>
                                      <span className="play-pause-button ri-play-fill ms-auto bg-primary-subtle rounded-circle p-2 d-flex justify-content-center align-items-center"></span>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-2 ">
                                  <div className="rounded-pill bg-white shadow p-2 px-3">
                                    <div className="d-flex align-items-center gap-2">
                                      <img
                                        src="assets/images/mp3-file-icon.svg"
                                        alt=""
                                        width-="22"
                                        height="22"
                                        className="text-primary"
                                      />
                                      <span className="fs-15">Russian</span>
                                      <span className="play-pause-button ri-play-fill ms-auto bg-primary-subtle rounded-circle p-2 d-flex justify-content-center align-items-center"></span>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-2 ">
                                  <div className="rounded-pill bg-white shadow p-2 px-3">
                                    <div className="d-flex align-items-center gap-2">
                                      <img
                                        src="assets/images/mp3-file-icon.svg"
                                        alt=""
                                        width-="22"
                                        height="22"
                                        className="text-primary"
                                      />
                                      <span className="fs-15">Chinese</span>
                                      <span className="play-pause-button ri-play-fill ms-auto bg-primary-subtle rounded-circle p-2 d-flex justify-content-center align-items-center"></span>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-2 ">
                                  <div className="rounded-pill bg-white shadow p-2 px-3">
                                    <div className="d-flex align-items-center gap-2">
                                      <img
                                        src="assets/images/mp3-file-icon.svg"
                                        alt=""
                                        width-="22"
                                        height="22"
                                        className="text-primary"
                                      />
                                      <span className="fs-15">Creole</span>
                                      <span className="play-pause-button ri-play-fill ms-auto bg-primary-subtle rounded-circle p-2 d-flex justify-content-center align-items-center"></span>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-12">
                                  <p className="mb-0 text-danger">
                                    <b>Language</b> - English, Spanish, Russian,
                                    Chinese, Creole
                                  </p>
                                </div>
                              </div>
                            </form>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        name="next"
                        className="next action-button"
                        value="Next"
                      >
                        Next <i className="ri-arrow-right-line ps-2"></i>
                      </button>
                    </fieldset>
                    {/* <!-- fieldsets second step--> */}
                    <fieldset>
                      <div className="form-card">
                        <div className="add-caregiver-step-number">
                          <div className="row">
                            <div className="col-7">
                              <h4 className="fs-title mb-0 text-white">
                                Recipient Selection
                              </h4>
                            </div>
                            <div className="col-5">
                              <h2 className="steps text-white mb-0">
                                Step 2 - 3
                              </h2>
                            </div>
                          </div>
                        </div>
                        {/* <!--filter start--> */}
                        <div
                          className="card-body accordion accordion-flush shadow-lg border border-info p-0 digital-card-body"
                          id="accordionFlushExample"
                        >
                          <div className="accordion-item ">
                            <div
                              className="accordion-header"
                              id="flush-heading1"
                            >
                              <button
                                className="bg-light accordion-button collapsed pading-filter-heading border"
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
                              className="accordion-collapse collapse visible show"
                              aria-labelledby="flush-heading2"
                              data-bs-parent="#accordionFlushExample"
                            >
                              <div className="accordion-body digital-card-row">
                                <div className="row gy-2">
                                  <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0 " htmlFor="category">
                                      ID
                                    </label>
                                    <input
                                      type="text"
                                      className="form-control form-control-sm w-100 w-100"
                                      id="exampleFormControlInput1"
                                      placeholder="Enter ID"
                                    />
                                  </div>
                                  <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0 " htmlFor="category">
                                      Name
                                    </label>
                                    <input
                                      type="text"
                                      className="form-control form-control-sm w-100 w-100"
                                      id="exampleFormControlInput1"
                                      placeholder="Enter Name"
                                    />
                                  </div>
                                  <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0 " htmlFor="category">
                                      Numbers
                                    </label>
                                    <input
                                      type="text"
                                      className="form-control form-control-sm w-100 w-100"
                                      id="exampleFormControlInput1"
                                      placeholder="Enter Numbers"
                                    />
                                  </div>
                                  <div className="col-xl-2  col-sm-6  mb-1">
                                    <label className="mb-0 " htmlFor="category">
                                      Language
                                    </label>
                                    <select
                                      className="form-select form-select-sm"
                                      aria-label="Default select example"
                                    >
                                      <option selected>Select Language</option>
                                      <option value="1">English</option>
                                      <option value="2">Spanish</option>
                                    </select>
                                  </div>
                                  <div className="col-xl-2  col-sm-6  mb-1">
                                    <label className="mb-0 " htmlFor="category">
                                      Gender
                                    </label>
                                    <select
                                      className="form-select form-select-sm"
                                      aria-label="Default select example"
                                    >
                                      <option selected>Select Gender</option>
                                      <option value="1">Male</option>
                                      <option value="2">Female</option>
                                      <option value="2">Other</option>
                                    </select>
                                  </div>
                                  <div className="col-xl-2  col-sm-6  mb-1">
                                    <label className="mb-0 " htmlFor="category">
                                      Employment Type
                                    </label>
                                    <select
                                      className="form-select form-select-sm"
                                      aria-label="Default select example"
                                    >
                                      <option selected>
                                        Select Employment Type
                                      </option>
                                      <option value="1">Type1</option>
                                      <option value="2">Type2</option>
                                    </select>
                                  </div>
                                  <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0 " htmlFor="category">
                                      Zip Code
                                    </label>
                                    <input
                                      type="text"
                                      className="px-2 form-control form-control-sm w-100 w-100"
                                      id="exampleFormControlInput1"
                                      placeholder="Enter Zip Code"
                                    />
                                  </div>
                                  <div className="col-xl-2 col-sm-6 mb-1 ">
                                    <label className="mb-0 " htmlFor="category">
                                      Radius
                                    </label>
                                    <input
                                      type="text"
                                      className="px-2 form-control form-control-sm w-100 w-100"
                                      id="exampleFormControlInput1"
                                      placeholder="Enter Radius Here"
                                    />
                                  </div>
                                  <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0 " htmlFor="category">
                                      City
                                    </label>
                                    <input
                                      type="tel"
                                      className="px-2 form-control form-control-sm w-100 w-100"
                                      id=""
                                      placeholder="(711) 265-9193"
                                      name="phone"
                                      value="Enter City"
                                    />
                                  </div>
                                  <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0 " htmlFor="category">
                                      Status
                                    </label>
                                    <select
                                      className="form-select form-select-sm"
                                      aria-label="Default select example"
                                    >
                                      <option selected>Active</option>
                                      <option value="1">In-Active</option>
                                    </select>
                                  </div>

                                  <div className="col-xl-auto col-sm-6">
                                    <div className="mt-[20px]">
                                      <button
                                        type="submit"
                                        className="btn btn-primary btn-primary-new btn-sm-new"
                                      >
                                        Filter
                                      </button>
                                      &nbsp;&nbsp;
                                      <button
                                        type="submit"
                                        className="btn btn-sm-new btn-danger btn-danger-new"
                                      >
                                        Reset
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="mb-3 mt-2 d-block justify-content-between text-right mt-[10px] align-items-center mb-1">
                          <div className=" mt-sm-0 mt-3 align-items-center text-right">
                            <button className="btn-xs btn btn-success btn-success-new">
                              <i className="ri-add-circle-line"></i> Add All
                            </button>
                          </div>
                        </div>
                        {/* <!--table start--> */}
                        <div className="table-responsive mt-3">
                          <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                            <thead className="table-light">
                              <tr className="bg-green">
                                <th width="3%"></th>
                                <th width="20%">Caregiver Code</th>
                                <th> Caregiver Name</th>
                                <th width="15%" className="text-end">
                                  Phone Number
                                </th>
                                <th width="100px" minWidth="100px"></th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <th width="2%">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="formCheck1"
                                  />
                                </th>
                                <td className="px-2">25EDRA96Q839</td>
                                <td className="px-2">Michael</td>
                                <td className="px-2 text-end">213-125-8590</td>
                                <td className="text-end">
                                  <button className="btn btn-primary btn-primary-new">
                                    <i className="ri-add-line"></i> Add
                                  </button>
                                </td>
                              </tr>
                              <tr>
                                <th width="2%">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="formCheck1"
                                  />
                                </th>
                                <td className="px-2">52EDRA96Q859</td>
                                <td className="px-2">Robert</td>
                                <td className="px-2 text-end">325-452-8590</td>
                                <td className="text-end">
                                  <button className="btn btn-primary btn-primary-new">
                                    <i className="ri-add-line"></i> Add
                                  </button>
                                </td>
                              </tr>
                              <tr>
                                <th width="2%">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="formCheck1"
                                  />
                                </th>
                                <td className="px-2">88EDRA96Q745</td>
                                <td className="px-2">Oliver</td>
                                <td className="px-2 text-end">741-563-8590</td>
                                <td className="text-end">
                                  <button className="btn btn-primary btn-primary-new">
                                    <i className="ri-add-line"></i> Add
                                  </button>
                                </td>
                              </tr>
                              <tr>
                                <th width="2%">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="formCheck1"
                                  />
                                </th>
                                <td className="px-2">25EDRA96Q839</td>
                                <td className="px-2">Michael</td>
                                <td className="px-2 text-end">963-125-8590</td>
                                <td className="text-end">
                                  <button className="btn btn-primary btn-primary-new">
                                    <i className="ri-add-line"></i> Add
                                  </button>
                                </td>
                              </tr>
                              <tr>
                                <th width="2%">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="formCheck1"
                                  />
                                </th>
                                <td className="px-2">52EDRA96Q859</td>
                                <td className="px-2">Robert</td>
                                <td className="px-2 text-end">213-963-8590</td>
                                <td className="text-end">
                                  <button className="btn btn-primary btn-primary-new">
                                    <i className="ri-add-line"></i> Add
                                  </button>
                                </td>
                              </tr>
                              <tr>
                                <th width="2%">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="formCheck1"
                                  />
                                </th>
                                <td className="px-2">88EDRA96Q745</td>
                                <td className="px-2">Oliver</td>
                                <td className="px-2 text-end">230-125-8590</td>
                                <td className="text-end">
                                  <button className="btn btn-primary btn-primary-new">
                                    <i className="ri-add-line"></i> Add
                                  </button>
                                </td>
                              </tr>
                              <tr>
                                <th width="2%">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="formCheck1"
                                  />
                                </th>
                                <td className="px-2">25EDRA96Q839</td>
                                <td className="px-2">Michael</td>
                                <td className="px-2 text-end">563-125-8590</td>
                                <td className="text-end">
                                  <button className="btn btn-primary btn-primary-new">
                                    <i className="ri-add-line"></i> Add
                                  </button>
                                </td>
                              </tr>
                              <tr>
                                <th width="2%">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="formCheck1"
                                  />
                                </th>
                                <td className="px-2">52EDRA96Q859</td>
                                <td className="px-2">Robert</td>
                                <td className="px-2 text-end">753-125-8590</td>
                                <td className="text-end">
                                  <button className="btn btn-primary btn-primary-new">
                                    <i className="ri-add-line"></i> Add
                                  </button>
                                </td>
                              </tr>
                              <tr>
                                <th width="2%">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="formCheck1"
                                  />
                                </th>
                                <td className="px-2">88EDRA96Q745</td>
                                <td className="px-2">Oliver</td>
                                <td className="px-2 text-end">532-125-8590</td>
                                <td className="text-end">
                                  <button className="btn btn-primary btn-primary-new">
                                    <i className="ri-add-line"></i> Add
                                  </button>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <div className="mt-4">
                          <textarea
                            rows="6"
                            className="form-control p-2"
                            name="comment"
                            placeholder="Enter Numbers"
                          ></textarea>
                        </div>
                      </div>
                      <button
                        type="button"
                        name="next"
                        className="next action-button"
                        value="Next"
                      >
                        Next <i className="ri-arrow-right-line ps-2"></i>
                      </button>
                      <button
                        type="button"
                        name="previous"
                        className="previous action-button-previous"
                        value="Previous"
                      >
                        <i className="ri-arrow-left-line pe-2"></i> Previous
                      </button>
                    </fieldset>
                    {/* <!-- fieldsets three step--> */}
                    <fieldset>
                      <div className="form-card">
                        <div className="add-caregiver-step-number">
                          <div className="row">
                            <div className="col-7">
                              <h4 className="fs-title mb-0 text-white">
                                Confirm Information
                              </h4>
                            </div>
                            <div className="col-5">
                              <h2 className="steps text-white mb-0">
                                Step 3 - 3
                              </h2>
                            </div>
                          </div>
                        </div>
                        <h4 className="mt-2 ft-w600 heading-api-title text-dark font-20">
                          General Information
                        </h4>
                        <label className="form-label mb-0 text-dark fs-16">
                          Blast Name
                        </label>
                        <p>Lorem ipsum </p>
                        <hr className="mt-0 mb-2" />
                        <label className="form-label mb-0 text-dark fs-16">
                          Language
                        </label>
                        <p>English</p>
                        <hr className="my-0" />
                        <div className="mt-2">
                          <label className="form-label mb-0 text-dark fs-16">
                            Blast Message
                          </label>
                          <p className="mb-1 mt-2 pb-2 border-bottom">
                            <b>Spanish :</b> La naturaleza es un regalo
                            invaluable que debemos cuidar y proteger. Cada
                            árbol, cada río, cada montaña tiene un papel
                            fundamental en el equilibrio del ecosistema.
                          </p>
                          <p className="mb-1 pb-2">
                            <b>English :</b> Lorem ipsum dolor sit amet
                            consectetur adipisicing elit. Expedita beatae ut
                            asperiores nisi saepe necessitatibus quisquam
                            obcaecati quasi eaque sed ipsam officia quos
                            repudiandae, blanditiis dolorem facilis? Iste,
                            ratione laudantium. Lorem ipsum dolor sit amet
                            consectetur adipisicing elit.
                          </p>
                        </div>
                        <hr className="my-0" />
                        <div className="row mt-2">
                          <div className="col-3">
                            <label className="form-label mb-0 text-dark fs-16">
                              Secure Message{" "}
                            </label>
                            <p>Yes</p>
                          </div>
                        </div>
                        <hr className="my-0" />
                        <div className="row mt-2">
                          <div className="col-3">
                            <label className="form-label mb-0 text-dark fs-16">
                              Message Type{" "}
                            </label>
                            <p>Regular</p>
                          </div>
                        </div>

                        <h4 className="mt-2 ft-w600 heading-api-title text-dark font-20">
                          Recipient Selection
                        </h4>
                        <label className="fs-16 mb-0" htmlFor="">
                          Numbers
                        </label>
                        <div>
                          <textarea
                            rows="6"
                            className="form-control p-2"
                            name="comment"
                            placeholder=""
                          >
                            213-125-8590,325-452-8590,741-563-8590,963-125-8590,213-963-8590,230-125-8590
                          </textarea>
                        </div>
                        <div className="confirm-information-save mt-3 text-center">
                          <button
                            type="submit"
                            className="ft-14 btn btn-success btn-success-new green-btn"
                          >
                            <i className="ri-send-plane-line pe-1"></i> Send
                          </button>
                        </div>
                      </div>
                    </fieldset>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* <!-- container-fluid --> */}
        </div>
      </div>
      {/* <!-- End Page-content --> */}
    </div>
  );
}
