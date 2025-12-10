import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function DBCheckConfigureAlert() {
  const dbCheck = useSelector((state) => state.auth?.db_check);
  const error = useSelector((state) => state.auth?.error);
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    if (
      dbCheck?.SMTPMessage ||
      dbCheck?.SMSMessage ||
      dbCheck?.ReplicationMessage||
      dbCheck?.HHAExchangeAPIMessage

    ) {
      setShowAlert(true);


    } else {
      setShowAlert(false);
    }
  }, [dbCheck, error]);
  return (
    <>
      {showAlert && (
        <div
          className="alert mx-4 mt-4  mb-0 alert-danger "
          role="alert"
        >
          <h1 className="text-[20px] text-theme-red font-[600]">Configuration Alerts:</h1>
          <ul className="list-disc ps-4">

          {Object.entries(dbCheck || {})
            .filter(([_, value]) => value) // sirf unhi keys ko rakho jinki value truthy ho
            .map(([key, value], index) => (
              <li key={key} className="text-black">
                {value}
                {index <
                Object.entries(dbCheck).filter(([_, v]) => v).length - 1 ? (
                  <br />
                ) : (
                  ""
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
