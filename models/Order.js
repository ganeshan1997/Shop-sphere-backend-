import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    name: { type: String },
    image: { type: String },
    price: { type: Number },
    qty: { type: Number },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    items: [orderItemSchema],

    /* ================= SHIPPING ADDRESS ================= */

    shippingAddress: {
      name: { type: String },
      street: { type: String },
      city: { type: String },
      state: { type: String },
      pincode: { type: String },
      landmark: { type: String },
      mobile: { type: String }
    },

    subtotal: { type: Number, default: 0 },
    gst: { type: Number, default: 0 },
    delivery: { type: Number, default: 0 },
    total: { type: Number, default: 0 },

    paymentMethod: { type: String },
    paymentDetails: { type: Object },

    status: {
      type: String,
      default: "Processing",
      enum: [
        "Processing",
        "Approved",
        "Shipped",
        "Delivered",
        "Return Requested",
        "Refunded",
        "Exchange Requested",
        "Exchange Approved",
        "Cancelled"
      ],
    },

    /* ================= USER HIDE ORDER ================= */

    hiddenByUser: {
      type: Boolean,
      default: false
    },

    /* ================= RETURN SECTION ================= */

    returnRequested: {
      type: Boolean,
      default: false,
    },

    returnDetails: {
      bankName: { type: String },
      accountNo: { type: String },
      ifsc: { type: String },
      branch: { type: String },
      requestedAt: {
        type: Date,
        default: Date.now
      },
    },

    refundApproved: {
      type: Boolean,
      default: false,
    },

    refundApprovedAt: {
      type: Date,
    },

    /* ================= EXCHANGE SECTION ================= */

    exchangeRequested: {
      type: Boolean,
      default: false,
    },

    exchangeDetails: {
      reason: { type: String },
      description: { type: String },
      requestedAt: {
        type: Date,
        default: Date.now
      },
    },

    exchangeApproved: {
      type: Boolean,
      default: false,
    },

    exchangeApprovedAt: {
      type: Date,
    },

    /* ================= REVIEW SECTION ================= */

    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    review: {
      type: String,
      default: "",
    },

    reviewDate: {
      type: Date,
    },

  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);