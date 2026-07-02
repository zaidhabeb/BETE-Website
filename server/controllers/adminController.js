const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const loginAdmin = async (req, res) => {
  try {
    console.log("Login request:", req.body);
    console.log("JWT_SECRET:", process.env.JWT_SECRET ? "Loaded" : "Missing");

    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (!admin) {
      console.log("Admin not found");
      return res.status(401).json({ message: "Invalid email or password" });
    }

    console.log("Admin found:", admin.email);

    const match = await bcrypt.compare(password, admin.password);

    if (!match) {
      console.log("Password not match");
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
      },
    });
  } catch (err) {
    console.log("LOGIN ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

module.exports = { loginAdmin };