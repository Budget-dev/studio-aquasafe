"use client"

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const Footer = () => {
  const logoUrl = "https://1234567890.sirv.com/aqua%20safe%20water%20logo.png";

  return (
    <footer className="bg-foreground text-white pt-20 pb-10 overflow-hidden relative">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        {/* Brand Column */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-white p-2 rounded-xl">
              <Image 
                src={logoUrl}
                alt="Aqua Safe Water Technologies Logo"
                width={150}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </div>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed italic">
            "A Trusted Name in Water Solutions. Leading Commercial RO Plant Manufacturer providing state-of-the-art water purification systems globally."
          </p>
          <div className="flex items-center gap-4">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, idx) => (
              <Link key={idx} href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                <Icon className="w-5 h-5" />
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h4 className="text-lg font-bold border-b border-white/10 pb-2">Navigation</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li><Link href="#profile" className="hover:text-secondary transition-colors">About Company</Link></li>
            <li><Link href="#products" className="hover:text-secondary transition-colors">Our Products</Link></li>
            <li><Link href="#clients" className="hover:text-secondary transition-colors">Client Portfolio</Link></li>
            <li><Link href="#advisor" className="hover:text-secondary transition-colors">Solution Advisor</Link></li>
            <li><Link href="#contact" className="hover:text-secondary transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="text-lg font-bold border-b border-white/10 pb-2">Regional Presence</h4>
          <ul className="space-y-4 text-sm text-white/70">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-secondary shrink-0" />
              <span>Plot No. 45, Industrial Area Phase II, <br />New Delhi, India - 110020</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-secondary shrink-0" />
              <span>+91 11 2345 6789</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-secondary shrink-0" />
              <span>sales@aquasafewater.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-6">
          <h4 className="text-lg font-bold border-b border-white/10 pb-2">Updates</h4>
          <p className="text-sm text-white/70">Subscribe for the latest in water technology and industrial solutions.</p>
          <div className="flex gap-2">
            <Input className="bg-white/5 border-white/10 text-white rounded-lg h-10" placeholder="Email Address" />
            <Button size="icon" className="bg-cta hover:bg-cta/90 shrink-0">
               <Mail className="w-4 h-4 text-cta-foreground" />
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-20 pt-10 border-t border-white/5 text-center text-white/40 text-xs">
        <p>&copy; {new Date().getFullYear()} Aqua Safe Water Technologies. All Rights Reserved. Engineered for Excellence.</p>
      </div>
    </footer>
  );
};
