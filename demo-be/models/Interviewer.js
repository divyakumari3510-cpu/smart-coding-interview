const mongoose = require("mongoose");

const InterviewerSchema = new mongoose.Schema({
              name: String,
              email: String,
              designation: String
});

module.exports = mongoose.model("Interviewer", InterviewerSchema);