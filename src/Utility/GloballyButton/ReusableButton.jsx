import React from "react";

const ReusableButton = ({
  label = "Submit",
  type = "button",
  onClick = () => {},
  isLoading = false,
  isDisabled = false,
  className = "",
  icon: Icon = null,
  fullWidth = false,
  tooltip = "",
  ...rest
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled || isLoading}
      className={className}
      title={tooltip}
      {...rest}
    >
      {isLoading ? (
        <div
          className="spinner-border h-[15px] w-[15px] mr-1 text-light"
          role="status"
        >
          <span className="sr-only">Loading...</span>
        </div>
      ) : (
        Icon && <Icon className="inline-block mr-1 h-4 w-4" />
      )}
      {label}
    </button>
  );
};

export default ReusableButton;
