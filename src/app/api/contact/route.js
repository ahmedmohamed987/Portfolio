import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

// Handle OPTIONS request for CORS preflight
export async function OPTIONS(request) {
  return new NextResponse(null, { headers: corsHeaders })
}

// Create email transporter
async function createTransporter() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  })
}

// Rate limiting in-memory store
const rateLimit = new Map()

function checkRateLimit(ip) {
  const now = Date.now()
  const limit = 5 // 5 requests per hour
  const window = 60 * 60 * 1000 // 1 hour in milliseconds

  const record = rateLimit.get(ip)

  if (!record || now > record.resetTime) {
    rateLimit.set(ip, { count: 1, resetTime: now + window })
    return true
  }

  if (record.count >= limit) {
    return false
  }

  record.count++
  return true
}

export async function POST(request) {
  try {
    // طباعة اختبارية للتأكد من قراءة المتغيرات داخل الـ Logs الخاصة بـ Vercel
    console.log("Check SMTP USER:", process.env.SMTP_USER ? "Exists" : "Not Found");

    // Get client IP for rate limiting
    const ip = request.headers.get('x-forwarded-for') || 'unknown'

    // Check rate limit
    if (!checkRateLimit(ip)) {
      console.log(`Rate limit exceeded for IP: ${ip}`)
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429, headers: corsHeaders }
      )
    }

    const body = await request.json()
    const { name, email, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400, headers: corsHeaders }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400, headers: corsHeaders }
      )
    }

    // Sanitize inputs
    const sanitizedName = name.trim().slice(0, 100)
    const sanitizedEmail = email.trim().toLowerCase().slice(0, 255)
    const sanitizedSubject = subject.trim().slice(0, 200)
    const sanitizedMessage = message.trim().slice(0, 5000)

    // Check for spam patterns (basic)
    const spamPatterns = [
      /http[s]?:\/\/[^\s]+/i,
      /<script[^>]*>.*?<\/script>/gi,
      /<iframe[^>]*>.*?<\/iframe>/gi,
    ]

    for (const pattern of spamPatterns) {
      if (pattern.test(sanitizedName) || pattern.test(sanitizedMessage)) {
        console.log(`Potential spam detected from IP: ${ip}`)
        return NextResponse.json(
          { error: 'Invalid content detected' },
          { status: 400, headers: corsHeaders }
        )
      }
    }

    // Check if SMTP credentials are configured
    if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
      console.error('SMTP credentials not configured')
      return NextResponse.json(
        { error: 'Email service not configured properly' },
        { status: 500, headers: corsHeaders }
      )
    }

    // Create transporter
    const transporter = await createTransporter()

    // Verify connection
    try {
      await transporter.verify()
      console.log('SMTP server connection verified')
    } catch (error) {
      console.error('SMTP connection failed:', error)
      return NextResponse.json(
        { error: 'Failed to connect to email server' },
        { status: 500, headers: corsHeaders }
      )
    }

    // Prepare email content
    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
          }
          .container {
            background-color: #ffffff;
            border-radius: 8px;
            padding: 30px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          .header {
            border-bottom: 2px solid #4F46E5;
            padding-bottom: 20px;
            margin-bottom: 20px;
          }
          .header h1 {
            color: #4F46E5;
            margin: 0;
            font-size: 24px;
          }
          .field {
            margin-bottom: 20px;
          }
          .label {
            font-weight: 600;
            color: #666;
            font-size: 14px;
            margin-bottom: 5px;
          }
          .value {
            color: #333;
            font-size: 16px;
            padding: 10px;
            background-color: #f9f9f9;
            border-radius: 4px;
            border-left: 3px solid #4F46E5;
          }
          .message-content {
            white-space: pre-wrap;
            word-wrap: break-word;
          }
          .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e5e5e5;
            color: #666;
            font-size: 12px;
            text-align: center;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📧 New Contact Form Submission</h1>
          </div>

          <div class="field">
            <div class="label">👤 Name</div>
            <div class="value">${escapeHtml(sanitizedName)}</div>
          </div>

          <div class="field">
            <div class="label">📧 Email</div>
            <div class="value">
              <a href="mailto:${escapeHtml(sanitizedEmail)}">${escapeHtml(sanitizedEmail)}</a>
            </div>
          </div>

          <div class="field">
            <div class="label">📌 Subject</div>
            <div class="value">${escapeHtml(sanitizedSubject)}</div>
          </div>

          <div class="field">
            <div class="label">💬 Message</div>
            <div class="value message-content">${escapeHtml(sanitizedMessage)}</div>
          </div>

          <div class="field">
            <div class="label">🕐 Submitted At</div>
            <div class="value">${new Date().toLocaleString('en-US', {
              timeZone: 'Africa/Cairo',
              dateStyle: 'full',
              timeStyle: 'long'
            })}</div>
          </div>

          <div class="footer">
            <p>This message was sent from your portfolio website contact form.</p>
            <p>IP Address: ${escapeHtml(ip)}</p>
          </div>
        </div>
      </body>
      </html>
    `

    const emailText = `
      NEW CONTACT FORM SUBMISSION
      ===========================

      From: ${sanitizedName}
      Email: ${sanitizedEmail}
      Subject: ${sanitizedSubject}

      Message:
      ${sanitizedMessage}

      ----------------
      Submitted At: ${new Date().toLocaleString('en-US', {
        timeZone: 'Africa/Cairo',
        dateStyle: 'full',
        timeStyle: 'long'
      })}
      IP Address: ${ip}
    `

    // Send email
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO,
      subject: `Portfolio Contact: ${sanitizedSubject}`,
      text: emailText,
      html: emailHtml,
      replyTo: sanitizedEmail,
    }

    const info = await transporter.sendMail(mailOptions)

    console.log('=== Email sent successfully ===')
    console.log('Message ID:', info.messageId)
    console.log('From:', sanitizedName, `<${sanitizedEmail}>`)
    console.log('Subject:', sanitizedSubject)
    console.log('==============================')

    return NextResponse.json(
      {
        message: 'Email sent successfully',
        messageId: info.messageId,
      },
      { status: 200, headers: corsHeaders }
    )
  } catch (error) {
    console.error('Error processing contact form:', error)

    // Provide more specific error messages
    if (error instanceof Error) {
      if (error.message.includes('ETIMEDOUT') || error.message.includes('ECONNREFUSED')) {
        return NextResponse.json(
          { error: 'Failed to connect to email server. Please try again later.' },
          { status: 500, headers: corsHeaders }
        )
      }

      if (error.message.includes('Invalid login') || error.message.includes('authentication failed')) {
        console.error('SMTP Authentication failed - Check credentials')
        return NextResponse.json(
          { error: 'Email service configuration error' },
          { status: 500, headers: corsHeaders }
        )
      }
    }

    return NextResponse.json(
      { error: 'Internal server error. Please try again later.' },
      { status: 500, headers: corsHeaders }
    )
  }
}

// Helper function to escape HTML to prevent XSS
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  }
  return text.replace(/[&<>"']/g, (m) => map[m])
}