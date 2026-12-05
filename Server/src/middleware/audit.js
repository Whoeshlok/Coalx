const { makeId } = require("../data/store");

function recordAudit(db, user, action, entityType, entityId, details) {
  db.auditLogs.push({
    id: makeId("audit"),
    actorEmail: user ? user.email : "anonymous",
    actorRole: user ? user.role : "unknown",
    action,
    entityType,
    entityId,
    details,
    timestamp: new Date().toISOString()
  });
}

module.exports = { recordAudit };
