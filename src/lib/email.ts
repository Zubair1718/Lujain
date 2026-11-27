import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY || "";
const resend = resendApiKey ? new Resend(resendApiKey) : null;

// The email address where you want to receive new order and booking alerts
const ATELIER_ADMIN_EMAIL =
  process.env.ATELIER_NOTIFICATION_EMAIL || "zubigr13@gmail.com";

interface OrderEmailData {
  orderNumber: string;
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    city: string;
    deliveryAddress: string;
    specialInstructions?: string;
    paymentMethod?: string;
  };
  cartItems: Array<{
    title: string;
    quantity: number;
    size?: string;
    priceAed: number;
  }>;
  currency: string;
  totalAed: number;
  deliveryAed: number;
  subtotalAed: number;
}

export async function sendOrderAlertToAdmin(data: OrderEmailData) {
  if (!resend) {
    console.warn(
      "[Resend Alert] Skipping email alert because RESEND_API_KEY is not set in .env.local"
    );
    return;
  }

  const itemsHtml = data.cartItems
    .map(
      (item) => `
      <tr style="border-bottom: 1px solid #ECEFF4;">
        <td style="padding: 10px 0; font-size: 14px; color: #1E2229;">
          <strong>${item.title}</strong><br />
          <span style="font-size: 12px; color: #7A8293;">Size: ${item.size || "Standard"} · Qty: ${item.quantity}</span>
        </td>
        <td style="padding: 10px 0; font-size: 14px; text-align: right; color: #1E2229; font-weight: 600;">
          ${(item.priceAed * item.quantity).toLocaleString()} ${data.currency}
        </td>
      </tr>
    `
    )
    .join("");

  const cleanPhone = data.customer.phone.replace(/[^0-9]/g, "");
  const waGreeting = encodeURIComponent(
    `Dear ${data.customer.firstName}, thank you for choosing Lujain Atelier.\nWe have received your order #${data.orderNumber}.\nOur atelier concierge is confirming your delivery details. When is a convenient time for you?`
  );
  const waLink = `https://wa.me/${cleanPhone}?text=${waGreeting}`;

  const emailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #E2E6EE; border-radius: 12px; overflow: hidden;">
      <div style="background-color: #0E1015; padding: 28px 24px; text-align: center;">
        <h1 style="color: #C5A059; margin: 0; font-size: 24px; letter-spacing: 0.15em; font-family: Georgia, serif;">LUJAIN ATELIER</h1>
        <p style="color: #DDE2EC; margin: 6px 0 0; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase;">New Couture Order Alert</p>
      </div>

      <div style="padding: 24px;">
        <div style="background-color: #F8F9FC; border-left: 4px solid #C5A059; padding: 12px 16px; margin-bottom: 20px; border-radius: 4px;">
          <p style="margin: 0; font-size: 13px; color: #4B5565;">
            <strong>Order Reference:</strong> <span style="color: #0E1015; font-weight: 700;">${data.orderNumber}</span>
          </p>
          <p style="margin: 4px 0 0; font-size: 13px; color: #4B5565;">
            <strong>Payment Method:</strong> ${data.customer.paymentMethod?.toUpperCase() || "COD"}
          </p>
        </div>

        <h3 style="font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; color: #0E1015; margin: 0 0 10px; border-bottom: 1px solid #ECEFF4; padding-bottom: 6px;">
          Customer & Delivery Details
        </h3>
        <table style="width: 100%; font-size: 13px; color: #4B5565; margin-bottom: 24px;">
          <tr>
            <td style="padding: 4px 0; width: 120px;"><strong>Client:</strong></td>
            <td style="padding: 4px 0; color: #0E1015;">${data.customer.firstName} ${data.customer.lastName}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0;"><strong>Phone:</strong></td>
            <td style="padding: 4px 0;"><a href="tel:${data.customer.phone}" style="color: #0E1015; text-decoration: none;">${data.customer.phone}</a></td>
          </tr>
          <tr>
            <td style="padding: 4px 0;"><strong>Email:</strong></td>
            <td style="padding: 4px 0;"><a href="mailto:${data.customer.email}" style="color: #0E1015; text-decoration: none;">${data.customer.email}</a></td>
          </tr>
          <tr>
            <td style="padding: 4px 0;"><strong>City:</strong></td>
            <td style="padding: 4px 0; color: #0E1015;">${data.customer.city}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0;"><strong>Address:</strong></td>
            <td style="padding: 4px 0; color: #0E1015;">${data.customer.deliveryAddress}</td>
          </tr>
          ${
            data.customer.specialInstructions
              ? `<tr>
                  <td style="padding: 4px 0;"><strong>Sizing Notes:</strong></td>
                  <td style="padding: 4px 0; color: #0E1015;">${data.customer.specialInstructions}</td>
                </tr>`
              : ""
          }
        </table>

        <h3 style="font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; color: #0E1015; margin: 0 0 10px; border-bottom: 1px solid #ECEFF4; padding-bottom: 6px;">
          Garment Items Ordered
        </h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
          ${itemsHtml}
        </table>

        <div style="background-color: #FAFAFC; border: 1px solid #ECEFF4; border-radius: 6px; padding: 14px; text-align: right; font-size: 14px;">
          <p style="margin: 0 0 4px; color: #7A8293; font-size: 12px;">Total Amount:</p>
          <p style="margin: 0; font-size: 20px; font-weight: 700; color: #0E1015;">
            ${data.totalAed.toLocaleString()} ${data.currency}
          </p>
        </div>

        <div style="margin-top: 24px; text-align: center;">
          <a href="${waLink}" target="_blank" style="display: inline-block; background-color: #128C7E; color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-size: 13px; font-weight: 600; letter-spacing: 0.05em;">
            💬 Open WhatsApp Chat with Client
          </a>
          <p style="margin: 8px 0 0; font-size: 11px; color: #7A8293;">Tap to message client directly with pre-filled greeting</p>
        </div>
      </div>
    </div>
  `;

  try {
    await resend.emails.send({
      from: "Lujain Orders <onboarding@resend.dev>",
      to: [ATELIER_ADMIN_EMAIL],
      subject: `🛍️ New Order: ${data.orderNumber} - ${data.customer.firstName} ${data.customer.lastName}`,
      html: emailHtml,
    });
    console.log(`[Resend] Order alert sent to ${ATELIER_ADMIN_EMAIL}`);
  } catch (error) {
    console.error("[Resend Error] Failed to send order email alert:", error);
  }
}

export async function sendInquiryAlertToAdmin(data: {
  fullName: string;
  email: string;
  phone?: string | null;
  inquiryType?: string;
  message: string;
}) {
  if (!resend) {
    console.warn(
      "[Resend Alert] Skipping email alert because RESEND_API_KEY is not set in .env.local"
    );
    return;
  }

  const emailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #E2E6EE; border-radius: 12px; overflow: hidden;">
      <div style="background-color: #0E1015; padding: 28px 24px; text-align: center;">
        <h1 style="color: #C5A059; margin: 0; font-size: 24px; letter-spacing: 0.15em; font-family: Georgia, serif;">LUJAIN ATELIER</h1>
        <p style="color: #DDE2EC; margin: 6px 0 0; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase;">New Private Salon / Fitting Request</p>
      </div>

      <div style="padding: 24px;">
        <h3 style="font-size: 14px; text-transform: uppercase; letter-spacing: 0.08em; color: #0E1015; margin: 0 0 10px; border-bottom: 1px solid #ECEFF4; padding-bottom: 6px;">
          Client Inquiry Details
        </h3>
        <table style="width: 100%; font-size: 13px; color: #4B5565; margin-bottom: 20px;">
          <tr>
            <td style="padding: 4px 0; width: 120px;"><strong>Client:</strong></td>
            <td style="padding: 4px 0; color: #0E1015;">${data.fullName}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0;"><strong>Service:</strong></td>
            <td style="padding: 4px 0; color: #C5A059; font-weight: 600;">${data.inquiryType || "General Consultation"}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0;"><strong>Phone:</strong></td>
            <td style="padding: 4px 0;"><a href="tel:${data.phone || ""}" style="color: #0E1015; text-decoration: none;">${data.phone || "Not provided"}</a></td>
          </tr>
          <tr>
            <td style="padding: 4px 0;"><strong>Email:</strong></td>
            <td style="padding: 4px 0;"><a href="mailto:${data.email}" style="color: #0E1015; text-decoration: none;">${data.email}</a></td>
          </tr>
        </table>

        <div style="background-color: #FAFAFC; border: 1px solid #ECEFF4; border-radius: 6px; padding: 14px; font-size: 13px; color: #1E2229; line-height: 1.6;">
          <strong>Client Message / Preferred Dates:</strong>
          <p style="margin: 6px 0 0; white-space: pre-wrap;">${data.message}</p>
        </div>
      </div>
    </div>
  `;

  try {
    await resend.emails.send({
      from: "Lujain Concierge <onboarding@resend.dev>",
      to: [ATELIER_ADMIN_EMAIL],
      subject: `💌 New Salon Booking Request: ${data.fullName}`,
      html: emailHtml,
    });
    console.log(`[Resend] Inquiry alert sent to ${ATELIER_ADMIN_EMAIL}`);
  } catch (error) {
    console.error("[Resend Error] Failed to send inquiry email alert:", error);
  }
}
