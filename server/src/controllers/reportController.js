const Workout = require("../models/Workout");
const Progress = require("../models/Progress");
const Water = require("../models/Water");
const Sleep = require("../models/Sleep");
const Calorie = require("../models/Calorie");

// Daily Report
exports.dailyReport = async (req, res, next) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const workouts = await Workout.countDocuments({
      user: req.user.id,
      createdAt: { $gte: start, $lte: end },
    });

    const calories = await Calorie.find({
      user: req.user.id,
      date: { $gte: start, $lte: end },
    });

    const water = await Water.find({
      user: req.user.id,
      date: { $gte: start, $lte: end },
    });

    const sleep = await Sleep.find({
      user: req.user.id,
      sleepDate: { $gte: start, $lte: end },
    });

    const caloriesConsumed = calories.reduce(
      (sum, item) => sum + item.calories,
      0
    );

    const waterConsumed = water.reduce((sum, item) => {
      return sum + (item.unit === "L" ? item.amount * 1000 : item.amount);
    }, 0);

    const sleepHours = sleep.reduce(
      (sum, item) => sum + item.duration,
      0
    );

    res.json({
      success: true,
      report: {
        workouts,
        caloriesConsumed,
        waterConsumed,
        sleepHours,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Weekly Report
exports.weeklyReport = async (req, res, next) => {
  try {
    const start = new Date();
    start.setDate(start.getDate() - 7);

    const progress = await Progress.find({
      user: req.user.id,
      createdAt: { $gte: start },
    });

    const totalCaloriesBurned = progress.reduce(
      (sum, item) => sum + item.caloriesBurned,
      0
    );

    res.json({
      success: true,
      totalWorkouts: progress.length,
      totalCaloriesBurned,
      progress,
    });
  } catch (error) {
    next(error);
  }
};

// Monthly Report
exports.monthlyReport = async (req, res, next) => {
  try {
    const start = new Date();
    start.setMonth(start.getMonth() - 1);

    const progress = await Progress.find({
      user: req.user.id,
      createdAt: { $gte: start },
    });

    const totalCaloriesBurned = progress.reduce(
      (sum, item) => sum + item.caloriesBurned,
      0
    );

    res.json({
      success: true,
      totalWorkouts: progress.length,
      totalCaloriesBurned,
      progress,
    });
  } catch (error) {
    next(error);
  }
};