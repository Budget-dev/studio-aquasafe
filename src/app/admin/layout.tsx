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
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Manage Products', href: '/admin/products', icon: Package },
  { name: 'Banner Settings', href: '/admin/banner', icon: ImageIcon },
  { name: 'Live Analytics', href: '/admin/analytics', icon: BarChart3 },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex">
      {/* Sidebar */}
      <aside className={cn(
        "bg-foreground text-white transition-all duration-300 flex flex-col fixed inset-y-0 left-0 z-50",
        isOpen ? "w-64" : "w-20"
      )}>
        <div className="h-20 flex items-center px-6 border-b border-white/10 gap-4">
          <div className="bg-white p-1 shrink-0">
             <Droplets className="w-6 h-6 text-primary" />
          </div>
          {isOpen && (
            <div className="flex flex-col leading-none">
              <span className="text-sm font-black tracking-tighter">AQUA SAFE</span>
              <span className="text-[8px] font-bold uppercase tracking-widest text-white/50">ADMIN PANEL</span>
            </div>
          )}
        </div>

        <nav className="flex-1 py-8 px-4 space-y-2">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all",
                pathname === item.href 
                  ? "bg-primary text-white" 
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5" />
              {isOpen && <span>{item.name}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Button 
            variant="ghost" 
            className="w-full flex items-center justify-start gap-4 text-white/60 hover:text-white hover:bg-destructive/10 px-4"
          >
            <LogOut className="w-5 h-5" />
            {isOpen && <span className="text-xs font-bold uppercase tracking-widest">Log Out</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={cn(
        "flex-1 transition-all duration-300",
        isOpen ? "pl-64" : "pl-20"
      )}>
        <header className="h-20 bg-white border-b border-accent/10 px-8 flex items-center justify-between sticky top-0 z-40">
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 hover:bg-muted rounded-md text-foreground">
            {isOpen ? <X /> : <Menu />}
          </button>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] font-black uppercase tracking-widest text-foreground">Official Admin</p>
              <p className="text-[9px] font-bold uppercase tracking-widest text-primary">Master Account</p>
            </div>
            <div className="w-10 h-10 bg-primary/10 flex items-center justify-center text-primary font-black">
              AS
            </div>
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
