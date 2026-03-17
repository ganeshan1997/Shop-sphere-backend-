import express from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ======================================================
   ================== ADMIN ROUTES ======================
====================================================== */

// GET ALL ORDERS (ADMIN)

router.get("/admin", protect, async (req, res) => {

  try {

    if (req.user.role !== "admin")
      return res.status(401).json({ message: "Admin only" });

    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

});


// UPDATE ORDER STATUS (ADMIN)

router.put("/admin/:id", protect, async (req, res) => {

  try {

    if (req.user.role !== "admin")
      return res.status(401).json({ message: "Admin only" });

    const order = await Order.findById(req.params.id);

    if (!order)
      return res.status(404).json({ message: "Order not found" });

    order.status = req.body.status;

    await order.save();

    res.json({ message: "Status updated successfully" });

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

});


/* ======================================================
   =================== USER ROUTES ======================
====================================================== */


// CREATE ORDER

router.post("/", protect, async (req, res) => {

  try {

    const {
      items,
      shippingAddress,
      subtotal,
      gst,
      delivery,
      total,
      paymentMethod,
      paymentDetails
    } = req.body;

    const order = new Order({

      user: req.user._id,
      items,
      shippingAddress,
      subtotal,
      gst,
      delivery,
      total,
      paymentMethod,
      paymentDetails

    });

    const createdOrder = await order.save();

    res.status(201).json(createdOrder);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

});


// GET MY ORDERS

router.get("/my", protect, async (req, res) => {

  try {

    const orders = await Order.find({
      user: req.user._id,
      hiddenByUser: false
    }).sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

});


/* ======================================================
   ================= DELETE ORDER =======================
====================================================== */

router.delete("/:id", protect, async (req, res) => {

  try {

    const order = await Order.findById(req.params.id);

    if (!order)
      return res.status(404).json({ message: "Order not found" });

    if (order.user.toString() !== req.user._id.toString())
      return res.status(401).json({ message: "Not authorized" });

    order.hiddenByUser = true;

    await order.save();

    res.json({ message: "Order removed" });

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

});


/* ======================================================
   ================= RETURN =============================
====================================================== */

router.put("/:id/return", protect, async (req, res) => {

  try {

    const { bankName, accountNo, ifsc, branch } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order)
      return res.status(404).json({ message: "Order not found" });

    order.returnRequested = true;

    order.returnDetails = {
      bankName,
      accountNo,
      ifsc,
      branch,
      requestedAt: new Date()
    };

    order.status = "Return Requested";

    await order.save();

    res.json({ message: "Return request submitted" });

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

});


/* ======================================================
   ================= EXCHANGE ===========================
====================================================== */

router.put("/:id/exchange", protect, async (req, res) => {

  try {

    const { reason, description } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order)
      return res.status(404).json({ message: "Order not found" });

    order.exchangeRequested = true;

    order.exchangeDetails = {
      reason,
      description,
      requestedAt: new Date()
    };

    order.status = "Exchange Requested";

    await order.save();

    res.json({ message: "Exchange request submitted" });

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

});


/* ======================================================
   ================= REVIEW =============================
====================================================== */

router.put("/:id/review", protect, async (req, res) => {

  try {

    const { rating, review } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order)
      return res.status(404).json({ message: "Order not found" });

    order.rating = rating;
    order.review = review;
    order.reviewDate = new Date();

    await order.save();

    res.json({ message: "Review saved" });

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

});


/* ======================================================
   ================= ADMIN APPROVAL =====================
====================================================== */

router.put("/admin/:id/approve-refund", protect, async (req, res) => {

  const order = await Order.findById(req.params.id);

  order.status = "Refunded";

  await order.save();

  res.json({ message: "Refund approved" });

});


router.put("/admin/:id/approve-exchange", protect, async (req, res) => {

  const order = await Order.findById(req.params.id);

  order.status = "Exchange Approved";

  await order.save();

  res.json({ message: "Exchange approved" });

});


export default router;