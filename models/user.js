import mongoose from "mongoose";

// Create schema: schema = blueprint of your data (structure + validation rules)
const userSchema = new mongoose.Schema(
  {
      email : {
      type : String,
      required : true, // email is mandatory
      unique : true, // ensures only one account per email
    },

    firstName : {
      type : String,
      required : true
    },

    lastName : {
      type : String,
      required : true
    },
    
    password : {
      type : String,
      required : true
    },
    
    image : {
      type : String,
      required : true,
      default : "/default.profile.png" // default image if none provided
    },

    isAdmin : {
      type : Boolean,
      required : true,
      default : false
    },
    
    isBlocked :  {
      type : Boolean,
      required : true,
      default : false
    },

    isEmailVerified :  {
      type : Boolean,
      required : true,
      default : false
    }

  }
)

// Create model: model = interface to interact with the database
// "user" → collection name will be "users" in MongoDB
const User = mongoose.model("user", userSchema)

// Export model to use in controllers
export default User

// Schema is the blueprint for data structure and validation
// Model is the functional interface used to interact with the database based on that blueprint