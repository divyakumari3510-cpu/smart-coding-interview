const mongoose = require("mongoose");

const mockTestSchema = new mongoose.Schema({

              candidateId: {
                            type: mongoose.Schema.Types.ObjectId,
                            ref: "User"
              },

              questions: [
                            {
                                          type: mongoose.Schema.Types.ObjectId,
                                          ref: "Question"
                            }
              ],

              score: {
                            type: Number,
                            default: 0
              },

              correct: {
                            type: Number,
                            default: 0
              },

              wrong: {
                            type: Number,
                            default: 0
              },

              total: {
                            type: Number,
                            default: 0
              },

              percentage: {
                            type: Number,
                            default: 0
              },

              /* ✅ TIMER FIELDS */

              duration: {
                            type: Number,
                            default: 25   // 25 minutes
              },

              startTime: {
                            type: Date
              },

              endTime: {
                            type: Date
              },

              timeTaken: {
                            type: Number   // seconds
              },

              status: {
                            type: String,
                            default: "started"
              }

}, { timestamps: true });

const MockTest = mongoose.model("MockTest", mockTestSchema);

module.exports = MockTest;