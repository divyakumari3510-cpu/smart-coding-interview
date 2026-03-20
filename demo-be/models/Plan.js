const mongoose = require("mongoose");

const planSchema = new mongoose.Schema(
              {
                            name: String,
                            price: Number,
                            features: [String],
                            popular: Boolean,
              },
              { timestamps: true }
);

module.exports = mongoose.model("Plan", planSchema);