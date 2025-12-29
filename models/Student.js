const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  rollNo: { type: Number, required: true, unique: true },
  english: Number,
  maths: Number,
  science: Number,
  social: Number,
  computer: Number,
  total: Number,
  percentage: Number,
  result: String,
});

module.exports = mongoose.model("Student", studentSchema);
