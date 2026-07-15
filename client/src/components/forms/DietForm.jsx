import { useState } from "react";

const DietForm = ({ onSubmit }) => {
  const [diet, setDiet] = useState({
    title: "",
    dietType: "Veg",
    goal: "",
    waterGoal: "",
  });

  const handleChange = (e) => {
    setDiet({
      ...diet,
      [e.target.name]: e.target.value,
    });
  };

  const submit = (e) => {
    e.preventDefault();
    onSubmit(diet);
  };

  return (
    <form
      onSubmit={submit}
      className="bg-slate-900 p-6 rounded-2xl mb-8"
    >
      <div className="grid md:grid-cols-2 gap-4">

        <input
          name="title"
          placeholder="Diet Title"
          onChange={handleChange}
          className="bg-slate-800 p-3 rounded-lg"
        />

        <input
          name="goal"
          placeholder="Goal"
          onChange={handleChange}
          className="bg-slate-800 p-3 rounded-lg"
        />

        <select
          name="dietType"
          onChange={handleChange}
          className="bg-slate-800 p-3 rounded-lg"
        >
          <option>Veg</option>
          <option>Non-Veg</option>
        </select>

        <input
          type="number"
          name="waterGoal"
          placeholder="Water Goal"
          onChange={handleChange}
          className="bg-slate-800 p-3 rounded-lg"
        />

      </div>

      <button className="bg-cyan-500 mt-6 px-8 py-3 rounded-xl">
        Save Diet
      </button>
    </form>
  );
};

export default DietForm;