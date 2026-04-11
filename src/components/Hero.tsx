
"use client"

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { Quote } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const Hero = () => {
  const [showVideo, setShowVideo] = useState(false);
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');
  const videoUrl = "https://1234567890.sirv.com/6478463_Closeup_View_3840x2160.mp4";

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowVideo(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative w-full h-[70vh] md:h-[85vh] flex items-center overflow-hidden border-b border-accent/10 bg-zinc-950">
      {/* Background Layer: Static Image */}
      <div className={cn(
        "absolute inset-0 z-0 transition-opacity duration-1000",
        showVideo ? "opacity-0" : "opacity-100"
      )}>
        <Image 
          src={heroImage?.imageUrl || ''}
          alt="Aqua Safe Water Technologies Banner"
          fill
          className="object-cover"
          priority
          data-ai-hint="water treatment facility"
        />
      </div>

      {/* Background Layer: High-Def Video */}
      <div className={cn(
        "absolute inset-0 z-0 transition-opacity duration-1000",
        showVideo ? "opacity-100" : "opacity-0"
      )}>
        {showVideo && (
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="w-full h-full object-cover"
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        )}
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 z-10 bg-black/20 flex items-center justify-center">
        <div className="container mx-auto px-6 text-center space-y-8 max-w-5xl">
          <div className={cn(
            "transition-all duration-1000 transform",
            showVideo ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          )}>
            <p className="text-secondary font-black uppercase tracking-[0.5em] text-xs md:text-sm mb-4">
              Pioneering Pure Water Technology
            </p>
            <h1 className="text-5xl md:text-8xl font-headline font-black text-white leading-[0.9] tracking-tighter uppercase">
              The Flow of <span className="text-secondary">Excellence.</span>
            </h1>
            <p className="mt-6 text-lg md:text-2xl text-white/90 font-medium uppercase tracking-widest max-w-3xl mx-auto border-l-4 border-secondary pl-6 text-left md:text-center italic">
              Experience engineered purity through advanced industrial filtration.
            </p>
            
            <div className="pt-10 flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link href="/contact">
                <Button className="bg-cta text-cta-foreground font-black px-12 h-16 rounded-none shadow-2xl hover:bg-cta/90 transition-all text-lg uppercase tracking-widest border-none">
                  <Quote className="w-4 h-4 mr-2" />
                  REQUEST QUOTE
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 font-black px-12 h-16 rounded-none text-lg uppercase tracking-widest">
                  EXPLORE TECH
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Branding */}
      <div className="absolute bottom-10 left-10 z-20 hidden lg:block">
        <div className="flex items-center gap-4 text-white/40 border-l border-white/20 pl-6 py-2">
           <span className="text-[10px] font-black uppercase tracking-[0.3em]">EST. 1999 // GLOBAL LEADER</span>
        </div>
      </div>
    </section>
  );
};
