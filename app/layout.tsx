import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Richard Alvin | Web Porto",
  description: "Richard Alvin's Web Portofolio - About | Project | Skill | Article",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="min-h-screen flex flex-col bg-[#060d20] text-slate-200 antialiased selection:bg-cyan-500/30 selection:text-cyan-200"
      >
        {children}
      </body>
    </html>
  );
}
