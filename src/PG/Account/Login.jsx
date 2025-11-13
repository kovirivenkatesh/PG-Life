import React from "react";

const Login = ({ onClose, onSwitchToSignup, inline = false }) => {
  if (inline) {
    return (
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center mb-6">
          Login with <span className="bg-gradient-to-r from-emerald-500 to-blue-500 bg-clip-text text-transparent">PGLife</span>
        </h2>

        <form className="space-y-4">
          {/* Email */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <i className="fa-solid fa-envelope text-gray-400"></i>
            </div>
            <input
              type="email"
              placeholder="Email Address"
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <i className="fa-solid fa-lock text-gray-400"></i>
            </div>
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300"
            />
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <a href="#" className="text-sm text-emerald-600 hover:text-emerald-700 hover:underline">
              Forgot Password?
            </a>
          </div>

          {/* Button */}
          <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-3 rounded-lg font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            Login
          </button>

          <p className="text-center text-gray-600 mt-4">
            Don't have an account?{" "}
            <span
              className="text-emerald-600 font-semibold cursor-pointer hover:text-emerald-700 hover:underline"
              onClick={() => {
                onClose();
                onSwitchToSignup();
              }}
            >
              Signup
            </span>
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[60] animate-fade-in">
      <div className="bg-white w-80 sm:w-96 max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-lg shadow-2xl relative animate-slide-up">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
        >
          <i className="fa-solid fa-xmark text-xl"></i>
        </button>

        <h2 className="text-xl font-semibold text-gray-800 text-center mb-6">
          Login with <span className="text-emerald-500">PGLife</span>
        </h2>

        <div className="mb-3 flex items-center border border-gray-300 rounded-md overflow-hidden">
          <div className="bg-gray-200 p-2 flex justify-center items-center">
            <i className="fa-solid fa-envelope text-gray-600 text-sm"></i>
          </div>
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 text-sm outline-none"
          />
        </div>

        <div className="mb-3 flex items-center border border-gray-300 rounded-md overflow-hidden">
          <div className="bg-gray-200 p-2 flex justify-center items-center">
            <i className="fa-solid fa-lock text-gray-600 text-sm"></i>
          </div>
          <input
            type="password"
            placeholder="Password"
            className="w-full p-2 text-sm outline-none"
          />
        </div>

        <button className="w-full bg-emerald-500 text-white py-2 rounded-md font-medium hover:bg-emerald-600 transition-all duration-300">
          Login
        </button>

        <p className="text-center text-gray-600 mt-4">
          Don't have an account?{" "}
          <span
            className="text-emerald-500 cursor-pointer hover:underline"
            onClick={() => {
              onClose();
              onSwitchToSignup();
            }}
          >
            Signup
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
