import { getEntries, getAdminTimer } from "./actions"
import { DashboardClient } from "@/components/dashboard-client"
import { auth } from "@/auth"

export default async function Home() {
  const entries = await getEntries()
  const session = await auth()
  const isAdmin = session?.user?.role === "ADMIN"
  let timerState = null;
  
  if (isAdmin) {
    timerState = await getAdminTimer();
  }

  return <DashboardClient entries={entries} isAdmin={isAdmin} timerState={timerState} />
}
