import React, { useEffect, useRef, useState } from "react";
import { MFALoginPost } from "../Redux/Thunks/AuthThunks";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

//ReviewNotes:-P0- Need to fix the MfaLogin Redirection
export default function MfaLogin({ userId, setMfaRequired }) {
  const sidebarItems = useSelector((state) => state.auth?.user_permission);
  const [verificationCode, setVerificationCode] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [error, setError] = useState(null);
  const [shake, setShake] = useState(false);
  const inputRefs = useRef([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loading = useSelector((state) => state.apiStatus.loading?.mfaVerifyBtn);

  useEffect(() => {
    if (error) {
      setShake(true);
      const timer = setTimeout(() => setShake(false), 500);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleCodeChange = (index, value) => {
    if (error) setError(null);

    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);
  };

  const handleSubmit = async () => {
    if (verificationCode.some((code) => code === "")) {
      setError("Please enter all 6 digits");
      return;
    }
    try {
      const mfa_code = verificationCode.join("");
      const updateData = {
        mfa_code,
        userId,
      };
      const res = await dispatch(
        MFALoginPost({
          data: updateData,
          buttonKey: "mfaVerifyBtn",
        })
      ).unwrap();
      localStorage.setItem("authToken", JSON.stringify(res));
      navigate("/");
    } catch (err) {
      console.error("MFA Login Failed:", err);
      setError(err.message || "MFA verification failed");
      setVerificationCode(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    }
  };

  return (
    <div className="">
      <h2 className="text-xl font-semibold text-gray-800 mb-2 text-center">
        Multi-Factor Authentication
      </h2>
      <p className="text-sm text-gray-600 text-center mb-4">
        Please enter the 6-digit verification code from your authenticator app.
      </p>
      <div
        className={`flex justify-center gap-2 mb-2 ${
          shake ? "animate-shake" : ""
        }`}
      >
        {[...Array(6)].map((_, idx) => (
          <input
            key={idx}
            type="text"
            inputMode="numeric"
            pattern="\d*"
            maxLength={1}
            value={verificationCode[idx]}
            ref={(el) => (inputRefs.current[idx] = el)}
            onChange={(e) => {
              const value = e.target.value;
              if (!/^[0-9]?$/.test(value)) return;
              handleCodeChange(idx, value);
              if (value && idx < 5) {
                inputRefs.current[idx + 1]?.focus();
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !e.target.value && idx > 0) {
                inputRefs.current[idx - 1]?.focus();
              }
            }}
            className={`w-10 h-12 text-lg text-center border-2 rounded-md bg-white focus:outline-none transition-all ${
              error
                ? "border-red-500 focus:border-red-500"
                : "border-gray-300 focus:border-blue-500"
            }`}
          />
        ))}
      </div>

      {error && (
        <p className="text-red-500 text-sm text-center mb-4">{error}</p>
      )}
      <div className="flex justify-center gap-2">
        <button
          className="px-4 py-2 text-sm rounded-md bg-gray-200 hover:bg-gray-300 text-gray-800 transition-colors"
          onClick={() => {
            setMfaRequired(false);
            setVerificationCode(["", "", "", "", "", ""]);
            inputRefs.current[0]?.focus();
            setError(null);
          }}
          disabled={loading}
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          className={`py-2 text-white w-40 rounded-md bg-[#9c1510] transition-none flex items-center justify-center gap-2`}
          disabled={loading}
        >
          {loading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-1"
                role="status"
                aria-hidden="true"
              ></span>
              Verifying...
            </>
          ) : (
            "Verify Code"
          )}
        </button>
      </div>
    </div>
  );
}
