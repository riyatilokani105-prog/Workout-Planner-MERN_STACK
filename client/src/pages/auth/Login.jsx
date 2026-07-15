import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../api/authApi";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data = await loginUser(formData);

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.user.role);

      toast.success(data.message || "Login Successful");

      navigate("/dashboard");

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };


  return (

    <div className="
      min-h-screen
      flex
      items-center
      justify-center
      px-4
      bg-gradient-to-br
      from-slate-950
      via-slate-900
      to-cyan-950
      relative
      overflow-hidden
    ">


      {/* Background Glow */}

      <div className="
        absolute
        top-20
        left-20
        w-72
        h-72
        bg-cyan-500/20
        rounded-full
        blur-3xl
      "></div>


      <div className="
        absolute
        bottom-20
        right-20
        w-80
        h-80
        bg-blue-500/20
        rounded-full
        blur-3xl
      "></div>



      {/* Login Card */}

      <div className="
        relative
        w-full
        max-w-md
        bg-slate-900/80
        backdrop-blur-xl
        border
        border-slate-700
        rounded-3xl
        shadow-2xl
        p-8
      ">



        {/* Logo */}

        <div className="
          mx-auto
          mb-6
          w-20
          h-20
          rounded-full
          bg-cyan-500/20
          flex
          items-center
          justify-center
        ">

          <svg
            className="w-10 h-10 text-cyan-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >

            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 11c0 3.866-3.134 7-7 7h14c-3.866 0-7-3.134-7-7zm0 0V5m0 0a3 3 0 110 6 3 3 0 010-6z"
            />

          </svg>

        </div>




        <h1 className="
          text-4xl
          font-bold
          text-center
          text-white
        ">
          Welcome Back
        </h1>


        <p className="
          text-center
          text-slate-400
          mt-2
          mb-8
        ">
          Login to continue your fitness journey
        </p>




        <form onSubmit={handleSubmit}>



          {/* Email */}

          <div className="mb-5">

            <label className="
              text-sm
              text-slate-400
            ">
              Email Address
            </label>


            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="
                mt-2
                w-full
                bg-slate-800
                border
                border-slate-700
                rounded-xl
                px-4
                py-3
                text-white
                placeholder-slate-500
                focus:ring-2
                focus:ring-cyan-500
                focus:outline-none
                transition
              "
            />

          </div>





          {/* Password */}

          <div className="mb-6">

            <label className="
              text-sm
              text-slate-400
            ">
              Password
            </label>


            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              className="
                mt-2
                w-full
                bg-slate-800
                border
                border-slate-700
                rounded-xl
                px-4
                py-3
                text-white
                placeholder-slate-500
                focus:ring-2
                focus:ring-cyan-500
                focus:outline-none
                transition
              "
            />

          </div>





          {/* Login Button */}

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              bg-gradient-to-r
              from-cyan-500
              to-blue-500
              hover:from-cyan-600
              hover:to-blue-600
              text-white
              font-semibold
              py-3.5
              rounded-xl
              shadow-lg
              shadow-cyan-500/20
              transition-all
              duration-300
              disabled:opacity-50
            "
          >

            {
              loading
              ?
              "Logging In..."
              :
              "Login"
            }

          </button>



        </form>




        {/* Register */}

        <p className="
          text-center
          mt-7
          text-slate-400
        ">

          Don't have an account?


          <Link
            to="/register"
            className="
              text-cyan-400
              ml-2
              font-semibold
              hover:text-cyan-300
              hover:underline
            "
          >
            Register
          </Link>


        </p>



        <p className="
          text-center
          text-xs
          text-slate-500
          mt-5
        ">
          🔒 Secure authentication powered by JWT
        </p>


      </div>


    </div>

  );
};

export default Login;