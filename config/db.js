import mongoose from "mongoose";
import dns from "node:dns"

// Function to connect to MongoDB. req, res are not needed here (this is not an Express route)
export default function connectDB() {
  dns.setServers(["1.1.1.1", "0.0.0.0"])
  // Override default DNS servers
  // Helps fix MongoDB Atlas connection issues (especially in some networks)
  // ⚠️ Not recommended for production — remove when deploying
  
  const mongoDBURI = process.env.MONGO_URI;
  mongoose.connect(mongoDBURI).then( //promise
    ()=>{
      console.log("Connected to MongoDB successfully");
    }
  )
}

