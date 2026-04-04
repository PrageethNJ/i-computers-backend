import jwt from "jsonwebtoken";

export default function authenticate(req, res, next) {
  // Get Authorization header (Bearer token)
  const header = req.header("Authorization");

  if(!header){
    // If no token provided → allow request (optional authentication)
    return next();
  }else{
    // Extract token by removing "Bearer " prefix
    const token = header.replace("Bearer ", "");
    //console.log(token)
    // Verify token using secret key
    jwt.verify(token, process.env.SECRET_KEY,
      (err, decoded)=>{
        if(decoded == null){
          return res.status(401).json({message : "Invalid token"});
        }else{
          req.user = decoded; // Attach decoded user data to request object, This allows access to user info in protected routes user in to requet
          console.log(req.user);
          return next();
        }
      }
    )
  }

   
}

// View token details at jwt.io