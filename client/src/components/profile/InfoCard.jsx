const InfoCard = ({ title, value }) => {
  return (
    <div className="bg-slate-900 rounded-xl p-5 shadow">
      <p className="text-gray-400">{title}</p>

      <h2 className="text-xl font-bold mt-2">
        {value}
      </h2>
    </div>
  );
};

export default InfoCard;