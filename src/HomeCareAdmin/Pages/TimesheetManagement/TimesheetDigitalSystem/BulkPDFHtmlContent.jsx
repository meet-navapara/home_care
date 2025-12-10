import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import { TimeFromISOString } from "../../../../Utility/DateTimeFromISOString/TimeFromISOString";

/* eslint-disable no-undef */
export const BulkPDFHtmlContent = (dataView) => {
  return dataView
    ?.map((item) => {
      const logoImg = item?.OrgLogo;
      const clockInDate = item?.visitData?.ClockInDate;
      const clockInTime = item?.visitData?.ClockInTime;
      const clockOutDate = item?.visitData?.ClockOutDate;
      const clockOutTime = item?.visitData?.ClockOutTime;

      const formattedClockInTime = moment(clockInTime).format("HH:mm:ss");
      const formattedClockOutTime = moment(clockOutTime).format("HH:mm:ss");

      const fullClockIn = moment(
        `${moment(clockInDate).format("YYYY-MM-DD")}T${formattedClockInTime}`
      );
      const fullClockOut = moment(
        `${moment(clockOutDate).format("YYYY-MM-DD")}T${formattedClockOutTime}`
      );

      const totalMinutes = fullClockOut.diff(fullClockIn, "minutes");
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      const durationFormatted = `${hours}:${minutes
        .toString()
        .padStart(2, "0")}`;

      return `<div style="page-break-after: always; page-break-inside: avoid; width: 794px; max-width: 100%; margin: 0 auto; background: white; padding: 10px; box-sizing: border-box;">
<div style="display:flex;justify-content:center;width:100%;">
      ${
        logoImg
          ? `<div style="
    width: 200px;
    height: 100px;
    margin: 0 auto 20px auto;
    background-image: url('${logoImg}');
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
  ">
        
      </div>`
          : ""
      }
          </div><div><table style="width:100%;border-collapse:collapse;font-family:'Poppins',sans-serif;margin-bottom:0;box-sizing:border-box;">
  <thead style="position:sticky;top:0;"><tr><th valign="center" style="border:0.5px solid #dee2e6;background-color:#f8f9fa;padding-bottom:12px;text-align:center;font-size:9px;">Client Name: <span style="font-weight: 400;">${
    item?.visitData?.PatientName || "N/A"
  }</span>
 </th><th style="border:0.5px solid #dee2e6;background-color:#f8f9fa;padding-bottom:12px;text-align:center;font-size:9px;">Caregiver Name: <span style="font-weight: 400;">${
   item?.visitData?.CaregiverName || "N/A"
 }</span></th><th style="border:0.5px solid #dee2e6;background-color:#f8f9fa;padding-bottom:12px;text-align:center;font-size:9px;">Client Address: <span style="font-weight: 400;">${
        item?.visitData?.PatientAddress
          ? item?.visitData?.PatientAddress
          : "N/A"
      }</span></th></tr>      <tr>
        ${
          item?.customizationField?.CaregiverSSN
            ? `<th valign="center" style="border:0.5px solid #dee2e6;background-color:#f8f9fa;padding-bottom:12px;text-align:center;font-size:9px;">Caregiver SSN: <span style="font-weight: 400;">${
                item?.visitData?.SSN || "N/A"
              }</span></th>`
            : ""
        }
        ${
          item?.customizationField?.PatientMedicaId
            ? `<th style="border:0.5px solid #dee2e6;background-color:#f8f9fa;padding-bottom:12px;text-align:center;font-size:9px;">Medicaid Number: <span style="font-weight: 400;">${
                item?.visitData?.MedicaidNumber || "N/A"
              }</span></th>`
            : ""
        }
        ${
          item?.customizationField?.Coordinator
            ? `<th style="border:0.5px solid #dee2e6;background-color:#f8f9fa;padding-bottom:12px;text-align:center;font-size:9px;">Coordinator’s Name: <span style="font-weight: 400;">${
                item?.visitData?.Coordinators || "N/A"
              }</span></th>`
            : ""
        }
            <tr>
        ${
          item?.customizationField?.ContractsName
            ? `<th style="border:0.5px solid #dee2e6;background-color:#f8f9fa;padding-bottom:12px;text-align:center;font-size:9px;">Contract Name: <span style="font-weight: 400;">${
                item?.visitData?.ContractName || "N/A"
              }</span></th>`
            : ""
        }
        ${
          item?.customizationField?.CaregiverCode
            ? `<th style="border:0.5px solid #dee2e6;background-color:#f8f9fa;padding-bottom:12px;text-align:center;font-size:9px;">Caregiver Code: <span style="font-weight: 400;">${
                item?.visitData?.CaregiverCode || "N/A"
              }</span></th>`
            : ""
        }
        ${
          item?.customizationField?.TimeAndAttendancePIN
            ? `<th style="border:0.5px solid #dee2e6;background-color:#f8f9fa;padding-bottom:12px;text-align:center;font-size:9px;">Attendance PIN: <span style="font-weight: 400;">${
                item?.visitData?.TimeAndAttendancePIN || "N/A"
              }</span></th>`
            : ""
        }
      </tr>
      </tr>
      </thead></table></div>
<div style="width:100%;font-family:'Poppins',sans-serif;box-sizing:border-box;margin-top:10px;">
     
 
 
<div style="margin-top:0px;margin-bottom:0px;font-family:'Poppins',sans-serif;overflow-x:auto;"><table style="width:100%;border-collapse:collapse;border:0.5px solid #dbdde0;"><thead><tr style="background-color:#f3f6f9;"><th style="text-align:center;padding:0 10px 12px;border:0.5px solid #dbdde0;"></th><th style="text-align:center;padding:0 10px 12px;border:0.5px solid #dbdde0;font-size:9px;">Date</th><th style="text-align:center;padding:0 10px 12px;border:0.5px solid #dbdde0;font-size:9px;">Scheduled ST</th><th style="text-align:center;padding:0 10px 12px;border:0.5px solid #dbdde0;font-size:9px;">Scheduled ET</th> <th style="text-align:center; vertical-align: middle; padding:0 10px 12px;border:0.5px solid #dbdde0;font-size:9px;">Start Time</th>
      <th style="text-align:center; vertical-align: middle; padding:0 10px 12px;border:0.5px solid #dbdde0;font-size:9px;">End Time</th>
      <th style="text-align:center; vertical-align: middle; padding:0 10px 12px;border:0.5px solid #dbdde0;font-size:9px;">Total</th></tr></thead><tbody><tr><td style="text-align:center;font-size:8px;font-weight:400;text-transform:uppercase;border:0.5px solid #dbdde0;padding:0 10px 12px;width:30%;">I certify that the hours represent the hours worked daily.</td><td style="text-align:center;border:0.5px solid #dbdde0;padding:0 10px 12px;font-size:9px;">${DateFromISOString(
        item?.visitData?.VisitDate
      )}</td><td style="text-align:center;border:0.5px solid #dbdde0;padding:0 10px 12px;font-size:9px;">${DateFromISOString(
        item?.visitData?.ScheduledStartTime
      )}
                                    <br />
                                    ${TimeFromISOString(
                                      item?.visitData?.ScheduledStartTime
                                    )}
                             
                             </td><td style="text-align:center;border:0.5px solid #dbdde0;padding:0 10px 12px;font-size:9px;">${DateFromISOString(
                               item?.visitData?.ScheduledEndTime
                             )}
                             <br/>
                             ${TimeFromISOString(
                               item?.visitData?.ScheduledEndTime
                             )}
                                                               
                                                               </td>  <td style="text-align:center; vertical-align: middle; border:0.5px solid #dbdde0;padding:0 10px 12px;font-size:9px;">
  ${TimeFromISOString(item?.visitData?.ClockInTime)}
  <br/>
  ${DateFromISOString(item?.visitData?.ClockInDate)}

      </td>
      <td style="text-align:center; vertical-align: middle; border:0.5px solid #dbdde0;padding:0 10px 12px;font-size:9px;">
        ${TimeFromISOString(item?.visitData?.ClockOutTime)}
  <br/>
  ${
    item?.visitData?.ClockOutDate
      ? DateFromISOString(item?.visitData?.ClockOutDate)
      : ""
  }

      
      </td>
      <td style="text-align:center; vertical-align: middle; border:0.5px solid #dbdde0;padding:0 10px 12px;font-size:9px;">
        ${item?.visitData?.TotalHours || durationFormatted}
      </td></tr></tbody></table></div>
  ${
    item?.customizationField?.GeneralInstructionTextArea &&
    item?.customizationField?.GeneralInstruction
      ? `
<div style="margin-top:10px;margin-bottom:0px;font-family:'Poppins',sans-serif;overflow-x:auto;">
  <table style="width:100%;border-collapse:collapse;border:0.5px solid #dbdde0;">
    <thead>
      <tr style="background-color:#f3f6f9;">
        <th
          style="text-align:left; vertical-align: middle; padding:0 10px 5px;"><h6 style="margin-top:0;margin-bottom:12px;color:#212529; ">General Instructions</h6></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="text-align:center; vertical-align: middle; border:0.5px solid #dbdde0;padding:0px 20px 5px;">
                  <div style="padding-bottom:10px;text-align:left;">
                 ${item.customizationField.GeneralInstructionTextArea}
              </div>                                             
        </td>
       
      </tr>
    </tbody>
  </table>
</div>`
      : ``
  }     
 
 
<h5 style="margin-top:0;margin-bottom:12px;color:#212529;">Duties</h5>${
        item?.duties?.length > 0
          ? `<div>
              <table style="width:100%;border-collapse:collapse;border:0.5px solid #dbdde0;margin-bottom:20px;page-break-inside: auto;">
                <thead style="display:table-header-group;background-color:#f3f6f9;">
                  <tr>
                    <th style="padding:0 10px 12px;text-align:left;font-size:9px;border:0.5px solid #dbdde0;">Name</th>
                    <th style="padding:0 10px 12px;text-align:left;font-size:9px;border:0.5px solid #dbdde0;">Category</th>
                    <th style="padding:0 10px 12px;text-align:center;font-size:9px;border:0.5px solid #dbdde0;">C</th>
                    <th style="padding:0 10px 12px;text-align:center;font-size:9px;border:0.5px solid #dbdde0;">CR</th>
                      ${
                        item.duties && item.duties.length > 1
                          ? `
                  <th style="padding:0 10px 12px;text-align:left;font-size:9px;border:0.5px solid #dbdde0;">Name</th>
                  <th style="padding:0 10px 12px;text-align:left;font-size:9px;border:0.5px solid #dbdde0;">Category</th>
                    <th style="padding:0 10px 12px;text-align:center;font-size:9px;border:0.5px solid #dbdde0;">C</th>
                    <th style="padding:0 10px 12px;text-align:center;font-size:9px;border:0.5px solid #dbdde0;">CR</th>
              `
                          : ""
                      }
                  </tr>
                </thead>
                <tbody>
                 ${(() => {
                   const rows = [];
                   for (let i = 0; i < item.duties.length; i += 2) {
                     const duty1 = item.duties[i];
                     const duty2 = item.duties[i + 1];
                     rows.push(`
                  <tr style="font-size: 9px;page-break-inside: avoid;">
                    <td style="border: 0.5px solid #dbdde0; padding: 0px 10px 12px;">${
                      duty1?.Duty || ""
                    }</td>
                    <td style="border: 0.5px solid #dbdde0; padding: 0px 10px 12px;">${
                      duty1?.Category || ""
                    }</td>
                    <td style="border: 0.5px solid #dbdde0; text-align: center;">
                      <input type="checkbox" ${
                        duty1?.selected === "Complete" ? "checked" : ""
                      } />
                    </td>
                    <td style="border: 0.5px solid #dbdde0; text-align: center;">
                      <input type="checkbox" ${
                        duty1?.selected === "Client Refused" ? "checked" : ""
                      } />
                    </td>
                    ${
                      duty2
                        ? `
                    <td style="border: 0.5px solid #dbdde0; padding: 0px 10px 12px;">${
                      duty2?.Duty || ""
                    }</td>
                    <td style="border: 0.5px solid #dbdde0; padding: 0px 10px 12px;">${
                      duty2?.Category || ""
                    }</td>
                    <td style="border: 0.5px solid #dbdde0; text-align: center;">
                      <input type="checkbox" ${
                        duty2?.selected === "Complete" ? "checked" : ""
                      } />
                    </td>
                    <td style="border: 0.5px solid #dbdde0; text-align: center;">
                      <input type="checkbox" ${
                        duty2?.selected === "Client Refused" ? "checked" : ""
                      } />
                    </td>
                    `
                        : ""
                    }
                  </tr>
                `);
                   }
                   return rows.join("");
                 })()}
                </tbody>
              </table>
     
    </div>`
          : `<div>
      <table style="width:100%;border-collapse:collapse;border:0.5px solid #dbdde0;">
   
        <tbody>
          <tr>
            <td colspan="3" style="text-align:center; padding-bottom:15px;font-size:10px;font-family:'Poppins',sans-serif;">No duties Found</td>
          </tr>
        </tbody>
      </table>
    </div>`
      }
  <div style="margin-top:5px; page-break-inside: avoid;">
        <div style="padding-bottom:4px; display:flex; align-items:center; flex-wrap:wrap; gap:10px;">
         <p style="margin:0;font-weight:400;font-size:10px;font-family:'Poppins',sans-serif;">Reason for not clocking in/ out: <span style="display:inline-block;font-weight:500;">${
           item?.reasons?.[0]?.ReasonName
         }</span></p>
        </div>
        <div style="margin-top:10px;">
          <table style="width:100%; border-collapse:collapse; border:0.5px solid #dbdde0;">
            <thead style="background-color:#f3f6f9;">
              <tr>
                <th style="width:50%; text-align:center; font-weight:500; font-family:'Poppins',sans-serif; padding:0 10px 12px; border:0.5px solid #dbdde0;">
                  Caregiver
                </th>
                <th style="width:50%; text-align:center; font-weight:500; font-family:'Poppins',sans-serif; padding:0 10px 12px; border:0.5px solid #dbdde0;">
                
                Client
                 
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
               <td style="width:50%; text-align:center; padding:10px; border:0.5px solid #dbdde0; vertical-align:top; box-sizing:border-box;align-content:baseline;">
  <div style="margin-top:5px; border:0.5px solid #aaa; background-color:#fff; width:100%; height:150px; display:flex; align-items:center; justify-content:center; box-sizing:border-box;">
    ${
      item?.visitData?.CaregiverSignatureBase64
        ? `<img src="${item?.visitData?.CaregiverSignatureBase64}" alt="Caregiver signature" style="max-width:100%; max-height:100%;">`
        : ""
    }
  </div>
</td>
<td style="width:50%; text-align:center; padding:10px; border:0.5px solid #dbdde0; vertical-align:top; box-sizing:border-box;">
  <div style="margin-top:5px; border:0.5px solid #aaa; background-color:#fff; width:100%; ${
    item?.visitData?.AllowReasonForNoSignature &&
    item?.visitData?.NoSignatureReasonText
      ? "min-height:150px;"
      : "height:150px; display:flex; align-items:center; justify-content:center;"
  }  box-sizing:border-box;">
    ${
      item?.visitData?.AllowReasonForNoSignature
        ? `<p style="padding:4px; margin:0; font-weight:400; font-size:10px; font-family:'Poppins',sans-serif; text-align:left;">
            ${item?.visitData?.NoSignatureReasonText}
           </p>`
        : item?.visitData?.PatientSignatureBase64
        ? `<img src="${item?.visitData?.PatientSignatureBase64}" alt="Client signature" style="max-width:100%; max-height:100%;">`
        : ""
    }
  </div>
</td>
              </tr>
              
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>`;
    })
    .join("<div style='page-break-after: always;'></div>");
};
