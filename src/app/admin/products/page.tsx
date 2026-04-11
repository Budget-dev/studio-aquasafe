'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Search, Filter, MoreVertical, Edit2, Trash2, Droplets } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function AdminProducts() {
  const machines = [
    { id: 'zen-x', name: 'ZEN-X SUPER RO', category: 'Industrial', stock: 12, price: '₹2,09,000' },
    { id: 'royal-pearl', name: 'ROYAL PEARL', category: 'Domestic', stock: 45, price: '₹2,07,000' },
    { id: 'proton', name: 'PROTON+ CLOUD', category: 'Smart', stock: 8, price: '₹2,15,000' },
    { id: 'magna', name: 'MAGNA MAX', category: 'Commercial', stock: 5, price: '₹1,88,000' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-black uppercase tracking-tight text-foreground">Machine Inventory</h1>
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mt-2">Manage your purification systems and technologies</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-white font-black rounded-none h-12 px-8 uppercase tracking-widest text-xs shadow-xl shadow-primary/20">
          <Plus className="w-4 h-4 mr-2" /> ADD NEW MACHINE
        </Button>
      </div>

      <Card className="border-none shadow-sm rounded-none bg-white p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
           <div className="relative flex-1">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
             <Input className="pl-12 rounded-none border-accent/20 h-12 uppercase text-[10px] font-bold tracking-widest" placeholder="Search machines by model or category..." />
           </div>
           <Button variant="outline" className="rounded-none h-12 px-6 font-bold uppercase tracking-widest text-xs border-accent/20">
             <Filter className="w-4 h-4 mr-2" /> FILTERS
           </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-accent/10">
                <th className="pb-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Machine Info</th>
                <th className="pb-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Category</th>
                <th className="pb-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Stock Status</th>
                <th className="pb-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Base Price</th>
                <th className="pb-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-accent/5">
              {machines.map((machine) => (
                <tr key={machine.id} className="group hover:bg-muted/30 transition-colors">
                  <td className="py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/5 flex items-center justify-center text-primary">
                        <Droplets className="w-6 h-6" />
                      </div>
                      <span className="text-sm font-black uppercase tracking-tight">{machine.name}</span>
                    </div>
                  </td>
                  <td className="py-6">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-accent/10 text-primary">
                      {machine.category}
                    </span>
                  </td>
                  <td className="py-6">
                    <div className="flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-green-500" />
                       <span className="text-xs font-bold">{machine.stock} Units Available</span>
                    </div>
                  </td>
                  <td className="py-6">
                    <span className="text-sm font-black text-foreground">{machine.price}</span>
                  </td>
                  <td className="py-6">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="hover:bg-muted text-muted-foreground">
                          <MoreVertical className="w-5 h-5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="rounded-none border-accent/10 bg-white">
                        <DropdownMenuItem className="focus:bg-primary/5 focus:text-primary cursor-pointer text-[10px] font-bold uppercase tracking-widest p-3">
                          <Edit2 className="w-4 h-4 mr-2" /> EDIT DETAILS
                        </DropdownMenuItem>
                        <DropdownMenuItem className="focus:bg-destructive/5 focus:text-destructive cursor-pointer text-[10px] font-bold uppercase tracking-widest p-3">
                          <Trash2 className="w-4 h-4 mr-2" /> DELETE MACHINE
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
