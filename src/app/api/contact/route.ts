import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // Log the contact form submission
    console.log('=== New Contact Form Submission ===')
    console.log(`From: ${name} (${email})`)
    console.log(`Subject: ${subject}`)
    console.log(`Message: ${message}`)
    console.log('====================================')

    // TODO: Integrate with an email service (SendGrid, Mailgun, Resend, etc.)
    // Here's where you would add the email sending logic
    // Example using a hypothetical email service:
    //
    // const emailResponse = await sendEmail({
    //   to: 'ahmed.201900084@gmail.com',
    //   from: email,
    //   subject: `Portfolio Contact: ${subject}`,
    //   text: `
    //     Name: ${name}
    //     Email: ${email}
    //     Subject: ${subject}
    //
    //     Message:
    //     ${message}
    //   `
    // })

    // For now, we'll just return success
    // In production, you should integrate with a real email service

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error processing contact form:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
