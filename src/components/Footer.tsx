
"use client"

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter, 
  Mail, 
  ArrowRight,
  Globe
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const footerLinks = [
  {
    title: "Company",
    links: [
      { href: "#profile", label: "Our Profile" },
      { href: "#advisor", label: "Knowledge Center" },
      { href: "#clients", label: "Global Clients" },
      { href: "#", label: "Manufacturing Unit" },
      { href: "#", label: "Careers" },
      { href: "#", label: "CSR Initiatives" },
    ],
  },
  {
    title: "Products",
    links: [
      { href: "#products", label: "Domestic Purifiers" },
      { href: "#products", label: "Commercial RO Plants" },
      { href: "#products", label: "Sewage Treatment" },
      { href: "#products", label: "Effluent Treatment" },
      { href: "#products", label: "Spares & Components" },
      { href: "#products", label: "Chemicals & Filters" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "#contact", label: "Request a Quote" },
      { href: "#contact", label: "Maintenance Plans" },
      { href: "#", label: "Installation Guide" },
      { href: "#", label: "Technical Support" },
      { href: "#contact", label: "FAQs" },
      { href: "#", label: "Report a Problem" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "#", label: "Terms & Conditions" },
      { href: "#", label: "Privacy Policy" },
      { href: "#", label: "Cookie Policy" },
      { href: "#", label: "Quality Standards" },
      { href: "#", label: "ISO Certifications" },
      { href: "#", label: "Global Compliance" },
    ],
  },
];

const socialLinks = [
  { icon: Facebook, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Linkedin, href: "#" },
  { icon: Twitter, href: "#" },
];

export const Footer = () => {
  const logoUrl = "https://1234567890.sirv.com/aqua%20safe%20water%20logo.png";

  return (
    <footer className="bg-white border-t border-accent/20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Brand Header in Footer */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <Link href="/" className="flex items-center gap-4 shrink-0">
            <div className="relative bg-white p-1 rounded-none border border-accent/10">
              <Image 
                src={logoUrl}
                alt="Aqua Safe Logo"
                width={50}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </div>
            <div className="flex flex-col leading-[1.1]">
              <span className="text-xl font-headline font-black text-primary tracking-tighter">AQUA SAFE</span>
              <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-[0.2em]">WATER TECHNOLOGIES</span>
            </div>
          </Link>
          <div className="flex flex-col md:text-right">
            <p className="text-sm font-bold text-foreground">Advanced Engineering for Pure Water.</p>
            <p className="text-xs text-muted-foreground">Certified ISO 9001:2015 Industrial Leader</p>
          </div>
        </div>

        <div className="h-px bg-border/50 mb-12" />

        {/* 4 Column Link Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12">
          {footerLinks.map((item, i) => (
            <div key={i}>
              <h3 className="mb-6 text-xs font-black uppercase tracking-widest text-primary border-l-2 border-primary pl-3">
                {item.title}
              </h3>
              <ul className="space-y-3 text-muted-foreground text-sm font-medium">
                {item.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-primary transition-colors flex items-center group">
                      <ArrowRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all mr-2" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="h-px bg-border/50" />

        {/* Social Bar + Location Info */}
        <div className="py-8 flex flex-wrap items-center justify-between gap-6">
          <div className="flex gap-3 items-center">
            {socialLinks.map(({ icon: Icon, href }, i) => (
              <Link
                key={i}
                href={href}
                className="w-10 h-10 border border-accent/20 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-all rounded-none"
              >
                <Icon className="size-5" />
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap gap-8 items-center text-xs font-bold uppercase tracking-wider text-muted-foreground">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" />
              <span>sales@aquasafewater.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-primary" />
              <span>Worldwide Shipping</span>
            </div>
            <Button className="bg-primary text-white font-bold h-10 rounded-none px-6">
              DOWNLOAD CATALOG
            </Button>
          </div>
        </div>

        <div className="h-px bg-border/50" />

        {/* Copyright Section */}
        <div className="text-center md:text-left text-[10px] font-bold text-muted-foreground/60 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="uppercase tracking-[0.2em]">
            &copy; {new Date().getFullYear()} Aqua Safe Water Technologies. All Rights Reserved.
          </p>
          <div className="flex gap-6 uppercase tracking-widest">
            <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
            <Link href="#" className="hover:text-primary transition-colors">Engineering</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
