import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

import {
  FaBell,
  FaPlus,
  FaDumbbell,
  FaTint,
  FaMoon,
  FaAppleAlt,
  FaCalendarAlt,
  FaInbox,
} from "react-icons/fa";


import NotificationCard from "../../components/cards/NotificationCard";

import {
  getNotifications,
  createNotification,
  deleteNotification,
  markAsRead,
} from "../../api/notificationApi";



const Notifications = () => {



const [notifications,setNotifications]=useState([]);



const [form,setForm]=useState({

title:"",
message:"",
type:"Workout",
remindAt:"",

});





useEffect(()=>{

loadNotifications();

},[]);






const loadNotifications=async()=>{

try{


const data=await getNotifications();


const list=
data.notifications ||
data.data ||
data ||
[];


setNotifications(
Array.isArray(list)
?
list
:
[]
);



}
catch{

toast.error(
"Unable to load notifications"
);


}

};







const handleChange=(e)=>{


setForm({

...form,

[e.target.name]:
e.target.value,


});


};







const submit=async()=>{


try{


await createNotification(form);


toast.success(
"Notification Created"
);



setForm({

title:"",
message:"",
type:"Workout",
remindAt:"",

});



loadNotifications();



}
catch{


toast.error(
"Unable to create notification"
);


}


};







const read=async(id)=>{


try{


await markAsRead(id);


toast.success(
"Marked as Read"
);


loadNotifications();



}
catch{


toast.error(
"Unable to update"
);


}


};








const remove=async(id)=>{


try{


await deleteNotification(id);


toast.success(
"Deleted"
);


loadNotifications();


}
catch{


toast.error(
"Delete Failed"
);


}


};










const categories=[

{
name:"Workout",
icon:<FaDumbbell/>,
color:"cyan"
},

{
name:"Water",
icon:<FaTint/>,
color:"blue"
},

{
name:"Sleep",
icon:<FaMoon/>,
color:"purple"
},

{
name:"Diet",
icon:<FaAppleAlt/>,
color:"green"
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
tracking-[4px]
uppercase
text-sm
font-bold
"
>

FITNESS ALERT CENTER

</p>



<h1
className="
text-4xl
md:text-5xl
font-black
mt-2
"
>

Notifications

</h1>



<p
className="
text-slate-400
mt-3
"
>

Manage workout reminders and health alerts

</p>


</div>









{/* STATS */}



<div
className="
grid
md:grid-cols-3
gap-5
"
>



<div
className="
rounded-3xl
bg-slate-900
border
border-slate-800
p-6
flex
items-center
gap-5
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

<FaBell/>

</div>


<div>

<p
className="
text-slate-400
"
>
Total Alerts
</p>


<h2
className="
text-3xl
font-black
"
>

{notifications.length}

</h2>


</div>


</div>







<div
className="
rounded-3xl
bg-slate-900
border
border-slate-800
p-6
"
>

<p
className="
text-slate-400
"
>
Status
</p>


<h2
className="
text-2xl
font-black
text-green-400
"
>

Active

</h2>


</div>








<div
className="
rounded-3xl
bg-slate-900
border
border-slate-800
p-6
"
>


<p
className="
text-slate-400
"
>
Reminder System
</p>


<h2
className="
text-2xl
font-black
"
>

Enabled

</h2>


</div>



</div>









{/* CREATE REMINDER */}




<section

className="
rounded-3xl
bg-gradient-to-br
from-cyan-500/20
to-blue-500/10
border
border-cyan-400/20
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


<div
className="
w-14
h-14
rounded-2xl
bg-cyan-500
text-black
flex
items-center
justify-center
text-2xl
"
>

<FaPlus/>

</div>



<div>


<h2
className="
text-2xl
font-bold
"
>

Create Reminder

</h2>


<p
className="
text-slate-400
"
>

Schedule your fitness activities

</p>


</div>


</div>









<div
className="
grid
md:grid-cols-2
gap-5
"
>



<input

name="title"

placeholder="Notification Title"

value={form.title}

onChange={handleChange}

className="
bg-slate-900
border
border-slate-700
p-4
rounded-2xl
outline-none
focus:border-cyan-400
"

/>





<input

name="message"

placeholder="Notification Message"

value={form.message}

onChange={handleChange}

className="
bg-slate-900
border
border-slate-700
p-4
rounded-2xl
outline-none
focus:border-cyan-400
"

/>







<select

name="type"

value={form.type}

onChange={handleChange}


className="
bg-slate-900
border
border-slate-700
p-4
rounded-2xl
"

>


<option>
Workout
</option>

<option>
Water
</option>

<option>
Sleep
</option>

<option>
Diet
</option>


</select>








<input

type="datetime-local"

name="remindAt"

value={form.remindAt}

onChange={handleChange}


className="
bg-slate-900
border
border-slate-700
p-4
rounded-2xl
"

/>


</div>






<button

onClick={submit}


className="
mt-6
bg-cyan-500
text-black
font-bold
px-8
py-3
rounded-xl
flex
items-center
gap-3
hover:scale-105
transition
"

>


<FaPlus/>

Create Reminder


</button>



</section>









{/* CATEGORY */}



<div
className="
grid
grid-cols-2
md:grid-cols-4
gap-4
"
>


{

categories.map((item,index)=>(


<div

key={index}

className="
bg-slate-900
border
border-slate-800
rounded-2xl
p-5
flex
items-center
gap-3
hover:border-cyan-400
transition
"

>

<div
className="
text-cyan-400
text-xl
"
>

{item.icon}

</div>


<span
className="
font-semibold
"
>

{item.name}

</span>


</div>


))


}


</div>









{/* NOTIFICATION LIST */}



<div
className="
space-y-5
"
>



{

notifications.length===0

?

(

<div
className="
rounded-3xl
bg-slate-900
border
border-slate-800
p-10
text-center
"
>


<FaInbox

className="
mx-auto
text-5xl
text-slate-600
mb-4
"

/>


<h2
className="
text-xl
font-bold
"
>

No notifications found

</h2>


<p
className="
text-slate-400
mt-2
"
>

Create your first fitness reminder

</p>


</div>


)

:

(

notifications.map(item=>(


<NotificationCard

key={item._id}

notification={item}

onRead={read}

onDelete={remove}


/>


))


)


}


</div>






</motion.div>


);

};



export default Notifications;