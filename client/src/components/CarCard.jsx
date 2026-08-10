import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const CarCard = ({ car }) => {
  const navigate = useNavigate();

  const currency = import.meta.env.VITE_CURRENCY || "₹";

  const handleClick = () => {
    navigate(`/car-details/${car._id}`);
    window.scrollTo(0, 0);
  };

  return (
    <motion.div
      onClick={handleClick}
      whileHover={{
        y: -10,
        scale: 1.02,
      }}
      whileTap={{
        scale: 0.98,
      }}
      transition={{
        type: "spring",
        stiffness: 250,
        damping: 20,
      }}
      className="
        group
        rounded-xl
        overflow-hidden
        shadow-lg
        cursor-pointer
        bg-white
        border
        border-gray-100
      "
    >

      {/* IMAGE */}
      <div className="relative h-48 overflow-hidden">

        <motion.img
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          className="
            w-full
            h-full
            object-cover
          "
          whileHover={{
            scale: 1.12,
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
        />

        {/* IMAGE OVERLAY */}
        <motion.div
          className="
            absolute
            inset-0
            bg-black/0
            group-hover:bg-black/10
            transition-all
            duration-500
          "
        />

        {/* AVAILABLE BADGE */}
        {car.isAvaliable && (
          <motion.p
            initial={{
              opacity: 0,
              x: -20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.5,
            }}
            className="
              absolute
              top-4
              left-4
              bg-primary/90
              text-white
              text-xs
              px-2.5
              py-1
              rounded-full
            "
          >
            Available Now
          </motion.p>
        )}

        {/* PRICE */}
        <motion.div
          className="
            absolute
            bottom-4
            right-4
            bg-black/80
            backdrop-blur-sm
            text-white
            px-3
            py-2
            rounded-lg
          "
          whileHover={{
            scale: 1.08,
          }}
        >
          <span className="font-semibold">
            {currency}
            {car.pricePerDay}
          </span>

          <span className="text-sm text-white/80">
            {" "}
            / day
          </span>
        </motion.div>

      </div>

      {/* CONTENT */}
      <div className="p-4 sm:p-5">

        {/* NAME */}
        <motion.div
          className="flex justify-between items-start mb-2"
          whileHover={{
            x: 3,
          }}
          transition={{
            duration: 0.2,
          }}
        >
          <div>
            <h3 className="text-lg font-medium">
              {car.brand} {car.model}
            </h3>

            <p className="text-gray-500 text-sm">
              {car.category} • {car.year}
            </p>
          </div>
        </motion.div>

        {/* SPECS */}
        <div className="mt-4 grid grid-cols-2 gap-y-3">

          {/* SEATS */}
          <div className="flex items-center text-sm text-gray-500">

            <motion.img
              src={assets.users_icon}
              alt="Seats"
              className="h-4 mr-2"
              whileHover={{
                rotate: 10,
                scale: 1.2,
              }}
            />

            <span>
              {car.seating_capacity} Seats
            </span>
          </div>

          {/* FUEL */}
          <div className="flex items-center text-sm text-gray-500">

            <motion.img
              src={assets.fuel_icon}
              alt="Fuel"
              className="h-4 mr-2"
              whileHover={{
                rotate: 10,
                scale: 1.2,
              }}
            />

            <span>
              {car.fuel_type}
            </span>
          </div>

          {/* TRANSMISSION */}
          <div className="flex items-center text-sm text-gray-500">

            <motion.img
              src={assets.car_icon}
              alt="Transmission"
              className="h-4 mr-2"
              whileHover={{
                rotate: 10,
                scale: 1.2,
              }}
            />

            <span>
              {car.transmission}
            </span>
          </div>

          {/* LOCATION */}
          <div className="flex items-center text-sm text-gray-500">

            <motion.img
              src={assets.location_icon}
              alt="Location"
              className="h-4 mr-2"
              whileHover={{
                rotate: 10,
                scale: 1.2,
              }}
            />

            <span>
              {car.location}
            </span>
          </div>

        </div>

      </div>

    </motion.div>
  );
};

export default CarCard;