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

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'OUR PROFILE', href: '#profile' },
    { 
      name: 'PRODUCTS', 
      href: '#products',
      subLinks: [
        { name: 'Domestic Products', href: '#domestic' },
        { name: 'Commercial Products', href: '#commercial' },
        { name: 'Spares and Components', href: '#spares' },
        { name: 'Filters and Chemicals', href: '#chemicals' },
      ]
    },
    { name: 'KNOWLEDGE CENTER', href: '#knowledge' },
    { name: 'CLIENTS', href: '#clients' },
    { 
      name: 'RESOURCES', 
      href: '#resources',
      subLinks: [
        { name: 'News and Events', href: '#news' },
        { name: 'FAQs', href: '#faqs' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Testimonials', href: '#testimonials' },
      ]
    },
    { name: 'CONTACT US', href: '#contact' },
  ];

  const logoUrl = "https://1234567890.sirv.com/aqua%20safe%20water%20logo.png";

  return (
    <header className="relative w-full z-50">
      {/* Main Header (Logo & CTA) */}
      <div className="bg-white py-4 px-4 md:px-8 border-b border-accent/20">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-4 group">
            <div className="relative">
              <Image 
                src={logoUrl}
                alt="Aqua Safe Water Technologies Logo"
                width={60}
                height={60}
                className="h-14 w-auto object-contain"
                priority
              />
            </div>
            <div className="flex flex-col leading-[1.1]">
              <span className="text-xl md:text-2xl font-headline font-black text-primary tracking-tighter">AQUA SAFE</span>
              <span className="text-[10px] md:text-[11px] font-bold text-muted-foreground uppercase tracking-[0.3em]">WATER TECHNOLOGIES</span>
            </div>
          </Link>
          
          <div className="hidden lg:flex items-center gap-6">
             <Button className="bg-cta hover:bg-cta/90 text-cta-foreground font-bold shadow-lg shadow-cta/20 rounded-sm px-8 h-12">
                <Quote className="w-4 h-4 mr-2" />
                GET A QUOTE
             </Button>
          </div>

          <button 
            className="lg:hidden p-2 text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Sticky Navigation */}
      <nav className={cn(
        "hidden lg:block w-full transition-all duration-500",
        isScrolled 
          ? "fixed top-0 shadow-2xl bg-primary/95 backdrop-blur-md" 
          : "bg-primary relative"
      )}>
        <div className="max-w-7xl mx-auto px-8">
          <ul className="flex items-center justify-between">
            {navLinks.map((link) => (
              <li key={link.name} className="flex-1 text-center">
                {link.subLinks ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger className={cn(
                      "flex items-center justify-center w-full py-5 px-2 text-[11px] font-bold tracking-[0.15em] transition-all duration-300 text-white hover:text-secondary outline-none group/drop"
                    )}>
                      {link.name}
                      <ChevronDown className="ml-1 w-3 h-3 transition-transform group-hover/drop:rotate-180" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="rounded-sm border-none bg-white shadow-2xl min-w-[200px]">
                      {link.subLinks.map((sub) => (
                        <DropdownMenuItem key={sub.name} asChild className="focus:bg-primary/10 focus:text-primary cursor-pointer p-0">
                          <Link href={sub.href} className="block w-full py-3 px-4 text-xs font-bold uppercase tracking-wider">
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
                      "block py-5 px-2 text-[11px] font-bold tracking-[0.15em] transition-all duration-300 relative group/link",
                      "text-white hover:text-secondary"
                    )}
                  >
                    {link.name}
                    <span className="absolute bottom-0 left-0 w-full h-1 bg-secondary scale-x-0 group-hover/link:scale-x-100 transition-transform duration-300 origin-center" />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-white z-[60] pt-24 px-8 animate-in slide-in-from-right duration-500 overflow-y-auto">
          <button 
            className="absolute top-6 right-6 p-2 text-primary"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={36} />
          </button>
          <div className="space-y-8 pb-12">
            <ul className="space-y-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  {link.subLinks ? (
                    <div className="space-y-4">
                      <span className="text-2xl font-extrabold text-primary block border-b border-accent/10 pb-3">
                        {link.name}
                      </span>
                      <ul className="pl-4 space-y-4">
                        {link.subLinks.map((sub) => (
                          <li key={sub.name}>
                            <Link 
                              href={sub.href}
                              className="text-lg font-bold text-muted-foreground hover:text-secondary transition-colors"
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
                      className="text-2xl font-extrabold text-primary block border-b border-accent/10 pb-3 hover:text-secondary transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <Button className="w-full bg-cta text-cta-foreground font-bold h-16 text-xl rounded-sm shadow-xl">
              GET A QUOTE
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};