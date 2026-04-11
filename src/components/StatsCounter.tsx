"use client"

import React from 'react';
import { Users, Building2, Calendar, Target } from 'lucide-react';

const stats = [
  { label: 'Happy Customers', value: '10,000+', icon: Users },
  { label: 'Industries Served', value: '2,000+', icon: Building2 },
  { label: 'Years Experience', value: '25+', icon: Calendar },
  { label: 'Projects Done', value: '6,000+', icon: Target },
];

export const StatsCounter = () => {
  return (
    <section className="relative py-20 bg-primary overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-4 group">
              <div className="mx-auto w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:bg-white/20">
                <stat.icon className="w-8 h-8 text-accent" />
              </div>
              <div className="space-y-1">
                <h4 className="text-4xl font-headline font-bold text-white tracking-tight">{stat.value}</h4>
                <p className="text-accent/80 text-sm font-bold uppercase tracking-widest">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
