import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "EchoRatings — AI-Powered Review Management",
  description: "Automate and optimize your online reviews across multiple platforms with AI-powered responses and analytics.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Sidebar />
        <main className="md:ml-64 min-h-screen pb-20 md:pb-0">{children}</main>
      </body>
    </html>
  );
}
