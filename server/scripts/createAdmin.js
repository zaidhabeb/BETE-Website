require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const connectDB = require("../config/db");
const Admin = require("../models/Admin");

const createAdmin = async () => {
  try {
    await connectDB();

    const existingAdmin = await Admin.findOne({
      email: "admin@bete.com",
    });

    if (existingAdmin) {
      console.log("Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash("123456", 10);

    const admin = await Admin.create({
      name: "BETE Admin",
      email: "admin@bete.com",
      password: hashedPassword,
    });

    console.log("Admin created successfully");
    console.log(admin);

    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

createAdmin();