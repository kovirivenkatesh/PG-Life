import React from 'react'

const Footer = ({ onCitySelect }) => {
  return (
    <div>
      <footer className="bg-black w-full text-white py-8 sm:py-12 animate-fade-in">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-10 md:gap-16 justify-center items-center">
          {[
            'Delhi', 'Mumbai', 'Hyderabad', 'Bangalore'
          ].map((city) => (
            <button
              key={city}
              onClick={() => onCitySelect && onCitySelect(city)}
              className="hover:text-emerald-400 transition-colors"
            >
              PG in {city}
            </button>
          ))}
        </div>
        <div className='flex justify-center pt-4'>
          <a className="text-gray-300 hover:text-white underline-offset-4 hover:underline transition-colors" href='#' onClick={(e)=> e.preventDefault()}>Launch a Complaint</a>
        </div>
        <p className='text-center pt-4 text-gray-400'>© 2022 Copyright PG Life</p>
      </footer>

    </div>
  )
}

export default Footer
