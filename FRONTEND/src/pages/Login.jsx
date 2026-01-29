import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

export default function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const validUsers = {
    "aditya123@gmail.com": { password: "12345", name: "Aditya Kumar" },
    "bhawya123@gmail.com": { password: "12345", name: "Bhawya Singh" },
    "bhupinder123@gmail.com": { password: "12345", name: "Bhupinder Jogi" },
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setErrorMessage("");
    setSuccessMessage("");

    const trimmedEmail = email.trim();

    if (
      validUsers[trimmedEmail] &&
      validUsers[trimmedEmail].password === password
    ) {
      setSuccessMessage(`Welcome! Login successful for ${trimmedEmail}`);

      // Store user name in localStorage
      localStorage.setItem("userName", validUsers[trimmedEmail].name);

      // Set logged in state
      if (setIsLoggedIn) {
        setIsLoggedIn(true);
      }

      // Show success toast
      toast.success("Logged in successfully!");

      // Navigate to dashboard after a short delay
      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } else {
      toast.error("Invalid email or password. Please try again.");
      setPassword("");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-slate-950 via-slate-800 to-slate-950 relative overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute w-96 h-96 bg-gradient-to-br from-pink-400 to-red-500 rounded-full top-[-200px] right-[-100px] opacity-50 animate-pulse"></div>
      <div
        className="absolute w-72 h-72 bg-gradient-to-br from-blue-400 to-cyan-400 rounded-full bottom-[-150px] left-[-100px] opacity-50 animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="relative z-10 bg-white/15 backdrop-blur-md rounded-3xl p-12 w-full max-w-md shadow-2xl border border-white/20 animate-[slideIn_0.5s_ease-out]">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <h1 className="text-white text-4xl font-bold drop-shadow-lg">
            Welcome Back
          </h1>
          <p className="text-white/80 text-sm mt-2">Login to continue</p>
        </div>

        {/* Login Form */}
        <div>
          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-white text-sm font-medium mb-2 drop-shadow"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
              className="w-full px-5 py-3.5 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/60 backdrop-blur-sm focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all duration-300 hover:-translate-y-0.5 focus:-translate-y-0.5 focus:shadow-lg"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="password"
              className="block text-white text-sm font-medium mb-2 drop-shadow"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              className="w-full px-5 py-3.5 border border-white/30 rounded-xl bg-white/10 text-white placeholder-white/60 backdrop-blur-sm focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all duration-300 hover:-translate-y-0.5 focus:-translate-y-0.5 focus:shadow-lg"
            />
          </div>

          <button
            onClick={handleSubmit}
            className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-purple-800 text-white text-base font-semibold rounded-xl cursor-pointer transition-all duration-300 mt-3 shadow-lg hover:-translate-y-0.5 hover:shadow-2xl active:translate-y-0"
          >
            Login
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-10px);
          }
          75% {
            transform: translateX(10px);
          }
        }
      `}</style>
    </div>
  );
}
