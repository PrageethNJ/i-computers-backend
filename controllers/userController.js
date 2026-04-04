import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Create a new user (register)
export async function createUser(req, res){
  try {
    // Validate request body (email, password, etc.)
    
    // Check if user already exists
    const user = await User.findOne({email : req.body.email});
    if(user != null){
      return res.status(400).json({message : "User already exists"});
    }

    // Hash password (bcrypt)
    const passwordHash = bcrypt.hashSync(req.body.password, 10);
    
    // Save user to database
    //const newUser = new User(req.body) we dont use this because user can give falce info like isadmin true
    const newUser = new User({
      email : req.body.email,
      firstName : req.body.firstName,
      lastName : req.body.lastName,
      password : passwordHash
    });
    await newUser.save();

    // Send success response
    return res.status(201).json({message : "User created successfully"});
    
  } catch (error) {
    return res.status(500).json({message : error.message});
  }
}

// User login (authentication)
export async function loginUser(req, res){
  try {

    const { email, password } = req.body;
    // Validate input (email + password)
    if(email == null || password == null){
      return res.status(400).json({message : "Email and Password are required"})
    }

    // Find user by email
    const user = await User.findOne({email});
    if(!user){
      return res.status(404).json({message : "User not found"});
    }
    
    // 3. Compare password (bcrypt.compare)
    const isPasswordValid = bcrypt.compareSync(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({message : "Invalid password"});
    }

    // 4. Generate JWT/token
    const secretKey = process.env.SECRET_KEY;
    const token = jwt.sign(
      {
        email : user.email,
        firstName : user.firstName,
        lastName : user.lastName,
        image : user.image,
        isAdmin : user.isAdmin,
        isBlocked :  user.isBlocked,
        isEmailVerified :  user.isEmailVerified
        }, secretKey // This secret key (digital signature) is only known by the developer
      )

    // 5. Send response with token
    return res.status(200).json({message : "Login successfully", token : token});

  } catch (error) {
    return res.status(500).json({message : error.message});    
  }
}