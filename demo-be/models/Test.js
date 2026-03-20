const mongoose = require("mongoose");

const TestSchema = new mongoose.Schema(
              {
                            title: {
                                          type: String,
                                          required: true
                            },

                            questions: [
                                          {
                                                        question: {
                                                                      type: String,
                                                                      required: true
                                                        },

                                                        language: {
                                                                      type: String,
                                                                      required: true
                                                        }
                                          }
                            ],

                            jobId: {
                                          type: mongoose.Schema.Types.ObjectId,
                                          ref: "Job",
                                          required: true
                            }

              },
              {
                            timestamps: true
              });

module.exports = mongoose.model("Test", TestSchema);