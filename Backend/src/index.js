const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors=require('cors')
dotenv.config();
const authRouter = require("./routes/authRoute.js");

const app = express();
app.use(express.json());
app.use(cors())
mongoose
  .connect(process.env.CONNECTION_STRING)
  .then(() => console.log("connected to database"));
const PORT = 7000;
app.get("/", (req, res) => {
  console.log(process.env.CONNECTION_STRING);
  res.send("hello world hiii");
});

app.use("/auth", authRouter);
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
