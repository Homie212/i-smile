import nodemailer from 'nodemailer'
import type { NextRequest } from 'next/server'

export const runtime = 'nodejs'

const recipientEmail = 'itukur212@gmail.com'

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { name, email, subject, message } = body

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ success: false, error: 'Missing required fields' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  if (!validateEmail(email)) {
    return new Response(JSON.stringify({ success: false, error: 'Invalid email format' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const smtpHost = process.env.SMTP_HOST
  const smtpPort = Number(process.env.SMTP_PORT ?? 587)
  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS
  const smtpSecure = process.env.SMTP_SECURE === 'true'

  if (!smtpHost || !smtpUser || !smtpPass) {
    return new Response(JSON.stringify({ success: false, error: 'Email service is not configured.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    await transporter.sendMail({
      from: `Portfolio Contact <${smtpUser}>`,
      to: recipientEmail,
      subject: subject ? `Portfolio message: ${subject}` : 'Portfolio contact form submission',
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || 'No subject'}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #111;">
          <h2>New contact form submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject || 'No subject'}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br/>')}</p>
        </div>
      `,
    })

    return new Response(JSON.stringify({ success: true, message: 'Thank you for your message! I will get back to you soon.' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    console.error('Contact form error', error)
    return new Response(JSON.stringify({ success: false, error: 'Failed to send email.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
