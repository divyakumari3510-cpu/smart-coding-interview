const mongoose = require("mongoose");

const subscriptionSchema = new mongoose.Schema({

              name: String,

              price: String,

              features: [String]

});

module.exports = mongoose.model(
              "Subscription",
              subscriptionSchema
);