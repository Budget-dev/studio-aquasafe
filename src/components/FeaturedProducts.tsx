
"use client"

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const products = [
  {
    id: 'zen-x-super',
    name: 'zen-x super',
    category: 'Industrial RO System',
    price: '2,09,000',
    tag: 'Govt. Subsidy available',
    imageKey: 'zen-x-super'
  },
  {
    id: 'royal-pearl',
    name: 'royal pearl',
    category: 'Commercial Purifier',
    price: '2,07,000',
    tag: 'Govt. Subsidy available',
    imageKey: 'royal-pearl'
  },
  {
    id: 'proton-cloud',
    name: 'proton+ cloud',
    category: 'Smart Water Tech',
    price: '2,15,000',
    tag: 'Govt. Subsidy available',
    imageKey: 'proton-cloud'
  },
  {
    id: 'magna-max',
    name: 'magna max',
    category: 'Heavy Duty Unit',
    price: '1,88,000',
    tag: 'Govt. Subsidy available',
    imageKey: 'magna-max'
  }
];

export const FeaturedProducts = () => {
  return (
    <section id="products" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-4xl md:text-5xl font-headline font-extrabold text-foreground mb-4">
            Our <span className="text-primary">Products</span>
          </h3>
          <p className="text-muted-foreground">Premium water solutions engineered for excellence.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            const img = PlaceHolderImages.find(p => p.id === product.imageKey);
            return (
              <Link key={product.id} href={`/products/${product.id}`} className="group">
                <Card className="border border-border/50 rounded-sm overflow-hidden flex flex-col items-center bg-white shadow-none transition-all hover:shadow-lg p-4 text-center h-full">
                  <div className="relative w-full aspect-[4/3] mb-8 overflow-hidden">
                    <Image 
                      src={img?.imageUrl || ''}
                      alt={product.name}
                      fill
                      className="object-contain transition-transform group-hover:scale-105"
                      data-ai-hint={img?.imageHint}
                    />
                  </div>
                  
                  <div className="space-y-1 mb-8 flex-1">
                    <h4 className="text-lg font-bold text-foreground lowercase tracking-tight">{product.name}</h4>
                    <p className="text-xs font-bold text-green-600">
                      {product.tag}
                    </p>
                  </div>

                  <div className="w-full">
                    <Button className="w-full bg-black hover:bg-zinc-900 text-white font-bold rounded-sm h-11 text-sm">
                      From ₹{product.price}
                    </Button>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
