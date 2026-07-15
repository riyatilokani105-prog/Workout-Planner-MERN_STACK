const mongoose = require("mongoose");

const dashboardSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    calories: {
      type: Number,
      default: 0,
    },

    water: {
      type: Number,
      default: 0,
    },

    sleep: {
      type: Number,
      default: 0,
    },

    workoutMinutes: {
      type: Number,
      default: 0,
    },

    workoutCount: {
      type: Number,
      default: 0,
    },

    goalProgress: {
      type: Number,
      default: 0,
    },

    weeklyCalories: {
      type: [Number],
      default: [0,0,0,0,0,0,0],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Dashboard", dashboardSchema);