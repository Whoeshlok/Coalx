const express = require("express");
const { readDB } = require("../data/store"); // data file jidhar database k functions honge 
const { createToken, requireAuth } = require("../middleware/auth");

const router = express.Router(); // router ek mini application hai jisse readability aati hai or external api routes hoti hai easily !!
// dekho this is validation wala part 
router.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const db = readDB(); // yehbhi ek function hai jiske andar tumhe read query likhni hai 
  const user = db.users.find(
    (u) => u.email === email && u.password === password
  );
// constant checks for authentication
  if (!user) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  const token = createToken(user); // dekho yeh woh function jisse maine auth.js se export kiya tha !! yaha use kiya isse .
  // yeh response jayega router k post krne k baad if sab sahi hai !! 
  res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      subsidiary: user.subsidiary,
      mineId: user.mineId
    }
  });
});

router.get("/me", requireAuth, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
// baki koi doubt ho toh phele me then gpt <3 
