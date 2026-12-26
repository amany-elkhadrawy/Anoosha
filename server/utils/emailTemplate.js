const template = (code, name, subject) => `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8" />
    <title>${subject}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f4f4f4;
        }
        .email-container {
            max-width: 600px;
            margin: 30px auto;
            background-color: #ffffff;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }
        .email-header {
            background-color: #1f2937;
            color: #ffffff;
            padding: 20px;
            text-align: center;
        }
        .email-body {
            padding: 30px;
            color: #333333;
            line-height: 1.6;
        }
        .email-body h2 {
            margin-top: 0;
            color: #1f2937;
        }
        .activation-button {
            display: inline-block;
            margin: 20px 0;
            padding: 12px 28px;
            background-color: #2563eb;
            color: #ffffff !important;
            border-radius: 6px;
            font-size: 20px;
            letter-spacing: 4px;
            text-decoration: none;
        }
        .email-footer {
            background-color: #f4f4f4;
            color: #777777;
            padding: 15px 30px;
            font-size: 12px;
            text-align: center;
        }
        .email-footer a {
            color: #2563eb;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="email-header">
            <h1>E-commerce store</h1>
        </div>
        <div class="email-body">
            <h2>Hello ${name},</h2>
            ${typeof code === "number"
                ? `<p>Thank you for signing up with E-commerce store. To complete your registration, please use the verification code below.</p>`
                : `<p>There is a verify link to reset your password. Please use the code below.</p>`}
            <h2 class="activation-button">${code}</h2>
            <p>If you did not sign up for this account, please ignore this email.</p>
            <p>Best regards,<br />E-commerce store Team</p>
        </div>
        <div class="email-footer">
            <p>&copy; ${new Date().getFullYear()} E-commerce store. All rights reserved.</p>
            <p><a href="[SupportLink]">Contact Support</a> | <a href="[UnsubscribeLink]">Unsubscribe</a></p>
        </div>
    </div>
</body>
</html>`;

module.exports = template;