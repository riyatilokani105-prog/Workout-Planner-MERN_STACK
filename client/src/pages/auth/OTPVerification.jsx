import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";

import { auth } from "../../firebase/firebase";

const OTPVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const formData = location.state;

  useEffect(() => {
    if (!formData) {
      navigate("/register");
    }
  }, [formData, navigate]);

  const phone = formData?.phone || "";

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [countdown, setCountdown] = useState(0);

  // Initialize Recaptcha
  useEffect(() => {
    if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new RecaptchaVerifier(
            auth,
            "recaptcha-container",
            {
                size: "normal",
            }
        );

        window.recaptchaVerifier.render();
    }
}, []);

  // Countdown Timer
  useEffect(() => {
    let timer;

    if (countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [countdown]);

  // Send OTP
  const sendOTP = async () => {
  try {
    setSending(true);

    // Check if phone number exists
    if (!phone) {
      toast.error("Phone number is missing.");
      return;
    }

    console.log("Original Phone:", phone);

    // -----------------------------
    // Format Phone Number
    // -----------------------------
    let formattedPhone = phone.trim();

    // Remove spaces, hyphens and brackets
    formattedPhone = formattedPhone.replace(/[\s()-]/g, "");

    // Remove + if user entered +91
    if (formattedPhone.startsWith("+")) {
      formattedPhone = formattedPhone.substring(1);
    }

    // Remove country code if already entered
    if (formattedPhone.startsWith("91")) {
      formattedPhone = formattedPhone.substring(2);
    }

    // Validate 10 digits
    if (!/^\d{10}$/.test(formattedPhone)) {
      toast.error("Please enter a valid 10-digit mobile number.");
      return;
    }

    // Final Firebase format
    formattedPhone = `+91${formattedPhone}`;

    console.log("Formatted Phone:", formattedPhone);

    // -----------------------------
    // Create Recaptcha if missing
    // -----------------------------
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "normal",
          callback: () => {
            console.log("reCAPTCHA verified");
          },
          "expired-callback": () => {
            toast.error("reCAPTCHA expired. Please try again.");
          },
        }
      );

      await window.recaptchaVerifier.render();
    }

    // -----------------------------
    // Send OTP
    // -----------------------------
    const confirmation = await signInWithPhoneNumber(
      auth,
      formattedPhone,
      window.recaptchaVerifier
    );

    setConfirmationResult(confirmation);

    toast.success("OTP Sent Successfully");

    setCountdown(30);

  } catch (error) {
    console.error("SEND OTP ERROR:", error);

    switch (error.code) {
      case "auth/invalid-phone-number":
        toast.error("Invalid phone number.");
        break;

      case "auth/too-many-requests":
        toast.error("Too many requests. Please try again later.");
        break;

      case "auth/quota-exceeded":
        toast.error("SMS quota exceeded.");
        break;

      case "auth/operation-not-allowed":
        toast.error("Phone Authentication is not enabled in Firebase.");
        break;

      case "auth/network-request-failed":
        toast.error("Network Error. Check your internet connection.");
        break;

      default:
        toast.error(error.message);
    }
  } finally {
    setSending(false);
  }
};


  // Verify OTP
  const verifyOTP = async () => {

    if (!confirmationResult) {
      toast.error("Please send OTP first.");
      return;
    }

    if (!otp.trim()) {
      toast.error("Please enter OTP");
      return;
    }

    try {

      setLoading(true);

      // Verify Firebase OTP
      await confirmationResult.confirm(otp);

      toast.success("Phone Verified");

      // Register User
      console.log("Sending user:", {
  fullName: formData.fullName,
  email: formData.email,
  phone: formData.phone,
});
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          age: Number(formData.age),
          gender: formData.gender,
          height: Number(formData.height),
          weight: Number(formData.weight),
          goal: formData.goal,
          activityLevel: formData.activityLevel,
          profileImage: formData.profileImage,
        }
      );

      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }

      toast.success(response.data.message);

      navigate("/login");

    } catch (error) {

      console.log(error);

      if (error.code === "auth/invalid-verification-code") {
        toast.error("Incorrect OTP");
      }
      else if (error.code === "auth/code-expired") {
        toast.error("OTP Expired");
      }
      else if (error.response) {
        toast.error(error.response.data.message);
      }
      else {
        toast.error(error.message);
      }

    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 flex items-center justify-center px-4">

    {/* Background Glow */}
    <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl top-20 left-20"></div>
    <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl bottom-20 right-20"></div>


    {/* OTP Card */}
    <div className="relative w-full max-w-md">

      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-700 
                      rounded-3xl shadow-2xl p-8">


        {/* Header */}
        <div className="text-center">

          <div className="mx-auto mb-5 w-20 h-20 rounded-full 
                          bg-cyan-500/20 flex items-center justify-center">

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


          <h1 className="text-3xl font-bold text-white">
            OTP Verification
          </h1>

          <p className="text-slate-400 mt-2">
            Verify your phone number securely
          </p>

        </div>



        {/* Phone Number */}

        <div className="mt-7">

          <label className="text-sm text-slate-400">
            Mobile Number
          </label>

          <input
            value={phone}
            readOnly
            className="
            mt-2 w-full bg-slate-800/80 
            border border-slate-700
            rounded-xl px-4 py-3
            text-white
            placeholder-slate-400
            focus:ring-2 focus:ring-cyan-500
            focus:outline-none
            "
          />

        </div>




        {/* Recaptcha */}

        <div
          id="recaptcha-container"
          className="
          mt-5
          bg-slate-800/50
          rounded-xl
          p-3
          overflow-hidden
          "
        ></div>




        {/* Send OTP Button */}

        <button
          onClick={sendOTP}
          disabled={sending || countdown > 0}
          className="
          w-full mt-6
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
            sending
            ? "Sending OTP..."
            :
            countdown > 0
            ? `Resend OTP in ${countdown}s}`
            :
            "Send OTP"
          }

        </button>




        {/* OTP Input */}

        <div className="mt-6">

          <label className="text-sm text-slate-400">
            Enter OTP
          </label>


          <input
            type="text"
            maxLength="6"
            placeholder="Enter 6 digit OTP"
            value={otp}
            onChange={(e)=>setOtp(e.target.value)}
            className="
            mt-2
            w-full
            bg-slate-800/80
            border border-slate-700
            rounded-xl
            px-4 py-3
            text-white
            tracking-[8px]
            text-center
            text-lg
            placeholder-slate-500
            focus:ring-2
            focus:ring-cyan-500
            focus:outline-none
            "
          />

        </div>





        {/* Verify Button */}

        <button
          onClick={verifyOTP}
          disabled={loading}
          className="
          w-full mt-6
          bg-gradient-to-r
          from-emerald-500
          to-green-500
          hover:from-emerald-600
          hover:to-green-600
          text-white
          font-semibold
          py-3.5
          rounded-xl
          shadow-lg
          shadow-green-500/20
          transition-all
          duration-300
          disabled:opacity-50
          "
        >

          {
            loading
            ?
            "Verifying..."
            :
            "Verify OTP"
          }

        </button>



        {/* Footer */}

        <p className="text-center text-xs text-slate-500 mt-6">
          Your phone number is protected with Firebase Authentication 🔒
        </p>


      </div>

    </div>

  </div>
);};

export default OTPVerification;