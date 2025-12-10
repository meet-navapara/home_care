
import React from 'react'
import CaregiverRewardSystemTopnav from './CaregiverRewardSystemTopnav'
import UseTitle from '../../../Utility/UseTitle/UseTitle'

export default function CaregiverRewardSystemSetup() {
    return (
        <>
        <UseTitle formattedTitle="Setup | Caregiver Rewards System" />
            <div className="main-content">
                <div className="page-content pb-[35px]">
                    <div className="container-fluid">
                        <div className="row mt-3">
                            <div className="col-6">
                                <h4>Upload Prizes Requested</h4>
                            </div>
                        </div>
                        <div className="row mt-2">
                            <div className="col-12">
                                <div className="card mb-3 p-3">
                                    <div className="card-body  sm-pad p-3 filter-block-list p-3">
                                        <div className="row gy-1">
                                            <div className="col-xl-3 col-sm-6 mb-1">
                                                <label className="mb-0 ft-14" htmlFor="category">Prize Name</label>
                                                <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" placeholder="Prize Name" />
                                            </div>
                                            <div className="col-xl-3 col-sm-6 mb-1">
                                                <label className="mb-0 ft-14" htmlFor="category">Points</label>
                                                <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" placeholder="Points" />
                                            </div>
                                            <div className="col-xl-4 col-sm-6 mb-1">
                                                <label className="mb-0 ft-14" htmlFor="category">Upload Image</label>
                                                <div className="file-drop-area">
                                                    <span className="choose-file-button">Choose files</span>
                                                    <span className="file-message">or drag and drop files here</span>
                                                    <input className="file-input" type="file" multiple />
                                                </div>
                                            </div>
                                            <div className="col-xl-12">
                                                <div className="mt-2">
                                                    <button type="submit" className="btn btn-primary btn-primary-new btn-sm-new btn-padding"><i className="ri-chat-upload-line" /> Upload</button>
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
}
