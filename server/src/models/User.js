const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    age: {
      type: Number,
      required: true,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      required: true,
    },

    height: {
      type: Number,
      required: true,
    },

    weight: {
      type: Number,
      required: true,
    },

    goal: {
  type: String,
  enum: [
    "Maintain",
    "Weight Loss",
    "Weight Gain",
    "Muscle Gain",
  ],
  default: "Maintain",
},

    activityLevel: {
  type: String,
  enum: [
    "Sedentary",
    "Light",
    "Moderate",
    "Active",
    "Very Active",
  ],
  default: "Sedentary",
},

    profileImage: {
      type: String,
      default: "https://i.pravatar.cc/300",
    },

    streak: {
      type: Number,
      default: 0,
    },

    totalWorkouts: {
      type: Number,
      default: 0,
    },

    totalCalories: {
      type: Number,
      default: 0,
    },

    waterGoal: {
      type: Number,
      default: 3,
    },

    sleepGoal: {
      type: Number,
      default: 8,
    },
    phone: {
    type: String,
    required: true,
    unique: true
},
  },
  {
    timestamps: true,
  }
);


userSchema.pre("save", async function (next) {

  if (!this.isModified("password")) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);

  this.password = await bcrypt.hash(this.password, salt);


});

userSchema.methods.comparePassword = async function (enteredPassword) {

  return await bcrypt.compare(
    enteredPassword,
    this.password
  );

};

module.exports = mongoose.model("User", userSchema);