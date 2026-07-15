const Exercise = require("../models/Exercise");

// Create Exercise
exports.createExercise = async (req, res, next) => {
  try {
    const exercise = await Exercise.create(req.body);

    res.status(201).json({
      success: true,
      message: "Exercise Created Successfully",
      exercise,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Exercises
exports.getExercises = async (req, res, next) => {
  try {
    const exercises = await Exercise.find().populate("category");

    res.json({
      success: true,
      count: exercises.length,
      exercises,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Exercise
exports.getExercise = async (req, res, next) => {
  try {
    const exercise = await Exercise.findById(req.params.id).populate("category");

    if (!exercise) {
      return res.status(404).json({
        success: false,
        message: "Exercise Not Found",
      });
    }

    res.json({
      success: true,
      exercise,
    });
  } catch (error) {
    next(error);
  }
};

// Update Exercise
exports.updateExercise = async (req, res, next) => {
  try {
    const exercise = await Exercise.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      message: "Exercise Updated",
      exercise,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Exercise
exports.deleteExercise = async (req, res, next) => {
  try {
    await Exercise.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Exercise Deleted",
    });
  } catch (error) {
    next(error);
  }
};