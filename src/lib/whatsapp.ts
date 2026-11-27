/**
 * CallMeBot WhatsApp Notification Helper (100% Free)
 * Sends automated WhatsApp alerts to the Atelier owner's phone.
 */

interface WhatsAppOrderPayload {
  orderNumber: string;
  customer: {
    firstName: string;
    lastName: string;
    phone: string;
    city: string;
    deliveryAddress: string;
    paymentMethod?: string;
  };
  cartItems: Array<{
    title: string;
    quantity: number;
    size?: string;
    priceAed: number;
  }>;
  totalAed: number;
  currency: string;
}

export async function sendWhatsAppOrderAlert(data: WhatsAppOrderPayload) {
  const phone = process.env.WHATSAPP_PHONE?.trim();
  const apiKey = process.env.WHATSAPP_APIKEY?.trim();

  if (!phone || !apiKey) {
    console.log(
      "[WhatsApp Alert] WHATSAPP_PHONE or WHATSAPP_APIKEY not set in .env.local. Skipping WhatsApp ping."
    );
    return;
  }

  // Format clean bulleted items for WhatsApp
  const itemsText = data.cartItems
    .map((item) => `• ${item.title} (${item.size || "Standard"}) x${item.quantity}`)
    .join("\n");

  const message = `✨ *LUJAIN ATELIER - NEW ORDER* ✨\n\n` +
    `*Order Ref:* ${data.orderNumber}\n` +
    `*Client:* ${data.customer.firstName} ${data.customer.lastName}\n` +
    `*Phone:* ${data.customer.phone}\n` +
    `*City:* ${data.customer.city}\n` +
    `*Address:* ${data.customer.deliveryAddress}\n` +
    `*Payment:* ${data.customer.paymentMethod?.toUpperCase() || "COD"}\n\n` +
    `*Garments Ordered:*\n${itemsText}\n\n` +
    `*Total:* ${data.totalAed.toLocaleString()} ${data.currency}`;

  try {
    const encodedText = encodeURIComponent(message);
    // Format phone: remove any '+' or spaces for the API
    const cleanPhone = phone.replace(/[^0-9]/g, "");

    const url = `https://api.callmebot.com/whatsapp.php?phone=${cleanPhone}&text=${encodedText}&apikey=${apiKey}`;
    
    const response = await fetch(url, { method: "GET" });
    if (response.ok) {
      console.log(`[WhatsApp Alert] Sent successfully to ${cleanPhone}`);
    } else {
      console.warn(`[WhatsApp Alert] CallMeBot responded with status: ${response.status}`);
    }
  } catch (error) {
    console.error("[WhatsApp Alert Error]:", error);
    // Never fail order processing if WhatsApp ping has an issue
  }
}
