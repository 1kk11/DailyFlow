import { auth, signIn, signOut } from "@/auth"
import { Button } from "./ui/button"

export async function AuthButton() {
  const session = await auth()

  if (session?.user) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground hidden md:inline-block">
          {session.user.name}
        </span>
        <form
          action={async () => {
            "use server"
            await signOut()
          }}
        >
          <Button variant="outline" size="sm" type="submit">
            Log out
          </Button>
        </form>
      </div>
    )
  }

  return (
    <form
      action={async () => {
        "use server"
        await signIn("google")
      }}
    >
      <Button variant="default" size="sm" type="submit">
        Log in with Google
      </Button>
    </form>
  )
}
