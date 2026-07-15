const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
createWorkout,
getWorkout,
updateWorkout,
deleteWorkout
} = require("../controllers/workoutScheduleController");

router.post("/",auth,createWorkout);

router.get("/",auth,getWorkout);

router.put("/:id",auth,updateWorkout);

router.delete("/:id",auth,deleteWorkout);

module.exports = router;