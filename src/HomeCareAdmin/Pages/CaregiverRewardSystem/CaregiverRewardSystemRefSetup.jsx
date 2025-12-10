
import React from 'react'
import CaregiverRewardSystemTopnav from './CaregiverRewardSystemTopnav'
import UseTitle from '../../../Utility/UseTitle/UseTitle'

export default function CaregiverRewardSystemRefSetup() {
    return (
        <>
<UseTitle formattedTitle="Referral Setup | Caregiver Rewards System" />
            <div className="main-content">
                <div className="page-content pb-[35px]">
                    <div className="container-fluid">
                        <div className="container-fluid">
                            <div className="row mt-3">
                                <div className="col-xl-10 mx-auto">
                                    <div className="card card-animate ">
                                        <div className="card-header bg-info-subtle p-3">
                                            <h4 className="mb-0 text-theme-red fs-16 fw-semibold">Referral Setup</h4>
                                        </div>
                                        <div className="card-body pb-3 pt-2 px-4">
                                            <div className="row px-4  pb-1 my-2 lign-items-center">
                                                <div className="col-4">
                                                    <label className="ft-14 form-check-label" htmlFor="flexCheckChecked">
                                                        Auto Forward Referrals
                                                    </label>
                                                </div>
                                                <div className="col-4">
                                                    <input type="email" className="form-control form-control-sm w-100 w-100 " id="exampleFormControlInput1" placeholder="Auto Forward Referrals" />
                                                </div>
                                                <div className="col-4 text-center">
                                                    <input className="pb-0 w_checkbox_20" type="checkbox" defaultValue id="flexCheckChecked" />
                                                </div>
                                            </div>
                                            <div className="row bg-light px-4  py-3 my-3 lign-items-center">
                                                <div className="col-4">
                                                    <label className="ft-14 form-check-label" htmlFor="flexCheckChecked">Log in Ticket system</label>
                                                </div>
                                                <div className="col-4">
                                                </div>
                                                <div className="col-4 text-center">
                                                    <input className="pb-0 w_checkbox_20" type="checkbox" defaultValue id="flexCheckChecked" />
                                                </div>
                                            </div>
                                            <div className="row bg-light mt-4">
                                                <div className="col-12">
                                                    <div className="text-center pt-2 pb-3">
                                                        <div className="text-center mt-2">
                                                            <button className="btn btn-success btn-success-new px-4" name="clear1" id="clear1">Save</button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



        </>
    )
};
