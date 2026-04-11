
"use client"

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const Hero = () => {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative w-full min-h-[50vh] md:min-h-[75vh] flex items-center overflow-hidden border-b border-accent/10">
      {/* Background Image - Shown Clearly */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={heroImage?.imageUrl || ''}
          alt="Aqua Safe Water Technologies Banner"
          fill
          className="object-cover"
          priority
          data-ai-hint="water treatment facility"
        />
      </div>

      {/* Content Container - Empty to show banner clearly */}
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* All text and buttons removed as requested */}
      </div>
    </section>
  );
};
