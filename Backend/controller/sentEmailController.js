import { sendEmail } from "../mailer/sendEmail.js";

const otpStore = {}; 

export const sendOtp = async (req, res) => {
  const { email } = req.body;
  console.log('Request received to send OTP to:', email); 

  if (!email) {
    console.warn('No email provided');
    return res.status(400).json({ message: "Email is required" });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = Date.now() + 2 * 60 * 1000; 

  console.log(`Generated OTP: ${otp}, expires at: ${new Date(expiresAt).toISOString()}`);

  otpStore[email] = { otp, expiresAt }; 
  console.log('OTP stored in memory');

  try {
    await sendEmail(email, otp); 
    console.log('OTP sent to email successfully');
    res.status(200).json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error("SMTP Send Error:", err);
    res.status(500).json({ message: "Failed to send OTP" });
  }
};
