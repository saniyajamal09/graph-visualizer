import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Graph Algorithm Visualizer",
  description:
    "Interactive platform to visualize graph algorithms step-by-step",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen bg-[#0f1117] text-slate-200">
        {children}
      </body>
    </html>
  );
}
