'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line 
} from 'recharts';
import { 
  DollarSign, 
  Users, 
  Package, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';

const stats = [
  { label: 'Total Revenue', value: '₹14,52,000', icon: DollarSign, trend: '+12.5%', isUp: true },
  { label: 'Active Orders', value: '24', icon: Package, trend: '+4', isUp: true },
  { label: 'Total Customers', value: '1,248', icon: Users, trend: '+8.2%', isUp: true },
  { label: 'Conversion Rate', value: '4.8%', icon: TrendingUp, trend: '-0.4%', isUp: false },
];

const data = [
  { name: 'Jan', revenue: 450000, users: 400 },
  { name: 'Feb', revenue: 520000, users: 520 },
  { name: 'Mar', revenue: 480000, users: 480 },
  { name: 'Apr', revenue: 610000, users: 650 },
  { name: 'May', revenue: 590000, users: 620 },
  { name: 'Jun', revenue: 750000, users: 800 },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-black uppercase tracking-tight text-foreground">System Overview</h1>
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mt-2">Real-time performance metrics for Aqua Safe Technologies</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm rounded-none bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-black text-foreground">{stat.value}</div>
              <p className={`text-[10px] font-bold mt-1 flex items-center gap-1 uppercase tracking-widest ${stat.isUp ? 'text-green-600' : 'text-destructive'}`}>
                {stat.isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.trend} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Chart */}
        <Card className="border-none shadow-sm rounded-none bg-white p-6">
          <div className="mb-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-foreground">Revenue Analytics</h3>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Monthly income overview in INR</p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#64748B' }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#64748B' }}
                />
                <Tooltip 
                  cursor={{ fill: '#F8FAFC' }}
                  contentStyle={{ borderRadius: '0', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 800 }}
                />
                <Bar dataKey="revenue" fill="#0077B6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* User Engagement Chart */}
        <Card className="border-none shadow-sm rounded-none bg-white p-6">
          <div className="mb-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-foreground">Engagement Flow</h3>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Active users and lead generation tracking</p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#64748B' }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#64748B' }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '0', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 800 }}
                />
                <Line type="monotone" dataKey="users" stroke="#00B4D8" strokeWidth={4} dot={{ r: 4, fill: '#00B4D8' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <Card className="lg:col-span-2 border-none shadow-sm rounded-none bg-white p-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-foreground mb-6">Recent Machine Sales</h3>
            <div className="space-y-4">
              {[
                { name: 'ZEN-X SUPER RO', client: 'Hydro Pure Ltd', status: 'Delivered', price: '₹2,09,000' },
                { name: 'PROTON+ CLOUD', client: 'Oceanic Flow', status: 'Processing', price: '₹2,15,000' },
                { name: 'MAGNA MAX UNIT', client: 'Crystal Tech', status: 'Shipped', price: '₹1,88,000' },
              ].map((sale, i) => (
                <div key={i} className="flex items-center justify-between p-4 border border-accent/10 hover:bg-muted/30 transition-colors">
                  <div className="flex flex-col">
                    <span className="text-xs font-black uppercase tracking-tight">{sale.name}</span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">{sale.client}</span>
                  </div>
                  <div className="flex items-center gap-6">
                     <span className="text-[9px] font-black uppercase tracking-widest bg-primary/10 text-primary px-3 py-1">{sale.status}</span>
                     <span className="text-xs font-black">{sale.price}</span>
                  </div>
                </div>
              ))}
            </div>
         </Card>

         <Card className="border-none shadow-sm rounded-none bg-white p-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-foreground mb-6">Top Machines</h3>
            <div className="space-y-6">
               {[
                 { label: 'ZEN-X SUPER', value: 75 },
                 { label: 'ROYAL PEARL', value: 45 },
                 { label: 'PROTON+', value: 62 },
               ].map((item, i) => (
                 <div key={i} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                      <span>{item.label}</span>
                      <span className="text-primary">{item.value}% Sold</span>
                    </div>
                    <div className="h-1.5 w-full bg-muted overflow-hidden">
                       <div className="h-full bg-primary" style={{ width: `${item.value}%` }} />
                    </div>
                 </div>
               ))}
            </div>
         </Card>
      </div>
    </div>
  );
}
