import React from "react";
import Topbar from "./Topbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    // full-bleed background; content constrained inside centered container
    <div className="min-h-screen bg-[#F5F6FA]">
      <Topbar />
      <main className="flex-1 flex overflow-auto">
        {/* Odoo-style centered container (approx 1100px) */}
        <div className="w-full max-w-[1100px] mx-auto px-6 py-6">
          {children}
        </div>
      </main>
    </div>
  );
}
