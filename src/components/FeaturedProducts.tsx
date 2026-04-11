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
    <section id="products" className="py-24 bg-white">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            const img = PlaceHolderImages.find(p => p.id === product.imageKey);
            return (
              <Link key={product.id} href={`/products/${product.id}`} className="group block">
                <Card className="relative h-full border-none rounded-none bg-zinc-950 shadow-xl overflow-hidden flex flex-col transition-all duration-300 hover:shadow-2xl hover:ring-1 hover:ring-primary/30">
                  {/* Compact Image Container */}
                  <div className="relative w-full aspect-[4/3] bg-white">
                    <div className="absolute inset-0 bg-gradient-to-br from-zinc-50 to-white opacity-50" />
                    <Image 
                      src={img?.imageUrl || ''}
                      alt={product.name}
                      fill
                      className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                      data-ai-hint={img?.imageHint}
                    />
                    <div className="absolute top-3 left-3 flex gap-0.5">
                      {[1,2,3,4,5].map(i => <Star key={i} className="w-2.5 h-2.5 fill-primary text-primary" />)}
                    </div>
                  </div>
                  
                  {/* Content Area */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <p className="text-[9px] font-black text-primary uppercase tracking-[0.25em]">{product.category}</p>
                      <h4 className="text-xl font-headline font-black text-white lowercase tracking-tight group-hover:text-primary transition-colors">
                        {product.name}
                      </h4>
                      <div className="inline-block border-l-2 border-green-500 pl-2">
                        <p className="text-[10px] font-bold text-green-500 uppercase tracking-wide">
                          {product.tag}
                        </p>
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-white/5 space-y-4">
                      <div className="flex justify-between items-end">
                        <div className="flex flex-col">
                          <span className="text-[8px] text-zinc-500 uppercase font-black tracking-widest">Starting Price</span>
                          <span className="text-xl font-black text-white">₹{product.price}*</span>
                        </div>
                      </div>
                      <Button className="w-full bg-primary hover:bg-primary/90 text-white font-black rounded-none h-10 uppercase tracking-widest text-[10px] border-none shadow-lg shadow-primary/10">
                        View Details
                      </Button>
                    </div>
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
