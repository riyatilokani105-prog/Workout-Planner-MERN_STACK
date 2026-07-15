const express=require("express");

const router=express.Router();

const auth=require("../middleware/authMiddleware");

const {
addRestDay,
getRestDays,
deleteRestDay
}=require("../controllers/restDayController");

router.post("/",auth,addRestDay);

router.get("/",auth,getRestDays);

router.delete("/:id",auth,deleteRestDay);

module.exports=router;