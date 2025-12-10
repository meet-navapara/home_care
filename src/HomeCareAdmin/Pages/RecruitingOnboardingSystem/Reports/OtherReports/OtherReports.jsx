import React from "react";
import NavTop from "../../NavTop/NavTop";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";
// import OnboardingReportFilter from "../Filter/OnboardingReportFilter";
// import { DatePicker } from "antd";
// const {RangePicker} = DatePicker;


export default function OtherReports() {
    return (
        <> 
        <UseTitle formattedTitle="Other Reports | Recruiting Onboarding System" />
           <div className="main-content">
            <div className="page-content pb-[35px]">
                {/*main contanet start*/}
                <div className="container-fluid">
                <div className="card mt-3 mb-5">
                    <div className="card-body">
                    <ul className="nav nav-tabs add-agency-tab nav-justified" id="myTab" role="tablist">
                        <li className="nav-item" role="presentation">
                        <button className="nav-link active  px-0" id="home-tab" data-bs-toggle="tab" data-bs-target="#home-tab-pane" type="button" role="tab" aria-controls="home-tab-pane" aria-selected="true">Total Milestone Counts By Employee</button>
                        </li>
                        <li className="nav-item" role="presentation">
                        <button className="nav-link" id="profile-tab" data-bs-toggle="tab" data-bs-target="#profile-tab-pane" type="button" role="tab" aria-controls="profile-tab-pane" aria-selected="false">Daily Followup Activity</button>
                        </li>
                        <li className="nav-item" role="presentation">
                        <button className="nav-link" id="contact-tab" data-bs-toggle="tab" data-bs-target="#contact-tab-pane" type="button" role="tab" aria-controls="contact-tab-pane" aria-selected="false">Job Source Report</button>
                        </li>
                        <li className="nav-item" role="presentation">
                        <button className="nav-link" id="disabled-tab" data-bs-toggle="tab" data-bs-target="#disabled-tab-pane" type="button" role="tab" aria-controls="disabled-tab-pane" aria-selected="false">Date Pending Certification</button>
                        </li>
                    </ul>
                    <div className="tab-content" id="myTabContent">
                        <div className="tab-pane fade show active" id="home-tab-pane" role="tabpanel" aria-labelledby="home-tab" tabIndex={0}>
                        {/* <OnboardingReportFilter /> */}
                        {/*row end*/}
                        <div className="table-responsive mt-4">
                            <table className="table table-striped table-bordered table-responsive-sm table-sm main-table mb-0">
                            <thead className="table-light">
                                <tr className="text-dark">
                                <th width="20%" scope="col">Recruiter</th>
                                <th className="text-center" scope="col">Lead</th>
                                <th className="text-center" scope="col">New</th>
                                <th className="text-center" width="15%" scope="col">Apply/Pending Docs</th>
                                <th className="text-center" scope="col">Hired</th>
                                <th className="text-center" width="20%" scope="col">Grand Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                <td className="bg-table-light">---NA---</td>
                                <td />
                                <td />
                                <td />
                                <td className="text-center">1</td>
                                <td className="text-center"><strong>66</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">James</td>
                                <td />
                                <td className="text-center">7</td>
                                <td className="text-center">131</td>
                                <td className="text-center">21</td>
                                <td className="text-center"><strong>10266</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">John</td>
                                <td className="text-center">4</td>
                                <td className="text-center">58</td>
                                <td className="text-center">47</td>
                                <td className="text-center">368</td>
                                <td className="text-center"><strong>11636</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">Robert Pena</td>
                                <td className="text-center">4</td>
                                <td />
                                <td />
                                <td className="text-center">7</td>
                                <td className="text-center"><strong>1341</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">Michael White</td>
                                <td className="text-center">1</td>
                                <td className="text-center">10</td>
                                <td className="text-center">1</td>
                                <td className="text-center">13</td>
                                <td className="text-center"><strong>990</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">William John</td>
                                <td className="text-center">1</td>
                                <td />
                                <td />
                                <td />
                                <td className="text-center"><strong>21</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">Mary Bernard</td>
                                <td className="text-center">1</td>
                                <td />
                                <td />
                                <td />
                                <td className="text-center"><strong>21</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">Jennifer Lopaze</td>
                                <td />
                                <td className="text-center">5</td>
                                <td className="text-center">5</td>
                                <td className="text-center">3</td>
                                <td className="text-center"><strong>575</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">Linda Pace</td>
                                <td className="text-center">4</td>
                                <td className="text-center">4</td>
                                <td className="text-center">4</td>
                                <td className="text-center">4</td>
                                <td className="text-center"><strong>16</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">Patricia Max</td>
                                <td className="text-center">12</td>
                                <td className="text-center">33</td>
                                <td />
                                <td />
                                <td className="text-center"><strong>45</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">Roger White</td>
                                <td />
                                <td className="text-center">64</td>
                                <td className="text-center">7</td>
                                <td className="text-center">83</td>
                                <td className="text-center"><strong>238</strong></td>
                                </tr>
                            </tbody>{/* end tbody */}
                            <tfoot>
                                <tr>
                                <td><strong>Grand Total</strong></td>
                                <td />
                                <td className="text-center"><strong>18</strong></td>
                                <td className="text-center"><strong>397</strong></td>
                                <td className="text-center"><strong>151</strong></td>
                                <td className="text-center"><strong>39182</strong></td>
                                </tr>
                            </tfoot>
                            </table>
                        </div>
                        </div>
                        {/*second start*/}
                        <div className="tab-pane fade" id="profile-tab-pane" role="tabpanel" aria-labelledby="profile-tab" tabIndex={0}>
                        {/* <OnboardingReportFilter /> */}
                        {/*row end*/}
                        <div className="table-responsive mt-4">
                            <table className="table table-striped table-bordered table-responsive-sm table-sm main-table mb-0">
                            <thead className="table-light">
                                <tr className="text-dark">
                                <th scope="col">Recruiter</th>
                                <th scope="col">Lead</th>
                                <th scope="col">New</th>
                                <th scope="col">Unqualified Lead</th>
                                <th scope="col">Apply/Pending Docs</th>
                                <th scope="col">Pending HR Approval</th>
                                <th scope="col">Pending Orientation</th>
                                <th scope="col">Pending Full Orientation</th>
                                <th scope="col">Pending Certification</th>
                                <th scope="col">Pending Skills</th>
                                <th scope="col">Hired</th>
                                <th scope="col">Rejected</th>
                                <th scope="col">Suspended</th>
                                <th scope="col">Activity Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                <td className="bg-table-light">---NA---</td>
                                <td />
                                <td />
                                <td />
                                <td>1</td>
                                <td>12</td>
                                <td />
                                <td />
                                <td />
                                <td>3</td>
                                <td />
                                <td>2</td>
                                <td>42</td>
                                <td><strong>66</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">James</td>
                                <td />
                                <td>7</td>
                                <td>131</td>
                                <td>21</td>
                                <td>194</td>
                                <td>4</td>
                                <td>33</td>
                                <td>2</td>
                                <td>52</td>
                                <td>72</td>
                                <td>2858</td>
                                <td>7168</td>
                                <td><strong>10266</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">John</td>
                                <td>4</td>
                                <td>58</td>
                                <td>47</td>
                                <td>368</td>
                                <td>1</td>
                                <td>46</td>
                                <td>7</td>
                                <td>503</td>
                                <td>55</td>
                                <td>3296</td>
                                <td>6740</td>
                                <td>511</td>
                                <td><strong>11636</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">Robert Pena</td>
                                <td>4</td>
                                <td />
                                <td />
                                <td>7</td>
                                <td />
                                <td />
                                <td />
                                <td>1</td>
                                <td>2</td>
                                <td>196</td>
                                <td>1008</td>
                                <td>45</td>
                                <td><strong>1341</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">Michael White</td>
                                <td>1</td>
                                <td>10</td>
                                <td>1</td>
                                <td>13</td>
                                <td />
                                <td>4</td>
                                <td />
                                <td>62</td>
                                <td>1</td>
                                <td>199</td>
                                <td>760</td>
                                <td>21</td>
                                <td><strong>990</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">William John</td>
                                <td>1</td>
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td>2</td>
                                <td>19</td>
                                <td />
                                <td><strong>21</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">Mary Bernard</td>
                                <td>1</td>
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td>2</td>
                                <td>19</td>
                                <td />
                                <td><strong>21</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">Jennifer Lopaze</td>
                                <td />
                                <td>5</td>
                                <td>5</td>
                                <td>3</td>
                                <td />
                                <td>3</td>
                                <td />
                                <td />
                                <td />
                                <td>2</td>
                                <td>77</td>
                                <td>747</td>
                                <td><strong>575</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">Linda Pace</td>
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td>7</td>
                                <td>9</td>
                                <td />
                                <td><strong>16</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">Patricia Max</td>
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td />
                                <td>7</td>
                                <td>9</td>
                                <td />
                                <td><strong>16</strong></td>
                                </tr>
                                <tr>
                                <td className="bg-table-light">Roger White</td>
                                <td />
                                <td>64</td>
                                <td>7</td>
                                <td>83</td>
                                <td />
                                <td />
                                <td>4</td>
                                <td />
                                <td>116</td>
                                <td>7</td>
                                <td>347</td>
                                <td>1029</td>
                                <td><strong>1738</strong></td>
                                </tr>
                                <tr>
                                <td><strong>Grand Total</strong></td>
                                <td />
                                <td><strong>18</strong></td>
                                <td><strong>397</strong></td>
                                <td><strong>151</strong></td>
                                <td><strong>846</strong></td>
                                <td><strong>10</strong></td>
                                <td><strong>130</strong></td>
                                <td><strong>9</strong></td>
                                <td><strong>884</strong></td>
                                <td><strong>229</strong></td>
                                <td><strong>9960</strong></td>
                                <td><strong>25218</strong></td>
                                <td><strong>39182</strong></td>
                                </tr>
                            </tbody>
                            {/* end tbody */}
                            </table>
                        </div>
                        </div>
                        {/*third start*/}
                        <div className="tab-pane fade" id="contact-tab-pane" role="tabpanel" aria-labelledby="contact-tab" tabIndex={0}>
                        <div className="card-body  mt-3 accordion accordion-flush sm-pad p-0 filter-block-list" id="accordionFlushExample">
                            <div className="accordion-item ">
                            <div className="accordion-header" id="flush-heading1">
                                <button className="accordion-button collapsed pading-filter-heading border p-2" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapse1" aria-expanded="false" aria-controls="flush-collapse1">
                                <h5 className="mb-0">Filter</h5>
                                </button>
                            </div>
                            <div id="flush-collapse1" className="accordion-collapse visible collapse" aria-labelledby="flush-heading2" data-bs-parent="#accordionFlushExample">
                                <div className="accordion-body bg-light p-2">
                                <div className="row gy-1 align-items-center">
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Stage</label>
                                    <select className="form-select form-select-sm" aria-label="Default select example">
                                        <option>Select</option>
                                        <option>Stage 1</option>
                                        <option>Stage 2</option>
                                    </select>
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Milestone Date</label>
                                    {/* <input className="form-control form-control-sm w-100 w-100 input-daterange-datepicker" type="text" name="daterange" defaultValue="01/01/2024 - 03/15/2024" /> */}
                                    {/* <RangePicker  className="!text-sm !py-[3px] px-[5px]  rounded-[4px]" placeholder={['02/13/2025', '02/13/2025']}></RangePicker> */}
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Recruiter</label>
                                    <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Field Recruiter</label>
                                    <select className="form-select form-select-sm" aria-label="Default select example">
                                        <option>Select</option>
                                        <option>Recruiter 1</option>
                                        <option>Recruiter 2</option>
                                        <option>Recruiter 3</option>
                                    </select>
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Candidate Type</label>
                                    <select className="form-select form-select-sm" aria-label="Default select example">
                                        <option>Select</option>
                                        <option>All</option>
                                    </select>
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Company</label>
                                    <select className="form-select form-select-sm" aria-label="Default select example">
                                        <option>Select</option>
                                        <option>All</option>
                                        <option>Company 1</option>
                                        <option>Company 2</option>
                                    </select>
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Onboarder</label>
                                    <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Location</label>
                                    <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Job Source</label>
                                    <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">HHA School</label>
                                    <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Report Type</label>
                                    <select className="form-select form-select-sm" aria-label="Default select example">
                                        <option>Select</option>
                                        <option>Daily</option>
                                        <option>Month</option>
                                    </select>
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Language</label>
                                    <select className="form-select form-select-sm" aria-label="Default select example">
                                        <option>Select</option>
                                        <option>English</option>
                                        <option>Spanish</option>	
                                        <option>Italian</option>
                                    </select>
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Zip</label>
                                    <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                                    </div>
                                    <div className="col-xl-auto col-sm-6">
                                    <div className="pt-18">
                                        <button type="submit" className="btn btn-primary btn-primary-new btn-sm fs-13 me-1">Filter</button>
                                        <button type="submit" className="btn btn-sm fs-13 btn-danger btn-danger-new">Reset</button>
                                    </div>
                                    </div>
                                </div>
                                </div>
                            </div>
                            </div>
                        </div>
                        <div className="row  gy-1 align-items-center mt-2">
                            <div className="col-auto ms-auto">
                            <button className="btn btn-primary btn-primary-new shadow merge_ticket btn-padding"><i className="bx bx-export me-1" />Export</button>
                            </div>
                        </div>
                        {/*row end*/}
                        <div className="table-responsive mt-2">
                            <table className="table table-striped table-bordered table-responsive-sm table-sm main-table mb-0">
                            <thead className="table-light">
                                <tr className="text-dark">
                                <th>Date</th>
                                <th>--NA--</th>
                                <th>All Care Direct</th>
                                <th>All Start Academy of NY. INC</th>
                                <th>Arista</th>
                                <th>Bronx Walk In</th>
                                <th>Brooklyn Walk In</th>
                                <th>Care.com</th>
                                <th>Caribbean Newspaper</th>
                                <th>Castle Rock HC</th>
                                <th>CDPAP</th>
                                <th>Edison PA Transition</th>
                                <th>F.R Marlene Swinton</th>
                                <th>F.R name</th>
                                <th>F.R name</th>
                                <th>F.R name</th>
                                <th>Facebook Jobs</th>
                                <th>Fedcap</th>
                                <th>Fedcap Plus Lily</th>
                                <th>Field Recruiting Van</th>
                                <th>Friend</th>
                                <th>General Aide Bonus Program</th>
                                <th>Glassdoor</th>
                                <th>Google</th>
                                <th>Grace School of Allied Health and Professional Advancement</th>
                                <th>Hand In Hand Care</th>
                                <th>Indeed</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                <td>10/10/24 - 10AM</td>
                                <td>2</td>
                                <td />
                                <td />
                                <td>1</td>
                                <td>12</td>
                                <td />
                                <td />
                                <td />
                                <td>3</td>
                                <td />
                                <td>2</td>
                                <td>42</td>
                                <td>12</td>
                                <td />
                                <td>3</td>
                                <td />
                                <td>2</td>
                                <td>42</td>
                                <td>10</td>
                                <td />
                                <td>3</td>
                                <td />
                                <td>2</td>
                                <td>42</td>
                                <td>42</td>
                                <td><strong>66</strong></td>
                                </tr>
                                <tr>
                                <td><strong>Grand Total</strong></td>
                                <td>2</td>
                                <td />
                                <td />
                                <td><strong>1</strong></td>
                                <td><strong>12</strong></td>
                                <td />
                                <td />
                                <td />
                                <td><strong>3</strong></td>
                                <td />
                                <td><strong>2</strong></td>
                                <td><strong>42</strong></td>
                                <td><strong>12</strong></td>
                                <td />
                                <td><strong>3</strong></td>
                                <td />
                                <td><strong>2</strong></td>
                                <td><strong>42</strong></td>
                                <td><strong>10</strong></td>
                                <td />
                                <td><strong>3</strong></td>
                                <td />
                                <td><strong>2</strong></td>
                                <td><strong>42</strong></td>
                                <td><strong>42</strong></td>
                                <td><strong>66</strong></td>
                                </tr>
                            </tbody>
                            {/* end tbody */}
                            </table>
                        </div>
                        </div>
                        {/*fourth start*/}
                        <div className="tab-pane fade" id="disabled-tab-pane" role="tabpanel" aria-labelledby="disabled-tab" tabIndex={0}>
                        <div className="card-body mt-3 accordion accordion-flush sm-pad p-0 filter-block-list" id="accordionFlushExample">
                            <div className="accordion-item ">
                            <div className="accordion-header" id="flush-heading1">
                                <button className="accordion-button collapsed pading-filter-heading border p-2" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapse1" aria-expanded="false" aria-controls="flush-collapse1">
                                <h5 className="mb-0">Filter</h5>
                                </button>
                            </div>
                            <div id="flush-collapse1" className="accordion-collapse visible collapse" aria-labelledby="flush-heading2" data-bs-parent="#accordionFlushExample">
                                <div className="accordion-body bg-light p-2">
                                <div className="row gy-1 align-items-center">
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Milestone Date</label>
                                    {/* <input className="form-control form-control-sm w-100 w-100 input-daterange-datepicker" type="text" name="daterange" defaultValue="01/01/2024 - 03/15/2024" /> */}
                                    {/* <RangePicker  className="!text-sm !py-[3px] px-[5px]  rounded-[4px]" placeholder={['02/13/2025', '02/13/2025']}></RangePicker> */}
                                    
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Location</label>
                                    <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Job Source</label>
                                    <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Candidate Type</label>
                                    <select className="form-select form-select-sm" aria-label="Default select example">
                                        <option>Select</option>
                                        <option>All</option>
                                    </select>
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Company</label>
                                    <select className="form-select form-select-sm" aria-label="Default select example">
                                        <option>Select</option>
                                        <option>All</option>
                                        <option>Company 1</option>
                                        <option>Company 2</option>
                                    </select>
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Report Type</label>
                                    <select className="form-select form-select-sm" aria-label="Default select example">
                                        <option>Select</option>
                                        <option>Daily</option>
                                        <option>Month</option>
                                    </select>
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Language</label>
                                    <select className="form-select form-select-sm" aria-label="Default select example">
                                        <option>Select</option>
                                        <option>English</option>
                                        <option>Spanish</option>	
                                        <option>Italian</option>
                                    </select>
                                    </div>
                                    <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Zip</label>
                                    <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                                    </div>
                                    <div className="col-xl-auto col-sm-6">
                                    <div className="pt-18">
                                        <button type="submit" className="btn btn-primary btn-primary-new btn-sm fs-13 me-1">Filter</button>
                                        <button type="submit" className="btn btn-sm fs-13 btn-danger btn-danger-new">Reset</button>
                                    </div>
                                    </div>
                                </div>
                                </div>
                            </div>
                            </div>
                        </div>
                        <div className="row mt-2 gy-1 align-items-center mt-2">
                            <div className="col-auto ms-auto">
                            <button className="btn btn-primary btn-primary-new shadow merge_ticket btn-padding"><i className="bx bx-export me-1" />Export</button>
                            </div>
                        </div>
                        {/*row end*/}
                        <div className="table-responsive mt-2">
                            <table className="table table-striped table-bordered table-responsive-sm table-sm main-table mb-0">
                            <thead className="table-light">
                                <tr className="bg-green">
                                <th>Date Pending Certification</th>
                                <th>NA</th>
                                <th>Bronx</th>
                                <th>Brooklyn</th>
                                <th>Manhattan</th>
                                <th>Nassau County</th>
                                <th>New Jearsy</th>
                                <th>Westchester County</th>
                                <th>Queens</th>
                                <th>Putnam County</th>
                                <th>Rockaway</th>
                                <th>Rockland County</th>
                                <th>Staten Island</th>
                                <th>Suffolk County</th>
                                <th>Westcher County</th>
                                <th>Grand Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                <td>Monday 12/10/24</td>
                                <td>2</td>
                                <td />
                                <td />
                                <td>1</td>
                                <td>12</td>
                                <td />
                                <td />
                                <td />
                                <td>3</td>
                                <td />
                                <td>2</td>
                                <td>42</td>
                                <td>12</td>
                                <td />
                                <td>3</td>
                                </tr>
                                <tr>
                                <td>Monday 12/10/24</td>
                                <td>2</td>
                                <td />
                                <td />
                                <td>1</td>
                                <td>12</td>
                                <td />
                                <td />
                                <td />
                                <td>3</td>
                                <td />
                                <td>2</td>
                                <td>42</td>
                                <td>12</td>
                                <td />
                                <td>3</td>
                                </tr>
                                <tr className="bg-light-subtle">
                                <td><strong>Grand Total</strong></td>
                                <td><strong>4</strong></td>
                                <td><strong /></td>
                                <td><strong /></td>
                                <td><strong>2</strong></td>
                                <td><strong>24</strong></td>
                                <td><strong /></td>
                                <td><strong /></td>
                                <td><strong /></td>
                                <td><strong>6</strong></td>
                                <td><strong /></td>
                                <td><strong>4</strong></td>
                                <td><strong>84</strong></td>
                                <td><strong>24</strong></td>
                                <td><strong /></td>
                                <td><strong>6</strong></td>
                                </tr>
                            </tbody>
                            </table>
                        </div>
                        </div>
                        {/*fourth end*/}
                    </div>
                    </div>
                </div>
                {/* container-fluid */}
                </div>
                
            </div>
            {/* End Page-content */}
            </div>
 
        </>
    )
}