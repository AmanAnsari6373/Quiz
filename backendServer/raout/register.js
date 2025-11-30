const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const db = mongoose.connection.db;
    const collection = db.collection("quiz");

    // Check existing email
    const checkEmail = await collection.findOne({ email });

    if (checkEmail) {
      return res.status(400).send("User already exists");
    }

    // 🔐 HASHING + SALTING PASSWORD
    const salt = await bcrypt.genSalt(10);        // generate random salt
    const hashedPassword = await bcrypt.hash(password, salt); // hash password

    // Insert new user
    await collection.insertOne({
      name,
      email,
      password: hashedPassword,  // store hashed password
    });

    console.log("Data created successfully");

    return res.send("Data created successfully");
  } catch (error) {
    console.error(error);
    return res.status(500).send("Internal server error");
  }
};

module.exports = { register };
