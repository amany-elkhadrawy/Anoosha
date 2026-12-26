const nodemailer = require("nodemailer");
const { html, text } = require("./emailTemplate");


const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.USER_EMAIL,
        pass: process.env.USER_PASS,
    },
})

const sendEmail = async (to, subject, name, code) => {
    try {
        const info = await transporter.sendMail({
            from: `"Anoosha" <${process.env.USER_EMAIL}>`,
            to,
            subject,
            text: text(code, name, subject),
            html: html(code, name, subject)
        });

        console.log("Message sent: %s", info.messageId);
    } catch (err) {
        console.error("Error while sending mail:", err);
    }
}

module.exports = sendEmail
