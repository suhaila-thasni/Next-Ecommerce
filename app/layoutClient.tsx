"use client";

import dynamic from "next/dynamic";
import Footer from "./components/Footer/Footer";
import { CartProvider } from "./context/cartContext";

// Dynamically import SideNavbar to prevent hydration issues
const SideNavbar = dynamic(() => import("../app/components/SideNavbar"), {
  ssr: false, // 🔥 Fixes hydration mismatch
});

interface LayoutClientProps {
  children: React.ReactNode;
}

export default function LayoutClient({ children }: LayoutClientProps) {
  return (
    <CartProvider>
      <SideNavbar>{children}</SideNavbar>
      <Footer />
    </CartProvider>
  );
}
