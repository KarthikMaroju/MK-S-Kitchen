import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
export const metadata: Metadata = { title: "MK'S KITCHEN | Taste Beyond Expectations", description: "Order biryani and homestyle curries in Vizianagaram, Andhra Pradesh." };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body><CartProvider><Header />{children}<footer className="footer"><b>MK&apos;S KITCHEN</b><p>Taste Beyond Expectations.</p><span>Vizianagaram, Andhra Pradesh</span></footer></CartProvider></body></html>;
}
