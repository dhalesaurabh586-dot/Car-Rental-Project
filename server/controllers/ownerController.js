import imagekit from "../configs/imageKit.js";
import User from "../models/User.js";
import fs from "fs";
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";

// ==========================================
// Change User Role To Owner
// ==========================================
export const changeRoleToOwner = async (req, res) => {
  try {
    const { _id } = req.user;

    await User.findByIdAndUpdate(_id, {
      role: "owner",
    });

    res.json({
      success: true,
      message: "Now you can list cars for sale",
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Add Car
// ==========================================
export const addCar = async (req, res) => {
  try {
    const { _id } = req.user;

    // Check image
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Car image is required",
      });
    }

    // Get car data
    let car;

    if (req.body.carData) {
      car = JSON.parse(req.body.carData);
    } else {
      car = req.body;
    }

    console.log("CAR DATA:", car);
    console.log("IMAGE FILE:", req.file);

    // Read image
    const fileBuffer = fs.readFileSync(req.file.path);

    // Upload image to ImageKit
    const response = await imagekit.upload({
      file: fileBuffer,
      fileName: req.file.originalname,
      folder: "/cars",
    });

    console.log("IMAGEKIT RESPONSE:", response);

    // Create optimized ImageKit URL
    const optimizedImageUrl = imagekit.url({
      path: response.filePath,
      transformation: [
        {
          width: "1280",
        },
        {
          quality: "auto",
        },
        {
          format: "webp",
        },
      ],
    });

    console.log("IMAGE URL:", optimizedImageUrl);

    // Save car in MongoDB
    const newCar = await Car.create({
      ...car,
      owner: _id,
      image: optimizedImageUrl,
    });

    // Delete temporary local file
    try {
      fs.unlinkSync(req.file.path);
    } catch (error) {
      console.log("Temporary file delete error:", error.message);
    }

    res.status(201).json({
      success: true,
      message: "Car Added Successfully",
      car: newCar,
    });
  } catch (error) {
    console.log("ADD CAR ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Get Owner Cars
// ==========================================
export const getOwnerCars = async (req, res) => {
  try {
    const { _id } = req.user;

    const cars = await Car.find({
      owner: _id,
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      cars,
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Toggle Car Availability
// ==========================================
export const toggleCarAvailability = async (req, res) => {
  try {
    const { _id } = req.user;
    const { carId } = req.body;

    const car = await Car.findById(carId);

    if (!car) {
      return res.json({
        success: false,
        message: "Car not found",
      });
    }

    // Check ownership
    if (car.owner.toString() !== _id.toString()) {
      return res.json({
        success: false,
        message: "Unauthorized",
      });
    }

    car.isAvailable = !car.isAvailable;

    await car.save();

    res.json({
      success: true,
      message: "Availability Toggled",
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Delete / Remove Car
// ==========================================
export const deleteCar = async (req, res) => {
  try {
    const { _id } = req.user;
    const { carId } = req.body;

    const car = await Car.findById(carId);

    if (!car) {
      return res.json({
        success: false,
        message: "Car not found",
      });
    }

    if (car.owner.toString() !== _id.toString()) {
      return res.json({
        success: false,
        message: "Unauthorized",
      });
    }

    car.owner = null;
    car.isAvailable = false;

    await car.save();

    res.json({
      success: true,
      message: "Car Removed",
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Dashboard Data
// ==========================================
export const getDashboardData = async (req, res) => {
  try {
    const { _id, role } = req.user;

    if (role !== "owner") {
      return res.json({
        success: false,
        message: "Unauthorized",
      });
    }

    const cars = await Car.find({
      owner: _id,
    });

    const bookings = await Booking.find({
      owner: _id,
    })
      .populate("car")
      .populate("user")
      .sort({ createdAt: -1 });

    const pendingBookings = await Booking.find({
      owner: _id,
      status: "pending",
    });

    const completedBookings = await Booking.find({
      owner: _id,
      status: "confirmed",
    });

    const monthlyRevenue = bookings
      .filter((booking) => booking.status === "confirmed")
      .reduce((acc, booking) => acc + booking.price, 0);

    const dashboardData = {
      totalCars: cars.length,
      totalBookings: bookings.length,
      pendingBookings: pendingBookings.length,
      completedBookings: completedBookings.length,
      recentBookings: bookings.slice(0, 3),
      monthlyRevenue,
    };

    res.json({
      success: true,
      dashboardData,
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Update User Image
// ==========================================
export const updateUserImage = async (req, res) => {
  try {
    const { _id } = req.user;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    const fileBuffer = fs.readFileSync(req.file.path);

    const response = await imagekit.upload({
      file: fileBuffer,
      fileName: req.file.originalname,
      folder: "/users",
    });

    const optimizedImageUrl = imagekit.url({
      path: response.filePath,
      transformation: [
        {
          width: "400",
        },
        {
          quality: "auto",
        },
        {
          format: "webp",
        },
      ],
    });

    await User.findByIdAndUpdate(_id, {
      image: optimizedImageUrl,
    });

    try {
      fs.unlinkSync(req.file.path);
    } catch (error) {
      console.log(error.message);
    }

    res.json({
      success: true,
      message: "Image Updated",
      image: optimizedImageUrl,
    });
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};