const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    workout:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Workout",
        required:true
    },

    completed:{
        type:Boolean,
        default:false
    },

    caloriesBurned:{
        type:Number,
        default:0
    },

    duration:{
        type:Number,
        default:0
    },

    date:{
        type:Date,
        default:Date.now
    }

},
{
    timestamps:true
});

module.exports = mongoose.model("Progress",progressSchema);