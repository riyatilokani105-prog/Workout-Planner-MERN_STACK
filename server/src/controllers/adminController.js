const User = require("../models/User");
const Exercise = require("../models/Exercise");
const Category = require("../models/Category");
const Workout = require("../models/Workout");
const Diet = require("../models/Diet");
const Calorie = require("../models/Calorie");

// Dashboard Statistics
exports.dashboard = async (req, res, next) => {
  try {
    const users = await User.countDocuments();
    const exercises = await Exercise.countDocuments();
    const categories = await Category.countDocuments();
    const workouts = await Workout.countDocuments();
    const diets = await Diet.countDocuments();
    const calories = await Calorie.countDocuments();

    res.json({
      success: true,
      statistics: {
        totalUsers: users,
        totalExercises: exercises,
        totalCategories: categories,
        totalWorkouts: workouts,
        totalDietPlans: diets,
        totalCaloriesRecords: calories,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get All Users
exports.getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");

    res.json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single User
exports.getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

// Update User Role
exports.updateRole = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        role: req.body.role,
      },
      {
        returnDocument: "after",
      }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "Role updated successfully",
      user,
    });
  } catch (error) {
    next(error);
  }
};

// Delete User
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

exports.getAdminDashboard = async (req,res)=>{

    try{


        const totalUsers = await User.countDocuments();


        const totalWorkouts = await Workout.countDocuments();


        const totalGoals = await Goal.countDocuments();



        res.status(200).json({

            success:true,

            totalUsers,

            totalWorkouts,

            totalGoals

        });



    }
    catch(error){


        console.log(
            "Admin Dashboard Error:",
            error
        );


        res.status(500).json({

            success:false,

            message:"Server Error"

        });


    }

};