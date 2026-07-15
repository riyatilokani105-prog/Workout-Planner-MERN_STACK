import { useState } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

import {
 FaPalette,
 FaRuler,
 FaBell,
 FaDumbbell,
 FaTint,
 FaMoon,
 FaEnvelope,
 FaSave,
 FaUser,
 FaLock,
 FaShieldAlt,
 FaDownload,
 FaTrash,
 FaBullseye,
 FaFire,
 FaAppleAlt,
 FaRunning,
 FaWeight,
 FaChartLine,
 FaGlobe,
} from "react-icons/fa";


import SettingsCard from "../../components/cards/SettingsCard";
import { updateSettings } from "../../api/settingsApi";



const Settings =()=>{


const [theme,setTheme]=useState("dark");

const [unit,setUnit]=useState("metric");


const [goal,setGoal]=useState("maintain");


const [profile,setProfile]=useState({

name:"sakshi",
age:22,
height:165,
weight:60

});



const [notifications,setNotifications]=useState({

workoutReminder:true,
waterReminder:true,
sleepReminder:true,
emailNotification:true,

});



const [privacy,setPrivacy]=useState({

profileVisible:true,
dataCollection:true,

});





const saveTheme=async()=>{

try{

await updateSettings({
theme
});

toast.success(
"Theme Updated"
);


}

catch{

toast.error(
"Unable to update"
);

}

};





const saveUnit=async()=>{


try{


await updateSettings({
unit
});


toast.success(
"Unit Updated"
);


}

catch{

toast.error(
"Unable to update"
);

}


};





const saveNotification=async()=>{


try{


await updateSettings({

notifications

});


toast.success(
"Notification Settings Updated"
);


}

catch{


toast.error(
"Unable to update"
);


}


};






const handleCheck=(e)=>{


setNotifications({

...notifications,

[e.target.name]:
e.target.checked

});


};




const handlePrivacy=(e)=>{


setPrivacy({

...privacy,

[e.target.name]:
e.target.checked

});


};






const Toggle=({
name,
label,
icon,
state,
handler
})=>(


<div

className="
flex
items-center
justify-between
bg-slate-800/70
border
border-slate-700
rounded-2xl
p-5
hover:border-cyan-400
transition
"

>


<div
className="
flex
items-center
gap-4
"
>


<div

className="
w-12
h-12
rounded-xl
bg-cyan-500/20
flex
items-center
justify-center
text-cyan-400
"

>

{icon}

</div>



<p
className="
font-semibold
"
>

{label}

</p>


</div>




<label
className="
relative
inline-flex
cursor-pointer
"
>


<input

type="checkbox"

name={name}

checked={
state[name]
}

onChange={handler}

className="
sr-only peer
"

/>


<div

className="
w-14
h-7
bg-slate-600
rounded-full
peer-checked:bg-cyan-500
after:absolute
after:content-['']
after:w-6
after:h-6
after:bg-white
after:rounded-full
after:left-1
after:top-0.5
after:transition
peer-checked:after:translate-x-7
"

/>


</label>


</div>


);





return(

<motion.div


initial={{
opacity:0,
y:20
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:.5
}}

className="
p-8
space-y-8
"


>


{/* HEADER */}


<div>

<p
className="
text-cyan-400
uppercase
tracking-[5px]
text-sm
"
>
Account Control
</p>


<h1
className="
text-5xl
font-black
mt-3
"
>
Settings
</h1>


<p
className="
text-slate-400
mt-3
"
>

Customize your FitPlanner experience

</p>


</div>





{/* PROFILE CARD */}



<section

className="
rounded-3xl
bg-gradient-to-br
from-cyan-500/20
to-blue-500/10
border
border-cyan-400/20
p-8
"

>


<div
className="
flex
items-center
gap-6
"
>


<div

className="
w-24
h-24
rounded-full
bg-cyan-500
flex
items-center
justify-center
text-4xl
font-black
text-black
"

>

S

</div>



<div>

<h2
className="
text-3xl
font-bold
"
>

{profile.name}

</h2>


<p className="text-slate-400">
Fitness Member
</p>



<div
className="
flex
gap-5
mt-4
text-sm
"
>

<span>
⚖️ {profile.weight} kg
</span>

<span>
📏 {profile.height} cm
</span>

<span>
🔥 Active
</span>


</div>


</div>


</div>


</section>





{/* FITNESS GOALS */}



<SettingsCard title="">


<div
className="
rounded-3xl
bg-slate-900
border
border-slate-800
p-7
"
>


<div
className="
flex
gap-4
items-center
mb-6
"
>


<FaBullseye
className="
text-red-400
text-3xl
"
/>


<h2
className="
text-2xl
font-bold
"
>

Fitness Goal

</h2>


</div>



<div
className="
grid
md:grid-cols-3
gap-4
"
>


{
[
["lose","Lose Weight"],
["gain","Gain Muscle"],
["maintain","Maintain"]
].map(item=>(


<button

key={item[0]}

onClick={()=>setGoal(item[0])}

className={`

p-5
rounded-2xl
border

${
goal===item[0]
?
"bg-cyan-500 text-black"
:
"bg-slate-800 border-slate-700"
}

`}

>

{item[1]}

</button>


))

}



</div>


</div>


</SettingsCard>

{/* THEME SETTINGS */}


<SettingsCard title="">


<div
className="
rounded-3xl
bg-slate-900
border
border-slate-800
p-7
"
>


<div
className="
flex
items-center
gap-4
mb-6
"
>

<FaPalette
className="
text-purple-400
text-3xl
"
/>


<h2
className="
text-2xl
font-bold
"
>
Appearance
</h2>


</div>




<div
className="
grid
md:grid-cols-3
gap-5
"
>


{
[
{
id:"dark",
name:"Dark Mode",
icon:<FaMoon/>
},
{
id:"light",
name:"Light Mode",
icon:<FaGlobe/>
},
{
id:"system",
name:"System",
icon:<FaChartLine/>
}

].map(item=>(


<button

key={item.id}

onClick={()=>setTheme(item.id)}

className={`
p-6
rounded-2xl
flex
flex-col
items-center
gap-3
border
transition

${
theme===item.id
?
"bg-purple-500 text-white border-purple-400"
:
"bg-slate-800 border-slate-700"
}

`}

>


<div
className="text-3xl"
>
{item.icon}
</div>


<span
className="font-semibold"
>
{item.name}
</span>


</button>


))


}


</div>




<button

onClick={saveTheme}

className="
mt-6
flex
items-center
gap-3
bg-purple-500
text-white
px-6
py-3
rounded-xl
font-bold
hover:scale-105
transition
"

>


<FaSave/>

Save Theme


</button>



</div>


</SettingsCard>









{/* UNIT SETTINGS */}



<SettingsCard title="">


<div

className="
rounded-3xl
bg-slate-900
border
border-slate-800
p-7
"

>


<div
className="
flex
items-center
gap-4
mb-6
"
>


<FaRuler
className="
text-green-400
text-3xl
"
/>


<h2
className="
text-2xl
font-bold
"
>

Measurement Units

</h2>


</div>




<div
className="
grid
md:grid-cols-2
gap-5
"
>


<button

onClick={()=>setUnit("metric")}

className={`
p-5
rounded-2xl
border

${
unit==="metric"
?
"bg-green-500 text-black"
:
"bg-slate-800 border-slate-700"

}

`}
>


Metric

<br/>

kg / cm


</button>



<button

onClick={()=>setUnit("imperial")}

className={`
p-5
rounded-2xl
border

${
unit==="imperial"
?
"bg-green-500 text-black"
:
"bg-slate-800 border-slate-700"

}

`}
>


Imperial

<br/>

lbs / ft


</button>



</div>




<button

onClick={saveUnit}

className="
mt-6
bg-green-500
text-black
px-6
py-3
rounded-xl
font-bold
flex
gap-3
items-center
"

>

<FaSave/>

Save Units

</button>



</div>


</SettingsCard>









{/* NOTIFICATION CENTER */}



<SettingsCard title="">


<div

className="
rounded-3xl
bg-slate-900
border
border-slate-800
p-7
space-y-5
"

>


<div
className="
flex
gap-4
items-center
mb-6
"
>


<FaBell
className="
text-yellow-400
text-3xl
"
/>


<h2
className="
text-2xl
font-bold
"
>

Notification Center

</h2>


</div>




<Toggle

name="workoutReminder"

label="Workout Reminder"

icon={<FaDumbbell/>}

state={notifications}

handler={handleCheck}

/>




<Toggle

name="waterReminder"

label="Water Intake Reminder"

icon={<FaTint/>}

state={notifications}

handler={handleCheck}

/>




<Toggle

name="sleepReminder"

label="Sleep Reminder"

icon={<FaMoon/>}

state={notifications}

handler={handleCheck}

/>




<Toggle

name="emailNotification"

label="Email Notifications"

icon={<FaEnvelope/>}

state={notifications}

handler={handleCheck}

/>




<button

onClick={saveNotification}

className="
mt-5
bg-yellow-400
text-black
px-7
py-3
rounded-xl
font-bold
flex
gap-3
items-center
"

>


<FaSave/>

Update Notifications


</button>



</div>


</SettingsCard>









{/* PRIVACY SETTINGS */}



<SettingsCard title="">


<div
className="
rounded-3xl
bg-slate-900
border
border-slate-800
p-7
space-y-5
"
>


<div
className="
flex
items-center
gap-4
mb-6
"
>


<FaShieldAlt

className="
text-blue-400
text-3xl
"

/>


<h2
className="
text-2xl
font-bold
"
>

Privacy Controls

</h2>


</div>




<Toggle

name="profileVisible"

label="Public Fitness Profile"

icon={<FaUser/>}

state={privacy}

handler={handlePrivacy}

/>



<Toggle

name="dataCollection"

label="Allow Fitness Analytics"

icon={<FaChartLine/>}

state={privacy}

handler={handlePrivacy}

/>



</div>


</SettingsCard>









{/* SECURITY CARD */}



<section

className="
rounded-3xl
bg-gradient-to-br
from-blue-500/20
to-purple-500/10
border
border-blue-400/20
p-8
"

>


<div
className="
flex
items-center
gap-4
"
>


<FaLock

className="
text-blue-400
text-3xl
"

/>


<div>


<h2
className="
text-2xl
font-bold
"
>

Security

</h2>


<p
className="
text-slate-400
mt-2
"
>

Manage password and account security

</p>


</div>


</div>




<button

className="
mt-6
bg-blue-500
px-6
py-3
rounded-xl
font-bold
"

>

Change Password

</button>



</section>









{/* DATA EXPORT */}



<section

className="
rounded-3xl
bg-slate-900
border
border-slate-800
p-8
"

>


<div
className="
flex
items-center
gap-4
"
>


<FaDownload

className="
text-cyan-400
text-3xl
"

/>


<div>


<h2
className="
text-2xl
font-bold
"
>

Export Your Data

</h2>


<p
className="
text-slate-400
"
>

Download workout history, progress and health data

</p>


</div>


</div>




<button

className="
mt-6
bg-cyan-500
text-black
px-7
py-3
rounded-xl
font-bold
"

>


Download Report


</button>


</section>









{/* DANGER ZONE */}



<section

className="
rounded-3xl
bg-red-500/10
border
border-red-500/30
p-8
"

>


<div
className="
flex
items-center
gap-4
"
>


<FaTrash

className="
text-red-400
text-3xl
"

/>



<div>

<h2

className="
text-2xl
font-bold
text-red-400
"

>

Danger Zone

</h2>


<p
className="
text-slate-400
mt-2
"
>

Permanent account actions

</p>


</div>


</div>





<button

className="
mt-6
bg-red-500
text-white
px-7
py-3
rounded-xl
font-bold
hover:bg-red-600
transition
"

>


Delete Account


</button>



</section>









{/* FOOTER SAVE */}



<motion.button

whileHover={{
scale:1.05
}}

whileTap={{
scale:.95
}}


className="
w-full
py-5
rounded-2xl
bg-gradient-to-r
from-cyan-500
to-blue-500
text-black
font-black
text-xl
flex
justify-center
gap-3
items-center
"

>


<FaSave/>

Save All Changes


</motion.button>






</motion.div>


);

};



export default Settings;