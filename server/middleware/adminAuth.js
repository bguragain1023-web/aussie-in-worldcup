import { verifyJWT } from "../utils/jwt.js";

export const adminAuth = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  const decoded = token ? verifyJWT(token) : null;
  if (!decoded) {
    return res.status(401).json({
      message: "Unauthorized - please login again",
    });
  }

  req.user = decoded;
  req.role = decoded.role; // routes/admin.js already checks req.role
  next();
};

export const requireAdmin = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({
      message: "Demo user cannot perform this operation, login as admin",
    });
  }
  next();
};
