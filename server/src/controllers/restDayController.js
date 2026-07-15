const RestDay = require("../models/RestDay");

const addRestDay = async(req,res)=>{

try{

const rest = await RestDay.create({
user:req.user.id,
...req.body
});

res.status(201).json(rest);

}catch(err){

res.status(500).json({
message:err.message
});

}

};

const getRestDays = async(req,res)=>{

try{

const rest = await RestDay.find({
user:req.user.id
});

res.json(rest);

}catch(err){

res.status(500).json({
message:err.message
});

}

};

const deleteRestDay = async(req,res)=>{

try{

await RestDay.findByIdAndDelete(req.params.id);

res.json({
message:"Rest Day Deleted"
});

}catch(err){

res.status(500).json({
message:err.message
});

}

};

module.exports={
addRestDay,
getRestDays,
deleteRestDay
};