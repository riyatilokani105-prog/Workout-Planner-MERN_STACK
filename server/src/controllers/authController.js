const User = require("../models/User");
const jwt = require("jsonwebtoken");

// ================= Generate JWT =================

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

// ================= Register =================

const register = async (req, res) => {

  console.log("REGISTER API CALLED");
  console.log(req.body);
  try {
    const {
      fullName,
      email,
      phone,
      password,
      age,
      gender,
      height,
      weight,
      goal,
      activityLevel,
      profileImage,
    } = req.body;

    const userExists = await User.findOne({
      $or: [{ email }],
    });

    if (userExists) {
  console.log("USER EXISTS:", userExists);

  return res.status(400).json({
    success: false,
    message: "User already exists",
  });
}

  

    const user = await User.create({
  fullName,
  email,
  phone,
  password,
  age,
  gender,
  height,
  weight,
  goal,
  activityLevel,
  profileImage,
});

    res.status(201).json({
      success: true,
      message: "Registration Successful",
      token: generateToken(user._id),
      user,
    });

  } catch (err) {
    console.error("REGISTER ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ================= Login =================

const login = async (req, res) => {
  try {
    console.log("LOGIN BODY:", req.body);

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    console.log("FOUND USER:", user);

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }

    console.log("Entered Password:", password);
    console.log("Stored Password:", user.password);

    const isMatch = await user.comparePassword(password);

    console.log("PASSWORD MATCH:", isMatch);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid Email or Password",
      });
    }

    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      user,
    });

  } catch (err) {
    console.log("LOGIN ERROR:");
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

// ================= Get Profile =================

const getProfile = async (req, res) => {

  try {

    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });

  } catch (err) {

    console.error("PROFILE ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

// ================= Update Profile =================

const updateProfile = async (req, res) => {

  try {

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const {
      fullName,
      age,
      gender,
      height,
      weight,
      goal,
      activityLevel,
      profileImage,
    } = req.body;

    if (fullName) user.fullName = fullName;
    if (age) user.age = age;
    if (gender) user.gender = gender;
    if (height) user.height = height;
    if (weight) user.weight = weight;
    if (goal) user.goal = goal;
    if (activityLevel) user.activityLevel = activityLevel;
    if (profileImage) user.profileImage = profileImage;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile Updated Successfully",
      user,
    });

  } catch (err) {

    console.error("UPDATE PROFILE ERROR:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });

  }

};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
};