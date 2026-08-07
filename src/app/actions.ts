"use server"

import { prisma } from "@/lib/db"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

export async function getEntries() {
  const session = await auth()
  if (!session?.user?.id) {
    return []
  }

  return await prisma.entry.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" }
  })
}

export async function addEntry(category: string, type: string, content: string) {
  const session = await auth()
  if (!session?.user?.id) {
    throw new Error("Unauthorized")
  }

  await prisma.entry.create({
    data: {
      category,
      type,
      content,
      userId: session.user.id,
    }
  })

  revalidatePath("/")
}

export async function deleteEntry(id: string) {
  const session = await auth()
  if (!session?.user?.id) {
    throw new Error("Unauthorized")
  }

  const entry = await prisma.entry.findUnique({ where: { id } })
  if (entry?.userId !== session.user.id) {
    throw new Error("Unauthorized")
  }

  await prisma.entry.delete({ where: { id } })
  revalidatePath("/")
}

export async function toggleEntryCompletion(id: string, isCompleted: boolean) {
  const session = await auth()
  if (!session?.user?.id) throw new Error("Unauthorized")

  const entry = await prisma.entry.findUnique({ where: { id } })
  if (entry?.userId !== session.user.id) throw new Error("Unauthorized")

  await prisma.entry.update({
    where: { id },
    data: { isCompleted }
  })
  revalidatePath("/")
}
