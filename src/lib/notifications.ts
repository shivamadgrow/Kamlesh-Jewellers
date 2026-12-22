import nodemailer from "nodemailer";

export async function sendLeadNotifications(lead: {
  id: string;
  type: string;
  name: string;
  phone: string;
  email?: string;
  message?: string;
  metalPreference?: string;
  budgetRange?: string;
  piercingType?: string;
  preferredDate?: string;
  preferredTime?: string;
}) {
  // 1. Optional SMTP Email notification
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const notifyTo = process.env.NOTIFY_EMAIL || process.env.SMTP_USER;
      await transporter.sendMail({
        from: `"Rajendra Jewellers Pvt. Ltd. Concierge" <${process.env.SMTP_USER}>`,
        to: notifyTo,
        subject: `New ${lead.type.replace(/_/g, " ")} Lead — ${lead.name} (${lead.phone})`,
        html: `
          <div style="font-family:sans-serif;color:#111;max-width:560px">
            <h2 style="border-bottom:1px solid #F0A514;padding-bottom:8px;">New Customer Enquiry</h2>
            <p><strong>Type:</strong> ${lead.type}</p>
            <p><strong>Name:</strong> ${lead.name}</p>
            <p><strong>Phone / WhatsApp:</strong> ${lead.phone}</p>
            ${lead.email ? `<p><strong>Email:</strong> ${lead.email}</p>` : ""}
            ${lead.metalPreference ? `<p><strong>Metal:</strong> ${lead.metalPreference}</p>` : ""}
            ${lead.budgetRange ? `<p><strong>Budget:</strong> ${lead.budgetRange}</p>` : ""}
            ${lead.piercingType ? `<p><strong>Piercing:</strong> ${lead.piercingType}</p>` : ""}
            ${lead.preferredDate ? `<p><strong>Preferred Date/Time:</strong> ${lead.preferredDate} ${lead.preferredTime || ""}</p>` : ""}
            ${lead.message ? `<p><strong>Notes:</strong> ${lead.message}</p>` : ""}
            <hr/>
            <p style="font-size:12px;color:#666">Lead ID: ${lead.id} • Rajendra Jewellers Pvt. Ltd. Admin</p>
          </div>
        `,
      });
    } catch (err) {
      console.warn("SMTP notification failed (non-blocking):", err);
    }
  }

  // 2. Optional WhatsApp Cloud API notification
  if (process.env.WHATSAPP_CLOUD_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID) {
    try {
      const recipient = process.env.WHATSAPP_ADMIN_RECIPIENT || "919712057444";
      await fetch(
        `https://graph.facebook.com/v20.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.WHATSAPP_CLOUD_TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: recipient,
            type: "text",
            text: {
              body: `New ${lead.type} lead at Rajendra Jewellers Pvt. Ltd.:\nName: ${lead.name}\nPhone: ${lead.phone}\nNotes: ${lead.message || lead.piercingType || lead.metalPreference || "—"}`,
            },
          }),
        }
      );
    } catch (err) {
      console.warn("WhatsApp Cloud notification failed (non-blocking):", err);
    }
  }
}
