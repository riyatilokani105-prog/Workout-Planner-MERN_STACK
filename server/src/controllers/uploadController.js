const streamifier = require("streamifier");
const cloudinary = require("../config/cloudinary");
const User = require("../models/User");

exports.uploadProfile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image",
      });
    }

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "WorkoutPlanner/Profile",
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );

      streamifier.createReadStream(req.file.buffer).pipe(stream);
    });

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        profileImage: result.secure_url,
      },
      {
        returnDocument: "after",
      }
    ).select("-password");

    res.json({
      success: true,
      image: result.secure_url,
      user,
    });
  } catch (error) {
    next(error);
  }
};