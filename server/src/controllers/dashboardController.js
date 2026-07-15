const Dashboard = require("../models/Dashboard");

const getDashboard = async (req, res) => {
  try {

    let dashboard = await Dashboard.findOne({
      user: req.user.id,
    });

    if (!dashboard) {

      dashboard = await Dashboard.create({
        user: req.user.id,
      });

    }

    res.json({
      success: true,
      dashboard,
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }
};

module.exports = {
  getDashboard,
};