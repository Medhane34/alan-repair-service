import { Resend } from 'resend';
import { NextResponse } from 'next/server';

// Initializing Resend with your specific ENV key
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, service, location, brief, priority } = body;

    // Server-side validation check
    if (!name || !email || !brief) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Attempt to send via Resend
    const { data, error } = await resend.emails.send({
      from: process.env.FROM_EMAIL || 'onboarding@resend.dev',
      to: [process.env.TO_EMAIL || 'aligoodigital@gmail.com'],
      subject: `🚨 HP DISPATCH: ${service} - ${name}`,
      replyTo: email, // This allows you to hit 'reply' to the user directly
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee;">
          <h2 style="color: #1a1a1a; text-transform: uppercase;">New Project Brief</h2>
          <hr />
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>User Email:</strong> ${email}</p>
          <p><strong>Service:</strong> ${service}</p>
          <p><strong>Location:</strong> ${location}</p>
          <p><strong>Priority:</strong> ${priority ? '🔴 24-HOUR RAPID' : 'Standard'}</p>
          <div style="background: #f9f9f9; padding: 15px; margin-top: 10px; border-radius: 4px;">
            <strong>Brief:</strong><br/>
            ${brief}
          </div>
        </div>
      `,
    });

    if (error) {
      console.error('Resend Error:', error);
      return NextResponse.json({ success: false, error }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (err) {
    console.error('API Route Error:', err);
    return NextResponse.json(
      { success: false, error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}