const mongoose = require("mongoose");

const workoutScheduleSchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    date:{
        type:Date,
        required:true
    },
    workoutName:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    duration:{
        type:Number,
        default:30
    },
    notes:{
        type:String,
        default:""
    },
    completed:{
        type:Boolean,
        default:false
    }
},
{
timestamps:true
}
);

module.exports = mongoose.model("WorkoutSchedule", workoutScheduleSchema);