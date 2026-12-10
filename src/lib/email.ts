import { Resend } from "resend";

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY?.trim() || "";
  return apiKey ? new Resend(apiKey) : null;
}

function getAdminEmail(): string {
  return process.env.ATELIER_NOTIFICATION_EMAIL?.trim() || "contact@lujainemb.com";
}

async function sendEmailSafely(
  resend: Resend,
  payload: Parameters<Resend["emails"]["send"]>[0],
  label: string
) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const result = await resend.emails.send(payload);
    if (!result.error) {
      console.log(`[Resend] ${label} sent:`, result.data?.id || "ok");
      return;
    }

    const msg = result.error.message || JSON.stringify(result.error);
    const isRateLimit =
      msg.toLowerCase().includes("rate") ||
      msg.toLowerCase().includes("too many") ||
      (result.error as { statusCode?: number }).statusCode === 429;

    if (isRateLimit && attempt === 0) {
      await new Promise((resolve) => setTimeout(resolve, 650));
      continue;
    }

    console.error(`[Resend Error] ${label} failed:`, msg);
    return;
  }
}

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
  const resend = getResendClient();
  const adminEmail = getAdminEmail();
  if (!resend) {
    console.warn(
      "[Resend Alert] Skipping email alert because RESEND_API_KEY is not set."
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
    await sendEmailSafely(
      resend,
      {
        from: "Lujain Orders <contact@lujainemb.com>",
        to: [adminEmail],
        replyTo: data.customer.email || adminEmail,
        subject: `🛍️ New Order: ${data.orderNumber} - ${data.customer.firstName} ${data.customer.lastName}`,
        html: emailHtml,
      },
      `Order alert to ${adminEmail}`
    );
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
  const resend = getResendClient();
  const adminEmail = getAdminEmail();
  if (!resend) {
    console.warn(
      "[Resend Alert] Skipping email alert because RESEND_API_KEY is not set."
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
    await sendEmailSafely(
      resend,
      {
        from: "Lujain Concierge <contact@lujainemb.com>",
        to: [adminEmail],
        replyTo: data.email || adminEmail,
        subject: `💌 New Salon Booking Request: ${data.fullName}`,
        html: emailHtml,
      },
      `Inquiry alert to ${adminEmail}`
    );
  } catch (error) {
    console.error("[Resend Error] Failed to send inquiry email alert:", error);
  }
}

export async function sendOrderConfirmationToCustomer(data: OrderEmailData) {
  const resend = getResendClient();
  const adminEmail = getAdminEmail();
  if (!resend) {
    console.warn(
      "[Resend Alert] Skipping customer confirmation email because RESEND_API_KEY is not set."
    );
    return;
  }

  const itemsHtml = data.cartItems
    .map(
      (item) => `
      <tr style="border-bottom: 1px solid #ECEFF4;">
        <td style="padding: 12px 0; font-size: 14px; color: #1E2229;">
          <strong style="color: #0E1015;">${item.title}</strong><br />
          <span style="font-size: 12px; color: #7A8293;">Size: ${item.size || "Standard"} · Qty: ${item.quantity}</span>
        </td>
        <td style="padding: 12px 0; font-size: 14px; text-align: right; color: #0E1015; font-weight: 600;">
          ${(item.priceAed * item.quantity).toLocaleString()} ${data.currency}
        </td>
      </tr>
    `
    )
    .join("");

  const emailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #E2E6EE; border-radius: 12px; overflow: hidden;">
      <div style="background-color: #0E1015; padding: 36px 24px; text-align: center;">
        <h1 style="color: #C5A059; margin: 0; font-size: 26px; letter-spacing: 0.18em; font-family: Georgia, serif;">LUJAIN ATELIER</h1>
        <p style="color: #DDE2EC; margin: 8px 0 0; font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase;">Dubai Design District (d3)</p>
      </div>

      <div style="padding: 32px 24px;">
        <div style="text-align: center; margin-bottom: 28px;">
          <span style="display: inline-block; background-color: rgba(197, 160, 89, 0.12); color: #9E7A36; padding: 6px 16px; border-radius: 20px; font-size: 12px; font-weight: 600; letter-spacing: 0.08em; margin-bottom: 12px;">
            Order Confirmed: ${data.orderNumber}
          </span>
          <h2 style="font-family: Georgia, serif; font-size: 24px; color: #0E1015; margin: 0 0 8px;">Order Received with Pleasure</h2>
          <p style="font-size: 14px; color: #6E7687; line-height: 1.6; margin: 0 auto; max-width: 480px;">
            Dear ${data.customer.firstName}, thank you for choosing Lujain. We have received your couture order and our artisans are preparing your garments.
          </p>
        </div>

        <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #0E1015; margin: 0 0 8px; border-bottom: 1px solid #ECEFF4; padding-bottom: 6px;">
          Your Order Summary
        </h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
          ${itemsHtml}
        </table>

        <div style="background-color: #FAFAFC; border: 1px solid #ECEFF4; border-radius: 8px; padding: 16px; margin-bottom: 24px;">
          <div style="display: flex; justify-content: space-between; font-size: 13px; color: #6E7687; margin-bottom: 6px;">
            <span>Subtotal:</span>
            <span style="color: #0E1015; font-weight: 500;">${data.subtotalAed.toLocaleString()} ${data.currency}</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 13px; color: #6E7687; margin-bottom: 8px;">
            <span>Delivery:</span>
            <span style="color: #0E1015; font-weight: 500;">${data.deliveryAed === 0 ? "Complimentary" : `${data.deliveryAed} ${data.currency}`}</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 16px; font-weight: 700; color: #0E1015; padding-top: 8px; border-top: 1px solid #E2E6EE;">
            <span>Total:</span>
            <span style="color: #C5A059;">${data.totalAed.toLocaleString()} ${data.currency}</span>
          </div>
        </div>

        <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #0E1015; margin: 0 0 8px; border-bottom: 1px solid #ECEFF4; padding-bottom: 6px;">
          Delivery & Payment
        </h3>
        <table style="width: 100%; font-size: 13px; color: #6E7687; margin-bottom: 28px;">
          <tr>
            <td style="padding: 4px 0; width: 120px;"><strong>Destination:</strong></td>
            <td style="padding: 4px 0; color: #0E1015;">${data.customer.deliveryAddress}, ${data.customer.city}</td>
          </tr>
          <tr>
            <td style="padding: 4px 0;"><strong>Payment:</strong></td>
            <td style="padding: 4px 0; color: #0E1015;">${data.customer.paymentMethod?.toUpperCase() || "COD"}</td>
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

        <div style="padding: 16px; background-color: #F8F9FC; border: 1px solid #E2E6EE; border-radius: 8px; font-size: 13px; color: #6E7687; text-align: center; line-height: 1.6;">
          <p style="margin: 0 0 6px; font-weight: 600; color: #0E1015;">What Happens Next?</p>
          <p style="margin: 0 0 8px;">Our atelier concierge will contact you via WhatsApp or phone to confirm sizing details and coordinate delivery.</p>
          <p style="margin: 0; font-size: 12px;">Hotline: <strong style="color: #0E1015;">+971 4 290 0000</strong> · Dubai Design District (d3), Building 7</p>
        </div>
      </div>
    </div>
  `;

  try {
    await sendEmailSafely(
      resend,
      {
        from: "Lujain Atelier <contact@lujainemb.com>",
        to: [data.customer.email],
        replyTo: adminEmail,
        subject: `Order Confirmation: ${data.orderNumber} | LUJAIN ATELIER`,
        html: emailHtml,
      },
      `Customer confirmation to ${data.customer.email}`
    );
  } catch (error) {
    console.error("[Resend Error] Failed to send customer confirmation email:", error);
  }
}
