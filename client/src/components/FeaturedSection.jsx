import React from "react";
import Title from "./Title";
import { assets } from "../assets/assets";
import CarCard from "./CarCard";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { motion } from "framer-motion";

const FeaturedSection = () => {
  const navigate = useNavigate();
  const { cars } = useAppContext();

  const fallbackCars = [
    {
      _id: "featured-1",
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
      isAvaliable: true,
      description:
        "Luxury Mercedes C-Class with comfortable interiors and smooth performance.",
    },

    {
      _id: "featured-2",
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
      isAvaliable: true,
      description:
        "Premium BMW X5 SUV with powerful performance and modern features.",
    },

    {
      _id: "featured-3",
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
      isAvaliable: true,
      description:
        "Audi A6 offering premium comfort and advanced technology.",
    },

    {
      _id: "featured-4",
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
      isAvaliable: true,
      description:
        "Toyota Fortuner is a powerful and spacious SUV.",
    },

    {
      _id: "featured-5",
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
      isAvaliable: true,
      description:
        "Range Rover Velar combines luxury, comfort and performance.",
    },

    {
      _id: "featured-6",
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
      isAvaliable: true,
      description:
        "Hyundai Creta is a comfortable and reliable SUV.",
    },
  ];

  const displayCars =
    cars && cars.length > 0
      ? cars.slice(0, 6)
      : fallbackCars;

  return (
    <section className="flex flex-col items-center py-24 px-6 md:px-16 lg:px-24 xl:px-32">

      {/* TITLE ANIMATION */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <Title
          title="Featured Vehicles"
          subTitle="Explore our selection of premium vehicles available for your next adventure."
        />
      </motion.div>

      {/* CARS GRID */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 w-full"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
      >
        {displayCars.map((car) => (
          <motion.div
            key={car._id}
            variants={{
              hidden: {
                opacity: 0,
                y: 60,
                scale: 0.95,
              },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: {
                  duration: 0.6,
                  ease: "easeOut",
                },
              },
            }}
          >
            <CarCard car={car} />
          </motion.div>
        ))}
      </motion.div>

      {/* BUTTON ANIMATION */}
      <motion.button
        onClick={() => {
          navigate("/cars");
          window.scrollTo(0, 0);
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{
          scale: 1.05,
        }}
        whileTap={{
          scale: 0.95,
        }}
        transition={{ duration: 0.5 }}
        className="
          flex
          items-center
          justify-center
          gap-2
          px-6
          py-2
          border
          border-borderColor
          hover:bg-gray-50
          rounded-md
          mt-12
          cursor-pointer
        "
      >
        Explore all cars

        <motion.img
          src={assets.arrow_icon}
          alt="arrow"
          className="w-4"
          animate={{
            x: [0, 5, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.button>

    </section>
  );
};

export default FeaturedSection;