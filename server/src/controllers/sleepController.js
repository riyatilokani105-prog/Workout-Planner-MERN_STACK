const Sleep = require("../models/Sleep");

// Add Sleep
exports.addSleep = async (req, res, next) => {
  try {
    const sleep = await Sleep.create({
      user: req.user.id,
      sleepTime: req.body.sleepTime,
      wakeTime: req.body.wakeTime,
      duration: req.body.duration,
      quality: req.body.quality,
      notes: req.body.notes,
    });

    res.status(201).json({
      success: true,
      message: "Sleep record added successfully",
      sleep,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Sleep Records
exports.getSleep = async (req, res, next) => {
  try {
    const records = await Sleep.find({
      user: req.user.id,
    }).sort({ sleepDate: -1 });

    res.json({
      success: true,
      count: records.length,
      records,
    });
  } catch (error) {
    next(error);
  }
};

// Weekly Summary
exports.weekSummary = async (req, res, next) => {
  try {
    const lastWeek = new Date();
    lastWeek.setDate(lastWeek.getDate() - 7);

    const records = await Sleep.find({
      user: req.user.id,
      sleepDate: {
        $gte: lastWeek,
      },
    });

    const totalHours = records.reduce(
      (sum, item) => sum + item.duration,
      0
    );

    const avgHours =
      records.length > 0
        ? (totalHours / records.length).toFixed(2)
        : 0;

    res.json({
      success: true,
      totalRecords: records.length,
      averageSleep: avgHours,
      records,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Sleep Record
exports.deleteSleep = async (req, res, next) => {
  try {
    const record = await Sleep.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Sleep record not found",
      });
    }

    res.json({
      success: true,
      message: "Sleep record deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};