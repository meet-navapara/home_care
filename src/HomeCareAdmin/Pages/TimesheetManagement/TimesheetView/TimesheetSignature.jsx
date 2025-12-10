import React, { useEffect, useRef } from "react";
import _ from "lodash";
import { useLocation } from "react-router-dom";

export default function TimesheetSignature({
  onSave,
  setSignatureError,
  isDisabled,
  dataName,
  data,

  checkCompleteDuties,
  MinimumPOCTask,

  MinimumPersonalTask,
  personalTaskCompleteDuties,
  selectedReason,
  dutiesError,
  IVRCheck,
  getOrgAgenciesTaskIds,
  pocTask,
}) {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);
  const location = useLocation();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Scale for HD devices
    const ratio = window.devicePixelRatio || 1;
    const width = canvas.parentElement.offsetWidth;
    const height = 200;

    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.scale(ratio, ratio);
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#000";

    const getXY = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (e.touches) {
        return {
          x: e.touches[0].clientX - rect.left,
          y: e.touches[0].clientY - rect.top,
        };
      }
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const start = (e) => {
      isDrawing.current = true;
      const { x, y } = getXY(e);
      ctx.beginPath();
      ctx.moveTo(x, y);
    };

    const draw = (e) => {
      if (!isDrawing.current) return;
      const { x, y } = getXY(e);
      ctx.lineTo(x, y);
      ctx.stroke();
      // ✅ Convert to base64 and send via props after stroke
      const dataURL = canvas.toDataURL("image/png");
      onSave(dataURL);
    };

    const end = () => {
      isDrawing.current = false;
      ctx.closePath();
    };

    // Mouse
    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mousemove", draw);
    canvas.addEventListener("mouseup", end);
    canvas.addEventListener("mouseleave", end);

    // Touch
    canvas.addEventListener("touchstart", start);
    canvas.addEventListener("touchmove", draw);
    canvas.addEventListener("touchend", end);

    // Prevent page scroll while drawing
    const preventScroll = (e) => {
      if (isDrawing.current) e.preventDefault();
    };
    document.body.addEventListener("touchmove", preventScroll, {
      passive: false,
    });

    return () => {
      canvas.removeEventListener("mousedown", start);
      canvas.removeEventListener("mousemove", draw);
      canvas.removeEventListener("mouseup", end);
      canvas.removeEventListener("mouseleave", end);
      canvas.removeEventListener("touchstart", start);
      canvas.removeEventListener("touchmove", draw);
      canvas.removeEventListener("touchend", end);
      document.body.removeEventListener("touchmove", preventScroll);
    };
  }, []);

  const clearCanvas = () => {
    onSave("");
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  function getSignatureErrors({
    data,
    checkCompleteDuties,
    MinimumPOCTask,
    personalTaskCompleteDuties,
    MinimumPersonalTask,
    selectedReason,
  }) {
    const errors = [];
    // If IVR request is pending then show this error
    if (IVRCheck) {
      errors.push(
        "<strong>Pending Request:</strong> You cannot submit the timesheet until the edit request is approved by admin."
      );
      return `<ul style="list-style-type:disc;padding-left: 20px">${errors
        .map((msg) => `<li>${msg}</li>`)
        .join("")}</ul>`;
    }

    // Baaki ke errors
    if (data?.duties?.length > 0 && checkCompleteDuties < MinimumPOCTask) {
      errors.push(
        `Minimum ${MinimumPOCTask} Complete duties must be selected.`
      );
    }
    if (
      data?.duties?.length > 0 &&
      personalTaskCompleteDuties < MinimumPersonalTask
    ) {
      errors.push(
        `Minimum ${MinimumPersonalTask} Complete Personal Task duties must be selected.`
      );
    }
    // ✅ 3️⃣ Missing Required Task IDs
    if (
      Array.isArray(getOrgAgenciesTaskIds) &&
      getOrgAgenciesTaskIds.length > 0
    ) {
      // extract all selected POCTaskCodes where duty is complete
      const completedCodes = pocTask
        ?.filter(
          (d) => d?.status == "Complete" || d?.status == "Client Refused"
        )
        ?.map((d) => String(d?.POCTaskCode));
      // find required IDs that are missing
      const missingTaskIds = _.difference(
        getOrgAgenciesTaskIds,
        completedCodes
      );

      if (missingTaskIds.length > 0) {
        errors.push(
          `The following required Task IDs must be marked as Complete: ${missingTaskIds.join(
            ", "
          )}`
        );
      }
    }
    if (!selectedReason) {
      errors.push("Reason must be selected.");
    }
    if (dutiesError) {
      errors.push(
        "Please reach out to your coordinator, as there are no POCs assigned to this patient."
      );
    }

    if (errors.length > 0) {
      return `<ul style="list-style-type:disc;padding-left: 20px">${errors
        .map((msg) => `<li>${msg}</li>`)
        .join("")}</ul>`;
    }
    return null;
  }

  const errorMessage = getSignatureErrors({
    data,
    checkCompleteDuties,
    MinimumPOCTask,
    personalTaskCompleteDuties,
    MinimumPersonalTask,
    selectedReason,
  });

  return (
    <>
      {" "}
      <div
        data-name={dataName}
        className="mt-1 relative bg-white flex justify-center items-center border border-gray-400 kbw-signature"
      >
        <div className="w-100">
          <canvas
            ref={canvasRef}
            id="check"
            className="signature-canvas pointer-events-auto"
          ></canvas>

          {isDisabled && (
            <div
              className="absolute inset-0 z-10 bg-transparent cursor-not-allowed"
              onClick={() => errorMessage && setSignatureError(errorMessage)}
              onTouchStart={() =>
                errorMessage && setSignatureError(errorMessage)
              }
            />
          )}
        </div>
      </div>
      <div className="clearfix mt-1 signature-text-block">
        <button
          type="button"
          className="bg-red-500 text-white px-3 py-1 rounded mt-2"
          onClick={clearCanvas}
        >
          Clear Signature
        </button>
      </div>
    </>
  );
}

