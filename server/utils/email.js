const nodemailer = require('nodemailer');
const dotenv = require('dotenv');

dotenv.config();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendBookingEmail = async (userEmail, userName, eventTitle) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userEmail,
            subject: `Booking Confirmed: ${eventTitle}`,
            html: `
        <h2>Hi ${userName}!</h2>
        <p>Your booking for the event <strong>${eventTitle}</strong> is successfully confirmed.</p>
        <p>Thank you for choosing Eventora.</p>
      `
        };
        await transporter.sendMail(mailOptions);
        console.log('Email sent successfully to', userEmail);
    } catch (error) {
        console.error('Error sending booking email:', error);
        throw error;
    }
};

const sendOTPEmail = async (userEmail, otp, type) => {
    try {
        const title = type === 'account_verification'
            ? 'Verify your Eventora Account'
            : 'Eventora Booking Verification';
        const msg = type === 'account_verification'
            ? 'Please use the following OTP to verify your new Eventora account.'
            : 'Please use the following OTP to verify and confirm your event booking.';

        const mailOptions = {
            from: `"Eventora" <${process.env.EMAIL_USER}>`,
            replyTo: process.env.EMAIL_USER,
            to: userEmail,
            subject: title,
            text: `${title}\n\n${msg}\n\nYour OTP is: ${otp}\n\nThis code expires in 5 minutes.`,
            html: `
                <div style="font-family: Arial, sans-serif; text-align: center; padding: 20px; color: #333;">
                <h2 style="color: #111;">${title}</h2>
                <p style="font-size: 16px;">${msg}</p>
                    <div style="margin: 20px auto; padding: 15px 25px; font-size: 24px; font-weight: bold; background: #f4f4f4; width: max-content; letter-spacing: 5px; border-radius: 6px;">
                    ${otp}
                </div>
                <p style="color: #777; font-size: 12px;">This code expires in 5 minutes. If you didn't request this, please ignore this email.</p>
                </div>
                `
        };
        const info = await transporter.sendMail(mailOptions);
        console.log(`OTP sent to ${userEmail} for ${type} | MessageID: ${info.messageId}`);
        return info;
    } catch (error) {
        console.error(`Error sending OTP email (${type}) to ${userEmail}:`, error);
        throw error;
    }
};

module.exports = { sendBookingEmail, sendOTPEmail };
