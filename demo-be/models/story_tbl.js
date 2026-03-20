const mongoose = require("mongoose");

const storySchema = new mongoose.Schema({
  title: String,
  description: String,
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, { timestamps: true });

module.exports =
  mongoose.models.Story ||
  mongoose.model("Story", storySchema);