export function GroupTimesheetSignature({
  onSave,
  setSignatureError,
  isDisabled,
  dataName,
  errorSignatureMessage,
}) {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);
  const location = useLocation();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Scale for HD devices
    const ratio = window.devicePixelRatio || 1;
    const width = canvas.parentElement.offsetWidth;
    const height = 200;

    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.scale(ratio, ratio);
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#000";

    const getXY = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (e.touches) {
        return {
          x: e.touches[0].clientX - rect.left,
          y: e.touches[0].clientY - rect.top,
        };
      }
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const start = (e) => {
      isDrawing.current = true;
      const { x, y } = getXY(e);
      ctx.beginPath();
      ctx.moveTo(x, y);
    };

    const draw = (e) => {
      if (!isDrawing.current) return;
      const { x, y } = getXY(e);
      ctx.lineTo(x, y);
      ctx.stroke();
      // ✅ Convert to base64 and send via props after stroke
      const dataURL = canvas.toDataURL("image/png");
      onSave(dataURL);
    };

    const end = () => {
      isDrawing.current = false;
      ctx.closePath();
    };

    // Mouse
    canvas.addEventListener("mousedown", start);
    canvas.addEventListener("mousemove", draw);
    canvas.addEventListener("mouseup", end);
    canvas.addEventListener("mouseleave", end);

    // Touch
    canvas.addEventListener("touchstart", start);
    canvas.addEventListener("touchmove", draw);
    canvas.addEventListener("touchend", end);

    // Prevent page scroll while drawing
    const preventScroll = (e) => {
      if (isDrawing.current) e.preventDefault();
    };
    document.body.addEventListener("touchmove", preventScroll, {
      passive: false,
    });

    return () => {
      canvas.removeEventListener("mousedown", start);
      canvas.removeEventListener("mousemove", draw);
      canvas.removeEventListener("mouseup", end);
      canvas.removeEventListener("mouseleave", end);
      canvas.removeEventListener("touchstart", start);
      canvas.removeEventListener("touchmove", draw);
      canvas.removeEventListener("touchend", end);
      document.body.removeEventListener("touchmove", preventScroll);
    };
  }, []);

  const clearCanvas = () => {
    onSave("");
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <>
      {" "}
      <div
        data-name={dataName}
        className="mt-1 relative bg-white flex justify-center items-center border border-gray-400 kbw-signature"
      >
        <div className="w-100">
          <canvas
            ref={canvasRef}
            id="check"
            className="signature-canvas pointer-events-auto"
          ></canvas>

          {isDisabled && (
            <div
              className="absolute inset-0 z-10 bg-transparent cursor-not-allowed"
              onClick={() =>
                errorSignatureMessage &&
                setSignatureError(errorSignatureMessage)
              }
              onTouchStart={() =>
                errorSignatureMessage &&
                setSignatureError(errorSignatureMessage)
              }
            />
          )}
        </div>
      </div>
      <div className="clearfix mt-1 signature-text-block">
        <button
          type="button"
          className="bg-red-500 text-white px-3 py-1 rounded mt-2"
          onClick={clearCanvas}
        >
          Clear Signature
        </button>
      </div>
    </>
  );
}
