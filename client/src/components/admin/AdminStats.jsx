const AdminStats = ({ title, value }) => {
  return (
    <div className="bg-slate-900 rounded-2xl p-6">
      <h3 className="text-gray-400">{title}</h3>

      <h1 className="text-4xl font-bold mt-3">
        {value}
      </h1>
    </div>
  );
};

export default AdminStats;