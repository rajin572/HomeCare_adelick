import nodemailer from "nodemailer";

// Configure the transporter
const transporter = nodemailer.createTransport({
  service: "gmail", // Email service provider
  auth: {
    user: "dirrazin572@gmail.com",
    pass: "cbqf eeam qkya ugit",
  },
});

// Email sending function
export async function sendContactUserEmail(name, email, subject, message) {
  const mailOptions = {
    from: email, // sender address
    to: `info@adelikhealthcare.co.uk`,
    subject: `${email} sent you a message`, // Subject line
    text: `Hello Adlick Healthcare,\n\nYou have received a message from ${name}.`, // plain text body
    html: `
       <div style="background-color: #050A30; color:#FFFFFF; font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #68A7DE; border-radius: 10px;">
          <div style="text-align: center; margin-bottom: 20px;">
            <img src="https://i.ibb.co.com/T8FX8Hc/logo.png" alt="Adelick Home Care Logo" style="max-width: 100%; height: auto;" />
          </div>
           <h2 style="color: #68A7DE; text-align: center;">Hello, Adelick Home Care Team!</h2>
          <p style="font-size: 16px; line-height: 1.5; color: #FFFFFF;">
            You have received a message from <a href="mailto:${email}" style="color: #68A7DE; text-decoration: none;">${name}</a>.
          </p>
         
          <p style="font-size: 16px; line-height: 1.5; color: #FFFFFF;">
            <strong>Dear Adelick Home Care Team,</strong> 
            <br/>
            ${message}
          </p>

          <hr style="border-top: 1px solid #68A7DE; background-color: #68A7DE; color: #68A7DE;" />
          <p style="font-size: 14px; line-height: 1.5; color: #FFFFFF;">
            Best Regards,<br/>
            <span style="color: #68A7DE;">${name}</span>
          </p>
          <p style="font-size: 12px; color: ##FFFFFF88; text-align: center;">
            You are receiving this email because <span style="color: #68A7DE;">${name}</span> contacted you via the Adelick Home Care platform from <span 
            style="color: #68A7DE;">${email}</span>.
          </p>
        </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);

    return info;
  } catch (error) {
    throw error;
  }
}
