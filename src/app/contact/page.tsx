
'use client';

import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContactSection } from '@/components/ContactSection';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-[72px] md:pt-[84px]">
        {/* Contact Hero */}
        <section className="bg-primary py-24 text-center text-white">
          <div className="container mx-auto px-6 space-y-4">
            <h1 className="text-5xl md:text-6xl font-headline font-black uppercase tracking-tighter">
              Get in <span className="text-secondary">Touch</span>
            </h1>
            <p className="text-white/70 uppercase font-bold tracking-[0.3em] text-sm">
              Global Support // Engineering Assistance
            </p>
          </div>
        </section>

        {/* Contact Info Strip */}
        <section className="py-12 border-b border-accent/20">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { icon: Phone, title: "Call Us", detail: "+91 98765 43210" },
                { icon: Mail, title: "Email", detail: "sales@aquasafe.com" },
                { icon: MapPin, title: "HQ", detail: "Industrial Area, Delhi" },
                { icon: Clock, title: "Hours", detail: "24/7 Support" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/5 flex items-center justify-center text-primary shrink-0">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{item.title}</h4>
                    <p className="text-xs font-bold uppercase">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
