"use client"

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const Hero = () => {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative w-full min-h-[85vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={heroImage?.imageUrl || ''}
          alt="Water Technology Hero"
          fill
          className="object-cover brightness-[0.3]"
          priority
          data-ai-hint="water treatment facility"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-navy/80 via-primary/40 to-transparent" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-in-up space-y-8">
          <Badge className="bg-accent/20 text-accent border-accent/30 px-4 py-1 rounded-full text-sm font-semibold tracking-wider">
            #1 RO PLANT MANUFACTURER IN INDIA
          </Badge>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-extrabold text-white leading-tight">
            Advanced <span className="text-secondary">Water Solutions</span> for a Thriving Future.
          </h1>
          
          <p className="text-lg md:text-xl text-white/80 font-body max-w-xl leading-relaxed">
            Revolutionizing water purification with cutting-edge RO technology and sustainable filtration systems for industrial, commercial, and residential use.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-cta hover:bg-cta/90 text-cta-foreground font-bold rounded-full px-8 h-14 text-lg">
              CONTACT US <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold rounded-full px-8 h-14 text-lg backdrop-blur-sm">
              VIEW CATALOG
            </Button>
          </div>

          <div className="flex items-center gap-8 pt-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-secondary w-6 h-6" />
              <div className="text-white">
                <p className="text-xl font-bold leading-none">96%</p>
                <p className="text-xs text-white/60">Satisfaction</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-accent w-6 h-6" />
              <div className="text-white">
                <p className="text-xl font-bold leading-none">ISO</p>
                <p className="text-xs text-white/60">Certified Quality</p>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Feature Card */}
        <div className="hidden lg:block relative h-[500px]">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 p-8 glass-dark rounded-3xl space-y-4 border border-white/20 animate-bounce duration-[4000ms]">
              <div className="w-16 h-16 bg-cta rounded-2xl flex items-center justify-center mb-6">
                <Droplets className="w-8 h-8 text-cta-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-white">Pure Water Guaranteed</h3>
              <p className="text-white/70 text-sm">Our systems remove 99.9% of contaminants, ensuring safety for all applications.</p>
              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-4/5 animate-pulse" />
              </div>
              <p className="text-xs text-secondary font-bold uppercase tracking-widest">Efficiency: 98%</p>
           </div>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-20 fill-background">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"></path>
        </svg>
      </div>
    </section>
  );
};

import { Droplets } from 'lucide-react';
