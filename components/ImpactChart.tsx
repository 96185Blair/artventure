import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ImpactData } from '../types';

const data: ImpactData[] = [
  { year: '2025', graduates: 50, businessesLaunched: 12, avgRevenue: 5000 },
  { year: '2026', graduates: 120, businessesLaunched: 45, avgRevenue: 12000 },
  { year: '2027', graduates: 250, businessesLaunched: 110, avgRevenue: 28000 },
  { year: '2028', graduates: 400, businessesLaunched: 210, avgRevenue: 45000 },
];

const ImpactChart: React.FC = () => {
  return (
    <div className="w-full h-[400px] border border-gray-100 p-6 bg-white shadow-sm">
      <div className="mb-6 border-b border-gray-100 pb-4">
        <h3 className="text-lg font-serif font-bold text-gray-900">预计增长模型</h3>
        <p className="text-xs text-gray-500 uppercase tracking-wider">校友影响力分析</p>
      </div>
      
      <ResponsiveContainer width="100%" height="80%">
        <BarChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
          <XAxis 
            dataKey="year" 
            stroke="#9ca3af" 
            tick={{fill: '#4b5563', fontSize: 12}} 
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            yAxisId="left" 
            orientation="left" 
            stroke="#9ca3af" 
            tick={{fill: '#4b5563', fontSize: 12}}
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            yAxisId="right" 
            orientation="right" 
            stroke="#9ca3af" 
            tick={{fill: '#4b5563', fontSize: 12}}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', color: '#111827', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
            itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
            formatter={(value: number, name: string) => {
              if (name === "Ventures Launched") return [value, "孵化企业数"];
              if (name === "Avg. Revenue ($)") return [`$${value}`, "平均营收"];
              return [value, name];
            }}
            labelFormatter={(label) => `${label} 年度`}
          />
          <Legend 
            iconType="rect" 
            wrapperStyle={{ paddingTop: '20px' }}
            formatter={(value) => {
               if (value === "Ventures Launched") return "孵化企业数";
               if (value === "Avg. Revenue ($)") return "平均营收 ($)";
               return value;
            }}
          />
          <Bar yAxisId="left" dataKey="businessesLaunched" name="Ventures Launched" fill="#111827" />
          <Bar yAxisId="right" dataKey="avgRevenue" name="Avg. Revenue ($)" fill="#991b1b" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ImpactChart;