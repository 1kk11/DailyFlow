import { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      role: string
      isApproved: boolean
    } & DefaultSession["user"]
  }

  interface User {
    role: string
    isApproved: boolean
  }
}
