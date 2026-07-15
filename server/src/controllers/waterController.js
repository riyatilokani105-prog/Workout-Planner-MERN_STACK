const Water = require("../models/Water");

// Add Water Intake
exports.addWater = async (req, res, next) => {
  try {
    const water = await Water.create({
      user: req.user.id,
      amount: req.body.amount,
      unit: req.body.unit || "ml",
    });

    res.status(201).json({
      success: true,
      message: "Water intake added successfully",
      water,
    });
  } catch (error) {
    next(error);
  }
};

// Get Today's Water Intake
exports.getTodayWater = async (req, res, next) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const records = await Water.find({
      user: req.user.id,
      date: {
        $gte: start,
        $lte: end,
      },
    });

    const total = records.reduce((sum, item) => {
      return sum + (item.unit === "L" ? item.amount * 1000 : item.amount);
    }, 0);

    res.json({
      success: true,
      totalWater: total,
      records,
    });
  } catch (error) {
    next(error);
  }
};

// Get Water History
exports.getWaterHistory = async (req, res, next) => {
  try {
    const history = await Water.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: history.length,
      history,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Water Record
exports.deleteWater = async (req, res, next) => {
  try {
    const water = await Water.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!water) {
      return res.status(404).json({
        success: false,
        message: "Water record not found",
      });
    }

    res.json({
      success: true,
      message: "Water record deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};