import express from "express"
import getHelloPage from "./hello.js";
import connectDB from "./config/db.js";

// Create app
const app = express(); // This creates the main Express app which handles routes, requests, and responses. (main server object)
const PORT = 3000; // Define the port where the server will run

// Routes
app.use("/hello", getHelloPage) // Any request to /hello will be handled by getHelloPage

// Connect to DB
connectDB(); 

// Start the server and listen on the defined port
app.listen(PORT, () => {
  console.log("Server started successfully");
  console.log(`Server running at http://localhost:${PORT}`);
});