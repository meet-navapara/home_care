import React from "react"; 
import Tickets from "../Tickets/Tickets";
import { useLocation } from "react-router-dom";

const MyTickets = () => { 
  const location = useLocation()
  const locationCheck = location.pathname?.split("/")[3] 

  return (
    <>
      <Tickets locationCheck={locationCheck} />
    </>
  );
};

export default MyTickets;
