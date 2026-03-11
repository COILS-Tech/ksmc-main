import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const CONTACT_TO = 'info@ksmc-group.com';

type ContactPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  subscribed: boolean;
  captchaToken: string;
};

function validatePayload(payload: ContactPayload) {
  if (!payload.firstName.trim() || !payload.lastName.trim()) {
    return 'First name and last name are required.';
  }

  if (!payload.email.trim() || !payload.email.includes('@')) {
    return 'A valid email address is required.';
  }

  if (!payload.message.trim()) {
    return 'A message is required.';
  }

  return null;
}

function getTransport() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || '587');
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error('SMTP environment variables are not configured.');
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
  });
}

async function verifyCaptcha(token: string, remoteIp: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    throw new Error('Turnstile secret key is not configured.');
  }

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      secret,
      response: token,
      ...(remoteIp ? { remoteip: remoteIp } : {}),
    }),
  });

  const result = (await response.json()) as { success?: boolean };
  return Boolean(result.success);
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ContactPayload;
    const validationError = validatePayload(payload);

    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    if (!payload.captchaToken?.trim()) {
      return NextResponse.json({ error: 'Captcha verification is required.' }, { status: 400 });
    }

    const forwardedFor = request.headers.get('x-forwarded-for');
    const remoteIp = forwardedFor?.split(',')[0]?.trim() || null;
    const captchaVerified = await verifyCaptcha(payload.captchaToken.trim(), remoteIp);

    if (!captchaVerified) {
      return NextResponse.json({ error: 'Captcha verification failed. Please try again.' }, { status: 400 });
    }

    const transporter = getTransport();
    const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER || CONTACT_TO;

    await transporter.sendMail({
      from: fromAddress,
      to: CONTACT_TO,
      replyTo: payload.email.trim(),
      subject: `KSMC contact form enquiry from ${payload.firstName.trim()} ${payload.lastName.trim()}`,
      text: [
        `First name: ${payload.firstName.trim()}`,
        `Last name: ${payload.lastName.trim()}`,
        `Email: ${payload.email.trim()}`,
        `Phone: ${payload.phone.trim() || 'Not provided'}`,
        `Subscribed to updates: ${payload.subscribed ? 'Yes' : 'No'}`,
        '',
        'Message:',
        payload.message.trim(),
      ].join('\n'),
      html: `
        <h2>KSMC Contact Form Enquiry</h2>
        <p><strong>First name:</strong> ${payload.firstName.trim()}</p>
        <p><strong>Last name:</strong> ${payload.lastName.trim()}</p>
        <p><strong>Email:</strong> ${payload.email.trim()}</p>
        <p><strong>Phone:</strong> ${payload.phone.trim() || 'Not provided'}</p>
        <p><strong>Subscribed to updates:</strong> ${payload.subscribed ? 'Yes' : 'No'}</p>
        <p><strong>Message:</strong></p>
        <p>${payload.message.trim().replace(/\n/g, '<br />')}</p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Contact form submission failed:', error);
    return NextResponse.json(
      { error: 'Unable to send your enquiry right now. Please try again shortly.' },
      { status: 500 }
    );
  }
}
