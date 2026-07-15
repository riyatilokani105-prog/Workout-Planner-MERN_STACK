const Workout = require("../models/Workout");

// Create Workout
exports.createWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Workout Created Successfully",
      workout,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Workouts
exports.getWorkouts = async (req, res, next) => {
  try {
    const workouts = await Workout.find({ user: req.user.id })
      .populate("exercises.exercise")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: workouts.length,
      workouts,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Workout
exports.getWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findOne({
      _id: req.params.id,
      user: req.user.id,
    }).populate("exercises.exercise");

    if (!workout) {
      return res.status(404).json({
        success: false,
        message: "Workout Not Found",
      });
    }

    res.json({
      success: true,
      workout,
    });
  } catch (error) {
    next(error);
  }
};

// Update Workout
exports.updateWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      req.body,
      {
        new: true,
      }
    );

    if (!workout) {
      return res.status(404).json({
        success: false,
        message: "Workout Not Found",
      });
    }

    res.json({
      success: true,
      message: "Workout Updated",
      workout,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Workout
exports.deleteWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!workout) {
      return res.status(404).json({
        success: false,
        message: "Workout Not Found",
      });
    }

    res.json({
      success: true,
      message: "Workout Deleted Successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Mark Workout Completed
exports.completeWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!workout) {
      return res.status(404).json({
        success: false,
        message: "Workout Not Found",
      });
    }

    workout.isCompleted = true;
    workout.completedAt = new Date();

    await workout.save();

    res.json({
      success: true,
      message: "Workout Completed",
      workout,
    });
  } catch (error) {
    next(error);
  }
};

// Today's Workout
exports.getTodayWorkout = async (req, res, next) => {
  try {
    const today = new Date().toLocaleDateString("en-US", {
      weekday: "long",
    });

    const workout = await Workout.findOne({
      user: req.user.id,
      day: today,
    }).populate("exercises.exercise");

    res.json({
      success: true,
      workout,
    });
  } catch (error) {
    next(error);
  }
};

// Weekly Workout
exports.getWeeklyWorkout = async (req, res, next) => {
  try {
    const workouts = await Workout.find({
      user: req.user.id,
    })
      .populate("exercises.exercise")
      .sort({ createdAt: 1 });

    res.json({
      success: true,
      workouts,
    });
  } catch (error) {
    next(error);
  }
};

// Search, Filter, Sort & Pagination
exports.searchWorkout = async (req, res, next) => {
  try {
    const {
      search,
      category,
      difficulty,
      isCompleted,
      page = 1,
      limit = 10,
      sort = "latest",
    } = req.query;

    const query = {
      user: req.user.id,
    };

    // Search by workout title/name
    if (search) {
      query.name = {
        $regex: search,
        $options: "i",
      };
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by difficulty
    if (difficulty) {
      query.difficulty = difficulty;
    }

    // Filter by completion
    if (isCompleted !== undefined) {
      query.isCompleted = isCompleted === "true";
    }

    // Sorting
    const sortOption =
      sort === "oldest"
        ? { createdAt: 1 }
        : { createdAt: -1 };

    const total = await Workout.countDocuments(query);

    const workouts = await Workout.find(query)
      .populate("exercises.exercise")
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      count: workouts.length,
      workouts,
    });
  } catch (error) {
    next(error);
  }
};