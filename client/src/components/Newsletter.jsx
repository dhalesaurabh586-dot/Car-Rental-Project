import React from "react";

const Newsletter = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div
      className="
        flex flex-col items-center justify-center text-center
        space-y-2
        max-md:px-4
        my-10 mb-40
        animate-[fadeInUp_0.8s_ease-out]
      "
    >
      {/* Heading */}
      <h1
        className="
          md:text-4xl text-2xl
          font-semibold
          animate-[fadeInUp_0.8s_ease-out]
        "
      >
        Never Miss a Deal!
      </h1>

      {/* Subtitle */}
      <p
        className="
          md:text-lg
          text-gray-500/70
          pb-8
          animate-[fadeInUp_1s_ease-out]
        "
      >
        Subscribe to get the latest offers, new arrivals, and exclusive
        discounts
      </p>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="
          flex items-center justify-between
          max-w-2xl
          w-full
          md:h-13
          h-12
          animate-[fadeInUp_1.2s_ease-out]
        "
      >
        {/* Input */}
        <input
          className="
            border border-gray-300
            rounded-md
            h-full
            border-r-0
            outline-none
            w-full
            rounded-r-none
            px-3
            text-gray-500

            transition-all
            duration-300

            focus:border-primary
            focus:ring-2
            focus:ring-primary/20
            focus:scale-[1.01]
          "
          type="email"
          placeholder="Enter your email id"
          required
        />

        {/* Subscribe Button */}
        <button
          type="submit"
          className="
            md:px-12
            px-8
            h-full
            text-white
            bg-primary
            hover:bg-primary-dull
            transition-all
            duration-300
            cursor-pointer
            rounded-md
            rounded-l-none

            hover:scale-105
            hover:shadow-lg

            active:scale-95
          "
        >
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default Newsletter;