import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { prisma } from "@/lib/db"

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async session({ session, user }) {
      if (user.email === process.env.ADMIN_EMAIL && (!user.isApproved || user.role !== "ADMIN")) {
        // Find user and make them admin if they aren't already
        await prisma.user.update({
          where: { id: user.id },
          data: { role: "ADMIN", isApproved: true },
        })
        session.user.role = "ADMIN"
        session.user.isApproved = true
      } else {
        session.user.role = user.role
        session.user.isApproved = user.isApproved
      }
      return session
    }
  }
})
