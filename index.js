// Import modules
import express from "express";
import getHelloPage from "./hello.js";
import connectDB from "./config/db.js";
import productRouter from "./routers/productRouter.js";

// Create app
const app = express(); // This creates the main Express app which handles routes, requests, and responses. (main server object)
const PORT = 3000; // Define the port where the server will run

// Middleware
app.use(express.json()); // Converts JSON body → JavaScript object and attaches it to req.body

// Routes
app.use("/hello", getHelloPage); // Any request to /hello will be handled by getHelloPage
app.use("/products", productRouter); // Mounts the productRouter on "/products", All routes inside productRouter will be prefixed with "/products"

// Connect to DB
connectDB(); 

// Start the server
app.listen(PORT, () => {
  console.log("Server started successfully");
  console.log(`Server running at http://localhost:${PORT}`);
});