import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please provide a product name"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Please provide a description"],
    },
    price: {
      type: Number,
      required: [true, "Please provide a price"],
      min: 0,
    },
    originalPrice: {
      type: Number,
      default: null,
    },
    category: {
      type: String,
      required: [true, "Please provide a category"],
      enum: [
        "men",
        "women",
        
      ],
    },
    subcategory: {
      type: String,
      trim: true,
    },
    subSubcategory: {
      type: String,
      trim: true,
    },
    productType: {
      type: String,
      trim: true,
    },
    images: [
      {
        url: String,
        alt: String,
        color: String, // Color associated with this image
      },
    ],
    colors: [
      {
        name: String,
        hex: String,
      },
    ],
    sizes: {
      type: mongoose.Schema.Types.Mixed,
      default: [],
    },
    sizeChart: {
      type: String,
      trim: true,
    },
    specifications: {
      fabric: String,
      fit: String,
      pattern: String,
      sleeve: String,
      neck: String,
      length: String,
      weight: String,
      occasion: String,
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviews: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        comment: String,
        rating: Number,
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    brand: {
      type: String,
      trim: true,
    },
    material: String,
    careInstructions: String,
    shortDescription: String,
    care: String,
    isNew: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    discount: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    sku: {
      type: String,
      unique: true,
      trim: true,
    },
    tags: [String],
  },
  {
    timestamps: true,
  },
);

// Index for search
productSchema.index({ name: "text", description: "text", brand: "text" });

export default mongoose.model("Product", productSchema);
