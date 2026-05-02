import jwt from "jsonwebtoken";
import User from "../models/User.js";

const genToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });


 
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const { password: _pw, ...userData } = user.toObject();

    res.json({
      success: true,
      token: genToken(user._id),
      user: userData
    });

  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};


 
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "User already exists"
      });
    }

    const user = await User.create({ name, email, password });

    const { password: _pw, ...userData } = user.toObject();

    res.status(201).json({
      success: true,
      token: genToken(user._id),
      user: userData
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


 
export const verify = (req, res) => {
  res.json({ success: true, user: req.user });
};

export const resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;

     
    if (!email || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Email and new password are required"
      });
    }

    
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

     
    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: "Password reset successful"
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};