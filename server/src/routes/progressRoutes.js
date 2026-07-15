const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {

addProgress,

getProgress,

getSummary

} = require("../controllers/progressController");

router.post("/",protect,addProgress);

router.get("/",protect,getProgress);

router.get("/summary",protect,getSummary);

module.exports = router;