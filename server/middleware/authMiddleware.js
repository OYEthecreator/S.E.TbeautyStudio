const jwt = require("jsonwebtoken");
const User = require("../models/User");

/**
 * Verifies the Bearer token sent in the Authorization header,
 * loads the matching user (minus password), and attaches it to
 * req.user so downstream routes can use it.
 */
async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : null;

    if (!token) {
      return res.status(401).json({
        message: "No authentication token provided",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return res.status(401).json({
        message: "User no longer exists",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired session. Please sign in again.",
    });
  }
}

module.exports = requireAuth;