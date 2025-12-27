import React, { useState, useEffect, useRef } from "react";

const BookNow = ({ pg, onBack, onCompleteHome }) => {
  const [activeStep, setActiveStep] = useState(1);
  const [months, setMonths] = useState(1);
  const [guests, setGuests] = useState(1);
  const [sharing, setSharing] = useState("2-Share, Non-AC room");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guestDetails, setGuestDetails] = useState([
    { name: "", age: "", gender: "" },
  ]);

  const pricePerGuest = pg.price;
  const totalPrice = months * guests * pricePerGuest;

  // Handle check-in date & calculate checkout automatically
  const handleCheckInChange = (e) => {
    const date = new Date(e.target.value);
    setCheckIn(e.target.value);
    const checkoutDate = new Date(date);
    checkoutDate.setMonth(checkoutDate.getMonth() + months);
    setCheckOut(checkoutDate.toISOString().split("T")[0]);
  };

  const handleMonthsChange = (e) => {
    const value = parseInt(e.target.value || 1);
    setMonths(value);
    if (checkIn) {
      const date = new Date(checkIn);
      date.setMonth(date.getMonth() + value);
      setCheckOut(date.toISOString().split("T")[0]);
    }
  };

  // Guest details update
  const handleGuestChange = (index, field, value) => {
    const updated = [...guestDetails];
    updated[index][field] = value;
    setGuestDetails(updated);
  };

  const addGuest = () => {
    if (guestDetails.length < guests) {
      setGuestDetails([...guestDetails, { name: "", age: "", gender: "" }]);
    }
  };

  // Step navigation
  const nextStep = () => {
    if (activeStep < 3) setActiveStep(activeStep + 1);
  };
  const prevStep = () => {
    if (activeStep > 1) setActiveStep(activeStep - 1);
  };

  // Submit handler → go to confirmation screen
  const handleSubmit = (e) => {
    e.preventDefault();
    setActiveStep(4); // move to confirmation page
    // Auto navigate home after a short delay
    setTimeout(() => {
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (onCompleteHome && typeof onCompleteHome === 'function') {
        setTimeout(() => {
          onCompleteHome();
        }, 2000);
      } else if (onBack && typeof onBack === 'function') {
        setTimeout(() => {
          onBack();
        }, 2000);
      }
    }, 1500);
  };

  // Confetti animation when confirmed
  const canvasRef = useRef(null);
  useEffect(() => {
    if (activeStep !== 4) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);
    const colors = ['#34d399','#60a5fa','#f59e0b','#ef4444'];
    const particles = Array.from({ length: 120 }).map(() => ({
      x: Math.random() * W,
      y: -20 - Math.random() * 50,
      vx: (Math.random() - 0.5) * 4,
      vy: 2 + Math.random() * 4,
      size: 3 + Math.random() * 3,
      color: colors[(Math.random() * colors.length) | 0],
      life: 0
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0,0,W,H);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.life += 1;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { W = (canvas.width = window.innerWidth); H = (canvas.height = window.innerHeight); };
    window.addEventListener('resize', onResize);
    const timeout = setTimeout(() => { cancelAnimationFrame(raf); ctx.clearRect(0,0,W,H); }, 1400);
    return () => { cancelAnimationFrame(raf); clearTimeout(timeout); window.removeEventListener('resize', onResize); };
  }, [activeStep]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Header Section with Home Button */}
      <div className="bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 text-white py-8 sm:py-12 relative">
        {/* Home Button */}
        <div className="absolute top-4 left-4 sm:left-6 md:left-8">
          <button
            onClick={() => {
              if (onCompleteHome && typeof onCompleteHome === 'function') {
                onCompleteHome();
              } else if (onBack && typeof onBack === 'function') {
                onBack();
              }
            }}
            className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-300 transform hover:scale-105 flex items-center gap-2 font-medium"
          >
            <i className="fa-solid fa-home"></i>
            <span className="hidden sm:inline">Home</span>
          </button>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-center animate-fade-in">
            Complete Your Booking
          </h1>
          <p className="text-lg sm:text-xl text-center text-white/90 mb-6">
            {pg?.name || "PG Accommodation"}
          </p>

          {/* Enhanced Progress Indicator */}
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              {["Booking Details", "Guest Details", "Payment"].map((step, index) => (
                <div key={index} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-bold text-sm sm:text-base transition-all duration-300 ${
                      activeStep > index + 1 
                        ? 'bg-white text-emerald-600 shadow-lg scale-110' 
                        : activeStep === index + 1 
                        ? 'bg-white text-emerald-600 shadow-xl scale-110 ring-4 ring-white/50' 
                        : 'bg-white/30 text-white'
                    }`}>
                      {activeStep > index + 1 ? (
                        <i className="fa-solid fa-check"></i>
                      ) : (
                        index + 1
                      )}
                    </div>
                    <span className={`mt-2 text-xs sm:text-sm font-medium hidden sm:block ${
                      activeStep >= index + 1 ? 'text-white' : 'text-white/70'
                    }`}>
                      {step}
                    </span>
                  </div>
                  {index < 2 && (
                    <div className={`flex-1 h-1 mx-2 transition-all duration-500 ${
                      activeStep > index + 1 ? 'bg-white' : 'bg-white/30'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* Main Content */}
        <div className="max-w-5xl mx-auto">

          {/* ✅ Step 1 — Booking Details */}
          {activeStep === 1 && (
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 border border-gray-100 animate-fade-in-up">
              <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">Booking Details</h2>
                <p className="text-gray-600">Select your room preferences and dates</p>
              </div>

              <div className="mb-6">
                <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-full font-semibold shadow-lg">
                  <i className="fa-solid fa-calendar-days mr-2"></i>
                  Monthly Booking
                </span>
              </div>

              <form className="space-y-6">
                {/* Sharing Type */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">
                    <i className="fa-solid fa-door-open mr-2 text-emerald-600"></i>
                    Room Type
                  </label>
                  <select
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300 bg-white text-gray-700 font-medium"
                    value={sharing}
                    onChange={(e) => setSharing(e.target.value)}
                  >
                    <option>Select your room</option>
                    <option>Single, Non-AC room</option>
                    <option>Single, AC room</option>
                    <option>2-Share, Non-AC room</option>
                  </select>
                </div>

                {/* Months & Guests */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">
                      <i className="fa-solid fa-clock mr-2 text-emerald-600"></i>
                      Duration (Months)
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={months}
                      onChange={handleMonthsChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">
                      <i className="fa-solid fa-users mr-2 text-emerald-600"></i>
                      Number of Guests
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="2"
                      value={guests}
                      onChange={(e) => setGuests(parseInt(e.target.value || 1))}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300"
                    />
                    {guests > 2 && (
                      <p className="text-red-500 text-sm mt-1 flex items-center">
                        <i className="fa-solid fa-circle-exclamation mr-1"></i>
                        Maximum 2 guests allowed
                      </p>
                    )}
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">
                      <i className="fa-solid fa-calendar-check mr-2 text-emerald-600"></i>
                      Check-in Date
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={handleCheckInChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 text-sm sm:text-base">
                      <i className="fa-solid fa-calendar-xmark mr-2 text-emerald-600"></i>
                      Check-out Date
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      disabled
                      className="w-full px-4 py-3 border-2 border-gray-300 bg-gray-50 rounded-lg text-gray-500 cursor-not-allowed"
                    />
                  </div>
                </div>

                {/* Price Summary */}
                <div className="mt-8 p-6 bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl border-2 border-emerald-200">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Price Summary</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between text-gray-700">
                      <span>Base price per guest:</span>
                      <span className="font-semibold">₹{pricePerGuest}</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Duration:</span>
                      <span className="font-semibold">{months} month(s)</span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Guests:</span>
                      <span className="font-semibold">{guests}</span>
                    </div>
                    <div className="border-t-2 border-emerald-300 pt-3 flex justify-between">
                      <span className="text-lg font-bold text-gray-800">Total Amount:</span>
                      <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">₹{totalPrice}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    onClick={nextStep}
                    className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
                  >
                    Continue to Guest Details
                    <i className="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* ✅ Step 2 — Guest Details */}
          {activeStep === 2 && (
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 border border-gray-100 animate-fade-in-up">
              <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">Guest Information</h2>
                <p className="text-gray-600">Please provide details for all guests</p>
              </div>

              {guestDetails.map((guest, index) => (
                <div key={index} className="mb-8 p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border-2 border-gray-200">
                  <h3 className="text-lg font-bold mb-4 text-gray-800 flex items-center">
                    <span className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">
                      {index + 1}
                    </span>
                    Guest {index + 1}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2 text-sm">Full Name</label>
                      <input
                        type="text"
                        placeholder="Enter full name"
                        value={guest.name}
                        onChange={(e) =>
                          handleGuestChange(index, "name", e.target.value)
                        }
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2 text-sm">Age</label>
                      <input
                        type="number"
                        placeholder="Age"
                        value={guest.age}
                        onChange={(e) =>
                          handleGuestChange(index, "age", e.target.value)
                        }
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2 text-sm">Gender</label>
                      <select
                        value={guest.gender}
                        onChange={(e) =>
                          handleGuestChange(index, "gender", e.target.value)
                        }
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300"
                      >
                        <option value="">Select Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}

              {guestDetails.length < guests && (
                <button
                  onClick={addGuest}
                  className="mb-6 px-6 py-3 border-2 border-dashed border-emerald-500 text-emerald-600 rounded-lg font-semibold hover:bg-emerald-50 transition-all duration-300 flex items-center gap-2"
                >
                  <i className="fa-solid fa-plus"></i>
                  Add Another Guest
                </button>
              )}

              <div className="mt-8 flex flex-col sm:flex-row justify-between gap-4">
                <button
                  onClick={prevStep}
                  className="px-8 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-arrow-left"></i>
                  Back
                </button>
                <button
                  onClick={nextStep}
                  className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  Continue to Payment
                  <i className="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            </div>
          )}

          {/* ✅ Step 3 — Payment Details */}
          {activeStep === 3 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 animate-fade-in">
              {/* Payment Form */}
              <div className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 border border-gray-100">
                <div className="mb-8">
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">Payment Information</h2>
                  <p className="text-gray-600">Secure payment with 256-bit SSL encryption</p>
                </div>
                <div className="space-y-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      <i className="fa-solid fa-user mr-2 text-emerald-600"></i>
                      Cardholder Name
                    </label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300" 
                      placeholder="John Doe" 
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      <i className="fa-solid fa-credit-card mr-2 text-emerald-600"></i>
                      Card Number
                    </label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300" 
                      placeholder="1234 5678 9012 3456" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Expiry Date</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300" 
                        placeholder="MM/YY" 
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">CVV</label>
                      <input 
                        type="password" 
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all duration-300" 
                        placeholder="***" 
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <i className="fa-solid fa-lock text-emerald-600"></i>
                    <span>Your payment information is secure and encrypted</span>
                  </div>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row justify-between gap-4">
                  <button
                    onClick={prevStep}
                    className="px-8 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-arrow-left"></i>
                    Back
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-check-circle"></i>
                    Confirm Booking
                  </button>
                </div>
              </div>

              {/* Order Summary */}
              <aside className="lg:sticky lg:top-24 h-max">
                <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-2xl shadow-xl p-6 sm:p-8 border-2 border-emerald-200">
                  <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                    <i className="fa-solid fa-receipt mr-2 text-emerald-600"></i>
                    Order Summary
                  </h3>
                  <div className="space-y-4 text-gray-700">
                    <div className="pb-4 border-b border-gray-300">
                      <p className="text-sm text-gray-600 mb-1">PG Name</p>
                      <p className="font-semibold text-gray-800">{pg?.name || 'Selected PG'}</p>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Room Type:</span>
                      <span className="font-semibold">{sharing}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="font-semibold">{months} month(s)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Guests:</span>
                      <span className="font-semibold">{guests}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Check-in:</span>
                      <span className="font-semibold">{checkIn || '-'}</span>
                    </div>
                    <div className="flex justify-between pb-4 border-b border-gray-300">
                      <span className="text-gray-600">Check-out:</span>
                      <span className="font-semibold">{checkOut || '-'}</span>
                    </div>
                    <div className="pt-4 flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-800">Total Amount:</span>
                      <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">₹{totalPrice}</span>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-300 flex items-center gap-2 text-xs text-gray-600">
                    <i className="fa-solid fa-shield-halved text-emerald-600"></i>
                    <span>Secured by 256-bit SSL encryption</span>
                  </div>
                </div>
              </aside>
            </div>
          )}

          {/* Confirmation Page */}
          {activeStep === 4 && (
            <div className="relative flex flex-col items-center justify-center min-h-[60vh]">
              <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-50" />
              <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-12 md:p-16 max-w-2xl text-center animate-fade-in-up border-2 border-emerald-200">
                <div className="w-24 h-24 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <i className="fa-solid fa-check text-white text-4xl"></i>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent mb-4">
                  Booking Confirmed!
                </h2>
                <p className="text-gray-700 text-lg sm:text-xl mb-6">
                  Thank you for booking your stay at
                </p>
                <p className="text-2xl font-bold text-gray-800 mb-8">
                  {pg?.name}
                </p>
                <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl p-6 mb-8 border border-emerald-200">
                  <p className="text-gray-600 mb-2">Check-in Date</p>
                  <p className="text-xl font-bold text-gray-800">{checkIn || 'TBD'}</p>
                </div>
                <p className="text-gray-600 mb-8">
                  We've sent a confirmation email with all the details. Enjoy your stay!
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookNow;
