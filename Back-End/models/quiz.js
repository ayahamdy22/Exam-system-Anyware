const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title quiz is required"],
  },

  subject: {
    type: String,
    required: [true, "Subject is required"],
  },

  questions: {
    type: [
      {
        questionText: String,
        options: [String],
        correctAnswer: String,
        marks: Number,
      },
    ],
    required: [true, "Questions is required"],
  },

  totalMarks: {
    type: Number,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Quiz = mongoose.model("Quiz", quizSchema);

module.exports = Quiz;
