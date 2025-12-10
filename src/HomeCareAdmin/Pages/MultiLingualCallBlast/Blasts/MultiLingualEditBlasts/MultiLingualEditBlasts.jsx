import React from "react";
import { Link } from "react-router-dom";

export default function MultiLingualEditBlasts() {
    return (
        <>
            <div className="main-content">
            <div className="page-content">
               <div className="container-fluid">
                  <div className="row mt-3">
                     <div className="col-6">
                        <h4>Edit Blast</h4>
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
                                    <li className="active" id="account"><strong>General Information</strong></li>
                                    <li id="payment"><strong>Recipient Selection</strong></li>
                                    <li id="confirm"><strong>Confirm Information</strong></li>
                                 </ul>
                              </div>
                           </div>
                           <div className="progress mb-3">
                              <div className="progress-bar progress-bar-striped progress-bar-animated" role="progressbar" aria-valuemin="0" aria-valuemax="100"></div>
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
                                                      <label className="form-label mb-0">Select Voice <span className="text-danger">*</span></label>
                                                      <select name="select" className="form-select" id="">
                                                         <option value="">--Select--</option>
                                                         <option value="">Voice 1</option>
                                                         <option value="">Voice 2</option>
                                                         <option value="">Voice 3</option>
                                                      </select>
                                                   </div>
                                                   <div className="col-12">
                                                      <label className="form-label mb-0">Message <span className="text-danger">*</span></label>
                                                      <textarea className="form-control" placeholder="Enter Message"> </textarea>
                                                   </div>
                                                   <div className="col-12">
                                                      <button type="submit" className="btn btn-success btn-success-new btn-padding me-1">Generate Audio File</button>
                                                      <button type="reset" className="btn btn-danger btn-danger-new btn-padding">Reset</button>
                                                   </div>
                                                </div>
                                             </form>
                                          </div>
                                          <div className="p-3 bg-light">
                                             <h6 className="text-uppercase">View Sample Files</h6>
                                             <form>
                                                <div className="row align-items-center g-3">
                                                   <div className="col-2 ">
                                                      <div className="rounded-pill bg-white shadow p-2 px-3">
                                                         <div className="d-flex align-items-center gap-2">
                                                            <img src="assets/images/mp3-file-icon.svg" alt="" width-="22" height="22" className="text-primary"/>
                                                            <span className="fs-15">English</span>
                                                            <span className="play-pause-button ri-play-fill ms-auto bg-primary-subtle rounded-circle p-2 d-flex justify-content-center align-items-center"></span>
                                                         </div>
                                                      </div>
                                                   </div>
                                                   <div className="col-2 ">
                                                      <div className="rounded-pill bg-white shadow p-2 px-3">
                                                         <div className="d-flex align-items-center gap-2">
                                                            <img src="assets/images/mp3-file-icon.svg" alt="" width-="22" height="22" className="text-primary"/>
                                                            <span className="fs-15">Spanish</span>
                                                            <span className="play-pause-button ri-play-fill ms-auto bg-primary-subtle rounded-circle p-2 d-flex justify-content-center align-items-center"></span>
                                                         </div>
                                                      </div>
                                                   </div>
                                                   <div className="col-2 ">
                                                      <div className="rounded-pill bg-white shadow p-2 px-3">
                                                         <div className="d-flex align-items-center gap-2">
                                                            <img src="assets/images/mp3-file-icon.svg" alt="" width-="22" height="22" className="text-primary"/>
                                                            <span className="fs-15">Russian</span>
                                                            <span className="play-pause-button ri-play-fill ms-auto bg-primary-subtle rounded-circle p-2 d-flex justify-content-center align-items-center"></span>
                                                         </div>
                                                      </div>
                                                   </div>
                                                   <div className="col-2 ">
                                                      <div className="rounded-pill bg-white shadow p-2 px-3">
                                                         <div className="d-flex align-items-center gap-2">
                                                            <img src="assets/images/mp3-file-icon.svg" alt="" width-="22" height="22" className="text-primary"/>
                                                            <span className="fs-15">Chinese</span>
                                                            <span className="play-pause-button ri-play-fill ms-auto bg-primary-subtle rounded-circle p-2 d-flex justify-content-center align-items-center"></span>
                                                         </div>
                                                      </div>
                                                   </div>
                                                   <div className="col-2 ">
                                                      <div className="rounded-pill bg-white shadow p-2 px-3">
                                                         <div className="d-flex align-items-center gap-2">
                                                            <img src="assets/images/mp3-file-icon.svg" alt="" width-="22" height="22" className="text-primary"/>
                                                            <span className="fs-15">Creole</span>
                                                            <span className="play-pause-button ri-play-fill ms-auto bg-primary-subtle rounded-circle p-2 d-flex justify-content-center align-items-center"></span>
                                                         </div>
                                                      </div>
                                                   </div>
                                                   <div className="col-12">
                                                      <p className="mb-0 text-danger"><b>Language</b> - English, Spanish, Russian, Chinese, Creole</p>
                                                   </div>
                                                </div>
                                             </form>
                                          </div>
                                       </div>
                                    </div>
                                    
                                    <button type="button" name="next" className="next action-button" value="Next">Next <i className="ri-arrow-right-line ps-2"></i></button>
                                 </fieldset>
                                 <fieldset>
                                    <div className="form-card">
                                       {/* <!--filter start--> */}
                                       <div className="card-body accordion accordion-flush shadow-lg border border-info p-0 digital-card-body" id="accordionFlushExample">
                                          <div className="accordion-item ">
                                             <div className="accordion-header" id="flush-heading1">
                                                <button className="bg-light accordion-button collapsed pading-filter-heading border p-2" type="button" data-bs-toggle="collapse"
                                                   data-bs-target="#flush-collapse1" aria-expanded="false"
                                                   aria-controls="flush-collapse1">
                                                   <h5 className="mb-0">Filter</h5>
                                                </button>
                                             </div>
                                             <div id="flush-collapse1" className="accordion-collapse collapse visible show"
                                                aria-labelledby="flush-heading2" data-bs-parent="#accordionFlushExample">
                                                <div className="accordion-body digital-card-row">
                                                   <div className="row gy-2">
                                                      <div className="col-xl-2 col-sm-6 mb-1">
                                                         <label className="mb-0 " htmlFor="category">ID</label>
                                                         <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1"
                                                            placeholder="Enter ID"/>
                                                      </div>
                                                      <div className="col-xl-2 col-sm-6 mb-1">
                                                         <label className="mb-0 " htmlFor="category">First Name</label>
                                                         <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1"
                                                            placeholder="First Name"/>
                                                      </div>
                                                      <div className="col-xl-2 col-sm-6 mb-1">
                                                         <label className="mb-0 " htmlFor="category">Last Name</label>
                                                         <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1"
                                                            placeholder="Last Name"/>
                                                      </div>
                                                      <div className="col-xl-2 col-sm-6 mb-1">
                                                         <label className="mb-0 " htmlFor="category">Phone</label>
                                                         <input type="text" className="px-2 form-control form-control-sm w-100 w-100"
                                                            id="exampleFormControlInput1" placeholder="Phone Number"/>
                                                      </div>
                                                      <div className="col-xl-2 col-sm-6 mb-1 ">
                                                         <label className="mb-0 " htmlFor="category">Email</label>
                                                         <input type="text" className="px-2 form-control form-control-sm w-100 w-100"
                                                            id="exampleFormControlInput1" placeholder="Email"/>
                                                      </div>
                                                      
                                                      <div className="col-xl-auto col-sm-6">
                                                         <div className="mt-4">
                                                            <button type="submit"
                                                               className="btn btn-primary btn-sm btn-primary-new fs-13">Filter</button>&nbsp;&nbsp;
                                                            <button type="submit" className="btn btn-sm btn-sm btn-danger btn-danger-new fs-13">Reset</button>
                                                         </div>
                                                      </div>
                                                   </div>
                                                </div>
                                             </div>
                                          </div>
                                       </div>
            
                                       {/* <!--table start--> */}
                                       <div className="table-responsive mt-3">
                                          <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                                             <thead className="table-light">
                                                <tr>
                                                   <th rowspan="2"  width="3%"></th>
                                                   <th rowspan="2" className="fw-medium">ID</th>
                                                   <th rowspan="2" className="fw-medium">First Name</th>
                                                   <th rowspan="2" className="fw-medium">Last Name</th>
                                                   <th  rowspan="2" className="fw-medium">Phone Number</th>
                                                   <th  rowspan="2" className="fw-medium">Email</th>
                                                </tr>
                                             </thead>
                                             <tbody>
                                                <tr>
                                                   <th width="2%">
                                                      <input className="form-check-input" type="checkbox" id="formCheck1"/>
                                                   </th>
                                                   <td className="px-2">923456</td>
                                                   <td className="px-2">Russell</td>
                                                   <td className="px-2">Smith</td>
                                                   <td className="px-2 ">718-999-9999</td>
                                                   <td className="px-2 ">smith@gmail.com</td>
                                                </tr>
                                                <tr>
                                                   <th width="2%">
                                                      <input className="form-check-input" type="checkbox" id="formCheck1"/>
                                                   </th>
                                                   <td className="px-2">723456</td>
                                                   <td className="px-2">Michael</td>
                                                   <td className="px-2"> Brown</td>
                                                   <td className="px-2 ">523-123-9999</td>
                                                   <td className="px-2 "> Brown@gmail.com</td>
                                                </tr>
                                                <tr>
                                                   <th width="2%">
                                                      <input className="form-check-input" type="checkbox" id="formCheck1"/>
                                                   </th>
                                                   <td className="px-2">475456</td>
                                                   <td className="px-2">	Emily </td>
                                                   <td className="px-2"> Johnson</td>
                                                   <td className="px-2 ">852-963-9999</td>
                                                   <td className="px-2 "> Johnson@gmail.com</td>
                                                </tr>
                                                <tr>
                                                   <th width="2%">
                                                      <input className="form-check-input" type="checkbox" id="formCheck1"/>
                                                   </th>
                                                   <td className="px-2">526456</td>
                                                   <td className="px-2">Chris</td>
                                                   <td className="px-2">Lee</td>
                                                   <td className="px-2 ">564-741-9999</td>
                                                   <td className="px-2 "> chris@gmail.com</td>
                                                </tr>
                                                <tr>
                                                   <th width="2%">
                                                      <input className="form-check-input" type="checkbox" id="formCheck1"/>
                                                   </th>
                                                   <td className="px-2">368456</td>
                                                   <td className="px-2">Laura </td>
                                                   <td className="px-2">Martinez</td>
                                                   <td className="px-2 ">743-741-9999</td>
                                                   <td className="px-2 "> Martinez@gmail.com</td>
                                                </tr>
                                                <tr>
                                                   <th width="2%">
                                                      <input className="form-check-input" type="checkbox" id="formCheck1"/>
                                                   </th>
                                                   <td className="px-2">368456</td>
                                                   <td className="px-2">Paul  </td>
                                                   <td className="px-2">Adams</td>
                                                   <td className="px-2 ">547-741-9999</td>
                                                   <td className="px-2 "> Adams@gmail.com</td>
                                                </tr>
                                             </tbody>
                                          </table>
                                       </div>
                     
                                    </div>
                                    <button type="button" name="next" className="next action-button" value="Next">Next <i className="ri-arrow-right-line ps-2"></i></button>
                                    <button type="button" name="previous" className="previous action-button-previous" value="Previous"><i className="ri-arrow-left-line pe-2"></i> Previous</button>
                                 </fieldset>
                                 {/* <!-- fieldsets three step--> */}
                                 <fieldset>
                                    <div className="form-card">
                                       <div className="add-caregiver-step-number">
                                          <div className="row">
                                             <div className="col-7">
                                                <h4 className="fs-title mb-0 text-white">Confirm Information</h4>
                                             </div>
                                             <div className="col-5">
                                                <h2 className="steps text-white mb-0">Step 3 - 3</h2>
                                             </div>
                                          </div>
                                       </div>
                                       <h4 className="mt-2 ft-w600 heading-api-title text-dark font-20">General Information</h4>
                                       <label className="form-label mb-0 text-dark fs-16">Select Voice </label>
                                       <p>Lorem ipsum </p>
                                       <hr className="mt-0 mb-2"/>
                                       <label className="form-label mb-0 text-dark fs-16">Language
                                       </label>
                                       <p>English</p>
                                       <hr className="my-0"/>
                                       <div className="mt-2">
                                          <label className="form-label mb-0 text-dark fs-16">Message</label>
                                          <p className="mb-1 mt-2 pb-2 border-bottom"><b>Spanish :</b> La naturaleza es un regalo invaluable que debemos cuidar y proteger. Cada árbol, cada río, cada montaña tiene un papel fundamental en el equilibrio del ecosistema.</p>
                                          <p className="mb-1 pb-2"><b>English :</b> Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita beatae ut asperiores nisi saepe
                                             necessitatibus quisquam obcaecati quasi eaque sed ipsam officia quos repudiandae, blanditiis dolorem facilis?
                                             Iste, ratione laudantium. Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                                       </div>
                                                  
                     
                                       <div className="confirm-information-save mt-3 text-center">
                                          <button type="submit" className="ft-14 btn btn-success btn-success-new green-btn">Save</button>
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
        {/* <!-- end main content--> */}
        </>

    )
}