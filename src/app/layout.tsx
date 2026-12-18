import { Syne, Space_Grotesk, JetBrains_Mono } from "next/font/google"
import { profile } from "../data"
import "./globals.css"

const display = Syne({subsets:["latin"],display:"swap", weight:["700","800"], variable:"--syne"})
const body = Space_Grotesk({subsets:["latin"],display:"swap", weight:["400","500","700"], variable:"--space"})
const mono = JetBrains_Mono({subsets:["latin"],display:"swap", weight:["400","500"], variable:"--jet"})
export const metadata = { title:profile.name, description:profile.tagline }

export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en" className={[display.variable,body.variable,mono.variable].join(" ")}>
    <body className="bg-background text-text font-sans">{children}</body>
  </html>
}
