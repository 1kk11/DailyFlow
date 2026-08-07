import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

import { Sidebar } from "@/components/sidebar";
import { FAB } from "@/components/fab";
import { AuthButton } from "@/components/auth-button";
import { auth } from "@/auth";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  title: "Kaivu",
  description: "Productivity, knowledge management, and AI content generation.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <div id="app">
            {!session?.user ? (
              <div className="flex flex-col items-center justify-center min-h-screen bg-[var(--paper)]">
                <div className="brand text-3xl font-bold mb-8 flex items-center gap-3 tracking-tight">
                  <span className="w-3 h-3 rounded-full bg-[var(--ink)]"></span> Kaivu
                </div>
                <div className="bg-white p-8 rounded-[24px] shadow-sm border border-zinc-100 max-w-sm w-full text-center">
                  <h1 className="text-xl font-bold text-zinc-800 mb-2">Welcome Back</h1>
                  <p className="text-zinc-500 text-sm mb-8">Sign in to continue to your dashboard.</p>
                  <AuthButton />
                </div>
              </div>
            ) : (
              <div className="shell">
                <Sidebar />
                <div>
                  <div className="content" id="content">
                    {children}
                  </div>
                </div>
                <FAB />
              </div>
            )}
          </div>
          <div id="toast" className="toast"></div>
        </ThemeProvider>
      </body>
    </html>
  );
}
