import React from "react";

import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import CaregiverSms from "../CaregiverSMSBlast/CaregiverSms";

const Queues = () => {
  return (
    <>
      <UseTitle formattedTitle="Queues | Notification System" />
      <CaregiverSms />
    </>
  );
};

export default Queues;
