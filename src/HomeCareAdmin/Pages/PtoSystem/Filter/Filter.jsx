import React from "react";

export default function Filter() {
    return (
        <>  
            <div className="mb-3 card-body accordion accordion-flush sm-pad p-0 filter-block-list" id="accordionFlushExample">
                <div className="accordion-item ">
                    <div className="accordion-header" id="flush-heading1">
                    <button className="p-2 accordion-button collapsed pading-filter-heading border" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapse1" aria-expanded="false" aria-controls="flush-collapse1"><h5 className="mb-0">Filter</h5>
                    </button>
                    </div>
                    <div id="flush-collapse1" className="accordion-collapse visible collapse" aria-labelledby="flush-heading2" data-bs-parent="#accordionFlushExample">
                    <div className="accordion-body">
                        <div className="row gy-1">
                        <div className="col-xl-2 col-sm-6 mb-1">
                            <label className="mb-0" htmlFor="category">Name</label>
                            <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" placeholder="Name" />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                            <label className="mb-0" htmlFor="category">Type</label>
                            <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                        </div>
                        <div className="col-xl-2  col-sm-6  mb-1 form-select-new">
                            <label className="mb-0" htmlFor="category">Year</label>
                            <select className="form-select form-select-sm !pb-[5px]" aria-label="Default select example">
                            <option selected>Select Year</option>
                            <option>2021</option>
                            <option value={1}>2022</option>
                            <option value={1}>2023</option>
                            <option value={1}>2024</option>
                            </select>
                        </div>
                        <div className="col-xl-2  col-sm-6  mb-1 form-select-new !pb-[5px]">
                            <label className="mb-0" htmlFor="category">Month</label>
                            <select className="form-select form-select-sm !pb-[5px]" id="customSelect">
                            <option value={3} selected>Select Month</option>
                            <option value={3}>January</option>
                            <option value={3}>February</option>
                            <option value={3}>March</option>
                            <option value={3}>April</option>
                            <option value={3}>May</option>
                            <option value={3}>June</option>
                            <option value={3}>July</option>
                            <option value={3}>August</option>
                            <option value={3}>September</option>
                            <option value={3}>October</option>
                            <option value={3}>November</option>
                            <option value={3}>December</option>
                            </select>
                        </div>
                        <div className="col-xl-auto col-sm-6">
                            <div className="pt-xl-mn-15 mt-2">
                            <button type="submit" className="btn btn-primary btn-primary-new btn-sm me-1">Filter</button>
                            <button type="submit" className="btn btn-sm text-white btn-danger btn-danger-new">Reset</button>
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