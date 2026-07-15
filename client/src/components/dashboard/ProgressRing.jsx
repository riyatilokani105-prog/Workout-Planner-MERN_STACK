import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const ProgressRing = ({ value, title }) => {
  return (
    <div className="bg-[#111827] rounded-3xl p-6 shadow-xl">
      <div className="w-36 mx-auto">
        <CircularProgressbar
          value={value}
          text={`${value}%`}
        />
      </div>

      <h2 className="text-center mt-5 text-xl font-bold">
        {title}
      </h2>
    </div>
  );
};

export default ProgressRing;