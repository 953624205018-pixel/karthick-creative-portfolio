# Karthick S — Portfolio with Email Backend

## Install and run
1. Open this folder in VS Code.
2. Install Node.js.
3. In the terminal, run:
   ```bash
   npm install
   ```
4. Copy `.env.example` to a new file named `.env`.
5. Fill in `EMAIL_USER`, `EMAIL_APP_PASSWORD`, and `OWNER_EMAIL`.
6. Start the server:
   ```bash
   npm start
   ```
7. Visit `http://localhost:3000`.

## Gmail SMTP setup
- Turn on 2-Step Verification for your Google account.
- Create a Google App Password from your Google Account security settings.
- Put the 16-character App Password in `EMAIL_APP_PASSWORD` (not your normal Gmail password).
- Never share or commit your `.env` file.

The contact form sends messages through the Node.js backend using Nodemailer. It will not send until valid SMTP credentials are configured. For public production hosting, use HTTPS and consider an email provider such as Brevo or Resend, plus spam protection.
