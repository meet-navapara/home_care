import moment from "moment";

export const TicketHTMLContent = (dataView) => {
  const formatCreatedAt = (dateString) => {
    const momentDate = moment(dateString);
    const timeAgo = momentDate.fromNow();
    const formattedDate = momentDate.format("DD MMMM YYYY");
    const formattedTime = momentDate.format("hh:mm A");
    return `${timeAgo} | ${formattedDate} | ${formattedTime}`;
  };
  const ticketInfo = dataView?.ticketInfo || {};

  const typeSpecificHTML = (() => {
    switch (ticketInfo?.Type) {
      case 1:
        return `
            <div style="flex: 0 0 32%; max-width: 32%; padding: 0rem 0;">
              <label style="font-size: 13px; font-weight: 600;">Patient Name:</label>
              <span style="font-size: 13px; font-weight: 400; margin-left: 00rem;">${ticketInfo?.PatientName}</span>
            </div>
            <div style="flex: 0 0 32%; max-width: 32%; padding: 0rem 0;">
              <label style="font-size: 13px; font-weight: 600;">Admission ID:</label>
              <span style="font-size: 13px; font-weight: 400; margin-left: 0.5rem;">${ticketInfo?.AdmissionID}</span>
            </div>
          `;
      case 2:
        return `
            <div style="flex: 0 0 32%; max-width: 32%; padding: 0rem 0;">
              <label style="font-size: 13px; font-weight: 600;">Contract Name:</label>
              <span style="font-size: 13px; font-weight: 400; margin-left: 0.5rem;">${ticketInfo?.ContractName}</span>
            </div>
          `;
      case 3:
        return `
            <div style="flex: 0 0 32%; max-width: 32%; padding: 0rem 0;">
              <label style="font-size: 13px; font-weight: 600;">Caregiver Name:</label>
              <span style="font-size: 13px; font-weight: 400; margin-left: 0.5rem;">${ticketInfo?.CaregiverName}</span>
            </div>
            <div style="flex: 0 0 32%; max-width: 32%; padding: 0rem 0;">
              <label style="font-size: 13px; font-weight: 600;">Caregiver Code:</label>
              <span style="font-size: 13px; font-weight: 400; margin-left: 0.5rem;">${ticketInfo?.CaregiverCode}</span>
            </div>
          `;
      default:
        return "";
    }
  })();
  console.log(ticketInfo?.Description);
  console.log(ticketInfo?.Note);
  return `
   <div>
       ${
         ticketInfo?.LogoBase64
           ? `<div style="text-align: center; margin-bottom: 10px;">
            <img src="${ticketInfo?.LogoBase64}" alt="Rockaway Home Care"  style="height:80px;margin:auto;">
          </div>`
           : ""
       }
        </div>
        <div style="border: 1px solid #ddd; border-radius: 5px; overflow: hidden;margin-top:15px;">
            <div style="background-color: #cff4fc; padding: 0.2rem 1rem;">
                <div style="display: flex; flex-wrap: wrap;">
                    <div style="flex: 0 0 31%; max-width: 31%; padding: 0rem 0px 10px">
                        <label style="font-size: 13px; font-weight: 600; font-family: Arial, sans-serif;">Type:</label>
                        <span style="font-size: 13px; font-weight: 400; margin-left: 0.5rem;font-family: Arial, sans-serif;">${
                          ticketInfo?.TypeLabel
                        }</span>
                    </div>
 
                   ${typeSpecificHTML}
                </div>
            </div>
            <div style="padding-top: 0.5rem;">
                <div style="display: flex; flex-wrap: wrap; justify-content: space-between;">
                    <div style="flex: 0 0 50%; max-width: 50%;">
                        <div style="padding:0px 8px 5px 8px;">
                            <p style="border: 1px solid #ddd;border-radius:5px;padding-left:10px;margin:0px;padding-bottom:15px;">
                            <label style="width:100px;font-size: 13px; font-weight: 600;font-family: Arial, sans-serif;">Category :</label>
                            <span style="font-size: 13px; font-weight: 400; margin-left: 0.5rem;font-family: Arial, sans-serif;">${
                              ticketInfo?.Category
                                ? ticketInfo?.Category
                                : "N/A"
                            }</span>
                            </p>
                           
                            <p style="border: 1px solid #ddd;border-radius:5px;padding-left:10px;margin:0px;padding-bottom:15px;margin-top:5px;">
                            <label style="width:100px;font-size: 13px; font-weight: 600;font-family: Arial, sans-serif;">Sub-Category :</label>
                        <span style="font-size: 13px; font-weight: 400; margin-left: 0.5rem;font-family: Arial, sans-serif;">${
                          ticketInfo?.SubCategory
                            ? ticketInfo?.SubCategory
                            : "N/A"
                        }</span></p>
                        </div>
                       
                    </div>
                    <div style="flex: 0 0 50%; max-width: 50;">
                        <div style="padding:0px 8px 5px 8px;">
                            <p style="border: 1px solid #ddd;border-radius:5px;padding-left:10px;margin:0px;padding-bottom:15px;">
                            <label style="width:100px;font-size: 13px; font-weight: 600;font-family: Arial, sans-serif;">Date Created :</label>
                            <span style="font-size: 13px; font-weight: 400; margin-left: 0.5rem;font-family: Arial, sans-serif;">${moment(
                              ticketInfo?.CreatedAt
                            ).format("MM/DD/YYYY hh:mm A")}</span></p>
                            <p style="border: 1px solid #ddd;border-radius:5px;padding-left:10px;margin-top:5px;padding-bottom:15px;">
                            <label style="width:100px;font-size: 13px; font-weight: 600;font-family: Arial, sans-serif;">Created By :</label>
                            <span style="font-size: 13px; font-weight: 400; margin-left: 0.5rem;font-family: Arial, sans-serif;">${
                              ticketInfo?.CreateBy
                            }</span></p>
                        </div>
                       
                    </div>
                    <div style="flex: 0 0 50%; max-width: 50%; ">
                        <div style="padding:0px 8px 5px 8px;">
                            <p style="border: 1px solid #ddd;border-radius:5px;padding-left:10px;margin:0px;padding-bottom:15px;">
                            <label style="width:100px;font-size: 13px; font-weight: 600;font-family: Arial, sans-serif;">Last Modified :</label>
                          <span style="font-size: 13px; font-weight: 400; margin-left: 0.5rem;font-family: Arial, sans-serif;">${moment(
                            ticketInfo?.LastModified
                          ).format("MM/DD/YYYY hh:mm A")}</span></p>
                            <p style="border: 1px solid #ddd;border-radius:5px;padding-left:10px;margin-top:5px;padding-bottom:15px;">
                            <label style="width:120px;font-size: 13px; font-weight: 600;font-family: Arial, sans-serif;">Last Modified By :</label>
                            <span
                                style="font-size: 13px; font-weight: 400; margin-left: 0.5rem;font-family: Arial, sans-serif;">${
                                  ticketInfo?.LastModifiedBy
                                }</span></p>    
                        </div>
                       
                    </div>
                    <div style="flex: 0 0 50%; max-width: 50%; ">
                        <div style="padding:0px 8px 5px 8px;">
                            <p style="border: 1px solid #ddd;border-radius:5px;padding-left:10px;margin:0px;padding-bottom:15px;">
                            <label style="width:100px;font-size: 13px; font-weight: 600;font-family: Arial, sans-serif;">Days Open:</label>
                        <span
                            style="font-size: 13px; font-weight: 400; margin-left: 0.5rem;font-family: Arial, sans-serif;">${
                              ticketInfo?.DaysOpen
                            }</span></p>
                        </div>
                       
                    </div>
 
                </div>
                <div style="background-color: #f8f9fa;margin-top:10px;margin-bottom:10px;  display: flex; font-size: 13px; padding-bottom:20px;padding-left: 10px;padding-right: 10px;">
                    <strong style="font-size: 13px; font-weight: 600;font-family: Arial, sans-serif;">Latest Note:</strong>
                    <span style="margin-left: 0.5rem;font-family: Arial, sans-serif;font-size:13px;"><p> ${
                      ticketInfo?.Note
                    }</p></span>
                </div>
                <div style="padding-left: 10px;margin-top:5px;"></div>  
                  <div style="background-color: #f8f9fa;margin-top:10px;margin-bottom:10px; display: flex; font-size: 13px; padding-bottom:20px;padding-left: 10px;padding-right: 10px;">
                    <strong style="font-size: 13px; font-weight: 600;font-family: Arial, sans-serif;">Description:</strong>
                    <div style="margin-left: 0.5rem;font-family: Arial, sans-serif;font-size:13px;">${
                      ticketInfo?.Description
                    }</div>
                </div>
            </div>
        </div>
        <h4 style="font-size: 20px; font-weight: 600; font-family: 'Poppins', sans-serif; margin: 1rem 0 1rem;">
            Ticket Comments
        </h4>
        ${
          dataView?.ticketComments?.length > 0
            ? dataView.ticketComments
                .map(
                  (comment) => `
          <div style="border: 1px solid #ddd; border-radius: 5px; margin-top: 20px;">
            <div style="padding:0px 10px 10px 10px; background-color: #f8f9fa;">
              <h4 style="margin: 0;">
                <span style="color: #dc3545;">${comment.CreatedBy}</span>
                &nbsp;&nbsp;
                <small style="font-size: 12px;font-weight:400">${formatCreatedAt(
                  comment.CreatedAt
                )}</small>
              </h4>
              <p style="margin-top: 0.5rem; padding-bottom:10px;margin-bottom: 0;">${
                comment.Comment
              }</p>
            </div>
          </div>`
                )
                .join("")
            : `<div style="text-align:center;padding-top:0px;padding-bottom:15px;margin-top:30px;border:1px solid #ccc; border-radius: 5px;">No Comments Found</div>`
        }
    </div>
    `;
};
