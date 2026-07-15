const Calorie = require("../models/Calorie");

// Add Food
exports.addFood = async (req, res, next) => {
  try {
    const food = await Calorie.create({
      user: req.user.id,
      mealType: req.body.mealType,
      foodName: req.body.foodName,
      calories: req.body.calories,
      protein: req.body.protein,
      carbs: req.body.carbs,
      fats: req.body.fats,
    });

    res.status(201).json({
      success: true,
      message: "Food Added Successfully",
      food,
    });
  } catch (error) {
    next(error);
  }
};

// Get Today's Calories
exports.getTodayCalories = async (req, res, next) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const foods = await Calorie.find({
      user: req.user.id,
      date: {
        $gte: start,
        $lte: end,
      },
    });

    const summary = foods.reduce(
      (acc, item) => {
        acc.calories += item.calories;
        acc.protein += item.protein;
        acc.carbs += item.carbs;
        acc.fats += item.fats;
        return acc;
      },
      {
        calories: 0,
        protein: 0,
        carbs: 0,
        fats: 0,
      }
    );

    res.json({
      success: true,
      totalFoods: foods.length,
      summary,
      foods,
    });
  } catch (error) {
    next(error);
  }
};

// Food History
exports.getHistory = async (req, res, next) => {
  try {
    const history = await Calorie.find({
      user: req.user.id,
    }).sort({ date: -1 });

    res.json({
      success: true,
      count: history.length,
      history,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Food
exports.deleteFood = async (req, res, next) => {
  try {
    const food = await Calorie.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food Record Not Found",
      });
    }

    res.json({
      success: true,
      message: "Food Deleted Successfully",
    });
  } catch (error) {
    next(error);
  }
};