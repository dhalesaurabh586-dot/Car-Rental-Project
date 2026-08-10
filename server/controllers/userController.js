import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Car from "../models/Car.js";

// Generate JWT
const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

// ==========================================
// Register
// ==========================================
export const registerUser = async (req, res) => {
  try {
    let {
      name,
      email,
      password,
    } = req.body;

    email = email?.toLowerCase().trim();

    if (
      !name ||
      !email ||
      !password ||
      password.length < 8
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please fill all fields correctly. Password must be at least 8 characters.",
      });
    }

    const userExists =
      await User.findOne({ email });

    if (userExists) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = generateToken(
      user._id.toString()
    );

    res.status(201).json({
      success: true,
      token,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Login
// ==========================================
export const loginUser = async (req, res) => {
  try {
    let {
      email,
      password,
    } = req.body;

    email = email?.toLowerCase().trim();

    const user =
      await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const token = generateToken(
      user._id.toString()
    );

    res.status(200).json({
      success: true,
      token,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Get User Data
// ==========================================
export const getUserData = async (
  req,
  res
) => {
  try {
    res.json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// Get Available Cars
// ==========================================
export const getCars = async (req, res) => {
  try {
    const cars = await Car.find({
      isAvailable: true,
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