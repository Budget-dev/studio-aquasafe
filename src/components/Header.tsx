
"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Quote, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { name: 'HOME', href: '/' },
  { name: 'OUR PROFILE', href: '/about' },
  { 
    name: 'PRODUCTS', 
    href: '/#products',
    subLinks: [
      { name: 'Domestic Products', href: '/#products' },
      { name: 'Commercial Products', href: '/#products' },
      { name: 'Spares and Components', href: '/#products' },
      { name: 'Filters and Chemicals', href: '/#products' },
    ]
  },
  { name: 'KNOWLEDGE CENTER', href: '/#advisor' },
  { name: 'CLIENTS', href: '/#clients' },
  { 
    name: 'RESOURCES', 
    href: '/contact',
    subLinks: [
      { name: 'News and Events', href: '/contact' },
      { name: 'FAQs', href: '/contact' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Privacy Policy', href: '/privacy' },
    ]
  },
  { name: 'CONTACT US', href: '/contact' },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const logoUrl = "https://1234567890.sirv.com/aqua%20safe%20water%20logo.png";

  return (
    <header className={cn(
      "fixed top-0 w-full z-50 transition-all duration-500 border-b",
      isScrolled 
        ? "bg-primary border-primary py-2 shadow-xl" 
        : "bg-white border-accent/20 py-4"
    )}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo and Brand Section */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative bg-white p-1 rounded-none shadow-sm border border-accent/10">
            <Image 
              src={logoUrl}
              alt="Aqua Safe Logo"
              width={50}
              height={50}
              className="h-10 md:h-12 w-auto object-contain"
              priority
            />
          </div>
          <div className="hidden sm:flex flex-col leading-[1.1]">
            <span className={cn(
              "text-xl font-headline font-black tracking-tighter transition-colors",
              isScrolled ? "text-white" : "text-primary"
            )}>AQUA SAFE</span>
            <span className={cn(
              "text-[9px] font-bold uppercase tracking-[0.2em] transition-colors",
              isScrolled ? "text-white/70" : "text-muted-foreground"
            )}>WATER TECHNOLOGIES</span>
          </div>
        </Link>

        {/* Navigation Section */}
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {mounted && navLinks.map((link) => (
              <li key={link.name}>
                {link.subLinks ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger className={cn(
                      "flex items-center px-3 py-2 text-[10px] xl:text-[11px] font-bold tracking-[0.1em] transition-all duration-300 outline-none group/drop",
                      isScrolled ? "text-white hover:text-secondary" : "text-foreground hover:text-primary"
                    )}>
                      {link.name}
                      <ChevronDown className="ml-1 w-3 h-3 transition-transform group-hover/drop:rotate-180" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="rounded-none border-none bg-white shadow-2xl min-w-[200px] mt-2">
                      {link.subLinks.map((sub) => (
                        <DropdownMenuItem key={sub.name} asChild className="focus:bg-primary/10 focus:text-primary cursor-pointer p-0">
                          <Link href={sub.href} className="block w-full py-3 px-4 text-[10px] font-bold uppercase tracking-wider">
                            {sub.name}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Link 
                    href={link.href}
                    className={cn(
                      "block px-3 py-2 text-[10px] xl:text-[11px] font-bold tracking-[0.1em] transition-all duration-300 relative group/link",
                      isScrolled ? "text-white hover:text-secondary" : "text-foreground hover:text-primary"
                    )}
                  >
                    {link.name}
                    <span className={cn(
                      "absolute bottom-0 left-0 w-full h-0.5 transition-transform duration-300 origin-center scale-x-0 group-hover/link:scale-x-100",
                      isScrolled ? "bg-secondary" : "bg-primary"
                    )} />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Action Button Section */}
        <div className="hidden lg:flex items-center gap-4">
           <Link href="/contact">
             <Button className={cn(
               "font-bold rounded-none h-11 px-8 transition-all",
               isScrolled 
                 ? "bg-cta text-cta-foreground hover:bg-cta/90 shadow-lg" 
                 : "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20"
             )}>
                <Quote className="w-3 h-3 mr-2" />
                GET A QUOTE
             </Button>
           </Link>
        </div>

        {/* Mobile View Toggle */}
        <button 
          className={cn("lg:hidden p-2 transition-colors", isScrolled ? "text-white" : "text-primary")}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mounted && isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-white z-[60] pt-20 px-6 animate-in slide-in-from-right duration-300 overflow-y-auto">
          <div className="flex justify-between items-center mb-10 pb-4 border-b">
            <Link href="/" className="flex items-center gap-3" onClick={() => setIsMobileMenuOpen(false)}>
              <Image src={logoUrl} alt="Logo" width={44} height={44} className="h-10 w-auto" />
              <div className="flex flex-col">
                <span className="text-base font-black text-primary">AQUA SAFE</span>
              </div>
            </Link>
            <button onClick={() => setIsMobileMenuOpen(false)}>
              <X size={28} className="text-primary" />
            </button>
          </div>
          <ul className="space-y-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                {link.subLinks ? (
                  <div className="space-y-3">
                    <span className="text-xs font-black text-primary/50 uppercase tracking-[0.2em] block">
                      {link.name}
                    </span>
                    <ul className="pl-4 space-y-4 border-l-2 border-primary/10">
                      {link.subLinks.map((sub) => (
                        <li key={sub.name}>
                          <Link 
                            href={sub.href}
                            className="text-sm font-bold text-foreground hover:text-primary block py-1"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <Link 
                    href={link.href}
                    className="text-base font-black text-primary uppercase tracking-[0.15em] border-b border-accent/10 pb-3 block hover:text-secondary"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full bg-cta text-cta-foreground font-bold h-14 text-lg rounded-none shadow-xl shadow-cta/20">
                GET A QUOTE
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
