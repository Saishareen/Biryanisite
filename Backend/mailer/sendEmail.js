import nodemailer from 'nodemailer'; 
import dotenv from 'dotenv';

dotenv.config();

export const transporter = nodemailer.createTransport({
    secure: true,
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT),
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD
    }
});

transporter.verify((error, success)=>{
    if(error){
        console.log('smtp is error',error);
    }else{
        console.log('Ready for send emails');
    }
})

export const sendEmail = async (email,otp) =>{
    const mailOptions = {
        from: `"vasmiGroup.com"<${process.env.SMTP_USER}>`,
        to: email,
        subject: "verify your OTP",
        html:`
        <!DOCTYPE html>
        <html lang="en">
        <head>
    <meta charset="UTF-8" />
    <title>Email Verification</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: #f5f5f5;">
    <table width="100%" cellspacing="0" cellpadding="0" style="background-color: #f5f5f5; padding: 30px 0;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 10px; overflow: hidden; box-shadow: 0 0 10px rgba(0,0,0,0.1); font-family: Arial, sans-serif;">
            <tr>
              <td style="background-color: #007bff; padding: 20px; text-align: center; color: #ffffff;">
                <h1 style="margin: 0; font-size: 24px;">Vasmi Group</h1>
              </td>
            </tr>
            <tr>
              <td style="padding: 30px;">
                <h2 style="margin-top: 0; color: #333;">Email Verification</h2>
                <p style="font-size: 16px; color: #555;">
                  Hello,<br><br>
                  Please use the following verification code to complete your login or registration process.
                </p>
            
                <p style="text-align: center; margin: 30px 0;">
                  <span style="font-size: 32px; letter-spacing: 5px; color: #000; font-weight: bold;">${otp}</span>
                </p>
                <p style="font-size: 14px; color: #999;">
                  This code is valid for the next <strong>2 minutes</strong>. If you didn’t request this code, please ignore this email.
                </p>
                <p style="font-size: 14px; color: #999; margin-top: 40px;">
                  Thanks,<br />
                  <strong>Vasmi Group Team</strong>
                </p>
              </td>
            </tr>
            <tr>
              <td style="background-color: #f0f0f0; text-align: center; padding: 20px; font-size: 12px; color: #888;">
                &copy; 2025 Vasmi Group. All rights reserved.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>

`,
    };
    await transporter.sendMail(mailOptions);
    
}