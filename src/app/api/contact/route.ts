import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
  const body = await request.json();
  const result = contactSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const { name, company, email, phone, service, budget, message } = result.data;

  const apiKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.CONTACT_EMAIL;

  if (!apiKey || !contactEmail) {
    return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: "Website <onboarding@resend.dev>",
    to: contactEmail,
    subject: `Ný fyrirspurn frá ${name} — ${company}`,
    text: [
      `Nafn: ${name}`,
      `Fyrirtæki: ${company}`,
      `Netfang: ${email}`,
      `Sími: ${phone || "—"}`,
      `Þjónusta: ${service}`,
      `Fjárhagsáætlun: ${budget}`,
      `Skilaboð:\n${message || "—"}`,
    ].join("\n"),
    replyTo: email,
  });

  if (error) {
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
