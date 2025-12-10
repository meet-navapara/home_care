import React from "react";
import InserviceTopNav from "../../InserviceTopNav";
import { Link } from "react-router-dom";

const AddBundle = () => {
  return (
    <div>
      <div className="main-content">
        <div className="page-content">
          <InserviceTopNav />
          <div className="container-fluid mt-3">
                <div className=" mt-sm-0 mt-3 align-items-center text-right">
                    <Link className="btn-xs btn btn-danger btn-danger-new btn-padding" 
                    to="/admin/inservice-system/bundle"><i className="ri-arrow-left-line"></i> Back to Bundle
                    </Link>
              </div>
              <div className="card mt-2">
                <div className="card-body">
                    <form action="">
                    <div className="row">
                        <div className="col-6">
                            <div className="row">
                             <div className="col-lg-6">
                                <label className="form-label mb-0 text-dark">Bundle Title<span className="text-danger">*</span></label>
                                <input name="PatientName" placeholder=""
                                className="form-control form-control-sm"/>
                            </div>
                            <div className="col-lg-6">
                                <label className="form-label mb-0 text-dark">Bundle Start/End Date<span className="text-danger">*</span></label>
                                <input name="PatientName"  placeholder=""
                                className={`form-control form-control-sm`}/>
                            </div>
                            </div>
                            <label className="form-label mb-0 text-dark mt-3">Calculated time of videos</label>
                            <div className="row">
                                <div className="col-4">
                                     <input name=""  placeholder="00" className={`form-control 
                                        form-control-sm `} disabled/>
                                </div>
                                <div className="col-auto px-0">Hours</div>
                                <div className="col-4">
                                     <input name="PatientName"  placeholder="" className={`form-control 
                                        form-control-sm`} disabled/>
                                </div>
                                <div className="col-auto px-0">Minutes</div>
                            </div>
                            <div className="row mt-4">
                                         <label className="form-label mb-0 text-dark">Hours Awarded when pushed to HHA Exchange(hh:mm)<span className="text-danger">*</span></label>
                                <div className="col-4">
                                     <select name="bundlecreditedhours"  className="form-select form-select pb-[3px] pt-[3px]">
                                        <option value={0} selected="selected">00 </option>
                                        <option value={1}>01 </option>
                                        <option value={2}>02 </option>
                                        <option value={3}>03 </option>
                                        <option value={4}>04 </option>
                                        <option value={5}>05 </option>
                                        <option value={6}>06 </option>
                                        <option value={7}>07 </option>
                                        <option value={8}>08 </option>
                                        <option value={9}>09 </option>
                                        <option value={10}>10 </option>
                                        <option value={11}>11 </option>
                                        <option value={12}>12 </option>
                                        <option value={13}>13 </option>
                                        <option value={14}>14 </option>
                                        <option value={15}>15 </option>
                                        <option value={16}>16 </option>
                                        <option value={17}>17 </option>
                                        <option value={18}>18 </option>
                                        <option value={19}>19 </option>
                                        <option value={20}>20 </option>
                                        <option value={21}>21 </option>
                                        <option value={22}>22 </option>
                                        <option value={23}>23 </option>
                                        <option value={24}>24 </option>
                                        <option value={25}>25 </option>
                                        <option value={26}>26 </option>
                                        <option value={27}>27 </option>
                                        <option value={28}>28 </option>
                                        <option value={29}>29 </option>
                                        <option value={30}>30 </option>
                                        <option value={31}>31 </option>
                                        <option value={32}>32 </option>
                                        <option value={33}>33 </option>
                                        <option value={34}>34 </option>
                                        <option value={35}>35 </option>
                                        <option value={36}>36 </option>
                                        <option value={37}>37 </option>
                                        <option value={38}>38 </option>
                                        <option value={39}>39 </option>
                                        <option value={40}>40 </option>
                                        <option value={41}>41 </option>
                                        <option value={42}>42 </option>
                                        <option value={43}>43 </option>
                                        <option value={44}>44 </option>
                                        <option value={45}>45 </option>
                                        <option value={46}>46 </option>
                                        <option value={47}>47 </option>
                                        <option value={48}>48 </option>
                                        <option value={49}>49 </option>
                                        <option value={50}>50 </option>
                                        <option value={51}>51 </option>
                                        <option value={52}>52 </option>
                                        <option value={53}>53 </option>
                                        <option value={54}>54 </option>
                                        <option value={55}>55 </option>
                                        <option value={56}>56 </option>
                                        <option value={57}>57 </option>
                                        <option value={58}>58 </option>
                                        <option value={59}>59 </option>
                                        <option value={60}>60 </option>
                                        <option value={61}>61 </option>
                                        <option value={62}>62 </option>
                                        <option value={63}>63 </option>
                                        <option value={64}>64 </option>
                                        <option value={65}>65 </option>
                                        <option value={66}>66 </option>
                                        <option value={67}>67 </option>
                                        <option value={68}>68 </option>
                                        <option value={69}>69 </option>
                                        <option value={70}>70 </option>
                                        <option value={71}>71 </option>
                                        <option value={72}>72 </option>
                                        <option value={73}>73 </option>
                                        <option value={74}>74 </option>
                                        <option value={75}>75 </option>
                                        <option value={76}>76 </option>
                                        <option value={77}>77 </option>
                                        <option value={78}>78 </option>
                                        <option value={79}>79 </option>
                                        <option value={80}>80 </option>
                                        <option value={81}>81 </option>
                                        <option value={82}>82 </option>
                                        <option value={83}>83 </option>
                                        <option value={84}>84 </option>
                                        <option value={85}>85 </option>
                                        <option value={86}>86 </option>
                                        <option value={87}>87 </option>
                                        <option value={88}>88 </option>
                                        <option value={89}>89 </option>
                                        <option value={90}>90 </option>
                                        <option value={91}>91 </option>
                                        <option value={92}>92 </option>
                                        <option value={93}>93 </option>
                                        <option value={94}>94 </option>
                                        <option value={95}>95 </option>
                                        <option value={96}>96 </option>
                                        <option value={97}>97 </option>
                                        <option value={98}>98 </option>
                                        <option value={99}>99 </option>
                                    </select>
                                </div>
                                <div className="col-auto px-0">Hours</div>
                                <div className="col-4">
                                    <select name="bundlecreditedminutes" 
                                    className="form-select form-select pb-[3px] pt-[3px]" >
                                    <option value={0} selected="selected">00 </option>
                                    <option value={1}>01 </option>
                                    <option value={2}>02 </option>
                                    <option value={3}>03 </option>
                                    <option value={4}>04 </option>
                                    <option value={5}>05 </option>
                                    <option value={6}>06 </option>
                                    <option value={7}>07 </option>
                                    <option value={8}>08 </option>
                                    <option value={9}>09 </option>
                                    <option value={10}>10 </option>
                                    <option value={11}>11 </option>
                                    <option value={12}>12 </option>
                                    <option value={13}>13 </option>
                                    <option value={14}>14 </option>
                                    <option value={15}>15 </option>
                                    <option value={16}>16 </option>
                                    <option value={17}>17 </option>
                                    <option value={18}>18 </option>
                                    <option value={19}>19 </option>
                                    <option value={20}>20 </option>
                                    <option value={21}>21 </option>
                                    <option value={22}>22 </option>
                                    <option value={23}>23 </option>
                                    <option value={24}>24 </option>
                                    <option value={25}>25 </option>
                                    <option value={26}>26 </option>
                                    <option value={27}>27 </option>
                                    <option value={28}>28 </option>
                                    <option value={29}>29 </option>
                                    <option value={30}>30 </option>
                                    <option value={31}>31 </option>
                                    <option value={32}>32 </option>
                                    <option value={33}>33 </option>
                                    <option value={34}>34 </option>
                                    <option value={35}>35 </option>
                                    <option value={36}>36 </option>
                                    <option value={37}>37 </option>
                                    <option value={38}>38 </option>
                                    <option value={39}>39 </option>
                                    <option value={40}>40 </option>
                                    <option value={41}>41 </option>
                                    <option value={42}>42 </option>
                                    <option value={43}>43 </option>
                                    <option value={44}>44 </option>
                                    <option value={45}>45 </option>
                                    <option value={46}>46 </option>
                                    <option value={47}>47 </option>
                                    <option value={48}>48 </option>
                                    <option value={49}>49 </option>
                                    <option value={50}>50 </option>
                                    <option value={51}>51 </option>
                                    <option value={52}>52 </option>
                                    <option value={53}>53 </option>
                                    <option value={54}>54 </option>
                                    <option value={55}>55 </option>
                                    <option value={56}>56 </option>
                                    <option value={57}>57 </option>
                                    <option value={58}>58 </option>
                                    <option value={59}>59 </option>
                                    </select>


                                </div>
                                <div className="col-auto px-0">Minutes</div>
                            </div>
                            <div className="row mt-4">
                                <div className="col-4">
                                     <label className="form-label mb-0 text-dark">Active Status</label>
                                     <select name="bundlecreditedminutes" 
                                        className="form-select form-select pb-[3px] pt-[3px]" >
                                    <option value={0} selected="selected">Select </option>
                                    <option value={1}>Yes </option>
                                    <option value={2}>No</option>
                                    </select>
                                </div>
                                <div className="col-4 px-0">
                                      <label className="form-label mb-0 text-dark">Discipline</label>
                                      <input name="PatientName" placeholder=""
                                className="form-control form-control-sm"/>
                                      </div>
                                <div className="col-4 self-end">
                                    <Link className="btn btn-warning btn-warning-new  text-white ft-13 btn-padding">
                                    <i className="ri-folder-fill"></i> Topic ID Setup</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 bg-light py-2">
                            <div className="col-12">
                                <label className="form-label mb-0 text-dark">Bundle Description<span className="text-danger">*</span></label>
                                <textarea rows={5}
                                className={`form-control p-2`} name="Subject"/>
                        </div>
                         <div className="col-12 mt-2">
                                <label className="form-label mb-0 text-dark">Certificate Topics<span className="text-danger">*</span></label>
                                <textarea rows={5}
                                className={`form-control p-2`} name="Subject"/>
                        </div>
                        </div>
                       
                        <div className="col-12 mt-3">
                             <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                                <thead className="table-light">
                                    <tr className="bg-green">
                                    <th width="8%">Video</th>
                                    <th className="" width="20%">Video Title</th>
                                    <th width="30%">Video Description</th>
                                    <th width="4%">Actual <br/>Time</th>
                                    <th width="4%">Accredited <br/>Time</th>
                                    <th width="2%">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                    <td><img className='w-[60px]' src='/src/assets/images/agency7.png'/></td>
                                    <td>
                                        <Link className="block btn btn-secondary btn-secondary-new btn-sm me-1 inline-block ft-13 transition-all easy-in-out duration-300 transform hover:scale-105 hover:shadow-lg"
                                            to="/admin/inservice-system/caregiver-view"><i className="ri-vidicon-line"></i> Video not used in any bundle
                                        </Link><br/>
                                       <p className="mt-2">Human Connection to Patient Care Empathy</p></td>
                                    <td>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sint dicta excepturi vel illo mollitia aut ipsa officia voluptatibus. Obcaecati voluptatum iusto explicabo doloremque? Fuga perferendis totam accusamus dolore neque perspiciatis.</td>
                                    <td>4 Mins</td>
                                    <td>4 Mins</td>
                                    <td className="text-end py-1">
                                        <Link className="btn btn-warning btn-warning-new btn-sm me-1">
                                        <i className="ri-file-add-line me-1" data-tooltip="Add"></i>Add
                                        </Link>
                                    </td>
                                    </tr>
                                                    <tr>
                                    <td><img className='w-[60px]' src='/src/assets/images/agency4.png'/></td>
                                    <td>
                                        <Link className="block btn btn-secondary btn-secondary-new btn-sm me-1 inline-block ft-13 transition-all easy-in-out duration-300 transform hover:scale-105 hover:shadow-lg"
                                            to="/admin/inservice-system/caregiver-view"><i className="ri-vidicon-line"></i> Video not used in any bundle
                                        </Link><br/>
                                       <p className="mt-2">Human Connection to Patient Care Empathy</p>
                                    </td>
                                    <td>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sint dicta excepturi vel illo mollitia aut ipsa officia voluptatibus. Obcaecati voluptatum iusto explicabo doloremque? Fuga perferendis totam accusamus dolore neque perspiciatis.</td>
                                    <td>4 Mins</td>
                                    <td>4 Mins</td>
                                    <td className="text-end py-1">
                                        <Link className="btn btn-warning btn-warning-new btn-sm me-1">
                                        <i className="ri-file-add-line me-1" data-tooltip="Add"></i>Add
                                        </Link>
                                    </td>
                                    </tr>
                                    <tr>
                                        <td><img className='w-[60px]' src='/src/assets/images/agency5.png'/></td>
                                        <td>
                                        <Link className="block btn btn-secondary btn-secondary-new btn-sm me-1 inline-block ft-13 transition-all easy-in-out duration-300 transform hover:scale-105 hover:shadow-lg"
                                            to="/admin/inservice-system/caregiver-view"><i className="ri-vidicon-line"></i> Video not used in any bundle
                                        </Link><br/>
                                       <p className="mt-2">Human Connection to Patient Care Empathy</p>
                                       </td>
                                        <td>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sint dicta excepturi vel illo mollitia aut ipsa officia voluptatibus. Obcaecati voluptatum iusto explicabo doloremque? Fuga perferendis totam accusamus dolore neque perspiciatis.</td>
                                        <td>4 Mins</td>
                                        <td>4 Mins</td>
                                        <td className="text-end py-1">
                                            <Link className="btn btn-warning btn-warning-new btn-sm me-1">
                                            <i className="ri-file-add-line me-1" data-tooltip="Add"></i>Add
                                            </Link>
                                        </td>
                                    </tr>
                                        <tr>
                                        <td><img className='w-[60px]' src='/src/assets/images/agency6.png'/></td>
                                        <td>
                                        <Link className="block btn btn-secondary btn-secondary-new btn-sm me-1 inline-block ft-13 transition-all easy-in-out duration-300 transform hover:scale-105 hover:shadow-lg"
                                            to="/admin/inservice-system/caregiver-view"><i className="ri-vidicon-line"></i> Video not used in any bundle
                                        </Link><br/>
                                            <p className="mt-2">Human Connection to Patient Care Empathy</p>
                                        </td>
                                        <td>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sint dicta excepturi vel illo mollitia aut ipsa officia voluptatibus. Obcaecati voluptatum iusto explicabo doloremque? Fuga perferendis totam accusamus dolore neque perspiciatis.</td>
                                        <td>4 Mins</td>
                                        <td>4 Mins</td>
                                        <td className="text-end py-1">
                                            <Link className="btn btn-warning btn-warning-new btn-sm me-1">
                                            <i className="ri-file-add-line me-1" data-tooltip="Add"></i>Add
                                            </Link>
                                        </td>
                                    </tr>
                                    
                                </tbody>
                            </table>
                            <div className="mt-3 text-center">
                                 <Link className="btn btn-success btn-success-new ft-13 btn-sm me-1">
                                    <i className="ri-file-add-line" data-tooltip="Add"></i> Save
                                </Link>
                            </div>
                        </div>
                         
                
                    </div>
                           </form>
                </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddBundle;
