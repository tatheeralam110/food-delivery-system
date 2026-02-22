import userModel from '../models/userModel.js';
import orderModel from '../models/orderModel.js';
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// ================= PLACE ORDER (ONLY CREATE PAYMENT) =================
const placeOrder = async (req, res) => {

  const frontend_url = "http://localhost:5173";

  try {

    const line_items = req.body.items.map((item) => ({
      price_data: {
        currency: "inr",   // ✅ INR instead of USD
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100, // Stripe works in paise
      },
      quantity: item.quantity,
    }));

    // ✅ Delivery fee ₹40
    line_items.push({
      price_data: {
        currency: "inr",
        product_data: {
          name: "Delivery Charges",
        },
        unit_amount: 40 * 100,
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      line_items,
      mode: "payment",
      success_url: `${frontend_url}/verify?success=true&userId=${req.userId}`,
      cancel_url: `${frontend_url}/verify?success=false&userId=${req.userId}`,
      locale: "en",
    });

    res.json({ success: true, session_url: session.url });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error while creating payment" });
  }
};

// ================= VERIFY PAYMENT & SAVE ORDER =================
const verifyOrder = async (req, res) => {

  const { success, userId, items, amount, address } = req.body;

  try {

    if (success === "true") {

      const newOrder = new orderModel({
        userId,
        items,
        amount,
        address,
        payment: true,
      });

      await newOrder.save();

      // ✅ Clear cart after successful order
      await userModel.findByIdAndUpdate(userId, { cartData: {} });

      res.json({ success: true, message: "Order placed successfully" });

    } else {
      res.json({ success: false, message: "Payment failed" });
    }

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error while verifying payment" });
  }
};

// ================= USER ORDERS =================
const userOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.userId });
    res.json({ success: true, data: orders });
  } catch (error) {
    res.json({ success: false, message: "Error fetching orders" });
  }
};

// ================= ADMIN ORDERS =================
const listOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({});
    res.json({ success: true, data: orders });
  } catch (error) {
    res.json({ success: false, message: "Error fetching orders" });
  }
};

// ================= UPDATE STATUS =================
const updateStatus = async (req, res) => {
  try {
    await orderModel.findByIdAndUpdate(req.body.orderId, {
      status: req.body.status,
    });
    res.json({ success: true, message: "Order status updated" });
  } catch (error) {
    res.json({ success: false, message: "Error updating status" });
  }
};

export {
  placeOrder,
  verifyOrder,
  userOrders,
  listOrders,
  updateStatus
};
