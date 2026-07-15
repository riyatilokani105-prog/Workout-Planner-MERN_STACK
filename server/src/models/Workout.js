const mongoose = require("mongoose");

const workoutExerciseSchema = new mongoose.Schema(
  {
    exercise: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exercise",
      required: true,
    },

    sets: {
      type: Number,
      required: true,
      default: 3,
    },

    reps: {
      type: Number,
      required: true,
      default: 12,
    },

    duration: {
      type: Number,
      required: true,
      default: 20,
    },

    caloriesBurned: {
      type: Number,
      default: 0,
    },
  },
  { _id: false }
);

const workoutSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    workoutName: {
      type: String,
      required: true,
      trim: true,
    },

    day: {
      type: String,
      enum: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      required: true,
    },

    exercises: [workoutExerciseSchema],

    totalDuration: {
      type: Number,
      default: 0,
    },

    totalCalories: {
      type: Number,
      default: 0,
    },

    restDay: {
      type: Boolean,
      default: false,
    },

    isCompleted: {
      type: Boolean,
      default: false,
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Workout", workoutSchema);