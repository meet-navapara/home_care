
import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom';
import ReactSignatureCanvas from 'react-signature-canvas';
import UseTitle from '../../../Utility/UseTitle/UseTitle';

export default function OnlineFormDataView() {

    const sigCanvas = useRef(null);
    const [imageURL, setImageURL] = useState(null);

    const clearSignature = () => {
        sigCanvas.current.clear();
        setImageURL(null);
    };

    const saveSignature = () => {
        setImageURL(sigCanvas.current.getTrimmedCanvas().toDataURL("image/png"));
    };


    return (
        <>
<UseTitle formattedTitle="View | Online Form Data Collector" />
            <div className="main-content">
                <div className="page-content">
                    <div className="mt-3">
                        <div className>
                            <div className="container">
                                <div className='flex justify-end'>
                                    <button className='border p-2 rounded btn btn-danger btn-danger-new mb-2 text-white font-medium'>
                                        <Link to="/admin/online-form-data-collector">
                                            Back to Page
                                        </Link>
                                    </button>
                                </div>
                                <div className="card card-bx mt-1 mb-3">
                                    <div className="card-header p-2 bg-success">
                                        <h4 className="title mb-0 text-white">Form Preview</h4>
                                    </div>
                                    <form className="profile-form">
                                        <div className="card-body px-3 pt-1 pb-2">
                                            <div className="row">
                                                <div className="col-12 mb-3">
                                                    <div className="compliance-content-block px-3 py-3 border">
                                                        <div className="row">
                                                            <div className="col-12 mb-1">
                                                                <label className="form-label mb-0 text-dark ft-14 ">What is full name?</label>
                                                                <input type="text" name="form-title" className="form-control form-control-sm w-100 w-100" />
                                                            </div>
                                                            <div className="col-12 mb-1">
                                                                <label className="form-label mb-0 text-dark ft-14 ">Age?</label>
                                                                <input type="text" name="form-title" className="form-control form-control-sm w-100 w-100" />
                                                            </div>
                                                            <div className="col-12 mb-1">
                                                                <label className="form-label mb-0 text-dark ft-14 ">Option 1</label>
                                                                <input type="radio" name="form-title" className="form-check" />
                                                            </div>
                                                            <div className="col-12 mb-1">
                                                                <label className="form-label mb-0 text-dark ft-14 ">Option 2</label>
                                                                <input type="checkbox" name="form-title" className="form-check" />
                                                            </div>
                                                            <div className="col-12 mb-1">
                                                                <label className="form-label mb-0 text-dark ft-14">Signature</label>
                                                                <div className="text-center">
                                                                    <ReactSignatureCanvas
                                                                        ref={sigCanvas}
                                                                        penColor="black"
                                                                        canvasProps={{
                                                                            width: 820,
                                                                            height: 200,
                                                                            className: "signature-canvas border",
                                                                        }}
                                                                    />
                                                                    <div className="clearfix mt-1 signature-text-block">
                                                                        <button
                                                                            className="btn btn-danger btn-danger-new signature-btn me-2"
                                                                            onClick={clearSignature}
                                                                        >
                                                                            Clear Signature
                                                                        </button>
                                                                        <button
                                                                            className="btn btn-primary signature-btn"
                                                                            onClick={saveSignature}
                                                                        >
                                                                            Save Signature
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="modal-footer m-0 bg-light py-2">
                                            <button type="button" className="btn btn-lg btn-danger btn-danger-new fs-14 btn-padding m-1" data-bs-dismiss="modal">
                                                Cancel</button>
                                            <button type="submit" className="btn btn-lg btn-success btn-success-new fs-14 btn-padding m-1" id="addNewFolder">Save</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}
