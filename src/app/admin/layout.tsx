'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Package, 
  Image as ImageIcon, 
  BarChart3, 
  Settings, 
  LogOut,
  Droplets,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Machine Inventory', href: '/admin/products', icon: Package },
  { name: 'Banner Settings', href: '/admin/banner', icon: ImageIcon },
  { name: 'Income Analytics', href: '/admin/analytics', icon: BarChart3 },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex">
      {/* Sidebar */}
      <aside className={cn(
        "bg-[#0F172A] text-white transition-all duration-300 flex flex-col fixed inset-y-0 left-0 z-50 shadow-2xl",
        isOpen ? "w-72" : "w-20"
      )}>
        <div className="h-24 flex items-center px-6 border-b border-white/5 gap-4 bg-[#1E293B]">
          <div className="bg-primary p-2 shrink-0 rounded-none shadow-lg shadow-primary/20">
             <Droplets className="w-6 h-6 text-white" />
          </div>
          {isOpen && (
            <div className="flex flex-col leading-none">
              <span className="text-lg font-black tracking-tighter text-white">AQUA SAFE</span>
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-primary">Master Console</span>
            </div>
          )}
        </div>

        <nav className="flex-1 py-8 px-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={cn(
                  "flex items-center gap-4 px-4 py-4 text-[10px] font-black uppercase tracking-[0.15em] transition-all relative group",
                  isActive 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-slate-500 group-hover:text-primary")} />
                {isOpen && (
                  <div className="flex items-center justify-between w-full">
                    <span>{item.name}</span>
                    {isActive && <ChevronRight className="w-3 h-3" />}
                  </div>
                )}
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-white" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-6 border-t border-white/5 bg-[#1E293B]/50">
          <Button 
            variant="ghost" 
            className="w-full flex items-center justify-start gap-4 text-slate-400 hover:text-white hover:bg-destructive/10 px-4 rounded-none h-12"
          >
            <LogOut className="w-5 h-5 text-destructive" />
            {isOpen && <span className="text-[10px] font-black uppercase tracking-widest">Sign Out System</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={cn(
        "flex-1 transition-all duration-300",
        isOpen ? "pl-72" : "pl-20"
      )}>
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-40">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="p-2 hover:bg-slate-100 rounded-none text-slate-600 transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          
          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-900">System Admin</p>
              <p className="text-[9px] font-bold uppercase tracking-widest text-primary">Connected // Secure</p>
            </div>
            <div className="w-12 h-12 bg-slate-900 flex items-center justify-center text-white font-black text-sm shadow-xl shadow-slate-900/10 border-b-4 border-primary">
              AS
            </div>
          </div>
        </header>

        <div className="p-10 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
