import React, { useState } from "react";
import { assets, cityList } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Hero = () => {

  const [pickupLocation, setPickupLocation] = useState("");

  // ✅ FIX
  const {
    pickupDate,
    setPickupDate,
    returnDate,
    setReturnDate,
    navigate
  } = useAppContext();

  // ✅ Search Handler
  const handleSearch = (e) => {
    e.preventDefault();

    navigate(
      `/cars?pickupLocation=${pickupLocation}&pickupDate=${pickupDate}&returnDate=${returnDate}`
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-14 bg-light text-center px-4">

      <h1 className="text-4xl md:text-5xl font-semibold">
        Luxury cars on Rent
      </h1>

      {/* Search Form */}
      <form
        onSubmit={handleSearch}
        className="flex flex-col md:flex-row md:items-center w-full max-w-4xl px-4 md:px-6 py-4 rounded-3xl md:rounded-full bg-white shadow-md gap-4 md:gap-6"
      >

        {/* Pickup Location */}
        <div className="flex items-center gap-3 px-4">

          <div className="flex flex-col text-left px-2 gap-1">

            <select
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className="outline-none bg-transparent text-lg font-medium"
              required
            >
              <option value="">Pickup Location</option>

              {cityList.map((city, index) => (
                <option key={index} value={city}>
                  {city}
                </option>
              ))}

            </select>

            <p className="text-sm text-gray-400">
              {pickupLocation || "Please select location"}
            </p>

          </div>

        </div>

        {/* Pickup Date */}
        <div className="flex items-center gap-3">

          <img
            src={assets.calendar_icon}
            alt="calendar"
            className="w-10"
          />

          <div className="flex flex-col text-left">

            <label className="text-lg font-medium">
              Pick-up Date
            </label>

            <input
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              type="date"
              required
              min={new Date().toISOString().split("T")[0]}
              className="text-md text-gray-400 outline-none bg-transparent"
            />

          </div>

        </div>

        {/* Return Date */}
        <div className="flex items-center gap-3 flex-1">

          <img
            src={assets.calendar_icon}
            alt="calendar"
            className="w-10"
          />

          <div className="flex flex-col text-left">

            <label className="text-lg font-medium">
              Return Date
            </label>

            <input
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              type="date"
              required
              min={pickupDate || new Date().toISOString().split("T")[0]}
              className="text-md text-gray-400 outline-none bg-transparent"
            />

          </div>

        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="flex items-center justify-center gap-2 px-9 py-3 max-sm:mt-4 bg-primary hover:bg-primary-dull text-white rounded-full cursor-pointer"
        >

          <img
            src={assets.search_icon}
            alt="search"
            className="brightness-300"
          />

          Search

        </button>

      </form>

      {/* Car Image */}
      <img
        src={assets.main_car}
        alt="car"
        className="max-h-72 w-full max-w-3xl object-contain"
      />

    </div>
  );
};

export default Hero;