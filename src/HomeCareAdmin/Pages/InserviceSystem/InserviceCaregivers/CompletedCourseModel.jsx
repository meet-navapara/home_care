import React from 'react'
import { Link } from 'react-router-dom'

const CompletedCourseModel = () => {
  return (
    <>
        <div className="modal fade" id="completedcourseview" 
            tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
         <div className="modal-dialog modal-lg">
            <div className="modal-content">
            <div className="modal-header pt-2 pb-2">
                <h1 className="modal-title fs-4 fw-medium " id="exampleModalLabel">Test Result for Video Titled : 
                    <strong className='underline'> Human Connection to Patient Care Empathy</strong></h1>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>
         <div className="modal-body">
        <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th wdith="2%">Q No.</th>
                            <th >Question</th>
                            <th >Correct Answer	</th>
                            <th width="18%" >Options</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>(1)</td>
                            <td>We are ALL different but YET the SAME – In your opinion, DO YOU AGREE</td>
                            <td>Yes</td>
                            <td>
                                <ul className='list-disc pl-5 text-[14px]'>
                                <li className='text-success-new fw-normal text-[14px]'><strong>Yes</strong></li>
                                <li className='text-[14px]'>No</li>
                                <li className='text-danger text-[14px]'><strong>No difference</strong></li>
                                </ul>
                            </td>
                          </tr>
                                  <tr>
                            <td>(2)</td>
                            <td>We are ALL different but YET the SAME – In your opinion, DO YOU AGREE</td>
                            <td>Yes</td>
                            <td>
                                <ul className='list-disc pl-5 text-[14px]'>
                                <li className='text-success-new fw-normal text-[14px]'><strong>Yes</strong></li>
                                <li className='text-[14px]'>No</li>
                                <li className='text-danger text-[14px]'><strong>No difference</strong></li>
                                </ul>
                            </td>
                          </tr>
                                  <tr>
                            <td>(3)</td>
                            <td>We are ALL different but YET the SAME – In your opinion, DO YOU AGREE</td>
                            <td>Yes</td>
                            <td>
                                <ul className='list-disc pl-5 text-[14px]'>
                                <li className='text-success-new fw-normal text-[14px]'><strong>Yes</strong></li>
                                <li className='text-[14px]'>No</li>
                                <li className='text-danger text-[14px]'><strong>No difference</strong></li>
                                </ul>
                            </td>
                          </tr>
                                  <tr>
                            <td>(4)</td>
                            <td>We are ALL different but YET the SAME – In your opinion, DO YOU AGREE</td>
                            <td>Yes</td>
                            <td>
                                <ul className='list-disc pl-5 text-[14px]'>
                                <li className='text-success-new fw-normal text-[14px]'><strong>Yes</strong></li>
                                <li className='text-[14px]'>No</li>
                                <li className='text-danger text-[14px]'><strong>No difference</strong></li>
                                </ul>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                </div>
            <div className="modal-footer bg-light py-2">
                <button type="button" className="btn text-white bg-[#dc3545] hover:bg-[#ca1938] focus:bg-[#ca1938] active:bg-[#b3122e]" data-bs-dismiss="modal">Close</button>
            </div>
    </div>
  </div>
</div>

    </>
  )
}

export default CompletedCourseModel
