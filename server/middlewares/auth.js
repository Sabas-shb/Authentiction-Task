const jwt = require("jsonwebtoken");
const User = require("../models/User");

const auth = async(req, res, next) => {

  try{
  const authHeader = req.headers.authorization;

  // Check header exists
  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  // Format: "Bearer token"
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : authHeader;

  
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // decoded = payload used when creating token
     // fetch user
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    // ensure same token
    if (user.token !== token) {
      return res.status(401).json({ message: "Invalid session" });
    }

    req.user = decoded; // attach user info to req
    next(); 

  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token", error: err.message });
  }
};

module.exports = auth;

