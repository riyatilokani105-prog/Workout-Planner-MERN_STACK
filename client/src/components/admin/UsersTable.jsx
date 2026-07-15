import UserCard from "./UserCard";

const UsersTable = ({ users, onRole, onDelete }) => {
  return (
    <div className="space-y-4">

      {users.length === 0 ? (
        <h2 className="text-gray-400">
          No Users Found
        </h2>
      ) : (
        users.map((user) => (
          <UserCard
            key={user._id}
            user={user}
            onRole={onRole}
            onDelete={onDelete}
          />
        ))
      )}

    </div>
  );
};

export default UsersTable;