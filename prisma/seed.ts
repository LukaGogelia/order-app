// prisma/seed.cjs
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const personalNumber = "12345678901";
  const passwordHash = await bcrypt.hash("AdminPassword123", 12);

  await prisma.user.upsert({
    where: { personalNumber },
    update: {},
    create: {
      personalNumber,
      passwordHash,
      role: "ADMIN",
    },
  });

  console.log("Admin user seeded");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
