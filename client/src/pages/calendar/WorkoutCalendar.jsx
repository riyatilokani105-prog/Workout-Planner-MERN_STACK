import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { FaPlus } from "react-icons/fa";

import {
    getSchedules,
    addSchedule,
    deleteSchedule,
} from "../../services/calendarService";

import CalendarHeader from "../../components/calendar/CalendarHeader";
import TodayWorkout from "../../components/calendar/TodayWorkout";
import UpcomingWorkout from "../../components/calendar/UpcomingWorkout";
import ScheduleWorkoutModal from "../../components/calendar/ScheduleWorkoutModal";

import "./WorkoutCalendar.css";

export default function WorkoutCalendar() {

    const [workouts, setWorkouts] = useState([]);

    const [showModal, setShowModal] = useState(false);

    useEffect(() => {

        loadSchedules();

    }, []);

    async function loadSchedules() {

        try {

            const data = await getSchedules();

            setWorkouts(data);

        } catch {

            toast.error("Unable to load schedules");

        }

    }

    async function handleSave(values) {

        try {

            await addSchedule(values);

            toast.success("Workout Scheduled");

            setShowModal(false);

            loadSchedules();

        }

        catch {

            toast.error("Unable to schedule workout");

        }

    }

    async function handleDelete(id){

        try{

            await deleteSchedule(id);

            toast.success("Deleted");

            loadSchedules();

        }

        catch{

            toast.error("Delete failed");

        }

    }

    return (

<div className="calendar-page">

<CalendarHeader
openModal={()=>setShowModal(true)}
/>

<div className="calendar-content">

<TodayWorkout/>

<UpcomingWorkout
workouts={workouts}
onDelete={handleDelete}
/>

</div>

{
showModal&&

<ScheduleWorkoutModal

onClose={()=>setShowModal(false)}

onSave={handleSave}

/>

}

</div>

);

}