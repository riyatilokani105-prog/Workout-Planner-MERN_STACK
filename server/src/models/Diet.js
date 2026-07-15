const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    calories: {
      type: Number,
      required: true,
    },

    protein: {
      type: Number,
      default: 0,
    },

    carbs: {
      type: Number,
      default: 0,
    },

    fats: {
      type: Number,
      default: 0,
    },
  },
  { _id: false }
);

const dietSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    dietType: {
      type: String,
      enum: ["Veg", "Non-Veg"],
      required: true,
    },

    goal: {
      type: String,
      enum: ["Weight Loss", "Weight Gain", "Maintain"],
      required: true,
    },

    breakfast: [mealSchema],
    lunch: [mealSchema],
    snacks: [mealSchema],
    dinner: [mealSchema],

    waterGoal: {
      type: Number,
      default: 3000,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Diet", dietSchema);