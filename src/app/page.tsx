import { getEntries } from "./actions"
import { DashboardClient } from "@/components/dashboard-client"

export default async function Home() {
  const entries = await getEntries()

  return <DashboardClient entries={entries} />
}
