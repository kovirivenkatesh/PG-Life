import React from "react";
import Search from "../Search/Search";
import MajorCities from "../Cities/Cities";

const HomePage = ({ onCitySelect }) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <Search onCitySelect={onCitySelect} />

      {/* Stats Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-emerald-50 via-white to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-12">
            {[
              { number: "10K+", label: "Happy Residents", icon: "fa-users", gradient: "from-emerald-400 to-emerald-600" },
              { number: "500+", label: "Verified PGs", icon: "fa-building", gradient: "from-blue-400 to-blue-600" },
              { number: "4", label: "Major Cities", icon: "fa-city", gradient: "from-purple-400 to-purple-600" },
              { number: "24/7", label: "Support", icon: "fa-headset", gradient: "from-orange-400 to-orange-600" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br ${stat.gradient} mb-4 shadow-lg transform transition-all duration-300 hover:scale-110`}>
                  <i className={`fa-solid ${stat.icon} text-white text-2xl sm:text-3xl`}></i>
                </div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cities Section */}
      <MajorCities onCitySelect={onCitySelect} />

      {/* Features Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              <span className="bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                Why Choose PG Life?
              </span>
            </h2>
            <p className="text-gray-600 text-lg sm:text-xl max-w-2xl mx-auto">
              Experience comfort, safety, and convenience like never before
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: "fa-shield-halved",
                title: "Verified & Safe",
                description: "All our PG accommodations are thoroughly verified for safety and quality standards.",
                gradient: "from-emerald-500 to-teal-600",
              },
              {
                icon: "fa-wifi",
                title: "Modern Amenities",
                description: "Enjoy high-speed WiFi, clean rooms, and all essential facilities for a comfortable stay.",
                gradient: "from-blue-500 to-cyan-600",
              },
              {
                icon: "fa-location-dot",
                title: "Prime Locations",
                description: "Strategically located PGs near colleges, offices, and transportation hubs.",
                gradient: "from-purple-500 to-pink-600",
              },
              {
                icon: "fa-indian-rupee-sign",
                title: "Affordable Pricing",
                description: "Transparent pricing with no hidden charges. Find PGs that fit your budget.",
                gradient: "from-orange-500 to-red-600",
              },
              {
                icon: "fa-clock",
                title: "Quick Booking",
                description: "Book your stay in minutes with our streamlined booking process.",
                gradient: "from-emerald-500 to-green-600",
              },
              {
                icon: "fa-headset",
                title: "24/7 Support",
                description: "Round-the-clock customer support to assist you with any queries or concerns.",
                gradient: "from-blue-500 to-indigo-600",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group p-6 sm:p-8 bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up border border-gray-100"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br ${feature.gradient} mb-4 shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                  <i className={`fa-solid ${feature.icon} text-white text-xl sm:text-2xl`}></i>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-emerald-600 group-hover:to-blue-600 group-hover:bg-clip-text transition-all duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Ready to Find Your Perfect PG?
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 font-light">
              Join thousands of students and professionals who found their ideal accommodation with PG Life
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="px-8 py-4 bg-white text-emerald-600 font-bold rounded-full shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-3xl text-lg"
              >
                <i className="fa-solid fa-magnifying-glass mr-2"></i>
                Start Searching
              </button>
              <button
                onClick={() => {
                  const citiesSection = document.querySelector('[data-cities-section]');
                  if (citiesSection) {
                    citiesSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 hover:bg-white/10 text-lg"
              >
                Explore Cities
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

