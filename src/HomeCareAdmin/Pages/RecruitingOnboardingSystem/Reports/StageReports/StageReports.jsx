import React from "react";
import NavTop from "../../NavTop/NavTop";
import OnboardingReportFilter from "../Filter/OnboardingReportFilter";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";
// import { DatePicker } from "antd";
// const {RangePicker} = DatePicker;






export default function StageReports() {
    return (
        <>
        <UseTitle formattedTitle="Stage Reports | Recruiting Onboarding System" />  
            <div className="main-content">
                <div className="page-content pb-[35px]">
                    {/*main contanet start*/}
                    <div className="container-fluid">
                    <div className="card mt-3 mb-5">
                        <div className="card-body p-3">
                        <ul className="nav nav-tabs add-agency-tab nav-justified" id="myTab" role="tablist">
                            <li className="nav-item" role="presentation">
                            <button className="nav-link active" id="home-tab" data-bs-toggle="tab" data-bs-target="#home-tab-pane" type="button" role="tab" aria-controls="home-tab-pane" aria-selected="true"> Stage Location Report</button>
                            </li>
                            <li className="nav-item" role="presentation">
                            <button className="nav-link" id="profile-tab" data-bs-toggle="tab" data-bs-target="#profile-tab-pane" type="button" role="tab" aria-controls="profile-tab-pane" aria-selected="false">Stage Milestone</button>
                            </li>
                            <li className="nav-item" role="presentation">
                            <button className="nav-link" id="contact-tab" data-bs-toggle="tab" data-bs-target="#contact-tab-pane" type="button" role="tab" aria-controls="contact-tab-pane" aria-selected="false">Stage Status by Employee</button>
                            </li>
                            <li className="nav-item" role="presentation">
                            <button className="nav-link" id="disabled-tab" data-bs-toggle="tab" data-bs-target="#disabled-tab-pane" type="button" role="tab" aria-controls="disabled-tab-pane" aria-selected="false"> Stage Status History</button>
                            </li>
                        </ul>
                        <div className="tab-content" id="myTabContent">
                            <div className="tab-pane fade show active" id="home-tab-pane" role="tabpanel" aria-labelledby="home-tab" tabIndex={0}>
                            <OnboardingReportFilter />
                            <div className="table-responsive mt-4">
                                <table className="table table-striped table-bordered table-responsive-sm table-sm main-table mb-0">
                                <thead className="bg-light">
                                    <tr className="text-dark">
                                    <th scope="col">Location</th>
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
                                    <th scope="col">Grand Total</th>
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
                                    <td className="bg-table-light">Bronx</td>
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
                                    <td className="bg-table-light">Brooklyn</td>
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
                                    <td className="bg-table-light">Manhattan</td>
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
                                    <td className="bg-table-light">Nassau County</td>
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
                                    <td className="bg-table-light">New Jearsy</td>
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
                                    <td className="bg-table-light">Westchester County</td>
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
                                    <td className="bg-table-light">Queens</td>
                                    <td>1</td>
                                    <td>2</td>
                                    <td />
                                    <td>45</td>
                                    <td />
                                    <td>5</td>
                                    <td>5244</td>
                                    <td />
                                    <td>6635</td>
                                    <td>2</td>
                                    <td>19</td>
                                    <td />
                                    <td><strong>12534</strong></td>
                                    </tr>
                                    <tr>
                                    <td className="bg-table-light">Putnam County</td>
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
                                    <td className="bg-table-light">Rockaway</td>
                                    <td />
                                    <td />
                                    <td />
                                    <td />
                                    <td />
                                    <td />
                                    <td />
                                    <td />
                                    <td />
                                    <td>2</td>
                                    <td />
                                    <td>3</td>
                                    <td><strong>5</strong></td>
                                    </tr>
                                    <tr>
                                    <td className="bg-table-light">Rockland County</td>
                                    <td />
                                    <td>9</td>
                                    <td>6</td>
                                    <td>16</td>
                                    <td />
                                    <td />
                                    <td />
                                    <td>24</td>
                                    <td>132</td>
                                    <td>375</td>
                                    <td>652</td>
                                    <td>18</td>
                                    <td><strong>798</strong></td>
                                    </tr>
                                    <tr>
                                    <td className="bg-table-light">Staten Island</td>
                                    <td>1</td>
                                    <td />
                                    <td />
                                    <td>2</td>
                                    <td />
                                    <td>10</td>
                                    <td />
                                    <td>30</td>
                                    <td />
                                    <td>2</td>
                                    <td>19</td>
                                    <td />
                                    <td><strong>122</strong></td>
                                    </tr>
                                    <tr>
                                    <td className="bg-table-light">Suffolk County</td>
                                    <td>1</td>
                                    <td>11</td>
                                    <td>2</td>
                                    <td>11</td>
                                    <td />
                                    <td />
                                    <td>2</td>
                                    <td>117</td>
                                    <td />
                                    <td>2</td>
                                    <td>213</td>
                                    <td />
                                    <td><strong>365</strong></td>
                                    </tr>
                                    <tr>
                                    <td className="bg-table-light">Westcher County</td>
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
                            {/*second tab start*/}
                            <div className="tab-pane fade" id="profile-tab-pane" role="tabpanel" aria-labelledby="profile-tab" tabIndex={0}>
                            <OnboardingReportFilter />
                            <div className="table-responsive mt-4">
                                <table className="table table-striped table-bordered table-responsive-sm table-sm main-table    mb-0">
                                <thead className="table-light">
                                    <tr className="text-dark">
                                    <th>Recruiter</th>
                                    <th>Lead</th>
                                    <th>New</th>
                                    <th>Unqualified Lead</th>
                                    <th>Apply/Pending Docs</th>
                                    <th>Pending HR Approval</th>
                                    <th>Pending Orientation</th>
                                    <th>Pending Full Orientation</th>
                                    <th>Pending Certification</th>
                                    <th>Pending Skills</th>
                                    <th>Hired</th>
                                    <th>Rejected</th>
                                    <th>Suspended</th>
                                    <th>Grand Total</th>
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
                            {/*third tab start*/}
                            <div className="tab-pane fade" id="contact-tab-pane" role="tabpanel" aria-labelledby="contact-tab" tabIndex={0}>
                            <OnboardingReportFilter />
                            <div className="table-responsive mt-4">
                                <table className="table table-striped table-bordered table-responsive-sm table-sm main-table mb-0">
                                <thead className="table-light">
                                    <tr className="text-dark">
                                    <th scope="col">Onboarder</th>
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
                                    <th scope="col">Grand Total</th>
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
                                    <td className="bg-table-light">James Smith</td>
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
                                    <td className="bg-table-light">John Johnson</td>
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
                                    <td className="bg-table-light">Robert Brown</td>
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
                                    <td className="bg-table-light">Michael Davis</td>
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
                                    <td className="bg-table-light">William Miller</td>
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
                                    <td className="bg-table-light">Mary Wilson</td>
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
                                    <td className="bg-table-light">Jennifer Taylor</td>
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
                                    <td className="bg-table-light">Linda Anderson</td>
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
                                    <td className="bg-table-light">Patricia Thomas</td>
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
                                    <td className="bg-table-light">George Washington</td>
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
                            {/*fourth tab start*/}
                            <div className="tab-pane fade" id="disabled-tab-pane" role="tabpanel" aria-labelledby="disabled-tab" tabIndex={0}>
                            <OnboardingReportFilter />
                            <div className="table-responsive mt-4">
                                <table className="table table-striped table-bordered table-responsive-sm table-sm main-table mb-0">
                                <thead className="table-light">
                                    <tr className="text-dark">
                                    <th scope="col">Onboarder</th>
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
                                    <th scope="col">Grand Total</th>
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
                                    <td className="bg-table-light">James Smith</td>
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
                                    <td className="bg-table-light">John Johnson</td>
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
                                    <td className="bg-table-light">Robert Brown</td>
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
                                    <td className="bg-table-light">Michael Davis</td>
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
                                    <td className="bg-table-light">William Miller</td>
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
                                    <td className="bg-table-light">Mary Wilson</td>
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
                                    <td className="bg-table-light">Jennifer Taylor</td>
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
                                    <td className="bg-table-light">Linda Anderson</td>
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
                                    <td className="bg-table-light">Patricia Thomas</td>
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
                                    <td className="bg-table-light">George Washington</td>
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
                            {/*fourth tab end*/}
                        </div>
                        </div>
                    </div>
                    {/* container-fluid */}
                    </div>
                    
                </div>
                {/* End Page-content */}
                </div>

                

        </>
    );
}