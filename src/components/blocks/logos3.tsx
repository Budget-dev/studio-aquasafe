"use client"

import React from 'react';
import Image from 'next/image';

interface Logo {
  id: string;
  description: string;
  image: string;
  className?: string;
}

interface Logos3Props {
  heading: string;
  logos: Logo[];
}

export const Logos3 = ({ heading, logos }: Logos3Props) => {
  // Triple the logos to ensure enough content for a seamless scroll on large screens
  const repeatedLogos = [...logos, ...logos, ...logos];

  return (
    <section className="py-12 bg-white border-b border-accent/10 overflow-hidden">
      <div className="container mx-auto px-6">
        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-10">
          {heading}
        </p>
        
        <div className="relative w-full">
          {/* Gradient Overlays for smooth edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />
          
          <div className="flex gap-12 items-center animate-scroll w-max py-2">
            {repeatedLogos.map((logo, index) => (
              <div 
                key={`${logo.id}-${index}`} 
                className="flex flex-col items-center gap-3 shrink-0 group transition-all duration-300"
              >
                <div className="relative h-10 w-40">
                  <Image
                    src={logo.image}
                    alt={logo.description}
                    fill
                    className="object-contain"
                  />
                </div>
                <span className="text-[10px] font-bold text-muted-foreground group-hover:text-primary transition-colors whitespace-nowrap">
                  {logo.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};