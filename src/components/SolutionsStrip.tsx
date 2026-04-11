"use client"

import React from 'react';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowUpRight } from 'lucide-react';

const solutions = [
  {
    title: 'Compact Sewage Treatment Plant',
    desc: 'Sustainable wastewater recycling for residential and commercial complexes.',
    imageKey: 'solution-stp'
  },
  {
    title: 'Commercial RO Plant',
    desc: 'High-performance reverse osmosis systems for high-volume purification.',
    imageKey: 'solution-ro'
  },
  {
    title: 'Compact Effluent Treatment Plant',
    desc: 'Advanced ETP solutions for industrial waste disposal compliance.',
    imageKey: 'solution-etp'
  }
];

export const SolutionsStrip = () => {
  return (
    <section className="py-24 bg-accent/5">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-secondary font-bold tracking-widest text-sm uppercase">Engineered Excellence</h2>
          <h3 className="text-4xl md:text-5xl font-headline font-extrabold text-foreground">
            Solutions <span className="text-primary">We Deliver</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {solutions.map((sol, idx) => {
            const img = PlaceHolderImages.find(p => p.id === sol.imageKey);
            return (
              <Card key={idx} className="group overflow-hidden rounded-[2.5rem] border-none shadow-xl hover:shadow-2xl transition-all duration-500">
                <div className="relative h-64 overflow-hidden">
                   <Image 
                    src={img?.imageUrl || ''}
                    alt={sol.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/80 to-transparent" />
                   <div className="absolute bottom-6 left-6 right-6">
                      <CardTitle className="text-white text-xl font-headline">{sol.title}</CardTitle>
                   </div>
                </div>
                <CardContent className="p-8 space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {sol.desc}
                  </p>
                  <Button variant="ghost" className="p-0 h-auto text-primary font-bold hover:bg-transparent group-hover:text-secondary transition-colors">
                    LEARN MORE <ArrowUpRight className="ml-2 w-4 h-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
