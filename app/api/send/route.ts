import { NextResponse } from 'next/server';
import { Resend } from 'resend';

import { EmailTemplate } from '@/components/ui/email-template';

// Force dynamic rendering — this route must never be statically built
export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log('Request Body:', body);

    const { name, email } = body;
    if (!email || !name) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.FROM_EMAIL;

    if (!apiKey) {
      return NextResponse.json({ error: 'Email service not configured' }, { status: 503 });
    }

    // Initialize Resend inside the handler to avoid build-time errors
    const resend = new Resend(apiKey);

    const data = await resend.emails.send({
      from: fromEmail ?? 'onboarding@resend.dev',
      to: email,
      subject: 'Contact Form Submission',
      react: await EmailTemplate({ firstName: name }),
    });
    return NextResponse.json({ data, message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.log('Error', error);
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
