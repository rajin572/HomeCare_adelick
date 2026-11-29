import nodemailer from "nodemailer";
import { createEnquiryEmailContent } from "./enquiryMessageTemp";

// Nodemailer configuration
const transporter = nodemailer.createTransport({
  service: "gmail", // Email service provider
  auth: {
    user: "dirrazin572@gmail.com",
    pass: "cbqf eeam qkya ugit",
  },
});

// Send email function
export const sendEnquiryEmail = async (formData) => {
  try {
    const emailContent = createEnquiryEmailContent(formData); // Generate email HTML

    const mailOptions = {
      from: `Adelick Home Care`, // Sender address
      to: "info@adelikhealthcare.co.uk", // Recipient email address
      subject: `${formData.name} Has Sent an Inquiry Message for ${formData.service} Service by : ${formData.email} `, // Email subject
      html: emailContent, // Email content (HTML)
    };

    // Send the email
    const info = await transporter.sendMail(mailOptions);

    return info;
  } catch (error) {
    throw error;
  }
};
