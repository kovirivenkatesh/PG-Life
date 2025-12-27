import React from "react";
import ImageWithSkeleton from "../../components/ImageWithSkeleton";
import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";
import { FaStar, FaStarHalfAlt, FaRegHeart, FaMale, FaFemale } from "react-icons/fa";
import Filter from "./Filter";

<<<<<<< HEAD
import propertyImg1 from "../../assets/img/properties/1/1d4f0757fdb86d5f.jpg";
import propertyImg2 from "../../assets/img/properties/2/1dcfc57947b5c712.jpg";
import propertyImg3 from "../../assets/img/properties/1/46ebbb537aa9fb0a.jpg";
import propertyImg4 from "../../assets/img/properties/2/1dcfc57947b5c712.jpg";
import propertyImg5 from "../../assets/img/properties/1/46ebbb537aa9fb0a.jpg";
=======
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563


const Hyderabad = ({ onViewPG, onHome, onSelectCity}) => {
  const pgList = [
    {
      id: 1,
      name: "SK PG Acoomodation",
      location: "Somajiguda, Hyderabad, Telangana, India",
      price: 7000,
      gender: "male",
      interested: 4,
      rating: 4.0,
<<<<<<< HEAD
      img: propertyImg1,
=======
      img: "img/properties/1/1d4f0757fdb86d5f.jpg",
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
    },
    {
      id: 2,
      name: "Zolo Silverstone",
      location: "Mathrusree Nagar, Hafeezpet, , Hyderabad, Telangana",
      price: 6500,
      gender: "male",
      interested: 15,
      rating: 4.2,
<<<<<<< HEAD
      img: propertyImg2
=======
      img: "/img/properties/2/1dcfc57947b5c712.jpg"
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
    },
    {
      id: 3,
      name: "Zolo Eros",
      location: "Plot No. 52/A in Survey No.80, Marthanda Nagar Colony, Hafeezpet Village, , Serilingampally Mandal & Municipality, Ranga Reddy District",
      price: 7000,
      gender: "male",
      interested: 6,
      rating: 4.3,
<<<<<<< HEAD
      img: propertyImg3
=======
      img: "/img/properties/1/46ebbb537aa9fb0a.jpg"
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
    },
    {
      id: 4,
      name: "Zolo Grit",
      location: "Gokul Flats, VNR Residency, Bagath Singh Nagar Phase 2 , Kukatpally, Hyderabad, Telangana 500085",
      price: 9000,
      gender: "female",
      interested: 9,
      rating: 4.5,
<<<<<<< HEAD
      img: propertyImg4
=======
      img: "/img/properties/2/1dcfc57947b5c712.jpg"
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
    },
    {
      id: 5,
      name: "Zolo Athena",
      location: "karol bagh, delhi",
      price: 7600,
      gender: "female",
      interested: 16,
      rating: 3.8,
<<<<<<< HEAD
      img: propertyImg5
=======
      img: "/img/properties/1/46ebbb537aa9fb0a.jpg"
>>>>>>> 468d36f41adb50aae8fa3be699e3f857734d0563
    }
  ];

  const [sortOrder, setSortOrder] = React.useState('asc');
  const [minRating, setMinRating] = React.useState(0);
  const [priceRange, setPriceRange] = React.useState(15000);
  const maxPrice = 15000;

  const filtered = pgList
    .filter(pg => pg.price <= priceRange && pg.rating >= minRating)
    .sort((a,b) => sortOrder === 'asc' ? a.price - b.price : b.price - a.price);

  useRevealOnScroll();

  return (
    <div className="px-4 sm:px-6 md:px-20 pb-16 md:pb-20 text-gray-800 animate-fade-in">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-600 mb-4">
        <button onClick={onHome} className="hover:text-emerald-600">Home</button>
        <span className="px-2">/</span>
        <button onClick={()=> onSelectCity && onSelectCity('Hyderabad')} className="text-gray-800">Hyderabad</button>
      </div>
      <Filter 
        sortOrder={sortOrder} setSortOrder={setSortOrder}
        minRating={minRating} setMinRating={setMinRating}
        priceRange={priceRange} setPriceRange={setPriceRange}
        maxPrice={maxPrice}
      />

      {/* PG List */}
      <div className="flex flex-col items-center gap-6 sm:gap-8">
        {filtered.map((pg, idx) => (
          <div
            key={pg.id}
            className="group flex flex-col md:flex-row items-center justify-between w-full max-w-4xl border rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 bg-white/90 animate-fade-in-up tilt-hover gradient-border shine-on-hover reveal-on-scroll"
            style={{ animationDelay: `${idx * 60}ms` }}
          >
            {/* Image */}
            <ImageWithSkeleton
              src={pg.img}
              alt={pg.name}
              className="w-full md:w-1/3 h-48 p-4 sm:p-5"
              imgClassName="w-full h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none transition-transform duration-300 group-hover:scale-[1.02]"
            />

            {/* Details */}
            <div className="flex flex-col md:flex-row justify-between items-center w-full md:w-2/3 px-4 sm:px-6 py-4">
              <div className="text-left">
                <div className="flex items-center text-emerald-500 mb-2">
                  <FaStar /><FaStar /><FaStar /><FaStar /><FaStarHalfAlt />
                </div>
                <h3 className="font-semibold text-xl">{pg.name}</h3>
                <p className="text-gray-600 capitalize text-sm sm:text-base">{pg.location}</p>
                <div className="flex items-center gap-2 mt-2">
                  {pg.gender === "male" ? (
                    <FaMale className="text-emerald-500" />
                  ) : (
                    <FaFemale className="text-orange-500" />
                  )}
                  <span className="font-bold text-lg">
                    Rs {pg.price}/-
                  </span>
                  <span className="text-gray-600"> per month</span>
                </div>
              </div>

              {/* Right Side */}
              <div className="flex flex-col items-center mt-4 md:mt-0">
                <div className="flex items-center text-red-500 gap-1">
                  <FaRegHeart />
                  <span className="text-gray-700 text-sm">{pg.interested} interested</span>
                </div>
                <button
                  onClick={() => onViewPG(pg)} // ✅ opens 3rd page
                  className="bg-emerald-500 text-white px-6 py-2 rounded mt-4 hover:bg-emerald-600 transition-colors"
                >
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


export default Hyderabad;
