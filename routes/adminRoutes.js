import express from "express";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

/* =====================================================
   ================== PRODUCT SECTION ==================
===================================================== */

/* GET ALL PRODUCTS */
router.get("/products", protect, admin, async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ADD PRODUCT */
router.post("/products", protect, admin, async (req, res) => {
  try {
    const product = new Product(req.body);
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* UPDATE PRODUCT */
router.put("/products/:id", protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    product.name = req.body.name || product.name;
    product.image = req.body.image || product.image;
    product.price = req.body.price || product.price;
    product.offerPrice = req.body.offerPrice || product.offerPrice;
    product.stock = req.body.stock || product.stock;
    product.description = req.body.description || product.description;

    const updatedProduct = await product.save();
    res.json(updatedProduct);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* DELETE PRODUCT */
router.delete("/products/:id", protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    await product.deleteOne();
    res.json({ message: "Product deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


/* =====================================================
   ================== ORDER SECTION ====================
===================================================== */

/* GET ALL ORDERS (ADMIN) - FIXED */
router.get("/orders", protect, admin, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.product")   // ✅ VERY IMPORTANT
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* UPDATE ORDER STATUS */
router.put("/orders/:id/status", protect, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order)
      return res.status(404).json({ message: "Order not found" });

    order.status = req.body.status || order.status;

    await order.save();

    res.json({ message: "Order status updated" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* APPROVE REFUND */
router.put("/orders/:id/refund", protect, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order)
      return res.status(404).json({ message: "Order not found" });

    order.refundApproved = true;
    order.refundApprovedAt = new Date();
    order.status = "Refunded";

    await order.save();

    res.json({ message: "Refund approved successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* APPROVE EXCHANGE */
router.put("/orders/:id/exchange", protect, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order)
      return res.status(404).json({ message: "Order not found" });

    order.exchangeApproved = true;
    order.exchangeApprovedAt = new Date();
    order.status = "Exchange Approved";

    await order.save();

    res.json({ message: "Exchange approved successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;