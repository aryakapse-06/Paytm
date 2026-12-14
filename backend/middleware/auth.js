const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authorization token missing" });
  }

  const token = authHeader.slice("Bearer ".length);
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
    if (!/^[a-f0-9]{24}$/i.test(decoded.userId)) {
      return res.status(401).json({ message: "Invalid user ID" });
    }
    req.userId = decoded.userId;
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }

  next();
}

module.exports = authMiddleware;
