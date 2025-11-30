const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors");
const {Login} = require('./raout/Login');
const { fetchMcqQuestions } = require('./raout/fetchQuestions');
const {register} = require('./raout/register');
require('dotenv').config();
const app = express();
// Enable CORS for all origins
app.use(cors());
const port = 5000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Import DB connection file
require("./db");

app.get("/", (req, res) => {
  res.send({ name: "Affan", age: 25 });
});





app.post("/register",register);


 app.post("/Login",Login)
app.post("/result", async(req,res)=>{

const db =mongoose.connection.db
const collection = await db.collection("result")
collection.insertOne(req.body)

res.status(200).send("result saved successfully")

})




app.get("/getresult", async (req,res)=>{

const db =  mongoose.connection.db
const collection =  db.collection("result")
const allResult = await collection.find().toArray()
// console.log(allResult)

res.status(200).send(allResult)

})

// app.get("/questions", async (req, res) => {
//   const questions = await fetchMcqQuestions();
//   res.send(questions);
// });

// Start server
app.listen(port, () => {
  console.log(`server is running at port ${port}`);
});
