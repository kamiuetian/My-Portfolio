import { GeistSans } from 'geist/font/sans'
import './globals.css'
import { Toaster } from "@/components/ui/toaster"

const siteUrl = "https://www.muhammadkamran.dev";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muhammad Kamran | Full-Stack & Product Engineer",
    template: "%s | Muhammad Kamran",
  },
  description:
    "Full-stack development across React, Next.js, Node.js and PostgreSQL. Explore Muhammad Kamran’s work on FedWin, Benchwarmer FM, RoadEcho and other web products.",
  keywords: [
    "Muhammad Kamran",
    "full stack developer",
    "AI researcher",
    "AI engineer",
    "generative AI",
    "recommender systems",
    "reinforcement learning",
    "crypto",
    "blockchain",
    "web3",
    "teacher",
    "Pakistan",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Muhammad Kamran | Full-Stack & Product Engineer",
    description:
      "Recent product work, engineering decisions and experience across web applications, AI services and mobile integration.",
    url: siteUrl,
    siteName: "Muhammad Kamran",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Kamran | Full-Stack & Product Engineer",
    description:
      "Recent product work, engineering decisions and experience across web applications, AI services and mobile integration.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={GeistSans.className}>
      <body className="bg-background text-foreground min-h-screen">
        {children}
        <Toaster />
      </body>
    </html>
  )
}
