"use server";

import { sendContactUserEmail } from "@/utils/sendContactUsMail";

export async function sendContactEmailAction({
  name,
  email,
  subject,
  message,
}) {
  if (!name || !email || !message) {
    throw new Error("All fields are required.");
  }

  try {
    const emailResponse = await sendContactUserEmail(
      name,
      email,
      subject,
      message
    );
    return { success: true, emailResponse };
  } catch (error) {
    return { success: false, error: "Failed to send email." };
  }
}
