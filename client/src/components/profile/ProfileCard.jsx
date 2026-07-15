const ProfileCard = ({ profile }) => {
  return (
    <div className="bg-slate-900 rounded-2xl p-8 text-center shadow-lg">

      <img
        src={`https://ui-avatars.com/api/?name=${profile.fullName}&background=0D8ABC&color=fff&size=200`}
        alt="avatar"
        className="w-32 h-32 rounded-full mx-auto mb-5"
      />

      <h2 className="text-3xl font-bold text-white">
        {profile.fullName}
      </h2>

      <p className="text-gray-400 mt-2">
        {profile.email}
      </p>

      <span className="inline-block mt-4 px-4 py-2 rounded-full bg-cyan-500 text-white">
        {profile.role}
      </span>

    </div>
  );
};

export default ProfileCard;