import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const formData = await request.formData();

    // Extract data based on your schema
    const name = formData.get("name");
    const email = formData.get("email");
    const mobile = formData.get("mobile");
    const company = formData.get("company");
    const emirate = formData.get("emirate");
    const area_of_interest = formData.get("area_of_interest");
    const inquiry_remarks = formData.get("inquiry_remarks");

    // Validate required fields
    if (!name || !email || !area_of_interest) {
      return NextResponse.json(
        { success: false, message: "Required fields are missing" },
        { status: 400 }
      );
    }

    // Send email
    await sendContactEmail({
      name,
      email,
      mobile,
      company,
      emirate,
      area_of_interest,
      inquiry_remarks
    });

    return NextResponse.json({
      success: true,
      message: "Your inquiry has been submitted successfully.",
    });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

async function sendContactEmail(data) {
  const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: process.env.MAIL_PORT,
    auth: {
      user: process.env.MAIL_USERNAME,
      pass: process.env.MAIL_PASSWORD,
    },
  });

  const mailOptions = {
    from: process.env.MAIL_FROM || data.email,
    to: process.env.HOST_EMAIL,
    subject: `New Contact Inquiry from ${data.name}`,
    text: `
      New contact inquiry:
      
      Name: ${data.name}
      Email: ${data.email}
      Mobile: ${data.mobile || 'Not provided'}
      Company: ${data.company || 'Not provided'}
      Emirate: ${data.emirate || 'Not provided'}
      Area of Interest: ${data.area_of_interest}
      Inquiry Remarks: ${data.inquiry_remarks || 'Not provided'}
    `,
    html: `
      <h2>New Contact Inquiry</h2>
      <table style="border-collapse: collapse; width: 100%;">
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;"><strong>Name:</strong></td>
          <td style="padding: 8px; border: 1px solid #ddd;">${data.name}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;"><strong>Email:</strong></td>
          <td style="padding: 8px; border: 1px solid #ddd;">${data.email}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;"><strong>Mobile:</strong></td>
          <td style="padding: 8px; border: 1px solid #ddd;">${data.mobile || 'Not provided'}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;"><strong>Company:</strong></td>
          <td style="padding: 8px; border: 1px solid #ddd;">${data.company || 'Not provided'}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;"><strong>Emirate:</strong></td>
          <td style="padding: 8px; border: 1px solid #ddd;">${data.emirate || 'Not provided'}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;"><strong>Area of Interest:</strong></td>
          <td style="padding: 8px; border: 1px solid #ddd;">${data.area_of_interest}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border: 1px solid #ddd;"><strong>Inquiry Remarks:</strong></td>
          <td style="padding: 8px; border: 1px solid #ddd;">${data.inquiry_remarks || 'Not provided'}</td>
        </tr>
      </table>
    `,
  };

  return transporter.sendMail(mailOptions);
}