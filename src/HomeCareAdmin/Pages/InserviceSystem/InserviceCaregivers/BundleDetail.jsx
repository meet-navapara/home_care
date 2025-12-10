import React from 'react'
import { Link } from 'react-router-dom';

const BundleDetail = () => {
  return (
    <>
      <div className="card">
        <div className="card-header bg-info-subtle p-2 px-3">
          <div className="col-12">
            <h2 className="fs-18 mb-0 fw-medium">Bundle Detail</h2>
          </div>
        </div>
        <div className="card-body ticket-view-text p-3 pt-1">
            <div className="table-responsive">
                <table className="table table-bordered table-responsive-sm table-sm mb-0 main-table">
                <thead>
                    <tr className="bg-[#f3f6f9]">
                    <th className='py-2'>S. No</th>
                    <th className='py-2'>Bundle</th>
                    <th className='py-2'>Start</th>
                    <th className='py-2'>Complete</th>
                    <th className='py-2'>Status	</th>
                    <th className='py-2'>Score</th>
                    <th className='py-2'>Pushed Date</th>
                     <th className='w-120 py-2'>Action</th>
                    </tr>
                   
                </thead>
                <tbody>
                    <tr className='bg-[#fbfbfb]'>
                    <td className='bg-[#fbfbfb]'>1</td>
                    <td className='bg-[#fbfbfb]'>Q1 - 2024 Inservice Bundle</td>
                    <td className='bg-[#fbfbfb]'>02/06/2024 09: 34 :33 PM</td>
                    <td className='bg-[#fbfbfb]'>02/17/2024 03: 17 :12 PM</td>
                    <td className="text-center p-0 bg-[#fbfbfb]">
                        <span className="badge border border-info text-info px-1 me-2 mb-1 fw-normal ft-12">Completed</span>
                    </td>
                    <td className='bg-[#fbfbfb]'>90%</td>
                     <td className="text-end pe-3 bg-[#fbfbfb]">02/18/2024 11: 55 :05 AM</td>
                    <td className='text-end py-1 bg-[#fbfbfb]'>
                        <Link className="btn btn-info btn-info-new btn-sm me-1"
                        to="">
                        <i className="ri-printer-line" data-tooltip="View"></i></Link>
                        <Link className="btn btn-info btn-success-new btn-sm me-1"
                        to="">
                        <i className="ri-mail-line" data-tooltip="View"></i></Link>
                       <div className='flex mt-2'>
                            <span className="badge border border-dark text-dark px-1 me-2 mb-1 fw-normal ft-12">Push</span>
                            <span className="badge border border-success text-success px-1 mb-1 fw-normal ft-12">Successfull</span>
                        </div>    
                    </td>
                    </tr>
                    <tr className='bg-[#fbfbfb]'>
                        <td className='border-r-0 bg-[#fbfbfb]'></td>
                        <td  className='border-r-0 p-0 bg-[#fbfbfb]' colSpan={6}>
                            <table className=' bg-[#fbfbfb] table table-bordered table-responsive-sm table-sm mb-0'>
                                <tbody>
                                     <tr>
                                    <td className='bg-[#fbfbfb]'>Q1 - 2024 Inservice Bundle</td>
                                    <td className='bg-[#fbfbfb]'>02/06/2024 09: 34 :33 PM</td>
                                    <td className='bg-[#fbfbfb]'>02/17/2024 03: 17 :12 PM</td>
                                    <td className="text-center p-0">
                                        <span className="badge border border-info text-info px-1 me-2 mb-1 fw-normal ft-12">Completed</span>
                                    </td>
                                    <td>90%</td>
                                    <td className="text-end pe-3">02/18/2024 11: 55 :05 AM</td>
                                    </tr>
                                      <tr>
                                    <td>Q1 - 2024 Inservice Bundle</td>
                                    <td>02/06/2024 09: 34 :33 PM</td>
                                    <td>02/17/2024 03: 17 :12 PM</td>
                                    <td className="text-center p-0">
                                        <span className="badge border border-info text-info px-1 me-2 mb-1 fw-normal ft-12">Completed</span>
                                    </td>
                                    <td>90%</td>
                                    <td className="text-end pe-3">02/18/2024 11: 55 :05 AM</td>
                                    </tr>
                                </tbody>

                            </table>
                        </td>
                        <td></td>
                    </tr>
                    <tr>
                    <td className='bg-[#fff]'>2</td>
                    <td>Q1 - 2024 Inservice Bundle</td>
                    <td>02/06/2024 09: 34 :33 PM</td>
                    <td>02/17/2024 03: 17 :12 PM</td>
                    <td className="text-center p-0">
                        <span className="badge border border-info text-info px-1 me-2 mb-1 fw-normal ft-12">Completed</span>
                    </td>
                    <td>90%</td>
                     <td className="text-end pe-3">02/18/2024 11: 55 :05 AM</td>
                    <td className='text-end py-1'>
                        <Link className="btn btn-info btn-info-new btn-sm me-1"
                        to="">
                        <i className="ri-printer-line" data-tooltip="View"></i></Link>
                        <Link className="btn btn-info btn-success-new btn-sm me-1"
                        to="">
                        <i className="ri-mail-line" data-tooltip="View"></i></Link>
                        <div className='flex mt-2'>
                            <span className="badge border border-dark text-dark px-1 me-2 mb-1 fw-normal ft-12">Push</span>
                            <span className="badge border border-success text-success px-1 mb-1 fw-normal ft-12">Successfull</span>
                        </div>
                    </td>
                    </tr>
                    <tr>
                        <td></td>
                        <td className='border-0 p-0' colSpan={6}>
                            <table className='table table-bordered table-responsive-sm table-sm mb-0 '>
                                <tbody>
                                     <tr>
                                    <td>Q1 - 2024 Inservice Bundle</td>
                                    <td>02/06/2024 09: 34 :33 PM</td>
                                    <td>02/17/2024 03: 17 :12 PM</td>
                                    <td className="text-center p-0">
                                        <span className="badge border border-info text-info px-1 me-2 mb-1 fw-normal ft-12">Completed</span>
                                    </td>
                                    <td>90%</td>
                                    <td className="text-end pe-3">02/18/2024 11: 55 :05 AM</td>
                                    </tr>
                                      <tr>
                                    <td>Q1 - 2024 Inservice Bundle</td>
                                    <td>02/06/2024 09: 34 :33 PM</td>
                                    <td>02/17/2024 03: 17 :12 PM</td>
                                    <td className="text-center p-0">
                                        <span className="badge border border-info text-info px-1 me-2 mb-1 fw-normal ft-12">Completed</span>
                                    </td>
                                    <td>90%</td>
                                    <td className="text-end pe-3">02/18/2024 11: 55 :05 AM</td>
                                    </tr>
                                </tbody>

                            </table>
                        </td>
                        <td></td>
                    </tr>
                    <tr className='bg-[#fbfbfb]'>
                    <td>3</td>
                    <td>Q1 - 2024 Inservice Bundle</td>
                    <td>02/06/2024 09: 34 :33 PM</td>
                    <td>02/17/2024 03: 17 :12 PM</td>
                    <td className="text-center p-0">
                        <span className="badge border border-info text-info px-1 me-2 mb-1 fw-normal ft-12">Completed</span>
                    </td>
                    <td>90%</td>
                     <td className="text-end pe-3">02/18/2024 11: 55 :05 AM</td>
                    <td className='text-end py-1'>
                        <Link className="btn btn-info btn-info-new btn-sm me-1"
                        to="">
                        <i className="ri-printer-line" data-tooltip="View"></i></Link>
                        <Link className="btn btn-info btn-success-new btn-sm me-1"
                        to="">
                        <i className="ri-mail-line" data-tooltip="View"></i></Link>
                        <div className='flex mt-2'>
                            <span className="badge border border-dark text-dark px-1 me-2 mb-1 fw-normal ft-12">Push</span>
                            <span className="badge border border-success text-success px-1 mb-1 fw-normal ft-12">Successfull</span>
                        </div>
                    </td>
                    </tr>
                    <tr className='bg-[#fbfbfb]'>
                        <td></td>
                        <td className='border-0 p-0' colSpan={6}>
                            <table className='bg-[#fbfbfb] table table-bordered table-responsive-sm table-sm mb-0'>
                                <tbody>
                                     <tr>
                                    <td>Q1 - 2024 Inservice Bundle</td>
                                    <td>02/06/2024 09: 34 :33 PM</td>
                                    <td>02/17/2024 03: 17 :12 PM</td>
                                    <td className="text-center p-0">
                                        <span className="badge border border-info text-info px-1 me-2 mb-1 fw-normal ft-12">Completed</span>
                                    </td>
                                    <td>90%</td>
                                    <td className="text-end pe-3">02/18/2024 11: 55 :05 AM</td>
                                    </tr>
                                      <tr>
                                    <td>Q1 - 2024 Inservice Bundle</td>
                                    <td>02/06/2024 09: 34 :33 PM</td>
                                    <td>02/17/2024 03: 17 :12 PM</td>
                                    <td className="text-center p-0">
                                        <span className="badge border border-info text-info px-1 me-2 mb-1 fw-normal ft-12">Completed</span>
                                    </td>
                                    <td>90%</td>
                                    <td className="text-end pe-3">02/18/2024 11: 55 :05 AM</td>
                                    </tr>
                                </tbody>

                            </table>
                        </td>
                        <td></td>
                    </tr>
                    
                </tbody>
                </table>
            </div>
        </div>
      </div>
    </>
  );
}

export default BundleDetail
