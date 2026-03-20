const mongoose = require("mongoose");

const ResultSchema = new mongoose.Schema({
              candidateId: {
                            type: mongoose.Schema.Types.ObjectId,
                            ref: "Candidate"
              },
              testId: {
                            type: mongoose.Schema.Types.ObjectId,
                            ref: "Test"
              },
              score: Number,
              answers: Array
}, { timestamps: true });

module.exports = mongoose.model("Result", ResultSchema);