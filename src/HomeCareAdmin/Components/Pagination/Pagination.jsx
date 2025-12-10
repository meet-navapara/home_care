import React, { useState, useEffect } from "react";

export default function Pagination({ data, recordsPerPage, setCurrentRecords }) {

    
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(data?.length / recordsPerPage);
    

    
    useEffect(() => {
        const indexOfLastRecord = currentPage * recordsPerPage;
        const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
        const newRecords = data?.slice(indexOfFirstRecord, indexOfLastRecord);
        setCurrentRecords(newRecords);
      }, []);

    const goToPage = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    return (
        <div className="col-sm-auto mt-3 mt-sm-0">
            <ul className="pagination pagination-sm mb-0 ">
                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                    <button className="page-link me-1 rounded" onClick={() => goToPage(currentPage - 1)}>←</button>
                </li>

                {Array?.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <li key={page} className={`page-item ${page === currentPage ? "active" : ""}`}>
                        <button className="page-link me-1 rounded" onClick={() => goToPage(page)}>{page}</button>
                    </li>
                ))}

                <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                    <button className="page-link" onClick={() => goToPage(currentPage + 1)}>→</button>
                </li>
            </ul>
        </div>
    );
}
