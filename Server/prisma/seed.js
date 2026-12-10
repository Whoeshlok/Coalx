const { PrismaClient } = require("@prisma/client") ;
const bcrypt = require("bcryptjs")
const prisma = new PrismaClient()

async function main() {
    await prisma.mine.upsert({
        where : {id : "m1"},
        update : {} ,
        create : {
            id: "m1", name: "Jharia Block II", subsidiary: "BCCL",
      state: "Jharkhand", type: "Opencast", status: "Active",
      latitude: 23.7405, longitude: 86.4146,
    },
        
    }) ;

    await prisma.user.upsert({
        where: { id: "u1" },
    update: {},
    create: {
      id: "u1", name: "Rajesh Verma", email: "field@coalx.in",
      password: await bcrypt.hash("password123", 10),
      role: "field_officer", subsidiary: "BCCL", mineId: "m1",
    },
    })
    await prisma.complianceItem.upsert({
        where: { id: "c1" },
    update: {},
    create: {
      id: "c1", mineId: "m1",
      title: "DGMS Monthly Safety Audit Return", authority: "DGMS",
      dueDate: new Date("2026-12-03"), status: "Pending Approval",
      approvedBy: null,
      createdAt: new Date("2026-11-25T10:00:00.000Z"),
    },
    })
    await prisma.auditLog.upsert({
    where: { id: "a1" },
    update: {},
    create: {
      id: "a1", actorEmail: "system@coalx.in", actorRole: "system",
      action: "SEED_DATABASE", entityType: "system", entityId: "init",
      details: "Initial CoalX governance records created",
      timestamp: new Date("2026-12-01T00:00:00.000Z"),
    },
  });
  console.log("Seed done") ;
}
main()
 .catch((e) => {console.error(e) ; process.exit(1) ;})
 .finally(() => prisma.$disconnect());