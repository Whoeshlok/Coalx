const express = require("express");
const { readDB, writeDB, makeId } = require("../data/store");
const { requireAuth, allowRoles } = require("../middleware/auth");
const { recordAudit } = require("../middleware/audit");

const router = express.Router();
router.get("/", requireAuth, (req, res) => {
  const db = readDB();
  const { subsidiary } = req.query;

  const mines = subsidiary
    ? db.mines.filter((m) => m.subsidiary === subsidiary)
    : db.mines;

  res.json({ mines });
});
router.post("/", requireAuth, allowRoles("corporate_admin"), (req, res) => {
  const { name, subsidiary, state, type, latitude, longitude } = req.body;
  if (!name || !subsidiary || !state) {
    return res.status(400).json({ error: "name, subsidiary, and state are required" });
  }

  const db = readDB();
  const newMine = {
    id: makeId("m"),
    name,
    subsidiary,
    state,
    type: type || "Opencast",
    status: "Active",
    latitude: latitude ?? null,
    longitude: longitude ?? null
  };

  db.mines.push(newMine);
  recordAudit(db, req.user, "CREATE_MINE", "mine", newMine.id, `Added mine ${name} (${subsidiary})`);
  writeDB(db);

  res.status(201).json({ mine: newMine });
});

module.exports = router;
