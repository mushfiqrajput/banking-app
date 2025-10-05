// authware.js
const jwt = require("jsonwebtoken");
const JWT_SECRET = require("../config");  // same as signup/signin

const authware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "Not authorized" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET); // use same secret
    req.userId = decoded.id; 
    next();
  } catch (error) {
    return res.status(401).json({ msg: "Token invalid" });
  }
};

module.exports = authware;
