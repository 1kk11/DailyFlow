import { getEntries } from "../actions"
import CalendarClient from "./calendar-client"

export default async function CalendarPage() {
  const entries = await getEntries()
  return <CalendarClient entries={entries} />
}
