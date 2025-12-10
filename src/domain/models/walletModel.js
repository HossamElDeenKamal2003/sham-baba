const mongoose = require("mongoose");

const walletSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    balance: { type: Number, default: 0 },
    currency: { type: String, default: "EGP" },
    transactions: [{ type: mongoose.Schema.Types.ObjectId, ref: "Transfer" }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Wallet", walletSchema);
