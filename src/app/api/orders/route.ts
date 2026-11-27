import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { sendOrderAlertToAdmin, sendOrderConfirmationToCustomer } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customer, cartItems, currency, subtotalAed, deliveryAed, totalAed } = body;

    // 1. Validation: Cart cannot be empty
    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      return NextResponse.json(
        { error: "Shopping bag cannot be empty." },
        { status: 400 }
      );
    }

    // 2. Validation: Required customer fields
    if (
      !customer?.firstName ||
      !customer?.lastName ||
      !customer?.email ||
      !customer?.phone ||
      !customer?.deliveryAddress ||
      !customer?.city
    ) {
      return NextResponse.json(
        { error: "Please provide all required shipping and contact details." },
        { status: 400 }
      );
    }

    // 3. Generate a luxury unique Order Number (e.g. LOJ-2026-4891)
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `LOJ-${new Date().getFullYear()}-${randomSuffix}`;

    // 4. Insert main order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert([
        {
          order_number: orderNumber,
          first_name: customer.firstName.trim(),
          last_name: customer.lastName.trim(),
          email: customer.email.trim().toLowerCase(),
          phone: customer.phone.trim(),
          country: customer.country || "United Arab Emirates",
          city: customer.city.trim(),
          delivery_address: customer.deliveryAddress.trim(),
          postal_code: customer.postalCode || null,
          payment_method: customer.paymentMethod || "card",
          special_instructions: customer.specialInstructions || null,
          currency: currency || "AED",
          subtotal: subtotalAed || 0,
          delivery_fee: deliveryAed || 0,
          total: totalAed || 0,
          status: "pending",
        },
      ])
      .select()
      .single();

    if (orderError) {
      console.error("[Orders API Error - Orders table]:", orderError);
      return NextResponse.json(
        { error: orderError.message || "Failed to create order in database." },
        { status: 500 }
      );
    }

    // 5. Insert order line items
    const lineItems = cartItems.map((item: {
      id?: string;
      slug?: string;
      title: string;
      quantity: number;
      size?: string;
      priceAed: number;
    }) => ({
      order_id: order.id,
      product_slug: item.slug || item.id || "item",
      product_title: item.title,
      quantity: item.quantity,
      size: item.size || "Standard",
      price: item.priceAed,
      currency: currency || "AED",
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(lineItems);

    if (itemsError) {
      console.error("[Orders API Error - Order Items table]:", itemsError);
      // Main order was already saved; log warning but don't fail customer experience
    }

    // 6. Send instant email notification to Atelier owner
    try {
      await sendOrderAlertToAdmin({
        orderNumber,
        customer,
        cartItems,
        currency: currency || "AED",
        totalAed: totalAed || 0,
        subtotalAed: subtotalAed || 0,
        deliveryAed: deliveryAed || 0,
      });
    } catch (emailErr) {
      console.error("[Order Email Alert Error]:", emailErr);
      // Never fail the customer's checkout if the notification email has a temporary issue
    }

    // 7. Send luxury order confirmation receipt to Customer
    try {
      await sendOrderConfirmationToCustomer({
        orderNumber,
        customer,
        cartItems,
        currency: currency || "AED",
        totalAed: totalAed || 0,
        subtotalAed: subtotalAed || 0,
        deliveryAed: deliveryAed || 0,
      });
    } catch (custEmailErr) {
      console.error("[Customer Confirmation Email Error]:", custEmailErr);
    }

    return NextResponse.json(
      {
        success: true,
        orderNumber,
        orderId: order.id,
        message: "Order placed successfully",
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unexpected server error";
    console.error("[Orders API Exception]:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
