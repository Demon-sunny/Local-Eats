import jwt from "jsonwebtoken";

// This MUST match the same secret you used in login/signup
const JWT_SECRET = "YOUR_SECRET_KEY";

// This function runs BEFORE a protected route
export function verifyToken(req, res, next) {
  // 1. Read header → Authorization: Bearer token12345
  const authHeader = req.headers.authorization;

  // If no header → unauthorized
  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  // 2. Take only the token part (after “Bearer “)
  const token = authHeader.split(" ")[1];

  try {
    // 3. Verify the token
    const decoded = jwt.verify(token, JWT_SECRET);

    // 4. Save user info in req (so routes can read it)
    req.user = decoded;

    // 5. Continue to the protected route
    next();
  } catch (err) {
    res.status(403).json({ message: "Invalid token" });
  }
}
