const express = require("express");
const { readDB, writeDB, makeId } = require("../data/store"); // dekho readdb or writedb functions k through hum mines ko read annd write krenge !!
const { requireAuth, allowRoles } = require("../middleware/auth"); // auth k import kiya same function of auth
const { recordAudit } = require("../middleware/audit"); // audit me bhi likhenge !!

const router = express.Router();
// read mines 
router.get("/", requireAuth, (req, res) => {
  const db = readDB();
  const { subsidiary } = req.query;

  const mines = subsidiary
    ? db.mines.filter((m) => m.subsidiary === subsidiary)
    : db.mines;

  res.json({ mines });
});

// to post a new mine in database + audit for futher records !!
router.post("/", requireAuth, allowRoles("corporate_admin"), (req, res) => { // req frontend se aayegi usme json format me data hoga new mine ka !!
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
  recordAudit(db, req.user, "CREATE_MINE", "mine", newMine.id, `Added mine ${name} (${subsidiary})`); // records maitain krne honge !!
  writeDB(db);

  res.status(201).json({ mine: newMine });
});

module.exports = router;
// koi doubt ho toh ask me then go for gpt !!
