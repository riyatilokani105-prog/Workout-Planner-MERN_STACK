import { FaSearch } from "react-icons/fa";

const SearchBar = ({
  search,
  setSearch,
  category,
  setCategory,
  difficulty,
  setDifficulty,
}) => {
  return (
    <div className="bg-slate-900 rounded-2xl p-5 mb-8">

      <div className="grid lg:grid-cols-3 gap-5">

        <div className="relative">

          <FaSearch className="absolute left-4 top-4 text-gray-400" />

          <input
            type="text"
            placeholder="Search Workout..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-800 rounded-xl pl-12 p-3 outline-none"
          />

        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-slate-800 rounded-xl p-3"
        >
          <option value="">All Categories</option>
          <option>Chest</option>
          <option>Back</option>
          <option>Legs</option>
          <option>Shoulders</option>
          <option>Arms</option>
          <option>Cardio</option>
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="bg-slate-800 rounded-xl p-3"
        >
          <option value="">All Difficulty</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

      </div>

    </div>
  );
};

export default SearchBar;