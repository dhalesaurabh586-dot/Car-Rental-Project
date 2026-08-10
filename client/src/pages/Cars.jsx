import React, { useEffect, useState } from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import CarCard from "../components/CarCard";
import { useSearchParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Cars = () => {
  const [searchParams] = useSearchParams();

  const pickupLocation = searchParams.get("pickupLocation");
  const pickupDate = searchParams.get("pickupDate");
  const returnDate = searchParams.get("returnDate");

  const { cars, axios } = useAppContext();

  const [input, setInput] = useState("");
  const [filteredCars, setFilteredCars] = useState([]);
  const [loading, setLoading] = useState(false);

  const isSearchData =
    pickupLocation && pickupDate && returnDate;

  // ==========================================
  // FALLBACK CARS
  // ==========================================

  const fallbackCars = [
    {
      _id: "fallback-1",
      brand: "Mercedes",
      model: "C-Class",
      image: assets.car_image1,
      year: 2024,
      category: "Luxury",
      seating_capacity: 5,
      fuel_type: "Petrol",
      transmission: "Automatic",
      pricePerDay: 5000,
      location: "Pune",
      isAvailable: true,
    },
    {
      _id: "fallback-2",
      brand: "BMW",
      model: "X5",
      image: assets.car_image2,
      year: 2024,
      category: "SUV",
      seating_capacity: 5,
      fuel_type: "Diesel",
      transmission: "Automatic",
      pricePerDay: 6000,
      location: "Pune",
      isAvailable: true,
    },
    {
      _id: "fallback-3",
      brand: "Audi",
      model: "A6",
      image: assets.car_image3,
      year: 2024,
      category: "Luxury",
      seating_capacity: 5,
      fuel_type: "Petrol",
      transmission: "Automatic",
      pricePerDay: 5500,
      location: "Mumbai",
      isAvailable: true,
    },
    {
      _id: "fallback-4",
      brand: "Toyota",
      model: "Fortuner",
      image: assets.car_image4,
      year: 2024,
      category: "SUV",
      seating_capacity: 7,
      fuel_type: "Diesel",
      transmission: "Automatic",
      pricePerDay: 4500,
      location: "Pune",
      isAvailable: true,
    },
    {
      _id: "fallback-5",
      brand: "Range Rover",
      model: "Velar",
      image: assets.car_image5,
      year: 2024,
      category: "Luxury SUV",
      seating_capacity: 5,
      fuel_type: "Diesel",
      transmission: "Automatic",
      pricePerDay: 8000,
      location: "Mumbai",
      isAvailable: true,
    },
    {
      _id: "fallback-6",
      brand: "Hyundai",
      model: "Creta",
      image: assets.car_image6,
      year: 2024,
      category: "SUV",
      seating_capacity: 5,
      fuel_type: "Petrol",
      transmission: "Manual",
      pricePerDay: 2500,
      location: "Pune",
      isAvailable: true,
    },
  ];

  // ==========================================
  // SEARCH / FILTER
  // ==========================================

  const applyFilter = () => {
    if (!cars || cars.length === 0) {
      setFilteredCars([]);
      return;
    }

    if (input.trim() === "") {
      setFilteredCars(cars);
      return;
    }

    const searchValue = input.toLowerCase().trim();

    const filtered = cars.filter(
      (car) =>
        car.brand?.toLowerCase().includes(searchValue) ||
        car.model?.toLowerCase().includes(searchValue) ||
        car.category?.toLowerCase().includes(searchValue) ||
        car.transmission
          ?.toLowerCase()
          .includes(searchValue)
    );

    setFilteredCars(filtered);
  };

  // ==========================================
  // CHECK CAR AVAILABILITY
  // ==========================================

  const searchCarAvailability = async () => {
    try {
      setLoading(true);

      const { data } = await axios.post(
        "/api/bookings/check-availability",
        {
          location: pickupLocation,
          pickupDate,
          returnDate,
        }
      );

      console.log("Availability response:", data);

      if (data.success) {
        setFilteredCars(data.availableCars || []);

        if (!data.availableCars?.length) {
          toast("No cars available");
        }
      } else {
        toast.error(
          data.message ||
            "Failed to fetch availability"
        );
      }
    } catch (error) {
      console.error(
        "Availability error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // AVAILABILITY SEARCH
  // ==========================================

  useEffect(() => {
    if (
      pickupLocation &&
      pickupDate &&
      returnDate
    ) {
      searchCarAvailability();
    }
  }, [
    pickupLocation,
    pickupDate,
    returnDate,
  ]);

  // ==========================================
  // NORMAL FILTER
  // ==========================================

  useEffect(() => {
    if (!isSearchData) {
      applyFilter();
    }
  }, [input, cars]);

  // ==========================================
  // INITIAL CARS
  // ==========================================

  useEffect(() => {
    if (
      !isSearchData &&
      cars?.length > 0
    ) {
      setFilteredCars(cars);
    }
  }, [cars, isSearchData]);

  // ==========================================
  // DISPLAY CARS
  // ==========================================

  const displayCars =
    filteredCars.length > 0
      ? filteredCars
      : fallbackCars;

  return (
    <div className="py-20">

      {/* ================= HEADER ================= */}

      <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 xl:px-32">

        <Title
          title="Available Cars"
          subTitle="Browse our selection of premium vehicles and find the perfect car for your journey."
        />

        {/* Search */}

        <div className="flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow">

          <img
            src={assets.search_icon}
            alt="Search"
            className="w-4.5 h-4.5 mr-2"
          />

          <input
            type="text"
            value={input}
            onChange={(e) =>
              setInput(e.target.value)
            }
            placeholder="Search by make, model, category"
            className="w-full h-full outline-none text-gray-500"
          />

          <img
            src={assets.filter_icon}
            alt="Filter"
            className="w-4.5 h-4.5 ml-2"
          />

        </div>
      </div>

      {/* ================= CARS ================= */}

      <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-10">

        <p className="text-gray-500 xl:px-20 max-w-7xl mx-auto">
          {loading
            ? "Searching cars..."
            : `Showing ${displayCars.length} Cars`}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto">

          {loading ? (
            <p className="text-center col-span-full text-gray-400">
              Loading cars...
            </p>
          ) : (
            displayCars.map((car) => (
              <CarCard
                key={car._id}
                car={car}
              />
            ))
          )}

        </div>
      </div>
    </div>
  );
};

export default Cars;