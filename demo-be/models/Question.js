const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
              {
                            title: String,
                            description: String,

                            options: {
                                          type: [String],
                                          default: []
                            },

                            correctAnswer: String,

                            difficulty: String,
                            category: String
              },
              { timestamps: true }
);

module.exports = mongoose.model("Question", questionSchema);