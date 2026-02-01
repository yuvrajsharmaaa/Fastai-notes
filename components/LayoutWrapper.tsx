'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-bg text-fg font-sans transition-colors duration-200">
      {/* Sidebar for Desktop */}
      <div className="hidden lg:block fixed bg-sidebar h-screen w-[240px] z-20 border-r border-border">
        <Sidebar />
      </div>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
            <div className="fixed inset-y-0 left-0 w-[240px] bg-sidebar shadow-xl z-50">
                <Sidebar />
            </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:ml-[240px] flex flex-col min-h-screen">
         {/* Top Bar */}
         <Header onMenuClick={() => setSidebarOpen(true)} />
         
         <main className="flex-1 max-w-5xl mx-auto w-full p-4 md:p-8 lg:p-12">
            {children}
         </main>
      </div>
    </div>
  );
}
