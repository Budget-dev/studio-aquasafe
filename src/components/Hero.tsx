
"use client"

import React from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export const Hero = () => {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative w-full min-h-[50vh] md:min-h-[75vh] flex items-center overflow-hidden">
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
        {/* All text and buttons removed per request */}
      </div>

      {/* Wave Bottom - Maintained for smooth transition to next section */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-12 md:h-20 fill-background">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"></path>
        </svg>
      </div>
    </section>
  );
};
