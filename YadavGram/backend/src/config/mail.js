
import { Resend } from 'resend';
import dotenv from 'dotenv';

dotenv.config();

const resend = new Resend(process.env.RESEND_API_KEY);

const sendMail = async (to, otp) => {
    const { data, error } = await resend.emails.send({
        from: process.env.EMAIL_FROM,
        to: [to],
        subject: "Reset Your Password",
        html: `
            <div>
                <h2>YadavGram Password Reset</h2>
                <p>Your OTP for password reset is:</p>
                <h1>${otp}</h1>
                <p>It expires in 5 minutes.</p>
            </div>
        `
    });

    if (error) {
        throw new Error(error.message);
    }

    return data;
};

export default sendMail;
