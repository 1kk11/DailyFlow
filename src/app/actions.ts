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

export async function getAdminTimer() {
  const session = await auth()
  if (!session?.user?.id || session.user.role !== "ADMIN") return null;

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) return null;

  let remaining = user.timerRemaining;
  if (user.timerIsRunning && user.timerLastStarted) {
    const elapsed = Math.floor((new Date().getTime() - user.timerLastStarted.getTime()) / 1000);
    remaining = Math.max(0, remaining - elapsed);
  }

  return {
    remaining,
    isRunning: user.timerIsRunning,
    lastStarted: user.timerLastStarted
  }
}

export async function updateAdminTimer(action: 'start' | 'pause' | 'reset', currentRemaining?: number) {
  const session = await auth()
  if (!session?.user?.id || session.user.role !== "ADMIN") throw new Error("Unauthorized");

  const now = new Date();

  if (action === 'start') {
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        timerIsRunning: true,
        timerLastStarted: now,
        ...(currentRemaining !== undefined ? { timerRemaining: currentRemaining } : {})
      }
    });
  } else if (action === 'pause') {
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        timerIsRunning: false,
        timerRemaining: currentRemaining ?? 36000000,
        timerLastStarted: null
      }
    });
  } else if (action === 'reset') {
    await prisma.user.update({
      where: { id: session.user.id },
      data: {
        timerIsRunning: false,
        timerRemaining: 36000000,
        timerLastStarted: null
      }
    });
  }
}
