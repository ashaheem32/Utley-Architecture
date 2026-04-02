export const prerender = false;
import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';

export const POST: APIRoute = async ({ request }) => {
  if (request.headers.get("Content-Type")?.includes("application/json") === false) {
    return new Response(null, { status: 400 });
  }
  
  try {
    const data = await request.json();
    const { full_name, email_address, phone_number, project_type, project_vision } = data;

    if (!full_name || !email_address || !project_type || !project_vision) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), { status: 400 });
    }

    // Process variables using process.env or import.meta.env
    const host = import.meta.env.SMTP_HOST || process.env.SMTP_HOST;
    const port = Number(import.meta.env.SMTP_PORT || process.env.SMTP_PORT) || 587;
    const user = import.meta.env.SMTP_USER || process.env.SMTP_USER;
    const pass = import.meta.env.SMTP_PASS || process.env.SMTP_PASS;
    const secure = (import.meta.env.SMTP_SECURE || process.env.SMTP_SECURE) === 'true';
    const from_email = import.meta.env.SMTP_FROM || process.env.SMTP_FROM || user;

    if (!host || !user || !pass) {
      console.error("Missing SMTP configuration server-side");
      return new Response(JSON.stringify({ error: "Server configuration error" }), { status: 500 });
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: {
        user,
        pass,
      },
    });

    const mailOptions = {
        from: `"${full_name}" <${from_email}>`,
        to: user, // Send to the SMTP user account
        replyTo: email_address,
        subject: `New Project Inquiry from ${full_name} - ${project_type}`,
        text: `
Name: ${full_name}
Email: ${email_address}
Phone: ${phone_number || "Not provided"}
Project Type: ${project_type}

Vision:
${project_vision}
        `,
        html: `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8f9fa; color: #111827; padding: 40px 20px; line-height: 1.6;">
  <div style="max-width: 600px; margin: 0 auto;">
    <div style="padding-bottom: 24px; margin-bottom: 32px; border-bottom: 1px solid #e5e7eb;">
      <h2 style="font-size: 18px; font-weight: 500; color: #1f2937; margin: 0;">Utley Architecture</h2>
    </div>
    
    <h1 style="font-size: 32px; font-weight: 500; color: #111827; margin-top: 0; margin-bottom: 32px; letter-spacing: -0.02em;">Form submission</h1>
    
    <div style="font-size: 16px; color: #111827;">
      <p style="margin: 0 0 12px 0;"><strong>Full Name:</strong> ${full_name}</p>
      <p style="margin: 0 0 12px 0;"><strong>Email Address:</strong> <a href="mailto:${email_address}" style="color: #2563eb; text-decoration: underline;">${email_address}</a></p>
      <p style="margin: 0 0 12px 0;"><strong>Phone Number:</strong> ${phone_number || "Not provided"}</p>
      <p style="margin: 0 0 12px 0;"><strong>Project Type:</strong> ${project_type}</p>
      <p style="margin: 0 0 12px 0;"><strong>Project Vision:</strong> ${project_vision.replace(/\n/g, "<br/>")}</p>
    </div>
  </div>
</div>
        `,
    };

    await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ success: true, message: "Email sent successfully" }), {
      status: 200,
      headers: {
        "Content-Type": "application/json"
      }
    });

  } catch (error) {
    console.error("Error sending contact email:", error);
    return new Response(JSON.stringify({ error: "Failed to send email" }), { 
      status: 500,
      headers: {
        "Content-Type": "application/json"
      }
    });
  }
};
