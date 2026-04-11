
"use client"

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

export const Hero = () => {
  const [showVideo, setShowVideo] = useState(false);
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');
  const videoUrl = "https://1234567890.sirv.com/6478463_Closeup_View_3840x2160.mp4";

  useEffect(() => {
    let toVideo: NodeJS.Timeout;
    let restart: NodeJS.Timeout;

    const startCycle = () => {
      // Step 1: Start with the brand banner
      setShowVideo(false);
      
      // Step 2: Switch to the video after 3 seconds
      toVideo = setTimeout(() => {
        setShowVideo(true);
      }, 3000);

      // Step 3: Loop back to banner after 8 seconds total (3s banner + 5s video)
      restart = setTimeout(() => {
        startCycle();
      }, 8000);
    };

    startCycle();

    return () => {
      clearTimeout(toVideo);
      clearTimeout(restart);
    };
  }, []);

  return (
    <section className="relative w-full h-[65vh] md:h-auto md:aspect-[21/6.5] flex items-center overflow-hidden border-b border-accent/10 bg-zinc-950">
      {/* Background Layer: Static Image (Banner) */}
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

      {/* Content Overlay - Only displayed during Video phase */}
      <div className={cn(
        "absolute inset-0 z-10 bg-black/10 flex items-center justify-center transition-opacity duration-1000",
        showVideo ? "opacity-100" : "opacity-0"
      )}>
        <div className="container mx-auto px-6 text-center space-y-6 max-w-7xl">
          <div className="space-y-4 animate-fade-in-up">
            <p className="text-secondary font-black uppercase tracking-[0.6em] text-[10px] md:text-sm drop-shadow-lg">
              Pioneering Pure Water Technology
            </p>
            <h2 className="text-4xl md:text-6xl font-headline font-black text-white leading-tight uppercase tracking-tighter drop-shadow-2xl">
              Engineering <span className="text-secondary">Purity.</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Decorative Branding - Visible always */}
      <div className="absolute bottom-10 left-10 z-20 hidden lg:block">
        <div className="flex items-center gap-4 text-white/40 border-l-2 border-white/20 pl-6 py-2">
           <span className="text-[10px] font-black uppercase tracking-[0.5em]">EST. 1999 // GLOBAL LEADER</span>
        </div>
      </div>
    </section>
  );
};
