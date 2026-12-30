import React, { useState } from 'react';
import { MapPin, Home, CircleDollarSign } from 'lucide-react';
import Navbar from './Navbar';
import houseImage from '../assets/house.png';
export default function Hero() {
  const [searchData, setSearchData] = useState({
    location: '',
    type: '',
    priceRange: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Search Filters:', searchData);
  };

  return (
    <div className="bg-[#FEF7F2] relative pt-2">
      <Navbar />

      {/* Hero Main Content */}
      <section className="max-w-7xl mx-auto px-6 pt-8 pb-6 lg:pb-0 flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Left Text Column */}
        <div className="flex-1 max-w-lg text-center lg:text-left lg:pb-14">
          <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-extrabold leading-[1.12] text-[#2B1B12] mb-6">
            Find Your <br /> Dream Home
          </h1>
          <p className="text-[#4F3527] text-base sm:text-[17px] font-medium leading-relaxed mb-9 max-w-md mx-auto lg:mx-0">
            Explore our curated selection of exquisite properties meticulously
            tailored to your unique dream home vision
          </p>
          <button className="bg-[#2B1B12] text-white px-11 py-3.5 rounded-lg text-sm font-semibold hover:bg-[#452e20] transition cursor-pointer shadow-sm">
            Sign up
          </button>
        </div>

        {/* Right House Image Column */}
        <div className="flex-[1.3] flex justify-center lg:justify-end">
          <img
            src={houseImage}
            alt="Modern Luxury Dream Home"
            className="w-full max-w-2xl object-contain drop-shadow-sm"
          />
        </div>
      </section>

      {/* Overlapping Search Bar */}
      <div className="max-w-5xl mx-auto px-6 relative translate-y-1/2 z-10">
        <form
          onSubmit={handleSubmit}
          className="bg-[#DDC7BB] p-5 sm:p-7 rounded-2xl shadow-[0_12px_30px_rgba(43,27,18,0.08)] flex flex-col md:flex-row items-center gap-4"
        >
          {/* Location */}
          <div className="w-full flex-1 bg-[#FBF5F1] rounded-lg px-4 py-3.5 flex items-center justify-between">
            <input
              type="text"
              placeholder="Location"
              value={searchData.location}
              onChange={(e) => setSearchData({ ...searchData, location: e.target.value })}
              className="bg-transparent outline-none w-full text-sm font-semibold text-[#2B1B12] placeholder-[#695346]"
            />
            <MapPin className="w-5 h-5 text-[#4F3527] shrink-0 ml-2" />
          </div>

          {/* Type */}
          <div className="w-full flex-1 bg-[#FBF5F1] rounded-lg px-4 py-3.5 flex items-center justify-between">
            <input
              type="text"
              placeholder="Type"
              value={searchData.type}
              onChange={(e) => setSearchData({ ...searchData, type: e.target.value })}
              className="bg-transparent outline-none w-full text-sm font-semibold text-[#2B1B12] placeholder-[#695346]"
            />
            <Home className="w-5 h-5 text-[#4F3527] shrink-0 ml-2" />
          </div>

          {/* Price Range */}
          <div className="w-full flex-1 bg-[#FBF5F1] rounded-lg px-4 py-3.5 flex items-center justify-between">
            <input
              type="text"
              placeholder="Price Range"
              value={searchData.priceRange}
              onChange={(e) => setSearchData({ ...searchData, priceRange: e.target.value })}
              className="bg-transparent outline-none w-full text-sm font-semibold text-[#2B1B12] placeholder-[#695346]"
            />
            <CircleDollarSign className="w-5 h-5 text-[#4F3527] shrink-0 ml-2" />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full md:w-auto bg-[#2B1B12] text-white px-10 py-3.5 rounded-lg text-sm font-semibold hover:bg-[#452e20] transition whitespace-nowrap cursor-pointer"
          >
            Sign up
          </button>
        </form>
      </div>
    </div>
  );
}