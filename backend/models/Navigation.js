const mongoose = require("mongoose");

const navigationItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    path: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ["header", "footer"],
      required: true,
    },
    section: {
      type: String,
      enum: [
        "main",
        "features",
        "resources",
        "product",
        "company",
        "support",
        "legal",
      ],
      required: true,
    },
    order: {
      type: Number,
      default: 0,
    },
    isDropdown: {
      type: Boolean,
      default: false,
    },
    dropdownItems: [
      {
        title: String,
        path: String,
        description: String,
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Navigation", navigationItemSchema);
