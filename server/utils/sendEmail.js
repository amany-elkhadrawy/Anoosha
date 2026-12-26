const nodemailer = require("nodemailer");
const template = require("./emailTemplate");


const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.USER_EMAIL,
        pass: process.env.USER_PASS,
    },
})

const sendEmail =async  (to,subject,name,code)=> {
    try {
  const info = await transporter.sendMail({
    from: process.env.USER_EMAIL,
    to,
    subject,
    html:template(code,name,subject)
  });

  console.log("Message sent: %s", info.messageId);
  // Preview URL is only available when using an Ethereal test account
  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
} catch (err) {
  console.error("Error while sending mail:", err);
}
    
}

module.exports=sendEmail