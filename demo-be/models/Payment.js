const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
              {
                            company: {
                                          type: mongoose.Schema.Types.ObjectId,
                                          ref: "User",
                            },

                            plan: {
                                          type: mongoose.Schema.Types.ObjectId,
                                          ref: "Plan",
                            },

                            amount: Number,

                            status: {
                                          type: String,
                                          default: "Paid",
                            },
              },
              { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);