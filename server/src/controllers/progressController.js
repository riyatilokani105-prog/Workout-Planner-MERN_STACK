const Progress = require("../models/Progress");
const Workout = require("../models/Workout");

exports.addProgress = async(req,res,next)=>{
try{

const progress = await Progress.create({

user:req.user.id,
workout:req.body.workout,
completed:req.body.completed,
caloriesBurned:req.body.caloriesBurned,
duration:req.body.duration

});

res.status(201).json({
success:true,
progress
});

}
catch(err){
next(err);
}
};



exports.getProgress = async(req,res,next)=>{

try{

const progress = await Progress.find({
user:req.user.id
})
.populate("workout");

res.json({
success:true,
count:progress.length,
progress
});

}
catch(err){
next(err);
}

};



exports.getSummary = async(req,res,next)=>{

try{

const progress = await Progress.find({
user:req.user.id
});

const totalWorkouts = progress.length;

const completed = progress.filter(item=>item.completed).length;

const calories = progress.reduce(
(sum,item)=>sum+item.caloriesBurned,
0
);

const duration = progress.reduce(
(sum,item)=>sum+item.duration,
0
);

const percentage =
totalWorkouts===0
?0
:Math.round((completed/totalWorkouts)*100);

res.json({

success:true,

summary:{

totalWorkouts,

completed,

pending:totalWorkouts-completed,

completionPercentage:percentage,

totalCalories:calories,

totalDuration:duration

}

});

}
catch(err){
next(err);
}
};