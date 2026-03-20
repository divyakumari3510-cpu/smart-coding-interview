const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema({

              name: {
                            type: String,
                            required: true
              },

              email: {
                            type: String,
                            required: true,
                            unique: true
              },

              phone: {
                            type: String
              },

              skills: {
                            type: String
              },

              bio: {
                            type: String
              }

}, { timestamps: true });

module.exports = mongoose.model("Candidate", candidateSchema);