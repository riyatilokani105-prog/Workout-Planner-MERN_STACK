import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import GoalCard from "../../components/dashboard/GoalCard";

import {
  getGoals,
  createGoal,
  deleteGoal,
} from "../../api/goalApi";


const Goals = () => {

  const [goals,setGoals] = useState([]);

  const [form,setForm] = useState({
    title:"",
    goalType:"",
    targetValue:"",
    currentValue:0,
    unit:"",
    endDate:"",
  });


  useEffect(()=>{
    loadGoals();
  },[]);



  const loadGoals = async()=>{

    try{

      const data = await getGoals();

      const list =
      data.goals ||
      data.data ||
      data ||
      [];

      setGoals(Array.isArray(list)?list:[]);

    }
    catch{

      toast.error("Unable to load goals");

    }

  };




  const handleChange=(e)=>{

    setForm({
      ...form,
      [e.target.name]:e.target.value
    });

  };





  const handleSubmit=async()=>{

    try{

      await createGoal({
        ...form,
        targetValue:Number(form.targetValue),
        currentValue:Number(form.currentValue)
      });


      toast.success("Goal Created");

      loadGoals();

    }

    catch{

      toast.error("Unable to create goal");

    }

  };






  const remove=async(id)=>{

    try{

      await deleteGoal(id);

      toast.success("Goal Deleted");

      loadGoals();

    }

    catch{

      toast.error("Delete Failed");

    }

  };





return (

<div className="min-h-screen p-8 text-white">


{/* Header */}

<div className="flex justify-between items-center mb-10">

<div>

<p className="text-cyan-400 uppercase tracking-[4px] text-sm">
Fitness Goals
</p>


<h1 className="text-4xl font-bold mt-2">
Goals Tracker
</h1>


<p className="text-slate-400 mt-2">
Set targets and monitor your fitness journey
</p>

</div>



<div className="
bg-gradient-to-r from-cyan-500 to-blue-600
px-6 py-4 rounded-2xl
shadow-lg
">

<p className="text-sm">
Total Goals
</p>

<h2 className="text-3xl font-bold">
{goals.length}
</h2>


</div>


</div>





{/* Create Goal Card */}


<div className="
bg-slate-900/70
border border-slate-800
backdrop-blur-xl
rounded-3xl
p-8
shadow-xl
mb-10
">


<div className="flex items-center gap-3 mb-8">

<div className="
w-12 h-12
rounded-xl
bg-cyan-500/20
flex items-center justify-center
text-2xl
">
🎯
</div>


<div>

<h2 className="text-xl font-semibold">
Create New Goal
</h2>

<p className="text-slate-400 text-sm">
Track your fitness milestones
</p>

</div>


</div>






<div className="grid md:grid-cols-2 gap-5">



<input

name="title"

placeholder="Goal title"

onChange={handleChange}

className="
bg-slate-800/80
border border-slate-700
focus:border-cyan-400
outline-none
rounded-xl
px-5 py-4
placeholder:text-slate-500
transition
"

/>






<select

name="goalType"

onChange={handleChange}

className="
bg-slate-800/80
border border-slate-700
focus:border-cyan-400
outline-none
rounded-xl
px-5 py-4
text-slate-300
"

>


<option value="">
Select Goal Type
</option>


<option>
Weight Loss
</option>


<option>
Weight Gain
</option>


<option>
Muscle Gain
</option>


<option>
Fitness Level
</option>


</select>






<input

name="targetValue"

type="number"

placeholder="Target Value"

onChange={handleChange}

className="
bg-slate-800/80
border border-slate-700
focus:border-cyan-400
outline-none
rounded-xl
px-5 py-4
placeholder:text-slate-500
"

/>





<input

name="unit"

placeholder="Unit (kg, cm, reps)"

onChange={handleChange}

className="
bg-slate-800/80
border border-slate-700
focus:border-cyan-400
outline-none
rounded-xl
px-5 py-4
placeholder:text-slate-500
"

/>





<div className="relative">

<label className="
absolute
text-xs
text-slate-500
top-1
left-5
">
Target Date
</label>


<input

name="endDate"

type="date"

onChange={handleChange}

className="
w-full
bg-slate-800/80
border border-slate-700
rounded-xl
px-5
pt-6
pb-3
outline-none
"

/>


</div>



</div>





<button

onClick={handleSubmit}

className="
mt-8
bg-gradient-to-r
from-cyan-400
to-blue-600
hover:scale-105
transition
px-10
py-3
rounded-xl
font-semibold
shadow-lg
shadow-cyan-500/20
"

>

+ Create Goal

</button>



</div>









{/* Goals List */}


<div className="flex justify-between items-center mb-6">


<h2 className="text-2xl font-bold">
Your Active Goals
</h2>


<span className="
bg-slate-800
px-4 py-2
rounded-full
text-sm
text-slate-300
">

{goals.length} Goals

</span>


</div>





{
goals.length === 0 ?


<div className="
bg-slate-900
rounded-3xl
p-12
text-center
border border-slate-800
">


<div className="text-5xl mb-5">
🚀
</div>


<h3 className="text-xl font-semibold">
No goals created yet
</h3>


<p className="text-slate-400 mt-2">
Create your first fitness goal and start tracking progress.
</p>


</div>



:


<div className="
grid
lg:grid-cols-2
gap-6
">


{

goals.map(goal=>(

<GoalCard

key={goal._id}

goal={goal}

onDelete={remove}

/>

))

}


</div>


}




</div>


);

};


export default Goals;