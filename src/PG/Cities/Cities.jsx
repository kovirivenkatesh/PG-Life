import React from "react";
<<<<<<< HEAD
import delhi from "../../assets/img/delhi.png";
import mumbai from "../../assets/img/mumbai.png";
import hyderabad from "../../assets/img/hyderabad.png";
import bangalore from "../../assets/img/bangalore.png";
=======
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563

const MajorCities = ({ onCitySelect }) => {
  const cities = [
    { 
      name: "Delhi", 
<<<<<<< HEAD
      src: delhi, 
=======
      src: "/img/delhi.png", 
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
      gradient: "from-amber-500 to-orange-600", 
      hoverGradient: "hover:from-amber-600 hover:to-orange-700",
      description: "India's Capital",
      icon: "fa-landmark"
    },
    { 
      name: "Mumbai", 
<<<<<<< HEAD
      src: mumbai, 
      gradient: "from-blue-500 to-cyan-600", 
      hoverGradient: "hover:from-blue-600 hover:to-cyan-700",
      gradient: "from-amber-500 to-orange-600", 
      hoverGradient: "hover:from-amber-600 hover:to-orange-700",
      description: "India's Capital",
      icon: "fa-landmark"
    },
    
    { 
      name: "Hyderabad", 
      src: hyderabad, 
=======
      src: "/img/mumbai.png", 
      gradient: "from-blue-500 to-cyan-600", 
      hoverGradient: "hover:from-blue-600 hover:to-cyan-700",
      description: "Financial Hub",
      icon: "fa-building"
    },
    { 
      name: "Hyderabad", 
      src: "/img/hyderabad.png", 
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
      gradient: "from-emerald-500 to-teal-600", 
      hoverGradient: "hover:from-emerald-600 hover:to-teal-700",
      description: "City of Pearls",
      icon: "fa-gem"
    },
    { 
      name: "Bangalore", 
<<<<<<< HEAD
      src: bangalore, 
=======
      src: "/img/bangalore.png", 
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
      gradient: "from-purple-500 to-pink-600", 
      hoverGradient: "hover:from-purple-600 hover:to-pink-700",
      description: "Silicon Valley",
      icon: "fa-laptop-code"
    },
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-white via-gray-50 to-white" data-cities-section>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-800 mb-4 sm:mb-6">
            <span className="bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Explore Major Cities
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            Discover premium PG accommodations in India's most vibrant cities with verified listings and trusted partners
          </p>
        </div>

        {/* Cities Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12 max-w-7xl mx-auto px-4 sm:px-6">
          {cities.map((city, index) => (
            <div
              key={city.name}
              className="group relative flex flex-col items-center transform transition-transform duration-300 hover:-translate-y-2 cursor-pointer"
              style={{ animationDelay: `${index * 100}ms`, willChange: 'transform' }}
              onClick={() => onCitySelect(city.name)} 
            >
              {/* City Card Container */}
              <div className="w-full flex flex-col items-center">
                {/* Gradient Border Effect */}
                <div className="relative mb-4 sm:mb-6">
                  {/* Animated Gradient Border - Only visible on hover to reduce blinking */}
                  <div className={`absolute -inset-2 sm:-inset-3 bg-gradient-to-r ${city.gradient} ${city.hoverGradient} rounded-full opacity-0 group-hover:opacity-70 transition-opacity duration-300`} style={{ filter: 'blur(12px)', willChange: 'opacity' }}></div>
                  
                  {/* City Image Container */}
                  <div className={`relative w-full aspect-square max-w-[120px] sm:max-w-[140px] md:max-w-[160px] lg:max-w-[180px] xl:max-w-[200px] rounded-full border-4 border-white shadow-lg group-hover:shadow-2xl flex items-center justify-center overflow-hidden bg-white/95 group-hover:scale-105 transition-all duration-300 mx-auto`} style={{ willChange: 'transform' }}>
                    <img
                      src={city.src}
                      alt={city.name}
                      className="w-[60%] h-[60%] object-contain transition-transform duration-300 group-hover:scale-110 p-2"
                      loading="lazy"
                      style={{ willChange: 'transform' }}
                    />
                    {/* Shine Effect Overlay - Only on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
                    
                    {/* Icon Badge */}
                    <div className={`absolute -bottom-2 -right-2 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br ${city.gradient} rounded-full flex items-center justify-center shadow-lg border-2 border-white transform group-hover:scale-110 transition-transform duration-300`}>
                      <i className={`fa-solid ${city.icon} text-white text-xs sm:text-sm`}></i>
                    </div>
                  </div>
                </div>
                
                {/* City Info */}
                <div className="w-full text-center mt-2 sm:mt-4">
                  <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-800 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-emerald-600 group-hover:to-blue-600 group-hover:bg-clip-text transition-all duration-300 mb-1 sm:mb-2">
                    {city.name}
                  </h3>
                  <p className="text-xs sm:text-sm md:text-base text-gray-500 group-hover:text-gray-600 transition-colors duration-300 mb-2 sm:mb-3">
                    {city.description}
                  </p>
                  {/* Animated Underline */}
                  <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-emerald-500 to-blue-500 transition-all duration-300 mx-auto rounded-full"></div>
                </div>
              </div>

              {/* Click Indicator */}
              <div className="absolute -bottom-4 sm:-bottom-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex items-center gap-1 text-xs sm:text-sm text-emerald-600 font-semibold">
                  <span>Explore</span>
                  <i className="fa-solid fa-arrow-right"></i>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 sm:mt-16 md:mt-20 text-center">
          <p className="text-sm sm:text-base text-gray-500 max-w-2xl mx-auto px-4">
            Click on any city to browse available PG accommodations with verified listings, photos, and reviews
          </p>
        </div>
      </div>
    </section>
  );
};

export default MajorCities;
