const mongoose = require("mongoose");

const exerciseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    muscleGroup: {
      type: String,
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },

    equipment: {
      type: String,
      default: "Body Weight",
    },

    sets: {
      type: Number,
      default: 3,
    },

    reps: {
      type: Number,
      default: 12,
    },

    duration: {
      type: Number,
      default: 30,
    },

    caloriesBurned: {
      type: Number,
      default: 100,
    },

    instructions: {
      type: String,
      required: true,
    },

    videoUrl: {
      type: String,
      default: "",
    },

    image: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Exercise", exerciseSchema);