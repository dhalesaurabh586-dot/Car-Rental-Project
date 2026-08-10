import React, { useState } from "react";
import { assets, menuLinks } from "../assets/assets";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const {
    setShowLogin,
    user,
    logout,
    isOwner,
    axios,
    setIsOwner,
    fetchUser,
  } = useAppContext();

  const location = useLocation();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // ==========================================
  // Change User Role To Owner
  // ==========================================
  const changeRole = async () => {
    // User must login first
    if (!user) {
      setShowLogin(true);
      setOpen(false);
      return;
    }

    try {
      setLoading(true);

      const { data } = await axios.post(
        "/api/owner/change-role"
      );

      if (data.success) {
        setIsOwner(true);

        // Refresh user data
        if (fetchUser) {
          await fetchUser();
        }

        toast.success(data.message);

        setOpen(false);

        navigate("/owner");

        window.scrollTo(0, 0);
      } else {
        toast.error(data.message || "Failed to change role");
      }
    } catch (error) {
      console.error("Change role error:", error);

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
  // Owner Button
  // ==========================================
  const handleOwnerClick = () => {
    if (!user) {
      setShowLogin(true);
      setOpen(false);
      return;
    }

    if (isOwner) {
      navigate("/owner");
      setOpen(false);
      window.scrollTo(0, 0);
    } else {
      changeRole();
    }
  };

  // ==========================================
  // Login / Logout
  // ==========================================
  const handleAuthClick = () => {
    if (user) {
      logout();
    } else {
      setShowLogin(true);
    }

    setOpen(false);
  };

  return (
    <div
      className={`flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-borderColor relative ${
        location.pathname === "/"
          ? "bg-light"
          : "bg-white"
      }`}
    >
      {/* ================= LOGO ================= */}

      <Link
        to="/"
        onClick={() => setOpen(false)}
      >
        <img
          src={assets.logo}
          alt="logo"
          className="h-8"
        />
      </Link>

      {/* ================= MENU ================= */}

      <div
        className={`
          max-sm:fixed
          max-sm:h-screen
          max-sm:w-full
          max-sm:top-[72px]
          max-sm:border-t
          max-sm:border-borderColor
          max-sm:right-0

          flex
          flex-col
          sm:flex-row
          items-start
          sm:items-center
          gap-4
          sm:gap-8
          max-sm:p-6

          transition-transform
          duration-300

          z-50

          ${
            location.pathname === "/"
              ? "bg-light"
              : "bg-white"
          }

          ${
            open
              ? "max-sm:translate-x-0"
              : "max-sm:translate-x-full"
          }
        `}
      >
        {/* ================= LINKS ================= */}

        {menuLinks.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            onClick={() => {
              setOpen(false);
              window.scrollTo(0, 0);
            }}
            className="hover:text-primary transition-colors"
          >
            {link.name}
          </Link>
        ))}

        {/* ================= SEARCH ================= */}

        <div
          className="
            hidden
            lg:flex
            items-center
            text-sm
            gap-2
            border
            border-borderColor
            px-3
            rounded-full
            max-w-56
          "
        >
          <input
            type="text"
            className="
              py-1.5
              w-full
              bg-transparent
              outline-none
              placeholder-gray-500
            "
            placeholder="Search cars"
          />

          <img
            src={assets.search_icon}
            alt="search"
            className="w-4"
          />
        </div>

        {/* ================= BUTTONS ================= */}

        <div
          className="
            flex
            max-sm:flex-col
            items-start
            sm:items-center
            gap-6
          "
        >
          {/* List Cars / Dashboard */}

          <button
            onClick={handleOwnerClick}
            disabled={loading}
            className="
              cursor-pointer
              disabled:opacity-50
              disabled:cursor-not-allowed
            "
          >
            {loading
              ? "Loading..."
              : isOwner
              ? "Dashboard"
              : "List cars"}
          </button>

          {/* Login / Logout */}

          <button
            onClick={handleAuthClick}
            className="
              cursor-pointer
              px-8
              py-2
              bg-primary
              hover:bg-primary-dull
              transition-all
              text-white
              rounded-lg
            "
          >
            {user ? "Logout" : "Login"}
          </button>
        </div>
      </div>

      {/* ================= MOBILE MENU BUTTON ================= */}

      <button
        className="sm:hidden cursor-pointer"
        aria-label={
          open ? "Close menu" : "Open menu"
        }
        onClick={() => setOpen(!open)}
      >
        <img
          src={
            open
              ? assets.close_icon
              : assets.menu_icon
          }
          alt={open ? "close menu" : "menu"}
          className="w-6 h-6"
        />
      </button>
    </div>
  );
};

export default Navbar;