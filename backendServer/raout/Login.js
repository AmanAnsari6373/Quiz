const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const db = mongoose.connection.db;
    const collection = db.collection("quiz");

    // Find user by email only
    const user = await collection.findOne({ email });

    if (!user) {
      return res.status(400).send("User is not registered");
    }

    // 🔐 Compare entered password with hashed password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).send("Incorrect password");
    }

    // Login success
    return res.status(200).send(user);

  } catch (error) {
    console.error(error);
    return res.status(500).send("Internal server error");
  }
};

module.exports = { Login };
