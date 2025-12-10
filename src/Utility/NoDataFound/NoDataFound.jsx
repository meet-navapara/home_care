import React from "react";

// Original NoDataFound component (kept for reuse)
export function NoDataFound({ colSpan, content, className }) {
  return (
    <tr className={className}>
      <td colSpan={colSpan} className="text-center border-0">
        {content || "No Data Found"}
      </td>
    </tr>
  );
}

// HOC to wrap components and conditionally render NoDataFound
export function withNoDataFound(WrappedComponent, config = {}) {
  // config allows customization of data prop name, colSpan, and content
  const {
    dataProp = "data", // Prop to check for data (default: "data")
    colSpan = 1, // Default colSpan
    content = "No Data Found", // Default message
  } = config;

  function WithNoDataFound(props) {
    const hasNoData =
      !props[dataProp] ||
      (Array.isArray(props[dataProp]) && props[dataProp].length === 0) ||
      (typeof props[dataProp] === "object" &&
        Object.keys(props[dataProp]).length === 0);
    if (hasNoData) {
      return (
        <NoDataFound
          colSpan={props.colSpan || colSpan}
          content={props.content || content}
        />
      );
    }
    return <WrappedComponent {...props} />;
  }

  WithNoDataFound.displayName = `WithNoDataFound(${
    WrappedComponent.displayName || WrappedComponent.name || "Component"
  })`;

  return WithNoDataFound;
}

export default NoDataFound;
