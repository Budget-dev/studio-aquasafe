"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, Mail, ChevronDown, Menu, X, Droplets, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from '@/lib/utils';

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
    { name: 'PRODUCTS', href: '#products' },
    { name: 'KNOWLEDGE CENTER', href: '#knowledge' },
    { name: 'CLIENTS', href: '#clients' },
    { name: 'RESOURCES', href: '#resources' },
    { name: 'CONTACT US', href: '#contact' },
  ];

  return (
    <header className="relative w-full z-50">
      {/* Top Bar */}
      <div className="bg-primary text-white py-2 px-4 md:px-8 flex justify-between items-center text-xs md:text-sm">
        <div className="flex items-center gap-4 md:gap-6">
          <div className="flex items-center gap-1">
            <Phone className="w-3 h-3 text-accent" />
            <span>+91 98765 43210</span>
          </div>
          <div className="hidden md:flex items-center gap-1">
            <Mail className="w-3 h-3 text-accent" />
            <span>info@aquapulsesolutions.com</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 hover:text-accent transition-colors outline-none">
              Quick Links <ChevronDown className="w-3 h-3" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Service Request</DropdownMenuItem>
              <DropdownMenuItem>Partner Program</DropdownMenuItem>
              <DropdownMenuItem>Careers</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Main Header (Logo & Quote) */}
      <div className="bg-white py-4 px-4 md:px-8 border-b">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-xl">
              <Droplets className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-headline font-bold text-primary tracking-tight leading-none">
                AquaPulse <span className="text-secondary">Solutions</span>
              </h1>
              <p className="text-[10px] md:text-xs text-muted-foreground font-medium italic">
                Commercial RO Plant Manufacturer in India
              </p>
            </div>
          </Link>
          <div className="hidden lg:flex items-center gap-4">
             <div className="text-right">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Global Support</p>
                <p className="text-sm font-bold text-primary">24/7 Service Hotline</p>
             </div>
             <Button className="bg-cta hover:bg-cta/90 text-cta-foreground font-bold shadow-lg shadow-cta/20 rounded-full px-6">
                <Quote className="w-4 h-4 mr-2" />
                GET A QUOTE
             </Button>
          </div>
          <button 
            className="lg:hidden p-2 text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Sticky Navigation */}
      <nav className={cn(
        "hidden lg:block w-full transition-all duration-300",
        isScrolled ? "fixed top-0 shadow-xl bg-white/80 backdrop-blur-md" : "bg-cta relative"
      )}>
        <div className="max-w-7xl mx-auto px-8">
          <ul className="flex items-center justify-between">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href}
                  className={cn(
                    "block py-4 px-2 text-sm font-bold tracking-wide transition-all border-b-2 border-transparent hover:border-white/50",
                    isScrolled ? "text-primary hover:text-secondary border-primary/20" : "text-cta-foreground hover:bg-white/10"
                  )}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-white z-[60] pt-20 px-6 animate-in slide-in-from-right">
          <button 
            className="absolute top-6 right-6 p-2 text-primary"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={32} />
          </button>
          <ul className="space-y-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href}
                  className="text-2xl font-bold text-primary block border-b pb-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <Button className="w-full bg-cta text-cta-foreground font-bold h-12 text-lg rounded-full">
                GET A QUOTE
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};
