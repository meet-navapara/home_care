import React, { useState } from "react";

const DescriptionCell = ({ text }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const maxLength = 100; // you can change this as needed

  const toggleExpand = () => setIsExpanded(!isExpanded);

  const shouldTruncate = text?.length > maxLength;
  const displayedText = isExpanded ? text : text?.slice(0, maxLength);

  return (
    <>
      {displayedText}
      {shouldTruncate && (
        <>
          {!isExpanded && "... "}
          <button
            type="button"
            onClick={toggleExpand}
            className="text-blue-600 underline cursor-pointer ml-1"
          >
            {isExpanded ? (
              <>
                Read Less<i className="ri-arrow-up-s-line"></i>
              </>
            ) : (
              <>
                Read More<i className="ri-arrow-down-s-line"></i>
              </>
            )}
          </button>
        </>
      )}
    </>
  );
};

export default DescriptionCell;
