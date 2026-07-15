const mongoose = require("mongoose");

const restDaySchema = new mongoose.Schema(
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

    reason:{
        type:String,
        default:"Recovery"
    },

    reminder:{
        type:Boolean,
        default:true
    }
},
{
timestamps:true
}
);

module.exports = mongoose.model("RestDay", restDaySchema);