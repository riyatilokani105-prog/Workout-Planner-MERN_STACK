import {
  FaBell,
  FaMoon,
  FaSearch,
  FaSun,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";

import { ThemeContext } from "../../context/ThemeContext";

import { getProfile } from "../../api/profileApi";
import {
  getNotifications,
  markAsRead,
} from "../../api/notificationApi";

const Navbar = () => {
  const navigate = useNavigate();

  const { theme, toggleTheme } =
    useContext(ThemeContext);

  const [user, setUser] = useState(null);

  const [notifications, setNotifications] =
    useState([]);

  const [showNotifications, setShowNotifications] =
    useState(false);

  useEffect(() => {
    loadProfile();
    loadNotifications();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await getProfile();
      setUser(data.user);
    } catch (err) {
      console.log(err);
    }
  };

  const loadNotifications = async () => {
    try {
      const data = await getNotifications();
      setNotifications(data.notifications);
    } catch (err) {
      console.log(err);
    }
  };

  const handleNotificationClick = async (id) => {
    try {
      await markAsRead(id);

      setNotifications((prev) =>
        prev.map((item) =>
          item._id === id
            ? { ...item, isRead: true }
            : item
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");

    navigate("/login");
  };

  const hour = new Date().getHours();

  let greeting = "Good Evening";

  if (hour < 12) greeting = "Good Morning";
  else if (hour < 18)
    greeting = "Good Afternoon";

  const unreadCount = notifications.filter(
    (item) => !item.isRead
  ).length;

  return (
    <header
      className="
      sticky
      top-0
      z-40
      w-full
      h-20
      bg-slate-950/80
      backdrop-blur-xl
      border-b
      border-slate-800
    "
    >
      <div
        className="
        h-full
        flex
        items-center
        justify-between
        px-8
        gap-8
      "
      >
        {/* LEFT */}

        <div className="flex flex-col">
          <span
            className="
            text-cyan-400
            text-xs
            uppercase
            tracking-[4px]
            font-bold
          "
          >
            Dashboard
          </span>

          <h1
            className="
            hidden
            lg:block
            text-2xl
            font-bold
            text-white
          "
          >
            {greeting},{" "}
            {user?.fullName || "Guest"}
          </h1>
        </div>

        {/* RIGHT */}

        <div
          className="
          flex
          items-center
          justify-end
          gap-4
          flex-1
        "
        >
          {/* SEARCH */}

          <div
            className="
            relative
            hidden
            lg:block
          "
          >
            <FaSearch
              className="
              absolute
              left-4
              top-1/2
              -translate-y-1/2
              text-slate-500
            "
            />

            <input
              type="text"
              placeholder="Search workouts..."
              className="
              w-72
              xl:w-80
              h-12
              rounded-2xl
              bg-slate-900/70
              border
              border-slate-700
              pl-11
              pr-4
              text-white
              placeholder:text-slate-500
              outline-none
              transition-all
              duration-300
              focus:border-cyan-500
              focus:ring-2
              focus:ring-cyan-500/20
            "
            />
          </div>

          {/* THEME */}

          <button
            onClick={toggleTheme}
            className="
            h-12
            w-12
            rounded-2xl
            bg-slate-900
            border
            border-slate-700
            flex
            items-center
            justify-center
            text-lg
            hover:border-cyan-500
            hover:scale-105
            transition-all
            duration-300
          "
          >
            {theme === "dark" ? (
              <FaSun className="text-yellow-400" />
            ) : (
              <FaMoon className="text-slate-300" />
            )}
          </button>

          {/* NOTIFICATION */}

          <div className="relative">
            <button
              onClick={() =>
                setShowNotifications(
                  !showNotifications
                )
              }
              className="
              relative
              h-12
              w-12
              rounded-2xl
              bg-slate-900
              border
              border-slate-700
              flex
              items-center
              justify-center
              text-lg
              text-white
              hover:border-cyan-500
              hover:scale-105
              transition-all
              duration-300
            "
            >
              <FaBell />

              {unreadCount > 0 && (
                <span
                  className="
                  absolute
                  -top-1
                  -right-1
                  h-5
                  w-5
                  rounded-full
                  bg-red-500
                  text-white
                  text-xs
                  font-bold
                  flex
                  items-center
                  justify-center
                "
                >
                  {unreadCount}
                </span>
              )}
            </button>

                        {showNotifications && (
              <div
                className="
                absolute
                right-0
                top-16
                w-96
                rounded-3xl
                overflow-hidden
                border
                border-slate-700
                bg-slate-900/95
                backdrop-blur-xl
                shadow-2xl
                z-50
              "
              >
                {/* HEADER */}

                <div
                  className="
                  flex
                  items-center
                  justify-between
                  px-5
                  py-4
                  border-b
                  border-slate-700
                "
                >
                  <h3
                    className="
                    text-lg
                    font-semibold
                    text-white
                  "
                  >
                    Notifications
                  </h3>

                  <span
                    className="
                    text-xs
                    text-cyan-400
                  "
                  >
                    {unreadCount} New
                  </span>
                </div>

                {/* LIST */}

                <div
                  className="
                  max-h-80
                  overflow-y-auto
                "
                >
                  {notifications.length === 0 ? (
                    <div
                      className="
                      py-8
                      text-center
                      text-slate-400
                    "
                    >
                      No notifications
                    </div>
                  ) : (
                    notifications.map((item) => (
                      <div
                        key={item._id}
                        onClick={() =>
                          handleNotificationClick(item._id)
                        }
                        className={`
                          px-5
                          py-4
                          border-b
                          border-slate-800
                          cursor-pointer
                          transition-all
                          duration-300
                          hover:bg-slate-800/70

                          ${
                            !item.isRead
                              ? "bg-cyan-500/5"
                              : ""
                          }
                        `}
                      >
                        <h4
                          className="
                          text-sm
                          font-semibold
                          text-white
                        "
                        >
                          {item.title}
                        </h4>

                        <p
                          className="
                          mt-1
                          text-xs
                          text-slate-400
                        "
                        >
                          {item.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* PROFILE */}

          <div
            className="
            hidden
            lg:flex
            items-center
            gap-3
            px-4
            py-2
            rounded-2xl
            bg-slate-900/70
            border
            border-slate-700
            backdrop-blur-xl
            shadow-lg
          "
          >
            <img
              src={
                user?.profileImage ||
                "https://i.pravatar.cc/150?img=12"
              }
              alt="Profile"
              className="
              h-11
              w-11
              rounded-2xl
              object-cover
              border
              border-cyan-500/30
            "
            />

            <div className="max-w-[160px]">
              <h3
                className="
                font-semibold
                text-white
                truncate
              "
              >
                {user?.fullName || "Guest"}
              </h3>

              <p
                className="
                text-xs
                text-slate-400
                capitalize
              "
              >
                {user?.role || "Fitness Member"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;