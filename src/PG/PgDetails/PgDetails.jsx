<<<<<<< HEAD
import React from "react";
import ImageWithSkeleton from "../../components/ImageWithSkeleton";
import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";
import {
  FaStar,
  FaStarHalfAlt,
  FaRegHeart,
  FaMale,
  FaFemale,
} from "react-icons/fa";

const PGDetails = ({
  pg,
  onBookNow,
  currentCity,
  onBackToList,
  onSelectCity,
  onHome,
}) => {
  if (!pg) return null;

  // Ensure reveal-on-scroll observes elements when this page mounts
  useRevealOnScroll();

  const rating = typeof pg.rating === "number" ? pg.rating : 4.4;

=======
import React, { useState, useEffect, useRef } from "react";
import ImageWithSkeleton from "../../components/ImageWithSkeleton";
import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";
import { FaStar, FaStarHalfAlt, FaRegHeart, FaMale, FaFemale } from "react-icons/fa";

const PGDetails = ({ pg, onBookNow, currentCity, onBackToList, onSelectCity, onHome }) => {
  if (!pg) return null;

  const images = [
    pg.img,
    "/img/properties/2/1dcfc57947b5c712.jpg",
    "/img/properties/1/46ebbb537aa9fb0a.jpg",
    "/img/properties/1/1d4f0757fdb86d5f.jpg",
  ];

  
  const slides = [images[images.length - 1], ...images, images[0]];

  const [currentIndex, setCurrentIndex] = useState(1);
  const [isAnimating, setIsAnimating] = useState(true);
  const slideRef = useRef(null);

  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  
  const handleTransitionEnd = () => {
    // disable animation to avoid flicker
    setIsAnimating(false);
    if (currentIndex === slides.length - 1) {
      setCurrentIndex(1);
    } else if (currentIndex === 0) {
      setCurrentIndex(slides.length - 2);
    }
  };

  //  Re-enable animation after index reset
  useEffect(() => {
    if (!isAnimating) {
      const timeout = setTimeout(() => setIsAnimating(true), 30);
      return () => clearTimeout(timeout);
    }
  }, [isAnimating]);

  //  When tab visibility changes (pause + resume properly)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsAnimating(false);
      } else {
        setTimeout(() => setIsAnimating(true), 50);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  const handleNext = () => setCurrentIndex((prev) => prev + 1);
  const handlePrev = () => setCurrentIndex((prev) => prev - 1);

  // Ensure reveal-on-scroll observes elements when this page mounts
  useRevealOnScroll();

  const rating = typeof pg.rating === 'number' ? pg.rating : 4.4;
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
  const renderStars = (value) => {
    const stars = [];
    const full = Math.floor(value);
    const half = value - full >= 0.5;
<<<<<<< HEAD

    for (let i = 0; i < full; i++) stars.push(<FaStar key={`s${i}`} />);
    if (half) stars.push(<FaStarHalfAlt key="half" />);
    while (stars.length < 5)
      stars.push(
        <span key={`e${stars.length}`} className="text-gray-300">
          ★
        </span>
      );

=======
    for (let i = 0; i < full; i++) stars.push(<FaStar key={`s${i}`} />);
    if (half) stars.push(<FaStarHalfAlt key="half" />);
    while (stars.length < 5) stars.push(<span key={`e${stars.length}`} className="text-gray-300">★</span>);
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
    return stars;
  };

  return (
    <div className="px-4 sm:px-6 md:px-20 pb-16 md:pb-20 text-gray-800 animate-fade-in">
<<<<<<< HEAD
      <div>
        {/* --- Breadcrumb --- */}
        <div className="px-4 sm:px-6 md:px-20 mb-4 text-sm text-gray-600 animate-fade-in">
          <button onClick={onHome} className="hover:text-emerald-600">
            Home
          </button>
          <span className="px-2">/</span>
          {currentCity ? (
            <button
              onClick={() => {
                onSelectCity && onSelectCity(currentCity);
                onBackToList && onBackToList();
              }}
              className="hover:text-emerald-600"
            >
              {currentCity}
            </button>
=======
      <div className="">
        {/* --- Breadcrumb --- */}
        <div className="px-4 sm:px-6 md:px-20 mb-4 text-sm text-gray-600 animate-fade-in">
          <button onClick={onHome} className="hover:text-emerald-600">Home</button>
          <span className="px-2">/</span>
          {currentCity ? (
            <button onClick={() => { onSelectCity && onSelectCity(currentCity); onBackToList && onBackToList(); }} className="hover:text-emerald-600">{currentCity}</button>
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
          ) : (
            <span>City</span>
          )}
          <span className="px-2">/</span>
          <span className="text-gray-800">{pg.name}</span>
        </div>

<<<<<<< HEAD
        {/* --- SINGLE IMAGE (NO SLIDER) --- */}
        <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen overflow-hidden h-60 sm:h-72 md:h-[500px] reveal-on-scroll">
          <ImageWithSkeleton
            src={pg.img}
            alt={pg.name}
            className="w-full h-full"
            imgClassName="w-full h-full object-cover"
          />

          {/* Gradient overlay */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent"></div>

          {/* Rating badge */}
          <div className="absolute top-4 left-4 bg-white/90 glass rounded-full px-3 py-1 shadow reveal-on-scroll">
            <span className="text-sm font-semibold text-emerald-600">
              ★ {rating.toFixed(1)}
            </span>
=======
        {/* --- Carousel --- */}
        <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen overflow-hidden h-60 sm:h-72 md:h-[500px] reveal-on-scroll">
          <div
            ref={slideRef}
            className={`flex ${isAnimating ? "transition-transform duration-700 ease-in-out" : ""
              }`}
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {slides.map((img, idx) => (
              <ImageWithSkeleton
                key={idx}
                src={img}
                alt={`Slide ${idx}`}
                className="w-full flex-shrink-0 h-60 sm:h-72 md:h-96"
                imgClassName="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            ))}
          </div>
          {/* Gradient overlay and rating badge */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent"></div>
          <div className="absolute top-4 left-4 bg-white/90 glass rounded-full px-3 py-1 shadow reveal-on-scroll">
            <span className="text-sm font-semibold text-emerald-600">★ {rating.toFixed(1)}</span>
          </div>

          {/* Prev / Next Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 glass text-gray-700 p-2 rounded-full hover:bg-white shadow"
          >
            ❮
          </button>
          <button
            onClick={handleNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 glass text-gray-700 p-2 rounded-full hover:bg-white shadow"
          >
            ❯
          </button>

          {/* Dots */}
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, idx) => (
              <div
                key={idx}
                className={`w-3 h-3 rounded-full ${idx === currentIndex - 1 ? "bg-emerald-500" : "bg-gray-300"
                  }`}
              ></div>
            ))}
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
          </div>
        </div>

        {/* --- Details Section --- */}
        <div className="p-4 sm:p-6 pb-3 reveal-on-scroll">
<<<<<<< HEAD
          <div className="flex flex-col sm:flex-row sm:gap-20 md:gap-32 lg:gap-96">
=======
          <div className=" flex flex-col sm:flex-row sm:gap-20 md:gap-32 lg:gap-96">
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
            <div className="flex items-center gap-2 text-emerald-500 mb-2">
              {renderStars(rating)}
            </div>
            <div className="flex items-center text-red-500 gap-1">
              <FaRegHeart />
<<<<<<< HEAD
              <span className="text-gray-700 text-sm">
                {pg.interested} interested
              </span>
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold mb-2 animate-fade-in-up">
            {pg.name}
          </h2>
          <p
            className="text-gray-700 mb-3 animate-fade-in-up"
            style={{ animationDelay: "80ms" }}
          >
            {pg.location}
          </p>

=======
              <span className="text-gray-700 text-sm">{pg.interested} interested</span>
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold mb-2 animate-fade-in-up">{pg.name}</h2>
          <p className="text-gray-700 mb-3 animate-fade-in-up" style={{animationDelay:'80ms'}}>{pg.location}</p>
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
          {pg.gender === "male" ? (
            <div className="flex items-center gap-1 text-blue-500">
              <FaMale size={30} />
            </div>
<<<<<<< HEAD
          ) : (
            <div className="flex items-center gap-1 text-blue-500">
              <FaFemale size={30} />
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between sm:gap-10 reveal-on-scroll">
            <p
              className="text-lg sm:text-xl font-semibold text-emerald-600 mb-2 animate-fade-in-up"
              style={{ animationDelay: "120ms" }}
            >
              <span className="text-black text-xl sm:text-2xl font-bold">
                Rs.{pg.price}/-
              </span>{" "}
              <span className="text-sm">per month</span>
            </p>
            <button
              onClick={() => onBookNow(pg)}
              className="bg-emerald-500 rounded hover:bg-emerald-600 mb-6 sm:mb-8 px-4 py-2 text-white transition-colors hover-shadow-pulse"
            >
              Book Now
            </button>
          </div>
        </div>

        {/* 🔽 EVERYTHING BELOW THIS IS UNCHANGED 🔽 */}

        {/* Amenities */}
        <div className="px-4 sm:px-6 md:px-8 py-8 sm:py-10 bg-[#fcfaf8] reveal-on-scroll gradient-border rounded-xl">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-10">
            Amenities
          </h1>

=======
          ) : (<div className="flex items-center gap-1 text-blue-500">
            <FaFemale size={30} />
          </div>)}

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between sm:gap-10 reveal-on-scroll">
            <p className="text-lg sm:text-xl font-semibold text-emerald-600 mb-2 animate-fade-in-up" style={{animationDelay:'120ms'}}>
              <span className="text-black text-xl sm:text-2xl font-bold">Rs.{pg.price}/-</span> <span className="text-sm">per month</span>
            </p>
            <button 
              onClick={() => onBookNow(pg)}
            className="bg-emerald-500 rounded hover:bg-emerald-600 mb-6 sm:mb-8 px-4 py-2 text-white transition-colors hover-shadow-pulse">Book Now</button>
          </div>
        </div>

        <div className="px-4 sm:px-6 md:px-8 py-8 sm:py-10 bg-[#fcfaf8] reveal-on-scroll gradient-border rounded-xl">
          {/* Main Title */}
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-10">Amenities</h1>

          {/* Amenities Container */}
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
          <div className="flex flex-row justify-start gap-10 sm:gap-16 lg:gap-20 mt-6 sm:mt-10 flex-wrap">
            {/* Building */}
            <div className="flex flex-col items-start">
              <h1 className="text-lg mb-4 font-semibold">Building</h1>
              <div className="flex flex-col items-start gap-4">
                {[
<<<<<<< HEAD
                  { src: "../assets/img/amenities/powerbackup.svg", name: "Power Backup" },
                  {
                    src: "/img/amenities/fireext.svg",
                    name: "Fire Extinguisher",
                  },
                  { src: "/img/amenities/lift.svg", name: "Lift" },
                  { src: "/img/amenities/cctv.svg", name: "CCTV" },
                  { src: "/img/amenities/parking.svg", name: "Parking" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 min-w-[180px] sm:min-w-[200px] animate-fade-in-up"
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <img src={item.src} alt={item.name} className="w-6 h-6" />
                    <h1 className="text-gray-800 text-sm font-medium">
                      {item.name}
                    </h1>
=======
                  { src: '/img/amenities/powerbackup.svg', name: 'Power Backup' },
                  { src: '/img/amenities/fireext.svg', name: 'Fire Extinguisher' },
                  { src: '/img/amenities/lift.svg', name: 'Lift' },
                  { src: '/img/amenities/cctv.svg', name: 'CCTV' },
                  { src: '/img/amenities/parking.svg', name: 'Parking' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 min-w-[180px] sm:min-w-[200px] animate-fade-in-up" style={{animationDelay: `${index*60}ms`}}>
                    <img src={item.src} alt={item.name} className="w-6 h-6" />
                    <h1 className="text-gray-800 text-sm font-medium">{item.name}</h1>
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
                  </div>
                ))}
              </div>
            </div>

<<<<<<< HEAD
=======

>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
            {/* Common Area */}
            <div className="flex flex-col items-start">
              <h2 className="text-lg mb-4 font-semibold">Common Area</h2>
              <div className="flex flex-col gap-4 items-start">
                {[
<<<<<<< HEAD
                  { src: "/img/amenities/wifi.svg", name: "Wifi" },
                  { src: "/img/amenities/tv.svg", name: "TV" },
                  {
                    src: "/img/amenities/rowater.svg",
                    name: "Water Purifier",
                  },
                  { src: "/img/amenities/dining.svg", name: "Dining" },
                  {
                    src: "/img/amenities/washingmachine.svg",
                    name: "Washing Machine",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 animate-fade-in-up"
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <img src={item.src} alt={item.name} className="w-6 h-6" />
                    <span className="text-gray-800 text-base font-medium">
                      {item.name}
                    </span>
=======
                  { src: '/img/amenities/wifi.svg', name: 'Wifi' },
                  { src: '/img/amenities/tv.svg', name: 'TV' },
                  { src: '/img/amenities/rowater.svg', name: 'Water Purifier' },
                  { src: '/img/amenities/dining.svg', name: 'Dining' },
                  { src: '/img/amenities/washingmachine.svg', name: 'Washing Machine' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 animate-fade-in-up" style={{animationDelay: `${index*60}ms`}}>
                    <img src={item.src} alt={item.name} className="w-6 h-6" />
                    <span className="text-gray-800 text-base font-medium">{item.name}</span>
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
                  </div>
                ))}
              </div>
            </div>

            {/* Bedroom */}
            <div className="flex flex-col items-start">
              <h2 className="text-lg font-semibold mb-4">Bedroom</h2>
              <div className="flex flex-col gap-4 items-start">
                {[
<<<<<<< HEAD
                  { src: "/img/amenities/bed.svg", name: "Bed with Mattress" },
                  { src: "/img/amenities/ac.svg", name: "Air Conditioner" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 animate-fade-in-up"
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <img src={item.src} alt={item.name} className="w-6 h-6" />
                    <span className="text-gray-800 text-base font-medium">
                      {item.name}
                    </span>
=======
                  { src: '/img/amenities/bed.svg', name: 'Bed with Mattress' },
                  { src: '/img/amenities/ac.svg', name: 'Air Conditioner' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 animate-fade-in-up" style={{animationDelay: `${index*60}ms`}}>
                    <img src={item.src} alt={item.name} className="w-6 h-6" />
                    <span className="text-gray-800 text-base font-medium">{item.name}</span>
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
                  </div>
                ))}
              </div>
            </div>

            {/* Washroom */}
            <div className="flex flex-col items-start">
              <h2 className="text-lg font-semibold mb-4">Washroom</h2>
              <div className="flex flex-col gap-4 items-start">
                {[
<<<<<<< HEAD
                  { src: "/img/amenities/geyser.svg", name: "Geyser" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 animate-fade-in-up"
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <img src={item.src} alt={item.name} className="w-6 h-6" />
                    <span className="text-gray-800 text-base font-medium">
                      {item.name}
                    </span>
=======
                  { src: '/img/amenities/geyser.svg', name: 'Geyser' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 animate-fade-in-up" style={{animationDelay: `${index*60}ms`}}>
                    <img src={item.src} alt={item.name} className="w-6 h-6" />
                    <span className="text-gray-800 text-base font-medium">{item.name}</span>
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

<<<<<<< HEAD
        {/* About */}
        <div className="px-4 sm:px-6 md:px-8 py-8 sm:py-10 reveal-on-scroll">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-10">
            About the PG
          </h1>
          <p className="w-full sm:w-[90%] md:w-[80%] lg:w-[70%] text-gray-700">
            There are various options when it comes to choosing a house on rent.
            Most bachelors and students prefer renting a Paying Guest
            Accommodations. A paying guest accommodation, commonly referred to as
            PG or paying guest, is a rental home where a guest or the tenant stays
            in another person's home or property on a sharing basis or in a
            separate room.
          </p>
        </div>
        
      </div>

       <div className="flex flex-col md:flex-row justify-between items-center px-6 sm:px-10 py-10 sm:py-14 bg-[#fcfaf8] reveal-on-scroll gradient-border rounded-xl">
=======
        <div className="px-4 sm:px-6 md:px-8 py-8 sm:py-10 reveal-on-scroll">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-10">About the PG</h1>
          <p className="w-full sm:w-[90%] md:w-[80%] lg:w-[70%] text-gray-700">
            There are various options when it comes to choosing a house on rent.
            Most bachelors and students prefer renting a Paying Guest Accommodations.
            A paying guest accommodation, commonly referred to as PG or paying guest,
            is a rental home where a guest or the tenant stays in another person's home or property on
            a sharing basis or in a separate room. The concept of a PG is gaining popularity
            as they are affordable and come with basic amenities. Moreover, you can move in more
            quickly without any hassle.
          </p>
        </div>

 <div className="flex flex-col md:flex-row justify-between items-center px-6 sm:px-10 py-10 sm:py-14 bg-[#fcfaf8] reveal-on-scroll gradient-border rounded-xl">
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
      {/* Left Side */}
      <div className="flex flex-col gap-6 w-full md:w-1/2">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-800">Property Rating</h1>

        {[
          { icon: "fa-broom", label: "Cleanliness" },
          { icon: "fa-utensils", label: "Food Quality" },
          { icon: "fa-truck-medical", label: "Safety" },
        ].map((item, index) => (
          <div key={index} className="flex items-center justify-between w-full">
            {/* Left Label + Icon */}
            <div className="flex items-center gap-3">
              <i className={`fa-solid ${item.icon} text-gray-700 text-lg`}></i>
              <span className="text-gray-800 text-lg font-medium">{item.label}</span>
            </div>

            {/* Stars */}
            <div className="flex items-center gap-1 text-[#60c3c3] text-lg">
              <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStarHalfAlt />
            </div>
          </div>
        ))}
      </div>

      {/* Right Side - Circular Average Rating */}
      <div className="mt-10 md:mt-0">
        <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-[#60c3c3] flex flex-col justify-center items-center text-white shadow-md">
          <h2 className="text-4xl sm:text-5xl font-bold">4.4</h2>
          <div className="flex items-center gap-1 mt-2 text-white text-lg sm:text-xl">
            <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStarHalfAlt />
          </div>
        </div>
      </div>
    </div>

<<<<<<< HEAD
      
=======
      </div>
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
    </div>
  );
};

export default PGDetails;
