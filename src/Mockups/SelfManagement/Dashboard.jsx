import React, { useState } from 'react'
import AdvanceFilter from './MainFilters/AdvanceFilter'
import MapMetrics from './MapView/MapMetrics'
import CaregiverList from './MapView/CaregiverList'

export default function Dashboard() {


 const [caregiverPatientsLabel, setCaregiverPatientsLabel] = useState("");

  const caregiverPatientsChange = (title) => {
    setCaregiverPatientsLabel(title || "");
  };

  return (
    <>
      <AdvanceFilter/>

      <MapMetrics caregiverPatientsChange={caregiverPatientsChange} />
      <CaregiverList />
    </>
  )
}
