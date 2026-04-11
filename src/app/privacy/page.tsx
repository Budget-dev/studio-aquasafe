
'use client';

import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-[124px] pb-24 container mx-auto px-6 max-w-4xl space-y-12">
        <h1 className="text-4xl font-headline font-black uppercase border-l-8 border-primary pl-6">
          Privacy Policy
        </h1>
        <div className="space-y-8 text-sm text-muted-foreground leading-loose uppercase font-medium">
          <p>Aqua Safe Water Technologies is committed to ensuring your privacy is protected. This policy outlines how we handle the data you provide when requesting quotes or using our AI Advisor tool.</p>
          <section className="space-y-4">
            <h2 className="text-xl font-black text-foreground">Data Collection</h2>
            <p>We collect information such as your name, contact details, and water requirement specifications to provide accurate engineering solutions. This data is stored securely and never shared with third-party marketing firms.</p>
          </section>
          <section className="space-y-4">
            <h2 className="text-xl font-black text-foreground">AI Advisor Data</h2>
            <p>Queries submitted to our Water Solution Advisor are used only to generate recommendations. We do not store personal identifiers associated with these technical queries.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
