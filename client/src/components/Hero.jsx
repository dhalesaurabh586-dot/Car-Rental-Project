import React, { useEffect, useState } from "react";
import { assets, cityList } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Hero = () => {
  const [pickupLocation, setPickupLocation] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  const { pickupDate, setPickupDate, returnDate, setReturnDate, navigate } =
    useAppContext();

  // Page load animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Search Handler
  const handleSearch = (e) => {
    e.preventDefault();

    if (!pickupLocation || !pickupDate || !returnDate) {
      return;
    }

    navigate(
      `/cars?pickupLocation=${encodeURIComponent(
        pickupLocation,
      )}&pickupDate=${pickupDate}&returnDate=${returnDate}`,
    );
  };

  return (
    <div className="flex flex-col items-center justify-center px-6 md:px-16 lg:px-24 xl:px-32 pt-16 md:pt-20 overflow-hidden">
      {/* ================= HERO TITLE ================= */}
      <div
        className={`text-center transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <p className="text-primary font-medium mb-3">Premium Car Rental</p>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-800">
          Luxury cars on Rent
        </h1>

        <p className="mt-4 text-gray-500 max-w-xl mx-auto">
          Find your perfect car and enjoy a comfortable, premium driving
          experience.
        </p>
      </div>

      {/* ================= SEARCH FORM ================= */}
      <form
        onSubmit={handleSearch}
        className={`mt-10 flex flex-col md:flex-row md:items-center w-full max-w-5xl px-4 md:px-6 py-4 rounded-3xl md:rounded-full bg-white shadow-lg gap-4 md:gap-6 transition-all duration-1000 delay-200 ease-out ${
          isVisible
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-10 scale-95"
        }`}
      >
        {/* Pickup Location */}
        <div className="flex items-center gap-3 px-4 flex-1">
          <img src={assets.location_icon} alt="location" className="w-8 h-8 ml-3" />

          <div className="flex flex-col text-left gap-1 w-full ml-2">
            <label className="text-sm text-gray-500 ml-3">Pickup Location</label>

            <select
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className="outline-none bg-transparent text-base font-medium cursor-pointer w-full ml-2"
              required
            >
              <option value="">Select Location</option>

              {cityList.map((city, index) => (
                <option key={index} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden md:block h-10 w-px bg-gray-200 ml-30" />

        {/* Pickup Date */}
        <div className="flex items-center gap-3 flex-1">
          <div className="flex flex-col text-left -ml-16">
            <label htmlFor="pickup-date" className="text-sm text-gray-500">
              Pick-up Date
            </label>

            <input
              id="pickup-date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              type="date"
              required
              min={new Date().toISOString().split("T")[0]}
              className="text-sm text-gray-700 outline-none bg-transparent cursor-pointer"
            />
          </div>
        </div>

        {/* Divider */}
        <div className="hidden md:block h-10 w-px bg-gray-200" />

        {/* Return Date */}
        <div className="flex items-center gap-3 flex-1">
          <div className="flex flex-col text-left -ml-16">
            <label htmlFor="return-date" className="text-sm text-gray-500">
              Return Date
            </label>

            <input
              id="return-date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              type="date"
              required
              min={pickupDate || new Date().toISOString().split("T")[0]}
              className="text-sm text-gray-700 outline-none bg-transparent cursor-pointer"
            />
          </div>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="flex items-center justify-center gap-2 px-8 py-3 bg-primary hover:bg-primary-dull text-white rounded-full cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 shadow-md -ml-6"
        >
          <img
            src={assets.search_icon}
            alt="search"
            className="w-4 brightness-300"
          />
          Search
        </button>
      </form>

      {/* ================= CAR IMAGE ================= */}
      <div
        className={`mt-10 w-full flex justify-center transition-all duration-1000 delay-500 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
        }`}
      >
        <img
          src={assets.main_car}
          alt="Luxury car"
          className="
            max-h-72
            md:max-h-80
            w-full
            max-w-3xl
            object-contain
            transition-transform
            duration-700
            hover:scale-105
          "
        />
      </div>

      {/* ================= SMALL INFO ================= */}
      <div
        className={`flex flex-wrap justify-center gap-6 md:gap-12 mt-8 mb-12 text-sm text-gray-500 transition-all duration-1000 delay-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p>✓ Premium Cars</p>
        <p>✓ Affordable Prices</p>
        <p>✓ Easy Booking</p>
        <p>✓ 24/7 Support</p>
      </div>
    </div>
  );
};

export default Hero;
