import { config } from 'dotenv'
import nodemailer from 'nodemailer'
config()

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_NAME,
        pass: process.env.EMAIL_PASSWORD
    }
})

const sendOtpEmail = async (to, otp) => {
    await transporter.sendMail({
        from: `"Auth Service" <${process.env.EMAIL_NAME}>`,
        to,
        subject: 'Email verification code',
        html: `
            <h2>Email confirmation</h2>
            <p>Your confirmation code</p>
            <h1>${otp}</h1>
            <p>Code expires in 5 minutes</p>
        `
    })
}

export { sendOtpEmail }