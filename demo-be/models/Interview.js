const mongoose = require("mongoose");

const InterviewSchema = new mongoose.Schema({

              candidateEmail: {
                            type: String,
                            required: true
              },

              type: {
                            type: String,
                            required: true
              },

              date: {
                            type: Date,
                            required: true
              },

              feedback: {
                            type: String,
                            default: ""
              },

              rating: {
                            type: Number,
                            default: null
              },

              status: {
                            type: String,
                            default: "scheduled"
              }

}, { timestamps: true });

module.exports = mongoose.model("Interview", InterviewSchema);