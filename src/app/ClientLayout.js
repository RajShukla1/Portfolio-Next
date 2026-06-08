"use client";

import { useState, useEffect } from "react";
import { ThemeProvider } from "../hooks/useTheme";
import { Navbar } from "../Components/Navbar";
import { CommandPalette } from "../Components/CommandPalette";
import FixSocialIcon from "../Components/SocialIcon/FixSocialIcon";
import WhatsAppFloat from "../Components/SocialIcon/WhatsAppFloat";

export default function ClientLayout({ children }) {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <ThemeProvider>
      <div className="main">
        <Navbar onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} />
        <main style={{ paddingTop: '80px', minHeight: '100vh' }}>
          {children}
        </main>
        <CommandPalette 
          isOpen={isCommandPaletteOpen} 
          onClose={() => setIsCommandPaletteOpen(false)} 
        />
        <FixSocialIcon />
        <WhatsAppFloat />
      </div>
    </ThemeProvider>
  );
}
