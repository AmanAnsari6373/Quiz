const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/QuizDatabase')
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB error:", err));

module.exports = mongoose;