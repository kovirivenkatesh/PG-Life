import React from "react";

const Signup = ({ onClose, onSwitchToLogin, inline = false }) => {
  if (inline) {
    return (
      <div className="max-w-md mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center mb-6">
          Signup with <span className="bg-gradient-to-r from-emerald-500 to-blue-500 bg-clip-text text-transparent">PGLife</span>
        </h2>

        <form className="space-y-4">
          {/* Full Name */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <i className="fa-solid fa-user text-gray-400"></i>
            </div>
            <input
              type="text"
              placeholder="Full Name"
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300"
            />
          </div>

          {/* Phone */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <i className="fa-solid fa-phone text-gray-400"></i>
            </div>
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300"
            />
          </div>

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

          {/* College */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <i className="fa-solid fa-building-columns text-gray-400"></i>
            </div>
            <input
              type="text"
              placeholder="College Name"
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300"
            />
          </div>

          {/* Gender */}
          <div>
            <p className="text-gray-700 font-medium mb-2">I'm a</p>
            <div className="flex items-center space-x-6">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  className="w-4 h-4 text-emerald-500 focus:ring-emerald-500"
                />
                <span className="text-gray-700">Male</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  className="w-4 h-4 text-emerald-500 focus:ring-emerald-500"
                />
                <span className="text-gray-700">Female</span>
              </label>
            </div>
          </div>

          {/* Button */}
          <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-3 rounded-lg font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            Create Account
          </button>

          <p className="text-center text-gray-600 mt-4">
            Already have an account?{" "}
            <span
              className="text-emerald-600 font-semibold cursor-pointer hover:text-emerald-700 hover:underline"
              onClick={() => {
                onClose();
                onSwitchToLogin();
              }}
            >
              Login
            </span>
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[60] animate-fade-in">
      <div className="bg-white w-80 sm:w-96 max-h-[90vh] overflow-y-auto p-5 sm:p-6 rounded-lg shadow-2xl relative animate-slide-up">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
        >
          <i className="fa-solid fa-xmark text-lg"></i>
        </button>

        <h2 className="text-lg font-semibold text-gray-800 text-center mb-3">
          Signup with <span className="text-emerald-500">PGLife</span>
        </h2>

        <div className="mb-3 flex items-center border border-gray-300 rounded-md overflow-hidden">
          <div className="bg-gray-200 p-2 flex justify-center items-center">
            <i className="fa-solid fa-user text-gray-600 text-sm"></i>
          </div>
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-2 text-sm outline-none"
          />
        </div>

        <div className="mb-3 flex items-center border border-gray-300 rounded-md overflow-hidden">
          <div className="bg-gray-200 p-2 flex justify-center items-center">
            <i className="fa-solid fa-phone text-gray-600 text-sm"></i>
          </div>
          <input
            type="text"
            placeholder="Phone Number"
            className="w-full p-2 text-sm outline-none"
          />
        </div>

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

        <div className="mb-3 flex items-center border border-gray-300 rounded-md overflow-hidden">
          <div className="bg-gray-200 p-2 flex justify-center items-center">
            <i className="fa-solid fa-building-columns text-gray-600 text-sm"></i>
          </div>
          <input
            type="text"
            placeholder="College Name"
            className="w-full p-2 text-sm outline-none"
          />
        </div>

        <div className="mb-3">
          <p className="text-gray-700 text-sm font-medium mb-1">I'm a</p>
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-1 text-sm cursor-pointer">
              <input
                type="radio"
                name="gender"
                value="male"
                className="text-emerald-500 focus:ring-emerald-500"
              />
              <span>Male</span>
            </label>
            <label className="flex items-center space-x-1 text-sm cursor-pointer">
              <input
                type="radio"
                name="gender"
                value="female"
                className="text-emerald-500 focus:ring-emerald-500"
              />
              <span>Female</span>
            </label>
          </div>
        </div>

        <button className="w-full bg-emerald-500 text-white py-2 text-sm rounded-md font-medium hover:bg-emerald-600 transition-all duration-300">
          Create Account
        </button>

        <p className="text-center text-gray-700 text-sm mt-3">
          Already have an account?{" "}
          <span
            className="text-emerald-500 cursor-pointer hover:underline"
            onClick={() => {
              onClose();
              onSwitchToLogin();
            }}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
