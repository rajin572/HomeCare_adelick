export const createEnquiryEmailContent = (formData) => {
  const {
    name,
    email,
    phoneNumber,
    service,
    careFor,
    whatAreYourCareNeeds,
    nameOfLovedOne,
    lovedOneInfo,
    myInfo,
    postcode,
  } = formData;

  // Base template
  const baseTemplate = `
      <div style="font-family: Arial, sans-serif; max-width: 100%; margin: auto; padding: 20px; border: 1px solid #050A30; border-radius: 10px; background-color: #050A30;">
      <div style="text-align: center; margin-bottom: 20px;">
            <img src="https://i.ibb.co.com/T8FX8Hc/logo.png" alt="Adelick Home Care Logo" style="max-width: 100%; height: auto;" />
          </div>
        <h2 style="text-align: center; color: #68A7DE;">Adelick Home Care Inquiry</h2>
        <p style="font-size: 16px; line-height: 1.5; color: #ffffff;">
          You have received a new inquiry from <strong style="color: #68A7DE;">${name}</strong> for ${service} Service by <strong style="color: #68A7DE;">${email}</strong>.
        </p>
        <h3 style="color: #68A7DE; font-size: 18px;">Contact Details</h3>
        <ul style="font-size: 16px; line-height: 1.5; color: #ffffff;">
                 <li><strong>Name:</strong> ${name}</li>
          <li><strong>Email:</strong> <a href="mailto:${email}" style="color: #68A7DE; text-decoration: none;">${email}</a></li>
          <li><strong>Phone Number:</strong> ${phoneNumber}</li>
          <li><strong>Service:</strong> <span style="color: #68A7DE;">${
            service === "" ? "Not Specified" : service
          }</span> </li>
        </ul>
        <h3 style="color: #68A7DE; font-size: 18px;">Inquiry Details</h3>
        <ul style="font-size: 16px; line-height: 1.5; color: #ffffff;">
          <li><strong>Looking for care for:</strong> ${
            careFor === "mySelf" ? "Myself" : "A Loved One"
          }</li>
          <li><strong>Care Needs:</strong> ${whatAreYourCareNeeds}</li>
          <li><strong>Postcode:</strong> ${postcode}</li>
        </ul>
    `;

  // Additional fields for "Loved One"
  const lovedOneTemplate = `
        <h3 style="color: #68A7DE; font-size: 18px;">Loved One's Details</h3>
        <ul style="font-size: 16px; line-height: 1.5; color: #ffffff;">
          <li><strong>Name of Loved One:</strong> ${nameOfLovedOne}</li>
          <li><strong>Information about Loved One:</strong> ${lovedOneInfo}</li>
        </ul>
    `;

  // Additional fields for "Myself"
  const myInfoTemplate = `
        <h3 style="color: #68A7DE; font-size: 18px;">Personal Care Details</h3>
        <ul style="font-size: 16px; line-height: 1.5; color: #ffffff;">
          <li><strong>Information about the person:</strong> ${myInfo}</li>
        </ul>
    `;

  // Closing template
  const closingTemplate = `
        <p style="font-size: 14px; line-height: 1.5; color: #ffffff;">
          Best Regards,<br/>
          <span style="color: #68A7DE;">${name}</span>
        </p>
      </div>
    `;

  // Combine the templates based on the selected care option
  return careFor === "lovedOne"
    ? baseTemplate + lovedOneTemplate + closingTemplate
    : baseTemplate + myInfoTemplate + closingTemplate;
};
