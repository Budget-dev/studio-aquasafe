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
  return (
    <section className="py-12 bg-white border-b border-accent/10">
      <div className="container mx-auto px-6">
        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-10">
          {heading}
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 opacity-50 grayscale transition-all">
          {logos.map((logo) => (
            <div key={logo.id} className="flex flex-col items-center gap-2 group hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <div className="relative h-8 w-32">
                <Image
                  src={logo.image}
                  alt={logo.description}
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-[10px] font-bold text-muted-foreground group-hover:text-primary transition-colors">
                {logo.description}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
