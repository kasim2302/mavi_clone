import jwt from 'jsonwebtoken';

// Middleware - checks if user is logged in by verifying JWT token
const authMiddleware = (req, res, next) => {
  // Get token from header (format: "Bearer <token>")
  const token = req.header('Authorization')?.replace('Bearer ', '');

  // If no token found, user is not logged in
  if (!token) {
    return res.status(401).json({ message: 'No token, please login' });
  }

  try {
    // Verify the token using our secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;  // attach user id to request
    next();  // continue to the next function (controller)
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

export default authMiddleware;
