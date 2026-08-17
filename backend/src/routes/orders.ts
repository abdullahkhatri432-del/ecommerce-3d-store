/* @ts-nocheck */
import { Router, type Request, type Response } from "express";
import { prisma } from "../index";
import Stripe from "stripe";

const router = Router();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
});

// POST /api/orders - Create order and Stripe checkout session
router.post("/", async (req: Request, res: Response) => {
  try {
    // @ts-ignore - headers accessed dynamically for flexibility
    const userId = req.headers["x-user-id"] || req.headers["user-id"] || "";
    const { items, totalAmount } = req.body;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // Validate each item: check product exists, has stock, and calculate total
    let calculatedTotal = 0;
    const orderItems: Array<{ productId: string; quantity: number; price: number }> = [];

    // First, fetch all products and validate
    const productIds = [...new Set(items.map((it: any) => it.productId))];
    const productsMap = new Map<string, any>();

    for (const pid of productIds) {
      const product = await prisma.product.findUnique({
        where: { id: pid },
      });
      if (!product) {
        return res.status(404).json({ message: `Product ${pid} not found` });
      }
      productsMap.set(pid, product);
    }

    // Validate stock and calculate total
    for (const item of items) {
      const product = productsMap.get(item.productId)!;
      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}. Available: ${product.stock}`,
        });
      }
      const itemTotal = product.price * item.quantity;
      calculatedTotal += itemTotal;
      orderItems.push({
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
      });
    }

    // Build line items for Stripe
    const lineItems = items.map((item: any) => {
      const product = productsMap.get(item.productId);
      if (!product) return null;
      return {
        price_data: {
          currency: "usd",
          product_data: {
            name: product.name,
          },
          unit_amount: Math.round(product.price * 100),
        },
        quantity: item.quantity,
      };
    }) as any;

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${process.env.CLIENT_URL}/order-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/cart`,
      metadata: { userId },
    });

    // Create order in database (pending payment)
    const order = await prisma.order.create({
      data: {
        user: { connect: { id: userId } },
        items: {
          create: orderItems,
        },
        totalAmount: calculatedTotal,
        status: "pending",
        paymentIntent: session.id,
      },
      include: {
        items: { include: { product: true } },
      },
    });

    res.json({
      order,
      sessionId: session.id,
      checkoutUrl: session.url,
    });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ message: "Error creating order" });
  }
});

// GET /api/orders/:id - Get order status
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const userId =
      (req.headers["x-user-id"] as string | undefined) ||
      (req.headers["user-id"] as string | undefined);
    const orderId = req.params.id;

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        items: { include: { product: true } },
      },
    });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Check ownership
    if (order.userId !== userId) {
      return res.status(403).json({ message: "Unauthorized - not your order" });
    }

    res.json(order);
  } catch (error) {
    console.error("Error fetching order:", error);
    res.status(500).json({ message: "Error fetching order" });
  }
});

export default router;