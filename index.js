console.log("welcome\n");
const express = require("express");
const dotenv = require("dotenv").config();
const port = process.env.PORT || 5000;
const connectDb = require("./config/dbConnection");
const contactRoutes = require("./routes/contactRoute");
const errorHandler = require("./middleware/errorHandler");
const userRoutes = require("./routes/userRoutes");
const validToken = require("./middleware/validateTokenHandler");

const app = express();

connectDb(); // MongoDB connection

app.use(express.json()); // to parse JSON body

app.use("/api/contacts", contactRoutes); // route prefix
app.use("/api/user", userRoutes); 
app.use(errorHandler); // custom error middleware


app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
