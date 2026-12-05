const crypto = require("crypto");

const SECRET = process.env.TOKEN_SECRET || "Secret_keyyy_kashish_se_lo";


function createToken(user) {
  const payload = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    subsidiary: user.subsidiary,
    mineId: user.mineId
  };

  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", SECRET)
    .update(encoded)
    .digest("base64url");

  return `${encoded}.${signature}`;
}


function verifyToken(token) {
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, signature] = parts;
  const expected = crypto
    .createHmac("sha256", SECRET)
    .update(encoded)
    .digest("base64url");

  if (signature !== expected) return null;

  return JSON.parse(Buffer.from(encoded, "base64url").toString("utf-8"));
}


function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing or invalid Authorization header" });
  }

  const token = header.slice(7);
  const user = verifyToken(token);
  if (!user) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }

  req.user = user;
  next();
}
function allowRoles(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        error: `Access denied. Allowed roles: ${roles.join(", ")}`
      });
    }
    next();
  };
}

module.exports = {
  createToken,
  requireAuth,
  allowRoles
};
