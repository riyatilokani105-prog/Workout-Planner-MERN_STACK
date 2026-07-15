const ReportCard = ({ title, value, color }) => {
  return (
    <div
      className={`${color} rounded-2xl p-6 shadow-lg text-white`}
    >
      <h2 className="text-xl font-semibold">
        {title}
      </h2>

      <h1 className="text-4xl font-bold mt-4">
        {value}
      </h1>
    </div>
  );
};

export default ReportCard;