const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema(
              {
                            title: String,
                            description: String,
                            difficulty: {
                                          type: String,
                                          enum: ["Easy", "Medium", "Hard"],
                            },
              },
              { timestamps: true }
);

module.exports =
              mongoose.models.Problem ||
              mongoose.model("Problem", problemSchema);