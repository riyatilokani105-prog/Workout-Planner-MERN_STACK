import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    age: "",
    gender: "",
    height: "",
    weight: "",
    goal: "Maintain",
    activityLevel: "Sedentary",
    profileImage: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    navigate("/verify-otp", {
      state: formData,
    });
  };

  const bmi =
    formData.height && formData.weight
      ? (
          formData.weight /
          Math.pow(formData.height / 100, 2)
        ).toFixed(1)
      : "--";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 flex items-center justify-center p-6">

      <div className="w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl border border-slate-700 grid lg:grid-cols-2">

              {/* Left Side */}
        <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-800 p-12 text-white relative overflow-hidden">

          <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-cyan-300/20 blur-3xl"></div>
          <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-blue-400/20 blur-3xl"></div>

          <h1 className="text-5xl font-bold leading-tight z-10">
            Start Your
            <br />
            Fitness Journey
          </h1>

          <p className="mt-6 text-cyan-100 text-lg z-10">
            Track workouts, diet, sleep and water
            intake in one place.
          </p>

          <div className="mt-12 space-y-5 z-10">

            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-white"></div>
              <p>Create Personalized Workout Plans</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-white"></div>
              <p>Track Calories & BMI</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-white"></div>
              <p>Water • Sleep • Diet Tracking</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-white"></div>
              <p>OTP Protected Account</p>
            </div>

          </div>

        </div>

        {/* Right Side */}
       <div className="bg-slate-900 p-10 overflow-y-auto">

          <h2 className="text-4xl font-bold text-white">
            Create Account
          </h2>

          <p className="text-slate-400 mt-2 mb-8">
            Join Workout Planner and start tracking your fitness today.
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >
         

                      <div className="grid md:grid-cols-2 gap-5">

              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />

            </div>

            <div className="grid md:grid-cols-2 gap-5">

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 pr-12 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-4 text-slate-400"
                >
                  {showPassword ? (
                    <FaEyeSlash />
                  ) : (
                    <FaEye />
                  )}
                </button>

              </div>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />

            </div>

            <div className="grid md:grid-cols-3 gap-5">

              <input
                type="number"
                name="age"
                placeholder="Age"
                value={formData.age}
                onChange={handleChange}
                required
                className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />

                            <input
                type="number"
                name="height"
                placeholder="Height (cm)"
                value={formData.height}
                onChange={handleChange}
                required
                className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />

              <input
                type="number"
                name="weight"
                placeholder="Weight (kg)"
                value={formData.weight}
                onChange={handleChange}
                required
                className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              />

            </div>

            {/* BMI Card */}

            <div className="rounded-2xl bg-slate-800 border border-slate-700 p-6 text-center">

              <p className="text-slate-400 uppercase tracking-wider">
                BMI
              </p>

              <h2 className="text-5xl font-bold text-cyan-400 mt-2">
                {bmi}
              </h2>

              <p className="text-slate-500 mt-2 text-sm">
                Body Mass Index
              </p>

            </div>

            <div className="grid md:grid-cols-3 gap-5">

              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              >
                <option value="">Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>

              <select
                name="goal"
                value={formData.goal}
                onChange={handleChange}
                className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              >
                <option>Maintain</option>
                <option>Weight Loss</option>
                <option>Weight Gain</option>
                <option>Muscle Gain</option>
              </select>

                            <select
                name="activityLevel"
                value={formData.activityLevel}
                onChange={handleChange}
                className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 focus:outline-none"
              >
                <option>Sedentary</option>
                <option>Light</option>
                <option>Moderate</option>
                <option>Active</option>
                <option>Very Active</option>
              </select>

            </div>

            {/* Phone Number */}

            <input
  type="tel"
  name="phone"
  placeholder="7666008437"
  value={formData.phone}
  onChange={(e) =>
    setFormData({
      ...formData,
      phone: e.target.value.replace(/\D/g, "")
    })
  }
  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
/>

            {/* Profile Image */}

            <input
              type="text"
              name="profileImage"
              placeholder="Profile Image URL (Optional)"
              value={formData.profileImage}
              onChange={handleChange}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            />

            {/* Register Button */}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-cyan-500/30"
            >
              Create Account →
            </button>

            <div className="flex items-center gap-3">

              <div className="flex-1 h-px bg-slate-700"></div>

              <span className="text-slate-500 text-sm">
                OR
              </span>

              <div className="flex-1 h-px bg-slate-700"></div>

            </div>

                        <p className="text-center text-slate-400">

              Already have an account?{" "}

              <Link
                to="/login"
                className="text-cyan-400 hover:text-cyan-300 font-semibold transition"
              >
                Login
              </Link>

            </p>

            

          </form>
          
          

          {/* Footer */}

          <div className="mt-8 border-t border-slate-800 pt-6">

            <p className="text-center text-slate-500 text-sm">
              By creating an account, you agree to our
              <span className="text-cyan-400 cursor-pointer hover:text-cyan-300">
                {" "}
                Terms of Service
              </span>{" "}
              and
              <span className="text-cyan-400 cursor-pointer hover:text-cyan-300">
                {" "}
                Privacy Policy
              </span>.
            </p>

          </div>

        </div>

      </div>
    
    </div>
  );
};
export default Register;

