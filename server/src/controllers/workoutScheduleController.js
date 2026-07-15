const WorkoutSchedule = require("../models/WorkoutSchedule");

const createWorkout = async (req,res)=>{
try{

const workout = await WorkoutSchedule.create({
user:req.user.id,
...req.body
});

res.status(201).json(workout);

}catch(err){
res.status(500).json({message:err.message});
}
};

const getWorkout = async(req,res)=>{
try{

const workouts = await WorkoutSchedule.find({
user:req.user.id
});

res.json(workouts);

}catch(err){
res.status(500).json({message:err.message});
}
};

const updateWorkout = async(req,res)=>{
try{

const workout = await WorkoutSchedule.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.json(workout);

}catch(err){
res.status(500).json({message:err.message});
}
};

const deleteWorkout = async(req,res)=>{
try{

await WorkoutSchedule.findByIdAndDelete(req.params.id);

res.json({
message:"Deleted Successfully"
});

}catch(err){
res.status(500).json({message:err.message});
}
};

module.exports={
createWorkout,
getWorkout,
updateWorkout,
deleteWorkout
};