const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    theme: {
      type: String,
      enum: ["light", "dark"],
      default: "light",
    },

    unit: {
      type: String,
      enum: ["metric", "imperial"],
      default: "metric",
    },

    language: {
      type: String,
      default: "English",
    },

    notifications: {
      workoutReminder: {
        type: Boolean,
        default: true,
      },

      waterReminder: {
        type: Boolean,
        default: true,
      },

      sleepReminder: {
        type: Boolean,
        default: true,
      },

      emailNotification: {
        type: Boolean,
        default: false,
      },
    },

    privacy: {
      profilePublic: {
        type: Boolean,
        default: false,
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Settings", settingsSchema);