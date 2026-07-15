const AchievementCard = () => {
  return (
    <div className="bg-[#111827] rounded-3xl p-6">
      <h2 className="text-xl font-bold mb-5">
        Achievements
      </h2>

      <div className="grid grid-cols-2 gap-4">

        <div className="bg-slate-800 rounded-xl p-5 text-center">
          🏆
          <p className="mt-2">5 Day Streak</p>
        </div>

        <div className="bg-slate-800 rounded-xl p-5 text-center">
          💪
          <p className="mt-2">50 Workouts</p>
        </div>

        <div className="bg-slate-800 rounded-xl p-5 text-center">
          🔥
          <p className="mt-2">10k Calories</p>
        </div>

        <div className="bg-slate-800 rounded-xl p-5 text-center">
          🎯
          <p className="mt-2">Goal Complete</p>
        </div>

      </div>
    </div>
  );
};

export default AchievementCard;