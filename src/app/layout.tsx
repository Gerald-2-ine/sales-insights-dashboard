import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "SalesScope | Sales analytics", description: "A responsive sales analytics dashboard for 2022–2024." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
