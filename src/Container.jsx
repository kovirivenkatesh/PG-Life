import React, { useState } from "react";
import Header from "./PG/Header";
import HomePage from "./PG/HomePage/HomePage";
import Footer from "./PG/Footer/Footer";

import Delhi from "./PG/PgList/Delhi";
import Mumbai from "./PG/PgList/Mumbai";
import Hyderabad from "./PG/PgList/Hyderabad";
import Bangalore from "./PG/PgList/Bangalore";
import PGDetails from "./PG/PgDetails/PgDetails";
import BookNow from "./PG/Booking/Booking"; // ✅ correct import name
import { useRevealOnScroll } from "./hooks/useRevealOnScroll";

const Container = () => {
  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedPG, setSelectedPG] = useState(null);
  const [bookPG, setBookPG] = useState(null); // ✅ used properly now
  useRevealOnScroll();

  const handleHome = () => { setSelectedCity(null); setSelectedPG(null); setBookPG(null); };
  const handleBackToPGList = () => setSelectedPG(null);
  const handleBackToBookNow = () => setBookPG(null);

  const renderCityPage = () => {
    switch (selectedCity) {
      case "Delhi":
        return <Delhi onViewPG={setSelectedPG} onHome={handleHome} onSelectCity={setSelectedCity} />;
      case "Hyderabad":
        return <Hyderabad onViewPG={setSelectedPG} onHome={handleHome} onSelectCity={setSelectedCity} />;
      case "Bangalore":
        return <Bangalore onViewPG={setSelectedPG} onHome={handleHome} onSelectCity={setSelectedCity} />;
      case "Mumbai":
        return <Mumbai onViewPG={setSelectedPG} onHome={handleHome} onSelectCity={setSelectedCity} />;
      default:
        return null;
    }
  };

 
  if (bookPG) {
    return (
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <main className="flex-grow">
          <div key={`route-booking`} className="animate-fade-in-up">
            <BookNow pg={bookPG} onCompleteHome={handleHome} />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header onHome={handleHome} onSelectCity={setSelectedCity} />

      <main className="flex-grow pt-[80px] transition-all duration-300">
        {!selectedCity ? (
          <div key={`route-home`} className="animate-fade-in-up">
            <HomePage onCitySelect={setSelectedCity} />
          </div>
        ) : selectedPG ? (
          <div key={`route-details-${selectedPG?.id || 'x'}`} className="animate-fade-in-up">
            <PGDetails
              pg={selectedPG}
              currentCity={selectedCity}
              onBackToList={() => setSelectedPG(null)}
              onSelectCity={setSelectedCity}
              onHome={handleHome}
              onBookNow={() => setBookPG(selectedPG)} 
            />
          </div>
        ) : (
          <div key={`route-city-${selectedCity}`} className="animate-fade-in-up">
            {renderCityPage()}
          </div>
        )}
      </main>

      <Footer onCitySelect={setSelectedCity} />
    </div>
  );
};

export default Container;
