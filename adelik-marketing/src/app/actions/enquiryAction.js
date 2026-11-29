"use server";

import { sendEnquiryEmail } from "@/utils/sendEnquiryMail";

export async function enquiryAction(formData) {
  try {
    // Send the email
    await sendEnquiryEmail(formData);

    return {
      success: true,
      message: "Your inquiry has been sent successfully!",
    };
  } catch (error) {
    return {
      success: false,
      error: "Failed to send your inquiry. Please try again later.",
    };
  }
}
