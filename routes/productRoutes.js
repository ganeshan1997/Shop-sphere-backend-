import express from "express";
import Product from "../models/Product.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ================= GET ALL ================= */
router.get("/", async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= GET ONE ================= */
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) res.json(product);
    else res.status(404).json({ message: "Product not found" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ================= CREATE ================= */
router.post("/", protect, admin, async (req, res) => {
  try {
    const product = new Product({
      name: req.body.name,
      image: req.body.image,
      brand: req.body.brand || "",
      category: req.body.category || "",
      description: req.body.description || "",
      price: Number(req.body.price),
      offerPrice: Number(req.body.offerPrice) || 0,
      countInStock: Number(req.body.countInStock) || 0,
      comingSoon: Boolean(req.body.comingSoon),
      launchDate: req.body.launchDate
        ? new Date(req.body.launchDate)
        : null,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    console.log("CREATE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});

/* ================= UPDATE (🔥 FIXED) ================= */
router.put("/:id", protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    product.name = req.body.name;
    product.image = req.body.image;
    product.description = req.body.description || "";

    product.price = Number(req.body.price);
    product.offerPrice = Number(req.body.offerPrice) || 0;
    product.countInStock = Number(req.body.countInStock) || 0;

    product.comingSoon = Boolean(req.body.comingSoon);

    product.launchDate = req.body.launchDate
      ? new Date(req.body.launchDate)
      : null;

    const updatedProduct = await product.save();

    res.json(updatedProduct);
  } catch (error) {
    console.log("UPDATE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
});

/* ================= DELETE ================= */
router.delete("/:id", protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await product.deleteOne();
      res.json({ message: "Product removed" });
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;