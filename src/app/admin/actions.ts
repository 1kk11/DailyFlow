"use server"

import { prisma } from "@/lib/db"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

export async function approveUser(userId: string) {
  const session = await auth()
  
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("Unauthorized")
  }

  await prisma.user.update({
    where: { id: userId },
    data: { isApproved: true },
  })

  revalidatePath("/admin")
}

export async function rejectUser(userId: string) {
  const session = await auth()
  
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("Unauthorized")
  }

  // We could delete them or just leave them unapproved. Deleting is cleaner if rejected.
  await prisma.user.delete({
    where: { id: userId },
  })

  revalidatePath("/admin")
}
