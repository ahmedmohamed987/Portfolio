# Contact Form Email Setup Guide

Your contact form is now configured to send emails using Gmail SMTP. Follow these steps to complete the setup:

## Step 1: Generate Gmail App Password

Since 2022, Google requires App Passwords for third-party email clients. You need to generate one:

1. Go to your Google Account security page: https://myaccount.google.com/security
2. Make sure **2-Step Verification** is enabled (it's required for App Passwords)
3. Scroll down to "How you sign in to Google" section
4. Click on **"App passwords"** (you might need to verify your password)
5. In the "Select app" dropdown, choose **"Mail"**
6. In the "Select device" dropdown, choose **"Other (Custom name)"**
7. Enter a name like "Portfolio Website" and click **"GENERATE"**
8. Google will show you a 16-character password (like: `abcd efgh ijkl mnop`)
9. **Copy this password** (you won't see it again!)

## Step 2: Configure Environment Variables

Open the `.env.local` file in your project root and update the SMTP_PASSWORD:

```env
EMAIL_FROM=ahmed.201900084@gmail.com
EMAIL_TO=ahmed.201900084@gmail.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=ahmed.201900084@gmail.com
SMTP_PASSWORD=paste_your_16_char_app_password_here
SMTP_SECURE=false
```

**Important:**
- Paste the 16-character app password **without spaces**
- For example: if Google shows `abcd efgh ijkl mnop`, enter `abcdefghijklmnop`
- Do NOT use your regular Gmail password
- Keep this file secure and never commit it to git

## Step 3: Restart the Development Server

The environment variables should reload automatically, but to be safe:

```bash
# The dev server will auto-reload when you save .env.local
# You should see "Reload env: .env.local" in the dev.log
```

## Step 4: Test the Contact Form

1. Open your portfolio in the browser (using the Preview Panel)
2. Scroll to the Contact section
3. Fill out the form with:
   - Name: Test User
   - Email: your email address
   - Subject: Test Message
   - Message: This is a test of the contact form
4. Click the send button
5. Check your Gmail inbox (and spam folder) for the message

## What You Should Receive

You'll receive a beautifully formatted email with:
- ✅ Sender's name and email
- ✅ Subject line prefixed with "Portfolio Contact:"
- ✅ The complete message
- ✅ Timestamp (in your timezone: Africa/Cairo)
- ✅ Sender's IP address
- ✅ Professional HTML formatting
- ✅ A reply-to button to easily respond

## Features Implemented

### Security
- ✅ Rate limiting (5 requests per hour per IP)
- ✅ Input sanitization and validation
- ✅ Spam detection (blocks URLs and scripts)
- ✅ XSS prevention with HTML escaping
- ✅ Secure SMTP connection with TLS

### Error Handling
- ✅ Specific error messages for different failure types
- ✅ SMTP connection verification before sending
- ✅ Detailed server-side logging
- ✅ Proper HTTP status codes

### Email Formatting
- ✅ Professional HTML email template
- ✅ Plain text fallback
- ✅ Reply-to functionality
- ✅ Formatted timestamps in your timezone
- ✅ Clean, readable layout

## Troubleshooting

### Issue: "Email service not configured properly"
**Solution:** Make sure SMTP_USER and SMTP_PASSWORD are set in .env.local

### Issue: "Failed to connect to email server"
**Solution:** Check your internet connection and verify SMTP_HOST and SMTP_PORT

### Issue: "Email service configuration error"
**Solution:** Your Gmail App Password is incorrect. Regenerate it and update .env.local

### Issue: "Too many requests"
**Solution:** Wait 1 hour before trying again (rate limiting protection)

### Issue: Email goes to spam
**Solution:**
1. Mark the email as "Not spam" in Gmail
2. Add the sender to your contacts
3. Check your spam filters in Gmail settings

### Issue: No email received
**Solution:**
1. Check dev.log for error messages: `tail -f dev.log`
2. Verify the app password is correct (16 characters, no spaces)
3. Make sure 2-Step Verification is enabled on your Google account
4. Try sending again after waiting a few minutes

## Production Deployment

When deploying to production:

1. **Never commit .env.local** to version control
2. Set the same environment variables in your hosting platform
3. Test the contact form in production
4. Monitor your email delivery rate
5. Consider using a dedicated email service (SendGrid, Resend, Mailgun) for high volume

## Server-Side Logging

All email sending attempts are logged to the console and dev.log:

```
=== Email sent successfully ===
Message ID: <unique-id>
From: Sender Name <sender@email.com>
Subject: Your Subject
==============================
```

Check the logs if you encounter any issues.

## Security Notes

- ✅ Credentials are stored in environment variables (never exposed to frontend)
- ✅ All inputs are sanitized and validated
- ✅ Rate limiting prevents abuse
- ✅ Spam detection filters malicious content
- ✅ HTML escaping prevents XSS attacks
- ✅ TLS encryption for email transmission

## Support

If you need help:
1. Check the dev.log file for error details
2. Verify all environment variables are set correctly
3. Ensure your Gmail App Password is valid
4. Make sure 2-Step Verification is enabled on your Google account

---

**Ready to use!** Just add your Gmail App Password to `.env.local` and your contact form will work perfectly.
