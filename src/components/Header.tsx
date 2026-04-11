"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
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

  const logoUrl = "https://1234567890.sirv.com/aqua%20safe%20water%20logo.png";

  return (
    <header className="relative w-full z-50">
      {/* Main Header (Logo & CTA) */}
      <div className="bg-white py-4 px-4 md:px-8 border-b">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Image 
                src={logoUrl}
                alt="Aqua Safe Water Technologies Logo"
                width={60}
                height={60}
                className="h-12 w-auto object-contain"
                priority
              />
            </div>
            <div className="flex flex-col leading-[1.1]">
              <span className="text-xl md:text-2xl font-headline font-black text-primary tracking-tight">AQUA SAFE</span>
              <span className="text-[9px] md:text-[10px] font-bold text-muted-foreground uppercase tracking-[0.25em]">WATER TECHNOLOGIES</span>
            </div>
          </Link>
          <div className="hidden lg:flex items-center gap-6">
             <Button className="bg-cta hover:bg-cta/90 text-cta-foreground font-bold shadow-lg shadow-cta/20 rounded-sm px-8">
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
        isScrolled ? "fixed top-0 shadow-xl bg-white/95 backdrop-blur-md" : "bg-primary relative"
      )}>
        <div className="max-w-7xl mx-auto px-8">
          <ul className="flex items-center justify-between">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href}
                  className={cn(
                    "block py-4 px-2 text-xs font-bold tracking-widest transition-all border-b-2 border-transparent",
                    isScrolled 
                      ? "text-primary hover:text-secondary" 
                      : "text-white hover:text-accent hover:border-white/50"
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
              <Button className="w-full bg-cta text-cta-foreground font-bold h-12 text-lg rounded-sm">
                GET A QUOTE
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};