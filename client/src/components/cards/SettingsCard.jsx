const SettingsCard = ({ title, children }) => {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-lg mb-6">
      <h2 className="text-2xl font-bold mb-5">
        {title}
      </h2>

      {children}
    </div>
  );
};

export default SettingsCard;