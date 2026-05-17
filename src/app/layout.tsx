import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Onyx — AI Design System Forge",
  description: "Input a vibe, receive a production-ready design language. Crystalline design systems on demand.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="min-h-screen bg-[#080808] text-white overflow-hidden">
        {children}
      </body>
    </html>
  );
}
