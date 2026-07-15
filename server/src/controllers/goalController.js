const Goal = require("../models/Goal");

// Create Goal
exports.createGoal = async (req, res, next) => {
  try {
    const goal = await Goal.create({
      user: req.user.id,
      ...req.body,
    });

    res.status(201).json({
      success: true,
      message: "Goal Created Successfully",
      goal,
    });
  } catch (error) {
    next(error);
  }
};

// Get Goals
exports.getGoals = async (req, res, next) => {
  try {
    const goals = await Goal.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: goals.length,
      goals,
    });
  } catch (error) {
    next(error);
  }
};

// Update Progress
exports.updateProgress = async (req, res, next) => {
  try {
    const goal = await Goal.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: "Goal not found",
      });
    }

    goal.currentValue = req.body.currentValue;

    if (goal.currentValue >= goal.targetValue) {
      goal.status = "Completed";
    }

    await goal.save();

    res.json({
      success: true,
      message: "Goal Updated",
      goal,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Goal
exports.deleteGoal = async (req, res, next) => {
  try {
    const goal = await Goal.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!goal) {
      return res.status(404).json({
        success: false,
        message: "Goal not found",
      });
    }

    res.json({
      success: true,
      message: "Goal Deleted Successfully",
    });
  } catch (error) {
    next(error);
  }
};