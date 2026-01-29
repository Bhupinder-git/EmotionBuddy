import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import navlogo from "../assets/navLogo.png";
import { toast } from "react-hot-toast";

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  const [userInitials, setUserInitials] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  // Get user initials from localStorage
  useEffect(() => {
    if (isLoggedIn) {
      const userName = localStorage.getItem("userName");
      if (userName) {
        // Get first letter of first name only
        const firstInitial = userName.trim()[0];
        setUserInitials(firstInitial.toUpperCase());
      }
    }
  }, [isLoggedIn]);

  return (
    <div className="w-full fixed top-0 left-0 z-50 backdrop-blur-md bg-white/10 shadow-md">
      <div className="flex justify-between items-center w-11/12 max-w-[1160px] py-4 mx-auto">
        {/* Linking Logo Image to Home Page using router */}
        <Link to="/">
          {/* Logo Image */}
          <img
            src={navlogo}
            alt="logo"
            width={100}
            height={20}
            loading="lazy"
          />
        </Link>

        {/* Navigation Links */}
        <nav>
          <ul className="flex items-center gap-x-6 text-neutral-100">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/">About</Link>
            </li>
            <li>
              <Link to="/">Contact</Link>
            </li>
          </ul>
        </nav>

        {/* Buttons */}
        {/* Login - SignUp - LogOut - Dashboard */}
        <div className="flex items-center gap-x-4 text-neutral-100">
          {/* Login Button */}
          {!isLoggedIn && (
            <Link to="/login">
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-2 sm:px-3 md:px-4 py-1 sm:py-2 text-sm sm:text-base rounded-lg border-2 border-white/30 transition-all duration-300 hover:border-white/50">
                Log in
              </button>
            </Link>
          )}

          {/* SignUp Button */}
          {!isLoggedIn && (
            <Link to="/signup">
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-2 sm:px-3 md:px-4 py-1 sm:py-2 text-sm sm:text-base rounded-lg border-2 border-white/30 transition-all duration-300 hover:border-white/50">
                Sign up
              </button>
            </Link>
          )}

          {/* User Profile Circle with Dropdown */}
          {isLoggedIn && userInitials && (
            <div className="relative">
              <div
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white font-bold text-sm border-2 border-white/30 shadow-lg cursor-pointer hover:scale-110 transition-transform duration-200"
              >
                {userInitials}
              </div>

              {/* Dropdown Menu */}
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white/95 backdrop-blur-md rounded-lg shadow-xl border border-white/30 overflow-hidden">
                  <Link to="/dashboard" onClick={() => setShowDropdown(false)}>
                    <button className="w-full text-left px-4 py-3 text-gray-800 hover:bg-purple-100 transition-colors duration-200 flex items-center gap-2">
                      <span>📊</span>
                      <span className="font-medium">Dashboard</span>
                    </button>
                  </Link>
                  <Link to="/" onClick={() => setShowDropdown(false)}>
                    <button
                      onClick={() => {
                        setIsLoggedIn(false);
                        localStorage.removeItem("userName");
                        setUserInitials("");
                        toast.success("Logged Out");
                      }}
                      className="w-full text-left px-4 py-3 text-gray-800 hover:bg-purple-100 transition-colors duration-200 flex items-center gap-2 border-t border-gray-200"
                    >
                      <span>🚪</span>
                      <span className="font-medium">Logout</span>
                    </button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
