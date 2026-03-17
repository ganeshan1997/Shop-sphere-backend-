import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      default: "",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    brand: { type: String, default: "" },
    category: { type: String, default: "" },
    description: { type: String, default: "" },

    price: { type: Number, required: true, min: 0 },
    offerPrice: { type: Number, default: 0, min: 0 },
    countInStock: { type: Number, default: 0, min: 0 },

    comingSoon: { type: Boolean, default: false },
    launchDate: { type: Date, default: null },

    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },

    reviews: [reviewSchema],
  },
  { timestamps: true }
);

/* 🔥 SAFE PRE SAVE (NO next) */
productSchema.pre("save", async function () {

  if (this.offerPrice > this.price) {
    this.offerPrice = 0;
  }

  if (this.launchDate && this.launchDate <= new Date()) {
    this.comingSoon = false;
  }

});

export default mongoose.model("Product", productSchema);