import { prisma } from './src/lib/db.js';

async function main() {
  const email = "mailnani1627@gmail.com";
  
  console.log(`Looking for user with email: ${email}`);
  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    console.log("User not found!");
    return;
  }

  console.log("User found:", user);

  console.log("Updating user to ADMIN and isApproved=true...");
  const updatedUser = await prisma.user.update({
    where: { email },
    data: {
      role: "ADMIN",
      isApproved: true
    }
  });

  console.log("User successfully updated:", updatedUser);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
