const User = require("../models/User");
const calculateBMI = require("../utils/calculateBMI");

// Get Profile
exports.getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

// Update Profile
exports.updateProfile = async (req, res, next) => {
  try {
    const {
      fullName,
      age,
      gender,
      height,
      weight,
      goal,
      activityLevel,
    } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.fullName = fullName || user.fullName;
    user.age = age ?? user.age;
    user.gender = gender || user.gender;
    user.height = height ?? user.height;
    user.weight = weight ?? user.weight;
    user.goal = goal || user.goal;
    user.activityLevel = activityLevel || user.activityLevel;

    await user.save();

    res.json({
      success: true,
      message: "Profile Updated",
      user,
    });
  } catch (error) {
    next(error);
  }
};

// BMI
exports.getBMI = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    const bmi = calculateBMI(user.height, user.weight);

    res.json({
      success: true,
      bmi,
    });
  } catch (error) {
    next(error);
  }
};