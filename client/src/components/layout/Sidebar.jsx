import {
  FaHome,
  FaDumbbell,
  FaAppleAlt,
  FaTint,
  FaMoon,
  FaBullseye,
  FaUser,
  FaFire,
  FaBell,
  FaChartBar,
  FaCog,
  FaUserShield,
  FaSignOutAlt,
} from "react-icons/fa";

import { FaCalendarAlt } from "react-icons/fa";
import { MdFreeBreakfast } from "react-icons/md";

import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {

  const navigate = useNavigate();

  const role = localStorage.getItem("role") || "user";


  const menus = [
    { name: "Dashboard", path: "/dashboard", icon: <FaHome /> },
    { name: "Workouts", path: "/workouts", icon: <FaDumbbell /> },
    { name: "Diet Planner", path: "/diets", icon: <FaAppleAlt /> },
    { name: "Water Tracker", path: "/water", icon: <FaTint /> },
    { name: "Sleep Tracker", path: "/sleep", icon: <FaMoon /> },
    { name: "Calories", path: "/calories", icon: <FaFire /> },
    { name: "Goals", path: "/goals", icon: <FaBullseye /> },
    { name: "Notifications", path: "/notifications", icon: <FaBell /> },
    { name: "Reports", path: "/reports", icon: <FaChartBar /> },
    { name: "Calendar", path: "/calendar", icon: <FaCalendarAlt /> },
    { name: "Rest Day", path: "/restday", icon: <MdFreeBreakfast /> },
    { name: "Profile", path: "/profile", icon: <FaUser /> },
    { name: "Settings", path: "/settings", icon: <FaCog /> },
  ];


  // Logout Function
  const logout = () => {

    // Remove authentication data
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");


    // Redirect to Home Page
    navigate("/");

  };


  return (

    <aside
      className="
      fixed
      left-0
      top-0
      w-72
      h-screen
      bg-slate-950/95
      backdrop-blur-xl
      border-r
      border-slate-800
      flex
      flex-col
      z-50
      "
    >


      {/* Logo */}

      <div className="px-8 py-8 border-b border-slate-800">

        <h1
          className="
          text-3xl
          font-black
          bg-gradient-to-r
          from-cyan-400
          via-blue-500
          to-purple-500
          bg-clip-text
          text-transparent
          "
        >
          FitPlanner
        </h1>


        <p className="text-slate-400 text-sm mt-2">
          Track • Improve • Achieve
        </p>

      </div>



      {/* Navigation */}

      <div className="flex-1 overflow-y-auto px-5 py-6">


        <p className="text-xs uppercase text-slate-500 px-4 mb-3 tracking-widest">
          Main
        </p>


        {menus.map((menu)=>(

          <NavLink
            key={menu.name}
            to={menu.path}

            className={({isActive})=>

            `
            flex items-center gap-4 
            px-5 py-3 
            rounded-2xl 
            mb-2 
            transition-all 
            duration-300 
            group

            ${
              isActive
              ?
              "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20"
              :
              "text-slate-400 hover:bg-slate-800 hover:text-white"
            }

            `
            }

          >

            <span className="text-lg group-hover:scale-110 transition">
              {menu.icon}
            </span>


            <span className="font-medium">
              {menu.name}
            </span>


          </NavLink>


        ))}



        {
          role==="admin" &&

          <>

          <p className="
          text-xs uppercase 
          text-slate-500 
          px-4 mt-8 mb-3 
          tracking-widest
          ">
            Administration
          </p>


          <NavLink

          to="/admin"

          className={({isActive})=>

          `
          flex items-center gap-4
          px-5 py-3
          rounded-2xl
          transition-all

          ${
            isActive
            ?
            "bg-gradient-to-r from-red-500 to-orange-500 text-white"
            :
            "text-slate-400 hover:bg-slate-800 hover:text-white"
          }

          `
          }

          >

          <FaUserShield/>

          <span className="font-medium">
            Admin Panel
          </span>


          </NavLink>


          </>

        }


      </div>





      {/* User Card */}

      <div className="border-t border-slate-800 p-5">


        <div
        className="
        bg-slate-900
        rounded-3xl
        p-4
        border
        border-slate-800
        "
        >


        <div className="flex items-center gap-3">


          <div
          className="
          w-12
          h-12
          rounded-2xl
          bg-gradient-to-r
          from-cyan-500
          to-blue-600
          flex
          items-center
          justify-center
          text-white
          font-bold
          text-lg
          "
          >

          {
            role==="admin"
            ?
            "A"
            :
            "U"
          }

          </div>



          <div>

          <h2 className="text-white font-semibold capitalize">
            {role}
          </h2>


          <p className="text-xs text-slate-400">
            Fitness Member
          </p>


          </div>


        </div>




        <button

        onClick={logout}

        className="
        mt-5
        w-full
        flex
        items-center
        justify-center
        gap-2
        bg-red-500
        hover:bg-red-600
        text-white
        py-3
        rounded-xl
        transition
        "

        >

        <FaSignOutAlt/>

        Logout

        </button>



        </div>


      </div>



    </aside>

  );

};


export default Sidebar;