import React, { useState } from "react";

const Search = ({ onCitySelect, cities = ["Delhi","Mumbai","Hyderabad","Bangalore"] }) => {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const normalized = query.trim().toLowerCase();
    const match = cities.find(c => c.toLowerCase() === normalized);
    if (match) {
      setError("");
      onCitySelect && onCitySelect(match);
    } else {
      setError("City not found");
    }
  };

  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed scale-105 transition-transform duration-700"
        style={{ backgroundImage: "url('/img/bg.png')" }}
      >
        {/* Enhanced Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-emerald-900/50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/15 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="text-center mb-10 sm:mb-12 max-w-5xl mx-auto">
          <div className="inline-block mb-4 px-4 py-2 bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 rounded-full">
            <span className="text-emerald-300 text-sm sm:text-base font-semibold">India's #1 PG Booking Platform</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-white mb-6 sm:mb-8 leading-tight drop-shadow-2xl">
            <span className="bg-gradient-to-r from-emerald-300 via-white to-blue-300 bg-clip-text text-transparent">
              Happiness per Square Foot
            </span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/90 mt-4 font-light max-w-3xl mx-auto leading-relaxed">
            Find Your Perfect Home Away From Home
          </p>
          <p className="text-base sm:text-lg text-white/70 mt-4 max-w-2xl mx-auto">
            Discover premium PG accommodations across India's most vibrant cities
          </p>
        </div>

        {/* Enhanced Search Bar */}
        <form onSubmit={handleSubmit} className="w-full max-w-2xl sm:max-w-3xl lg:max-w-4xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 rounded-full blur-lg opacity-70 group-hover:opacity-100 transition duration-500"></div>
            <div className="relative flex flex-col sm:flex-row bg-white/95 backdrop-blur-md rounded-full sm:rounded-full shadow-2xl overflow-hidden border-2 border-white/30">
              <div className="flex items-center flex-1">
                <i className="fa-solid fa-location-dot text-emerald-600 text-xl sm:text-2xl ml-6 sm:ml-8"></i>
                <input
                  value={query}
                  onChange={(e)=> setQuery(e.target.value)}
                  type="text"
                  placeholder="Enter your city (e.g., Delhi, Mumbai, Hyderabad, Bangalore)"
                  className="w-full px-4 sm:px-6 py-4 sm:py-5 lg:py-6 outline-none text-gray-700 text-base sm:text-lg bg-transparent placeholder-gray-400"
                />
              </div>
              <button 
                type="submit" 
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 sm:px-10 lg:px-12 py-4 sm:py-5 lg:py-6 hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl font-semibold text-base sm:text-lg flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-magnifying-glass"></i>
                <span className="hidden sm:inline">Search</span>
              </button>
            </div>
          </div>
        </form>
        {error && (
          <div className="mt-6 px-6 py-3 bg-red-500/90 backdrop-blur-sm text-white rounded-full text-sm sm:text-base animate-fade-in shadow-xl flex items-center gap-2">
            <i className="fa-solid fa-circle-exclamation"></i>
            {error}
          </div>
        )}

        {/* Quick City Links */}
        <div className="mt-8 sm:mt-12 flex flex-wrap justify-center gap-3 sm:gap-4">
          <span className="text-white/80 text-sm sm:text-base">Popular Searches:</span>
          {["Delhi", "Mumbai", "Hyderabad", "Bangalore"].map((city) => (
            <button
              key={city}
              onClick={() => onCitySelect && onCitySelect(city)}
              className="px-4 sm:px-6 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-full text-sm sm:text-base hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
            >
              {city}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Search;
