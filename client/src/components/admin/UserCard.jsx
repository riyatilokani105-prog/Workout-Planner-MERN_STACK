const UserCard = ({ user, onRole, onDelete }) => {
  return (
    <div className="bg-slate-900 rounded-xl p-5 flex justify-between items-center">

      <div>
        <h2 className="font-bold text-xl">
          {user.fullName}
        </h2>

        <p>{user.email}</p>

        <p className="text-cyan-400">
          {user.role}
        </p>
      </div>

      <div className="flex gap-3">

        <button
          onClick={() =>
            onRole(
              user._id,
              user.role === "admin"
                ? "user"
                : "admin"
            )
          }
          className="bg-cyan-500 px-4 py-2 rounded-lg"
        >
          Change Role
        </button>

        <button
          onClick={() => onDelete(user._id)}
          className="bg-red-500 px-4 py-2 rounded-lg"
        >
          Delete
        </button>

      </div>

    </div>
  );
};

export default UserCard;