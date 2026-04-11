
"use client"

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';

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
    <section id="products" className="py-24 bg-zinc-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-primary/10 text-primary border-primary/20 rounded-none px-4 py-1 uppercase text-[10px] font-bold tracking-[0.2em]">
            Premium Collection
          </Badge>
          <h3 className="text-4xl md:text-5xl font-headline font-extrabold text-foreground lowercase tracking-tighter">
            Our <span className="text-primary">Products</span>
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Engineered for excellence. Experience the next generation of industrial water purification.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => {
            const img = PlaceHolderImages.find(p => p.id === product.imageKey);
            return (
              <Link key={product.id} href={`/products/${product.id}`} className="group block h-full">
                <Card className="relative h-full border-none rounded-none bg-zinc-950 shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col">
                  {/* Image Container with premium background */}
                  <div className="relative w-full aspect-[4/5] overflow-hidden bg-white p-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 to-white opacity-50" />
                    <Image 
                      src={img?.imageUrl || ''}
                      alt={product.name}
                      fill
                      className="object-contain p-4 transition-transform duration-700 group-hover:scale-110"
                      data-ai-hint={img?.imageHint}
                    />
                    <div className="absolute top-4 left-4 flex gap-1">
                      {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-primary text-primary" />)}
                    </div>
                  </div>
                  
                  {/* Content Area */}
                  <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] mb-2">{product.category}</p>
                      <h4 className="text-2xl font-headline font-black text-white lowercase tracking-tight mb-2 group-hover:text-primary transition-colors">
                        {product.name}
                      </h4>
                      <p className="text-xs font-bold text-green-400 border-l-2 border-green-400 pl-2">
                        {product.tag}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-white/10">
                      <div className="flex justify-between items-end mb-4">
                        <span className="text-[10px] text-zinc-400 uppercase font-bold">Starting From</span>
                        <span className="text-2xl font-black text-white">₹{product.price}*</span>
                      </div>
                      <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold rounded-none h-12 uppercase tracking-widest text-xs border-none shadow-xl shadow-primary/20">
                        View Details
                      </Button>
                    </div>
                  </div>

                  {/* Decorative corner element */}
                  <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-primary/20 group-hover:border-primary transition-colors" />
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
