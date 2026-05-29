import bcrypt from "bcrypt";
import { PrismaClient, UserRole } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "admin@auction.local";
  const passHash = await bcrypt.hash("Admin123!", 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: passHash,
      role: UserRole.ADMIN,
      name: "Admin"
    }
  });

  const now = new Date();
  const ends1 = new Date(now.getTime() + 60 * 60 * 1000); // +1h
  const ends2 = new Date(now.getTime() + 2 * 60 * 60 * 1000); // +2h

  await prisma.auction.createMany({
    data: [
      {
        title: "MacBook Pro 14” (demo lot)",
        description: "Demo auction lot for testing real-time bids",
        startPrice: 50000,
        minStep: 500,
        currentPrice: 50000,
        endsAt: ends1,
        ownerId: admin.id
      },
      {
        title: "PlayStation 5 (demo lot)",
        description: "Demo auction lot",
        startPrice: 15000,
        minStep: 200,
        currentPrice: 15000,
        endsAt: ends2,
        ownerId: admin.id
      }
    ],
    skipDuplicates: true
  });

  console.log("Seed done. Admin:", adminEmail, "Pass: Admin123!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => prisma.$disconnect());