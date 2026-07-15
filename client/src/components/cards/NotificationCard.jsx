import { FaBell, FaTrash, FaCheckCircle } from "react-icons/fa";

const NotificationCard = ({
  notification,
  onRead,
  onDelete,
}) => {
  return (
    <div
      className={`rounded-2xl p-5 shadow-lg border ${
        notification.isRead
          ? "bg-slate-800 border-slate-700"
          : "bg-slate-900 border-cyan-500"
      }`}
    >
      <div className="flex justify-between">

        <div>

          <h2 className="text-xl font-bold flex items-center gap-2">

            <FaBell className="text-yellow-400"/>

            {notification.title}

          </h2>

          <p className="text-gray-400 mt-2">

            {notification.message}

          </p>

          <p className="text-sm text-cyan-400 mt-3">

            {notification.type}

          </p>

        </div>

        <div className="flex flex-col gap-2">

          {!notification.isRead && (

            <button
              onClick={() => onRead(notification._id)}
              className="bg-green-500 p-2 rounded-lg"
            >
              <FaCheckCircle />
            </button>

          )}

          <button
            onClick={() => onDelete(notification._id)}
            className="bg-red-500 p-2 rounded-lg"
          >
            <FaTrash />
          </button>

        </div>

      </div>

    </div>
  );
};

export default NotificationCard;