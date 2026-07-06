import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Car from "../models/Car.js";

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: "7d" } // ✅ expiry added
  );
};

// Register User
export const registerUser = async (req, res) => {
  try {
    let { name, email, password } = req.body;

    // Normalize email
    email = email?.toLowerCase();

    // Validation
    if (!name || !email || !password || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields correctly (min 8 char password)"
      });
    }

    // Check existing user
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(409).json({
        success: false,
        message: "User already exists"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    // Token
    const token = generateToken(user._id.toString());

    return res.status(201).json({
      success: true,
      token
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Login User
export const loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;

    email = email?.toLowerCase();

    // Check user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    // Token
    const token = generateToken(user._id.toString());

    return res.status(200).json({
      success: true,
      token
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

   // Get User data using token (JWT)
   export const getUserData = async (req, res) => {
  try {
    res.json({
      success: true,
      user: req.user // ✅ now this works
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get All Cars for the Frontend
export const getCars = async (req, res) => {
   try {
     const cars = await Car.find({isAvaliable: true})
     res.json({success: true, cars})
   } catch (error) {
     console.log(error.message);
     res.json({success: false, message: error.message})
   }
}