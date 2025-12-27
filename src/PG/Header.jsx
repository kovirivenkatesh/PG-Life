import React, { useEffect, useState } from "react";
import Navbar from "./Account/Navbar";
import Login from "./Account/Login";
import Signup from "./Account/Signup";
<<<<<<< HEAD
import logo from "../assets/img/logo.png";
=======
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563

const Header = ({ onHome, onSelectCity }) => {
  const [scrolled, setScrolled] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openLogin = () => {
    setShowLogin(true);
    setShowSignup(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSignup = () => {
    setShowSignup(true);
    setShowLogin(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeForms = () => {
    setShowLogin(false);
    setShowSignup(false);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 sm:px-6 md:px-10 py-3 md:py-4 bg-white/95 backdrop-blur-md glass transition-all duration-300 ${scrolled ? 'shadow-lg' : 'shadow-md'}`}>
        {/* Logo */}
        <button onClick={onHome} className="flex items-center space-x-2 focus:outline-none group">
<<<<<<< HEAD
          <img src={logo} alt="Logo" className="h-8 sm:h-9 md:h-10 w-auto animate-fade-in transition-transform duration-300 group-hover:scale-105" />
=======
          <img src="/img/logo.png" alt="Logo" className="h-8 sm:h-9 md:h-10 w-auto animate-fade-in transition-transform duration-300 group-hover:scale-105" />
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
        </button>
        {/* Navbar Buttons */}
        <Navbar onOpenLogin={openLogin} onOpenSignup={openSignup} />
      </header>

      {/* Login/Signup Forms - Full Visible */}
      {(showLogin || showSignup) && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-fade-in"
            onClick={closeForms}
          ></div>
          
          {/* Forms Container */}
          <div className="fixed top-0 left-0 w-full h-full z-50 flex items-center justify-center p-4 animate-slide-down overflow-y-auto">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md sm:max-w-lg lg:max-w-xl my-8 relative animate-slide-up">
              {/* Close Button */}
              <button
                onClick={closeForms}
                className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition-colors duration-200 p-2 rounded-full hover:bg-gray-100 z-10"
              >
                <i className="fa-solid fa-xmark text-2xl"></i>
              </button>
              
              {/* Form Content */}
              <div className="p-6 sm:p-8 md:p-10">
                {showLogin && (
                  <Login 
                    onClose={closeForms} 
                    onSwitchToSignup={openSignup}
                    inline={true}
                  />
                )}
                {showSignup && (
                  <Signup 
                    onClose={closeForms} 
                    onSwitchToLogin={openLogin}
                    inline={true}
                  />
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Header;
