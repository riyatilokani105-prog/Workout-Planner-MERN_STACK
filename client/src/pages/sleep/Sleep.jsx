import { useEffect, useState, useMemo } from "react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  FaMoon,
  FaBed,
  FaClock,
  FaChartLine,
  FaTrash,
  FaPlus,
  FaStar,
  FaHeartbeat,
  FaCalendarAlt,
} from "react-icons/fa";

import SleepCard from "../../components/cards/SleepCard";

import {
  addSleep,
  getSleep,
  getSleepSummary,
  deleteSleep,
} from "../../api/sleepApi";

const Sleep = () => {
  const [records, setRecords] = useState([]);
  const [average, setAverage] = useState(0);
  const [loading,setLoading] = useState(true);

  const [form, setForm] = useState({
    sleepTime: "",
    wakeTime: "",
    duration: "",
    quality: 3,
    notes: "",
  });

  useEffect(() => {
    loadSleep();
  }, []);

  const loadSleep = async () => {

  try {

    setLoading(true);

    const sleepData = await getSleep();
    const summary = await getSleepSummary();


    let list = [];


    if(Array.isArray(sleepData)){
      list = sleepData;
    }
    else if(Array.isArray(sleepData.records)){
      list = sleepData.records;
    }
    else if(Array.isArray(sleepData.data)){
      list = sleepData.data;
    }


    setRecords(list);


    setAverage(
      summary.average ||
      summary.avgSleep ||
      summary.data?.average ||
      0
    );


  }

  catch(err){

    console.log(err);

    toast.error(
      "Unable to load sleep data"
    );

  }

  finally{

    setLoading(false);

  }

};

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async () => {
    try {
      await addSleep(form);

      toast.success("Sleep Added");

      setForm({
        sleepTime: "",
        wakeTime: "",
        duration: "",
        quality: 3,
        notes: "",
      });

      loadSleep();
    } catch {
      toast.error("Unable to add sleep");
    }
  };

  const remove = async (id) => {
    try {
      await deleteSleep(id);
      toast.success("Deleted");
      loadSleep();
    } catch {
      toast.error("Delete Failed");
    }
  };

  const totalRecords = records.length;

  const bestSleep = useMemo(() => {
    if (!records.length) return 0;

    return Math.max(
      ...records.map((r) => Number(r.duration))
    );
  }, [records]);

  const latestSleep = records[0];

  const sleepScore = useMemo(() => {
    if (average >= 8) return 98;
    if (average >= 7) return 88;
    if (average >= 6) return 74;
    if (average >= 5) return 60;
    return 45;
  }, [average]);

  const qualityColor = () => {
    if (average >= 8) return "text-green-400";
    if (average >= 7) return "text-cyan-400";
    if (average >= 6) return "text-yellow-400";
    return "text-red-400";
  };

  return (

<motion.div

className="space-y-8"

initial={{
opacity:0,
y:30
}}

animate={{
opacity:1,
y:0
}}

transition={{
duration:0.6
}}

>


      {/* HERO */}

      <section
        className="
        rounded-3xl
        overflow-hidden
        bg-gradient-to-r
        from-indigo-600
        via-purple-600
        to-violet-700
        p-10
        relative
        shadow-2xl
        "
      >

        <div className="absolute right-0 top-0 opacity-10 text-[220px]">
          🌙
        </div>

        <div className="relative z-10">

          <p className="uppercase tracking-[4px] text-indigo-100 text-sm">
            Sleep Tracker
          </p>

          <h1 className="text-5xl font-black text-white mt-3">
            Good Sleep,
            <br />
            Better Recovery
          </h1>

          <p className="mt-5 text-indigo-100 max-w-2xl leading-7">
            Track your sleeping habits,
            improve recovery,
            and stay consistent every day.
          </p>

        </div>

      </section>

      {/* OLD CARD */}

      <SleepCard average={average} />

      {/* STATS */}

      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-xl">

          <FaMoon className="text-3xl text-indigo-400" />

          <p className="text-slate-400 mt-5">
            Average Sleep
          </p>

          <h2 className="text-4xl font-black mt-2">
            {average}
            <span className="text-lg ml-1">
              hrs
            </span>
          </h2>

        </div>

        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-xl">

          <FaBed className="text-3xl text-cyan-400" />

          <p className="text-slate-400 mt-5">
            Total Records
          </p>

          <h2 className="text-4xl font-black mt-2">
            {totalRecords}
          </h2>

        </div>

        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-xl">

          <FaChartLine className="text-3xl text-green-400" />

          <p className="text-slate-400 mt-5">
            Best Sleep
          </p>

          <h2 className="text-4xl font-black mt-2">
            {bestSleep}
            <span className="text-lg ml-1">
              hrs
            </span>
          </h2>

        </div>

        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-xl">

          <FaHeartbeat className="text-3xl text-pink-400" />

          <p className="text-slate-400 mt-5">
            Sleep Score
          </p>

          <h2
            className={`text-4xl font-black mt-2 ${qualityColor()}`}
          >
            {sleepScore}
            %
          </h2>

        </div>

      </div>
            {/* ADD SLEEP SECTION */}

      <section
        className="
        rounded-3xl
        bg-slate-900
        border
        border-slate-800
        p-8
        shadow-2xl
        "
      >

        <div className="flex items-center gap-3 mb-8">

          <div
            className="
            w-12
            h-12
            rounded-2xl
            bg-indigo-500/20
            flex
            items-center
            justify-center
            "
          >
            <FaPlus className="text-indigo-400 text-xl" />
          </div>


          <div>

            <h2 className="text-2xl font-black">
              Add Sleep Record
            </h2>

            <p className="text-slate-400 text-sm">
              Maintain your daily sleep routine
            </p>

          </div>

        </div>



        <div className="grid md:grid-cols-2 gap-6">


          {/* Sleep Time */}

          <div>

            <label className="text-sm text-slate-400">
              Sleep Time
            </label>

            <div
              className="
              mt-2
              flex
              items-center
              gap-3
              bg-slate-800
              rounded-2xl
              px-5
              "
            >

              <FaMoon className="text-indigo-400" />

              <input
                type="time"
                name="sleepTime"
                value={form.sleepTime}
                onChange={handleChange}
                className="
                bg-transparent
                outline-none
                w-full
                py-4
                "
              />

            </div>

          </div>




          {/* Wake Time */}

          <div>

            <label className="text-sm text-slate-400">
              Wake Time
            </label>


            <div
              className="
              mt-2
              flex
              items-center
              gap-3
              bg-slate-800
              rounded-2xl
              px-5
              "
            >

              <FaClock className="text-cyan-400" />


              <input
                type="time"
                name="wakeTime"
                value={form.wakeTime}
                onChange={handleChange}
                className="
                bg-transparent
                outline-none
                w-full
                py-4
                "
              />

            </div>

          </div>




          {/* Duration */}

          <div>


            <label className="text-sm text-slate-400">
              Sleep Duration (hours)
            </label>


            <div
              className="
              mt-2
              flex
              items-center
              gap-3
              bg-slate-800
              rounded-2xl
              px-5
              "
            >

              <FaBed className="text-green-400" />


              <input
                type="number"
                name="duration"
                placeholder="Example: 7.5"
                value={form.duration}
                onChange={handleChange}
                className="
                bg-transparent
                outline-none
                w-full
                py-4
                "
              />


            </div>

          </div>



          {/* Quality */}

          <div>

            <label className="text-sm text-slate-400">
              Sleep Quality
            </label>


            <div
              className="
              mt-2
              flex
              gap-3
              "
            >


              {[1,2,3,4,5].map((item)=>(

                <button

                  key={item}

                  onClick={()=>(
                    setForm({
                      ...form,
                      quality:item
                    })
                  )}

                  className={`
                  flex-1
                  h-14
                  rounded-2xl
                  border
                  transition-all
                  ${
                    form.quality===item
                    ?
                    "bg-yellow-400 text-black border-yellow-400 scale-105"
                    :
                    "bg-slate-800 border-slate-700"
                  }
                  `}

                >

                  <FaStar
                    className="
                    mx-auto
                    "
                  />

                  <span className="text-xs">
                    {item}
                  </span>

                </button>

              ))}


            </div>

          </div>


        </div>




        {/* Notes */}


        <div className="mt-6">


          <label className="text-sm text-slate-400">
            Sleep Notes
          </label>


          <textarea

            name="notes"

            value={form.notes}

            onChange={handleChange}

            placeholder="
            How was your sleep?
            "

            rows="4"

            className="
            mt-2
            w-full
            rounded-2xl
            bg-slate-800
            border
            border-slate-700
            p-5
            outline-none
            resize-none
            "

          />

        </div>




        {/* Button */}


        <button

          onClick={submit}

          className="
          mt-8
          w-full
          py-4
          rounded-2xl
          bg-gradient-to-r
          from-indigo-500
          to-purple-600
          font-bold
          text-lg
          hover:scale-[1.02]
          transition
          shadow-xl
          "

        >

          Add Sleep Record

        </button>


      </section>

            {/* SLEEP HISTORY */}

      <section
        className="
        rounded-3xl
        bg-slate-900
        border
        border-slate-800
        p-8
        shadow-2xl
        "
      >


        <div className="flex items-center justify-between mb-8">


          <div className="flex items-center gap-3">


            <div
              className="
              w-12
              h-12
              rounded-2xl
              bg-purple-500/20
              flex
              items-center
              justify-center
              "
            >

              <FaCalendarAlt
                className="
                text-purple-400
                text-xl
                "
              />

            </div>


            <div>

              <h2 className="text-2xl font-black">
                Sleep History
              </h2>

              <p className="text-slate-400 text-sm">
                Track your previous sleeping patterns
              </p>

            </div>


          </div>



          <div
            className="
            hidden
            md:flex
            items-center
            gap-2
            bg-slate-800
            px-5
            py-3
            rounded-2xl
            "
          >

            <FaChartLine className="text-green-400"/>

            <span className="text-sm text-slate-300">

              {records.length} Sessions

            </span>


          </div>


        </div>




        {
          records.length === 0 ?


          (

            <div
              className="
              py-16
              text-center
              "
            >

              <div
                className="
                text-7xl
                mb-5
                "
              >
                😴
              </div>


              <h3
                className="
                text-xl
                font-bold
                "
              >
                No Sleep Records Yet
              </h3>


              <p
                className="
                text-slate-400
                mt-2
                "
              >
                Start tracking your sleep journey today
              </p>


            </div>


          )


          :


          (

            <div
              className="
              space-y-5
              "
            >


              {
                records.map((sleep,index)=>(


                  <div

                    key={sleep._id || index}

                    className="
                    group
                    rounded-3xl
                    bg-slate-800/60
                    border
                    border-slate-700
                    p-6
                    hover:border-indigo-500
                    transition-all
                    "

                  >


                    <div
                      className="
                      flex
                      flex-col
                      lg:flex-row
                      lg:items-center
                      justify-between
                      gap-5
                      "
                    >



                      {/* LEFT */}


                      <div
                        className="
                        flex
                        items-center
                        gap-5
                        "
                      >


                        <div
                          className="
                          w-16
                          h-16
                          rounded-3xl
                          bg-indigo-500/20
                          flex
                          items-center
                          justify-center
                          "
                        >

                          <FaMoon
                            className="
                            text-indigo-400
                            text-3xl
                            "
                          />

                        </div>



                        <div>


                          <h3
                            className="
                            text-xl
                            font-bold
                            "
                          >

                            {
                              sleep.duration
                            }

                            <span
                              className="
                              text-sm
                              text-slate-400
                              ml-2
                              "
                            >
                              hours
                            </span>


                          </h3>



                          <p
                            className="
                            text-slate-400
                            text-sm
                            mt-1
                            "
                          >

                            {
                              sleep.sleepTime
                            }

                            {" "}
                            →

                            {" "}

                            {
                              sleep.wakeTime
                            }

                          </p>


                        </div>


                      </div>





                      {/* CENTER STATS */}


                      <div
                        className="
                        flex
                        gap-4
                        "
                      >


                        <div
                          className="
                          bg-slate-900
                          rounded-2xl
                          px-5
                          py-3
                          text-center
                          "
                        >

                          <p
                            className="
                            text-xs
                            text-slate-400
                            "
                          >
                            Quality
                          </p>


                          <div
                            className="
                            flex
                            justify-center
                            mt-2
                            "
                          >

                            {
                              [...Array(5)].map((_,i)=>(

                                <FaStar

                                  key={i}

                                  className={`
                                  text-sm
                                  ${
                                    i < sleep.quality
                                    ?
                                    "text-yellow-400"
                                    :
                                    "text-slate-600"
                                  }
                                  `}

                                />

                              ))
                            }


                          </div>


                        </div>



                        <div
                          className="
                          bg-slate-900
                          rounded-2xl
                          px-5
                          py-3
                          text-center
                          "
                        >

                          <p className="text-xs text-slate-400">
                            Score
                          </p>


                          <h4
                            className="
                            text-xl
                            font-black
                            text-green-400
                            mt-1
                            "
                          >

                            {
                              sleep.quality * 20
                            }
                            %

                          </h4>


                        </div>


                      </div>






                      {/* DELETE */}


                      <button

                        onClick={() =>
                          remove(
                            sleep._id
                          )
                        }

                        className="
                        w-12
                        h-12
                        rounded-2xl
                        bg-red-500/10
                        hover:bg-red-500
                        text-red-400
                        hover:text-white
                        flex
                        items-center
                        justify-center
                        transition
                        "

                      >

                        <FaTrash/>

                      </button>



                    </div>





                    {
                      sleep.notes &&

                      <div
                        className="
                        mt-5
                        bg-slate-900
                        rounded-2xl
                        p-4
                        text-sm
                        text-slate-300
                        "
                      >

                        💭 {sleep.notes}

                      </div>

                    }



                  </div>


                ))
              }


            </div>


          )


        }


      </section>

            {/* ANALYTICS SECTION */}

      <section
        className="
        rounded-3xl
        bg-slate-900
        border
        border-slate-800
        p-8
        shadow-2xl
        "
      >


        <div className="flex items-center gap-3 mb-8">


          <div
            className="
            w-12
            h-12
            rounded-2xl
            bg-green-500/20
            flex
            items-center
            justify-center
            "
          >

            <FaChartLine
              className="
              text-green-400
              text-xl
              "
            />

          </div>



          <div>

            <h2
              className="
              text-2xl
              font-black
              "
            >
              Sleep Analytics
            </h2>


            <p className="text-slate-400 text-sm">
              Understand your recovery patterns
            </p>


          </div>


        </div>






        <div
          className="
          grid
          lg:grid-cols-3
          gap-6
          "
        >



          {/* CONSISTENCY */}


          <div
            className="
            rounded-3xl
            bg-slate-800
            border
            border-slate-700
            p-6
            "
          >


            <div className="flex justify-between items-center">


              <p className="text-slate-400">
                Sleep Consistency
              </p>


              <FaClock
                className="
                text-cyan-400
                "
              />


            </div>



            <h2
              className="
              text-5xl
              font-black
              mt-5
              "
            >

              {
                records.length
                ?
                Math.min(
                  100,
                  records.length * 12
                )
                :
                0
              }

              %

            </h2>



            <div
              className="
              mt-5
              h-3
              bg-slate-700
              rounded-full
              overflow-hidden
              "
            >

              <div

                className="
                h-full
                rounded-full
                bg-gradient-to-r
                from-cyan-400
                to-blue-500
                "

                style={{
                  width:
                  `${
                    Math.min(
                      100,
                      records.length * 12
                    )
                  }%`
                }}

              />

            </div>


          </div>






          {/* RECOVERY */}


          <div
            className="
            rounded-3xl
            bg-slate-800
            border
            border-slate-700
            p-6
            "
          >


            <div className="flex justify-between">


              <p className="text-slate-400">
                Recovery Level
              </p>


              <FaHeartbeat
                className="
                text-pink-400
                "
              />


            </div>



            <h2
              className="
              text-5xl
              font-black
              mt-5
              text-pink-400
              "
            >

              {
                sleepScore
              }

              %

            </h2>


            <p
              className="
              mt-4
              text-sm
              text-slate-400
              "
            >

              {
                sleepScore >= 85
                ?
                "Excellent recovery 🔥"
                :
                sleepScore >= 70
                ?
                "Good recovery 👍"
                :
                "Need more rest 😴"
              }


            </p>


          </div>







          {/* BEST ROUTINE */}



          <div
            className="
            rounded-3xl
            bg-slate-800
            border
            border-slate-700
            p-6
            "
          >


            <div className="flex justify-between">


              <p className="text-slate-400">
                Best Session
              </p>


              <FaStar
                className="
                text-yellow-400
                "
              />


            </div>



            <h2
              className="
              text-5xl
              font-black
              mt-5
              text-yellow-400
              "
            >

              {
                bestSleep || 0
              }

              h

            </h2>



            <p
              className="
              text-sm
              text-slate-400
              mt-4
              "
            >

              Your longest sleeping session

            </p>



          </div>



        </div>








        {/* WEEKLY OVERVIEW */}



        <div
          className="
          mt-8
          rounded-3xl
          bg-slate-800
          border
          border-slate-700
          p-6
          "
        >


          <h3
            className="
            text-xl
            font-bold
            mb-6
            "
          >
            Weekly Sleep Overview
          </h3>





          <div
            className="
            flex
            items-end
            justify-between
            gap-3
            h-48
            "
          >


            {
              records.slice(0,7).map(
                (item,index)=>(


                <div
                  key={index}
                  className="
                  flex-1
                  flex
                  flex-col
                  items-center
                  gap-3
                  "
                >



                  <div

                    className="
                    w-full
                    bg-gradient-to-t
                    from-indigo-600
                    to-purple-400
                    rounded-t-2xl
                    transition
                    hover:scale-105
                    "

                    style={{
                      height:
                      `${
                        Math.min(
                          100,
                          Number(item.duration)*12
                        )
                      }%`
                    }}

                  />



                  <span
                    className="
                    text-xs
                    text-slate-400
                    "
                  >
                    Day {index+1}
                  </span>


                </div>


              ))
            }



          </div>



        </div>



      </section>

            {/* AI INSIGHTS + GOALS SECTION */}


      <section
        className="
        rounded-3xl
        bg-gradient-to-br
        from-slate-900
        via-indigo-950
        to-purple-950
        border
        border-indigo-500/20
        p-8
        shadow-2xl
        "
      >



        <div className="flex items-center gap-3 mb-8">


          <div
            className="
            w-12
            h-12
            rounded-2xl
            bg-indigo-500/20
            flex
            items-center
            justify-center
            "
          >

            <FaHeartbeat
              className="
              text-pink-400
              text-xl
              "
            />

          </div>



          <div>

            <h2
              className="
              text-2xl
              font-black
              "
            >
              AI Sleep Coach
            </h2>


            <p className="text-slate-400 text-sm">
              Smart recommendations for better recovery
            </p>


          </div>



        </div>







        <div
          className="
          grid
          lg:grid-cols-2
          gap-8
          "
        >






          {/* INSIGHT CARD */}



          <div
            className="
            rounded-3xl
            bg-white/5
            backdrop-blur-xl
            border
            border-white/10
            p-7
            "
          >


            <h3
              className="
              text-xl
              font-bold
              mb-5
              "
            >
              Today's Insight 🌙
            </h3>



            <div
              className="
              space-y-4
              "
            >



              <div
                className="
                flex
                gap-4
                bg-slate-900/70
                p-4
                rounded-2xl
                "
              >

                <span className="text-2xl">
                  😴
                </span>


                <p className="text-sm text-slate-300">

                  {
                    average >= 7
                    ?
                    "Great! Your sleep duration supports muscle recovery."
                    :
                    "Try increasing your sleep duration for better energy."
                  }

                </p>


              </div>





              <div
                className="
                flex
                gap-4
                bg-slate-900/70
                p-4
                rounded-2xl
                "
              >

                <span className="text-2xl">
                  💪
                </span>


                <p className="text-sm text-slate-300">

                  {
                    sleepScore >= 80
                    ?
                    "Your recovery score is excellent. Keep your routine consistent."
                    :
                    "Focus on maintaining a fixed bedtime schedule."
                  }

                </p>


              </div>







              <div
                className="
                flex
                gap-4
                bg-slate-900/70
                p-4
                rounded-2xl
                "
              >

                <span className="text-2xl">
                  ☕
                </span>


                <p className="text-sm text-slate-300">

                  Avoid caffeine 6 hours before sleeping.

                </p>


              </div>



            </div>


          </div>









          {/* NIGHT ROUTINE */}



          <div
            className="
            rounded-3xl
            bg-white/5
            backdrop-blur-xl
            border
            border-white/10
            p-7
            "
          >



            <h3
              className="
              text-xl
              font-bold
              mb-5
              "
            >

              Perfect Night Routine

            </h3>




            <div
              className="
              space-y-4
              "
            >




              {
                [
                  {
                    icon:"📱",
                    title:"Reduce Screen Time",
                    desc:"Stop using phone 30 minutes before bed"
                  },
                  {
                    icon:"🧘",
                    title:"Relax Mind",
                    desc:"Meditation or breathing exercises"
                  },
                  {
                    icon:"💧",
                    title:"Stay Hydrated",
                    desc:"Drink enough water during the day"
                  },
                  {
                    icon:"📖",
                    title:"Read & Relax",
                    desc:"Prepare your body for sleep"
                  }

                ].map(
                  (item,index)=>(


                  <div

                    key={index}

                    className="
                    flex
                    items-center
                    gap-4
                    bg-slate-900/70
                    rounded-2xl
                    p-4
                    hover:translate-x-2
                    transition
                    "

                  >

                    <div className="text-2xl">

                      {item.icon}

                    </div>


                    <div>


                      <h4 className="font-bold">

                        {item.title}

                      </h4>


                      <p
                        className="
                        text-xs
                        text-slate-400
                        "
                      >

                        {item.desc}

                      </p>


                    </div>


                  </div>


                ))

              }



            </div>



          </div>



        </div>




      </section>

            {/* SLEEP STREAK + CALENDAR */}


      <section
        className="
        rounded-3xl
        bg-slate-900
        border
        border-slate-800
        p-8
        shadow-2xl
        "
      >



        <div
          className="
          grid
          lg:grid-cols-2
          gap-8
          "
        >







          {/* STREAK CARD */}



          <div
            className="
            rounded-3xl
            bg-gradient-to-br
            from-orange-500/20
            to-red-500/10
            border
            border-orange-500/20
            p-8
            "
          >


            <div
              className="
              flex
              justify-between
              items-center
              "
            >


              <div>

                <p
                  className="
                  text-slate-400
                  "
                >
                  Sleep Streak
                </p>


                <h2
                  className="
                  text-6xl
                  font-black
                  mt-3
                  text-orange-400
                  "
                >

                  {
                    records.length
                    ?
                    Math.min(
                      records.length,
                      30
                    )
                    :
                    0
                  }

                </h2>


                <p
                  className="
                  mt-2
                  text-slate-300
                  "
                >
                  Consecutive healthy nights 🔥
                </p>


              </div>




              <div
                className="
                text-7xl
                "
              >

                🔥

              </div>


            </div>


          </div>









          {/* MONTHLY CALENDAR */}



          <div
            className="
            rounded-3xl
            bg-slate-800
            border
            border-slate-700
            p-8
            "
          >



            <h3
              className="
              text-xl
              font-bold
              mb-6
              "
            >

              Monthly Sleep Activity

            </h3>



            <div
              className="
              grid
              grid-cols-7
              gap-3
              "
            >


              {
                Array.from(
                  {
                    length:28
                  }
                ).map(
                  (_,index)=>(


                    <div

                      key={index}

                      className={`
                      h-8
                      rounded-lg
                      transition
                      hover:scale-110
                      ${
                        records[index]
                        ?
                        "bg-indigo-500"
                        :
                        "bg-slate-700"
                      }
                      `}

                    />


                  )
                )
              }



            </div>



            <div
              className="
              flex
              items-center
              gap-3
              mt-6
              text-xs
              text-slate-400
              "
            >

              <span
                className="
                w-3
                h-3
                bg-slate-700
                rounded
                "
              />

              No Sleep


              <span
                className="
                w-3
                h-3
                bg-indigo-500
                rounded
                ml-3
                "
              />

              Completed


            </div>



          </div>





        </div>



      </section>
      <motion.div

animate={{
y:[0,-15,0]
}}

transition={{
duration:3,
repeat:Infinity
}}

className="
fixed
bottom-8
right-8
w-16
h-16
rounded-full
bg-indigo-600
shadow-2xl
flex
items-center
justify-center
text-3xl
"

>

🌙

</motion.div>

</motion.div>

)}

export default Sleep;

