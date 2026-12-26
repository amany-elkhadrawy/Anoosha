const BRAND = "Anoosha";

const isResetLink = (code) => typeof code === "string" && code.startsWith("http");

const html = (code, name, subject) => {
    const reset = isResetLink(code);
    const intro = reset
        ? `<p>We received a request to reset the password for your ${BRAND} account. Click the button below to choose a new password. The link expires in 10 minutes.</p>`
        : `<p>Thanks for signing up to ${BRAND}. Use the verification code below to confirm your email address. The code expires in 10 minutes.</p>`;
    const block = reset
        ? `<p><a class="action-button" href="${code}">Reset my password</a></p>
           <p class="muted">If the button does not work, copy this link into your browser:<br /><span class="link">${code}</span></p>`
        : `<p class="code">${code}</p>`;
    const closing = reset
        ? `<p>If you did not ask to reset your password, you can ignore this email and your password will stay the same.</p>`
        : `<p>If you did not create an account, you can ignore this email.</p>`;

    return `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8" />
    <title>${subject}</title>
    <style>
        body {
            font-family: "Segoe UI", Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #fbf0f4;
            color: #2c121b;
        }
        .email-container {
            max-width: 560px;
            margin: 30px auto;
            background-color: #ffffff;
            border-radius: 12px;
            overflow: hidden;
            border: 1px solid rgba(85, 35, 60, 0.12);
        }
        .email-header {
            background-color: #55233c;
            color: #ffffff;
            padding: 22px 30px;
            font-size: 20px;
            letter-spacing: 1px;
        }
        .email-body {
            padding: 28px 30px;
            line-height: 1.65;
            font-size: 15px;
        }
        .email-body h2 {
            margin-top: 0;
            font-size: 18px;
            color: #55233c;
        }
        .code {
            font-size: 30px;
            letter-spacing: 8px;
            font-weight: 700;
            color: #55233c;
            background-color: #fdf6f8;
            border: 1px solid rgba(85, 35, 60, 0.12);
            border-radius: 10px;
            padding: 16px;
            text-align: center;
            margin: 22px 0;
        }
        .action-button {
            display: inline-block;
            margin: 18px 0;
            padding: 13px 26px;
            background-color: #55233c;
            color: #ffffff !important;
            border-radius: 999px;
            font-size: 16px;
            text-decoration: none;
        }
        .muted {
            color: #6f5763;
            font-size: 13px;
        }
        .link {
            color: #55233c;
            word-break: break-all;
        }
        .email-footer {
            background-color: #fdf6f8;
            color: #9a838d;
            padding: 16px 30px;
            font-size: 12px;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="email-header">${BRAND}</div>
        <div class="email-body">
            <h2>Hello ${name},</h2>
            ${intro}
            ${block}
            ${closing}
            <p>Best regards,<br />${BRAND}</p>
        </div>
        <div class="email-footer">
            <p>&copy; ${new Date().getFullYear()} ${BRAND}. All rights reserved.</p>
        </div>
    </div>
</body>
</html>`;
};

const text = (code, name, subject) => {
    const reset = isResetLink(code);
    const lines = [
        `Hello ${name},`,
        "",
        reset
            ? `We received a request to reset the password for your ${BRAND} account. Open this link to choose a new password (it expires in 10 minutes):`
            : `Thanks for signing up to ${BRAND}. Your verification code is:`,
        "",
        code,
        "",
        reset
            ? "If you did not ask to reset your password, you can ignore this email and your password will stay the same."
            : "Enter this code on the confirmation page to finish creating your account. If you did not create an account, you can ignore this email.",
        "",
        `Best regards,`,
        BRAND,
    ];
    return lines.join("\n");
};

module.exports = { html, text };
