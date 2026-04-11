
'use client';

import React from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-[124px] pb-24 container mx-auto px-6 max-w-4xl space-y-12">
        <h1 className="text-4xl font-headline font-black uppercase border-l-8 border-primary pl-6">
          Terms & Conditions
        </h1>
        <div className="space-y-8 text-sm text-muted-foreground leading-loose uppercase font-medium">
          <section className="space-y-4">
            <h2 className="text-xl font-black text-foreground">1. Acceptance of Terms</h2>
            <p>By accessing the Aqua Safe Water Technologies website, you agree to comply with and be bound by these terms and conditions. All engineering data and product specifications are subject to change without notice.</p>
          </section>
          <section className="space-y-4">
            <h2 className="text-xl font-black text-foreground">2. Manufacturing Standards</h2>
            <p>All products manufactured by Aqua Safe meet ISO 9001:2015 standards. Customizations requested by clients must be documented in a signed technical specification document before production begins.</p>
          </section>
          <section className="space-y-4">
            <h2 className="text-xl font-black text-foreground">3. Intellectual Property</h2>
            <p>The designs of the ZEN-X, ROYAL PEARL, and PROTON+ series are proprietary property of Aqua Safe Water Technologies. Unauthorized reproduction or reverse engineering is strictly prohibited.</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
