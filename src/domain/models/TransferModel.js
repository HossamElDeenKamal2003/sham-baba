const mongoose = require("mongoose");

const transferSchema = new mongoose.Schema(
  {
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    receiverId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: "EGP" },
    fee: { type: Number, default: 0 },
    status: { 
      type: String, 
      enum: ["pending", "completed", "failed"], 
      default: "pending" 
    },
    type: { type: String, enum: ["internal", "external"], required: true },
    description: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Transfer", transferSchema);
