const Settings = require("../models/Settings");

// Get Settings
exports.getSettings = async (req, res, next) => {
  try {
    let settings = await Settings.findOne({ user: req.user.id });

    if (!settings) {
      settings = await Settings.create({
        user: req.user.id,
      });
    }

    res.json({
      success: true,
      settings,
    });
  } catch (error) {
    next(error);
  }
};

// Update Settings
exports.updateSettings = async (req, res, next) => {
  try {
    const settings = await Settings.findOneAndUpdate(
      { user: req.user.id },
      req.body,
      {
        new: true,
        upsert: true,
      }
    );

    res.json({
      success: true,
      message: "Settings Updated Successfully",
      settings,
    });
  } catch (error) {
    next(error);
  }
};