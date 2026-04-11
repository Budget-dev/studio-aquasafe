
'use client';

import React from 'react';
import Image from 'next/image';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Card } from '@/components/ui/card';
import { Droplets, Shield, Award, Users, Globe, Zap } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function AboutPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-[72px] md:pt-[84px]">
        {/* Hero Section */}
        <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
          <Image 
            src={heroImg?.imageUrl || ''} 
            alt="About Aqua Safe" 
            fill 
            className="object-cover opacity-20"
          />
          <div className="container mx-auto px-6 relative z-10 text-center space-y-4">
            <h1 className="text-5xl md:text-7xl font-headline font-black text-primary uppercase tracking-tighter">
              Engineering <span className="text-foreground">Purity</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-medium uppercase tracking-widest">
              25 Years of Excellence in Water Technology
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-headline font-black uppercase text-foreground border-l-4 border-primary pl-4">
                  Our Legacy
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Founded with a vision to revolutionize water purification, Aqua Safe Water Technologies has grown from a local engineering firm to a global leader in water treatment solutions. We specialize in the design, manufacturing, and installation of high-capacity RO systems, STPs, and ETPs.
                </p>
                <div className="grid grid-cols-2 gap-8 pt-8">
                  <div className="space-y-2">
                    <h4 className="text-4xl font-black text-primary">25+</h4>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Years Experience</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-4xl font-black text-primary">10k+</h4>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Global Projects</p>
                  </div>
                </div>
              </div>
              <div className="relative aspect-video bg-muted border border-accent/20">
                <Image 
                  src="https://picsum.photos/seed/factory/800/600" 
                  alt="Manufacturing Unit" 
                  fill 
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 bg-accent/5">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-headline font-black text-center uppercase mb-16 tracking-tight">
              Our Core <span className="text-primary">Directives</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Zap, title: "Innovation", desc: "Pushing the boundaries of membrane technology and IoT-enabled monitoring." },
                { icon: Shield, title: "Precision", desc: "Rigorous quality control protocols for zero-defect manufacturing." },
                { icon: Globe, title: "Sustainability", desc: "Developing zero-liquid discharge systems for a greener future." }
              ].map((val, i) => (
                <Card key={i} className="p-10 border-none shadow-sm rounded-none bg-white space-y-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary">
                    <val.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-black uppercase tracking-tight">{val.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed uppercase font-medium">{val.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
