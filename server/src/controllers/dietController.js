const Diet = require("../models/Diet");

// Create Diet Plan (Admin)
exports.createDiet = async (req, res, next) => {
  try {
    const diet = await Diet.create(req.body);

    res.status(201).json({
      success: true,
      message: "Diet Plan Created",
      diet,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Diet Plans
exports.getAllDiets = async (req, res, next) => {
  try {
    const diets = await Diet.find();

    res.json({
      success: true,
      count: diets.length,
      diets,
    });
  } catch (error) {
    next(error);
  }
};

// Get Diet By ID
exports.getDietById = async (req, res, next) => {
  try {
    const diet = await Diet.findById(req.params.id);

    if (!diet) {
      return res.status(404).json({
        success: false,
        message: "Diet Plan Not Found",
      });
    }

    res.json({
      success: true,
      diet,
    });
  } catch (error) {
    next(error);
  }
};

// Update Diet
exports.updateDiet = async (req, res, next) => {
  try {
    const diet = await Diet.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!diet) {
      return res.status(404).json({
        success: false,
        message: "Diet Plan Not Found",
      });
    }

    res.json({
      success: true,
      message: "Diet Plan Updated",
      diet,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Diet
exports.deleteDiet = async (req, res, next) => {
  try {
    const diet = await Diet.findByIdAndDelete(req.params.id);

    if (!diet) {
      return res.status(404).json({
        success: false,
        message: "Diet Plan Not Found",
      });
    }

    res.json({
      success: true,
      message: "Diet Plan Deleted Successfully",
    });
  } catch (error) {
    next(error);
  }
};