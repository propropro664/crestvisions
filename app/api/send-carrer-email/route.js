import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const config = {
  api: {
    bodyParser: false,
  },
};

export async function POST(request) {
  try {
    const formData = await request.formData();

    const full_name = formData.get("full_name");
    const email = formData.get("email");
    const country = formData.get("country");
    const resume = formData.get("resume");

    // Validations
    if (!full_name || !email || !country || !resume) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    // File size validation (5MB = 5 * 1024 * 1024 bytes)
    if (resume.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, message: "Resume file size should not exceed 5MB" },
        { status: 400 }
      );
    }

    // Upload file
    const bytes = await resume.arrayBuffer();
    const fileBuffer = Buffer.from(bytes);

    // Send email
    await sendEmailWithAttachment(full_name, email, country, fileBuffer, resume.name);

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully.",
    });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error", error },
      { status: 500 }
    );
  }
}
async function sendEmailWithAttachment(full_name, email, country, fileBuffer, filename) {
  const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: process.env.MAIL_PORT,
    auth: {
      user: process.env.MAIL_USERNAME,
      pass: process.env.MAIL_PASSWORD,
    },
  });

  const mailOptions = {
    from: email,
    to: process.env.HOST_EMAIL,
    subject: `New Job Application from ${full_name}`,
    text: `You received a new application:\n\nName: ${full_name}\nEmail: ${email}\nCountry: ${country}`,
    html: `
      <p><strong>You received a new application:</strong></p>
      <ul>
        <li><strong>Name:</strong> ${full_name}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Country:</strong> ${country}</li>
      </ul>
    `,
    attachments: [{ filename, content: fileBuffer }],
  };

  return transporter.sendMail(mailOptions);
}