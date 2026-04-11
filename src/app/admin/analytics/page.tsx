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
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight, 
  IndianRupee, 
  CreditCard,
  Target,
  Activity
} from 'lucide-react';

const revenueData = [
  { month: 'Jan', income: 450000, expenses: 320000 },
  { month: 'Feb', income: 520000, expenses: 380000 },
  { month: 'Mar', income: 480000, expenses: 350000 },
  { month: 'Apr', income: 610000, expenses: 410000 },
  { month: 'May', income: 590000, expenses: 400000 },
  { month: 'Jun', income: 750000, expenses: 480000 },
  { month: 'Jul', income: 820000, expenses: 510000 },
];

const machineSalesData = [
  { name: 'Industrial RO', value: 45, color: '#0077B6' },
  { name: 'Domestic Purifiers', value: 30, color: '#00B4D8' },
  { name: 'Spare Parts', value: 15, color: '#90E0EF' },
  { name: 'Maintenance', value: 10, color: '#03045E' },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-headline font-black uppercase tracking-tight text-slate-900">Income Analytics</h1>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mt-2 flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" /> Comprehensive financial performance tracking
          </p>
        </div>
        <div className="flex gap-2">
           <div className="bg-white px-4 py-2 border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-600">Last 30 Days</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Revenue', value: '₹42,20,000', trend: '+18.4%', isUp: true, icon: IndianRupee },
          { label: 'Net Profit', value: '₹14,50,000', trend: '+12.1%', isUp: true, icon: TrendingUp },
          { label: 'Conversion Rate', value: '5.2%', trend: '-0.8%', isUp: false, icon: Target },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-sm rounded-none bg-white p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-125 transition-transform">
               <stat.icon className="w-16 h-16" />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">{stat.label}</p>
            <div className="flex items-end justify-between">
              <h3 className="text-3xl font-black text-slate-900">{stat.value}</h3>
              <div className={`flex items-center text-[10px] font-black uppercase ${stat.isUp ? 'text-green-600' : 'text-destructive'}`}>
                {stat.isUp ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                {stat.trend}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Growth Chart */}
        <Card className="lg:col-span-8 border-none shadow-sm rounded-none bg-white p-8">
          <div className="flex justify-between items-center mb-8">
             <div>
               <h3 className="text-sm font-black uppercase tracking-widest text-slate-900">Revenue Growth</h3>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Income vs Expenses (INR)</p>
             </div>
             <div className="flex gap-4">
                <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest">
                   <div className="w-3 h-3 bg-primary" /> Income
                </div>
                <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest">
                   <div className="w-3 h-3 bg-slate-200" /> Expenses
                </div>
             </div>
          </div>
          <div className="h-[400px]">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                   <defs>
                      <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                         <stop offset="5%" stopColor="#0077B6" stopOpacity={0.1}/>
                         <stop offset="95%" stopColor="#0077B6" stopOpacity={0}/>
                      </linearGradient>
                   </defs>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                   <XAxis 
                      dataKey="month" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fontWeight: 800, fill: '#64748B' }} 
                   />
                   <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 10, fontWeight: 800, fill: '#64748B' }}
                   />
                   <Tooltip 
                      contentStyle={{ borderRadius: '0', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 800 }}
                   />
                   <Area type="monotone" dataKey="income" stroke="#0077B6" strokeWidth={4} fillOpacity={1} fill="url(#colorIncome)" />
                   <Area type="monotone" dataKey="expenses" stroke="#E2E8F0" strokeWidth={2} fill="transparent" />
                </AreaChart>
             </ResponsiveContainer>
          </div>
        </Card>

        {/* Sales Distribution */}
        <Card className="lg:col-span-4 border-none shadow-sm rounded-none bg-white p-8">
           <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-8 text-center">Category Share</h3>
           <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                    <Pie
                       data={machineSalesData}
                       cx="50%"
                       cy="50%"
                       innerRadius={60}
                       outerRadius={100}
                       paddingAngle={5}
                       dataKey="value"
                    >
                       {machineSalesData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                       ))}
                    </Pie>
                    <Tooltip />
                 </PieChart>
              </ResponsiveContainer>
           </div>
           <div className="space-y-4 mt-8">
              {machineSalesData.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2" style={{ backgroundColor: item.color }} />
                      <span className="text-slate-500">{item.name}</span>
                   </div>
                   <span className="text-slate-900">{item.value}%</span>
                </div>
              ))}
           </div>
        </Card>
      </div>
    </div>
  );
}
