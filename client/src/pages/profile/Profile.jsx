import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

import {
  FaUser,
  FaEnvelope,
  FaWeight,
  FaRulerVertical,
  FaFire,
  FaDumbbell,
  FaTint,
  FaBed,
  FaRunning,
  FaBullseye,
  FaShieldAlt,
} from "react-icons/fa";


import ProfileCard from "../../components/profile/ProfileCard";
import InfoCard from "../../components/profile/InfoCard";

import { getProfile } from "../../api/profileApi";



const Profile = () => {


const [profile,setProfile]=useState(null);



useEffect(()=>{

loadProfile();

},[]);





const loadProfile=async()=>{

try{

const data=await getProfile();

setProfile(data.user || data);


}

catch(err){

toast.error(
err.response?.data?.message ||
"Unable to load profile"
);

}

};






if(!profile)

return(

<div className="
min-h-screen
flex
items-center
justify-center
text-white
text-xl
">

Loading Profile...

</div>

);






const stats=[


{
title:"Workouts",
value:profile.totalWorkouts || 0,
icon:<FaDumbbell/>
},


{
title:"Calories Burned",
value:profile.totalCalories || 0,
icon:<FaFire/>
},


{
title:"Water Goal",
value:`${profile.waterGoal || 0} L`,
icon:<FaTint/>
},


{
title:"Sleep Goal",
value:`${profile.sleepGoal || 0} hrs`,
icon:<FaBed/>
}



];






return (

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
p-6
md:p-8
space-y-8
"


>



{/* HEADER */}



<div>


<p
className="
text-cyan-400
uppercase
tracking-[4px]
text-sm
font-bold
"
>

FITNESS PROFILE

</p>



<h1
className="
text-4xl
md:text-5xl
font-black
mt-2
text-white
"
>

My Profile

</h1>



<p
className="
text-slate-400
mt-3
"
>

Manage your fitness identity and progress

</p>


</div>









{/* PROFILE HERO */}



<div

className="
rounded-3xl
p-8
bg-gradient-to-br
from-cyan-500/20
via-blue-500/10
to-purple-500/20
border
border-cyan-400/20
backdrop-blur-xl
"

>


<div
className="
flex
flex-col
md:flex-row
gap-8
items-center
"
>



<div
className="
w-32
h-32
rounded-full
bg-gradient-to-br
from-cyan-400
to-blue-600
flex
items-center
justify-center
text-5xl
font-black
text-white
shadow-xl
"
>


{
profile.fullName
?
profile.fullName.charAt(0).toUpperCase()
:
"U"
}


</div>





<div
className="
text-center
md:text-left
"
>


<h2
className="
text-3xl
font-black
text-white
"
>

{profile.fullName}

</h2>



<p
className="
text-slate-400
flex
items-center
justify-center
md:justify-start
gap-2
mt-2
"
>

<FaEnvelope/>

{profile.email}

</p>





<div
className="
flex
gap-3
mt-5
flex-wrap
justify-center
md:justify-start
"
>



<span
className="
px-5
py-2
rounded-full
bg-cyan-500
text-black
font-bold
"
>

{profile.role}

</span>




<span
className="
px-5
py-2
rounded-full
bg-slate-800
text-cyan-300
"
>

Active Member

</span>


</div>


</div>



</div>


</div>









{/* QUICK STATS */}



<div
className="
grid
sm:grid-cols-2
xl:grid-cols-4
gap-5
"
>


{
stats.map((item,index)=>(


<motion.div


key={index}


whileHover={{
scale:1.04
}}


className="
rounded-3xl
bg-slate-900
border
border-slate-800
p-6
flex
items-center
gap-5
hover:border-cyan-400
transition
"


>


<div

className="
w-14
h-14
rounded-2xl
bg-cyan-500/20
text-cyan-400
flex
items-center
justify-center
text-2xl
"

>

{item.icon}

</div>



<div>

<p
className="
text-slate-400
text-sm
"
>

{item.title}

</p>


<h3
className="
text-2xl
font-black
text-white
"
>

{item.value}

</h3>


</div>



</motion.div>


))

}


</div>









{/* DETAILS */}



<div
className="
grid
lg:grid-cols-3
gap-6
"
>



<div>

<ProfileCard profile={profile}/>


</div>







<div
className="
lg:col-span-2
grid
md:grid-cols-2
gap-5
"
>



<InfoCard
title="Full Name"
value={profile.fullName}
/>


<InfoCard
title="Age"
value={profile.age}
/>


<InfoCard
title="Gender"
value={profile.gender}
/>


<InfoCard
title="Height"
value={`${profile.height} cm`}
/>


<InfoCard
title="Weight"
value={`${profile.weight} kg`}
/>


<InfoCard
title="Goal"
value={profile.goal}
/>


<InfoCard
title="Activity Level"
value={profile.activityLevel}
/>


<InfoCard
title="Email"
value={profile.email}
/>


<InfoCard
title="Role"
value={profile.role}
/>


<InfoCard
title="Water Goal"
value={`${profile.waterGoal} L`}
/>


<InfoCard
title="Sleep Goal"
value={`${profile.sleepGoal} hrs`}
/>


<InfoCard
title="Workout Streak"
value={profile.streak}
/>


</div>


</div>








{/* FITNESS STATUS */}



<div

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


<div
className="
w-14
h-14
rounded-2xl
bg-green-500/20
text-green-400
flex
items-center
justify-center
text-2xl
"
>

<FaRunning/>

</div>



<div>

<h2
className="
text-2xl
font-bold
"
>

Fitness Status

</h2>


<p
className="
text-slate-400
"
>

Keep improving your daily performance

</p>


</div>


</div>





<div
className="
mt-6
grid
md:grid-cols-3
gap-5
"
>


<div className="
bg-slate-800
rounded-2xl
p-5
">

<FaBullseye
className="
text-red-400
text-2xl
mb-3
"
/>

Goal

<h3 className="font-bold mt-2">

{profile.goal}

</h3>

</div>



<div className="
bg-slate-800
rounded-2xl
p-5
">


<FaShieldAlt
className="
text-blue-400
text-2xl
mb-3
"
/>


Account

<h3 className="font-bold mt-2">

Verified

</h3>


</div>


<div className="
bg-slate-800
rounded-2xl
p-5
">


<FaWeight
className="
text-yellow-400
text-2xl
mb-3
"
/>


BMI Tracking

<h3 className="font-bold mt-2">

Enabled

</h3>


</div>



</div>


</div>







</motion.div>


);

};



export default Profile;