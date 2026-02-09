
import React from 'react';
import { LGAData, Emirate } from '../types';
import { COLORS } from '../constants';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

interface DemographicsProps {
  lgaData: LGAData[];
}

const Demographics: React.FC<DemographicsProps> = ({ lgaData }) => {
  const emirateData = [Emirate.GWANDU, Emirate.ARGUNGU, Emirate.YAURI, Emirate.ZURU].map(emirate => {
    const lgas = lgaData.filter(l => l.emirate === emirate);
    return {
      name: emirate,
      value: lgas.reduce((acc, curr) => acc + curr.registeredVoters, 0),
      lgaCount: lgas.length,
      avgSupport: lgas.reduce((acc, curr) => acc + curr.pastSupportLevel, 0) / lgas.length
    };
  });

  const cardClass = "p-6 rounded-xl shadow-sm border transition-all duration-300 dark:bg-navy-800/50 dark:border-white/10 bg-white border-gray-100 dark:backdrop-blur-md";

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="mb-6">
        <h2 className="text-2xl font-bold dark:text-white text-gray-800 american-header">Emirate Demographics</h2>
        <p className="text-gray-500 dark:text-gray-400">Vote distribution across the 4 Emirates • Live Analysis</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className={cardClass}>
          <h3 className="font-bold dark:text-white text-gray-800 mb-4">Share of Registered Voters</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={emirateData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {emirateData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={[COLORS.primary, COLORS.secondary, COLORS.accent, '#4b5563'][index % 4]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={cardClass}>
          <h3 className="font-bold dark:text-white text-gray-800 mb-4">Live Support Index by Emirate</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={emirateData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" width={80} stroke="#888" fontSize={12} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="avgSupport" name="Support %" barSize={24} radius={[0, 4, 4, 0]}>
                  {emirateData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.avgSupport > 55 ? COLORS.primary : COLORS.danger} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className={cardClass + " overflow-hidden p-0"}>
         <div className="px-6 py-4 border-b dark:border-white/10 dark:bg-navy-900/40 bg-gray-50">
           <h3 className="font-bold dark:text-white text-gray-800">LGA Intelligence Tracker</h3>
         </div>
         <div className="overflow-x-auto">
           <table className="w-full text-sm text-left">
             <thead className="dark:bg-navy-900/60 bg-gray-50 text-gray-500 uppercase tracking-widest text-[10px] font-bold">
               <tr>
                 <th className="px-6 py-3">LGA</th>
                 <th className="px-6 py-3">Emirate</th>
                 <th className="px-6 py-3">Support Index</th>
                 <th className="px-6 py-3">Status</th>
               </tr>
             </thead>
             <tbody className="divide-y dark:divide-white/5 divide-gray-100">
               {lgaData.sort((a,b) => b.pastSupportLevel - a.pastSupportLevel).map((lga) => (
                 <tr key={lga.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                   <td className="px-6 py-3 font-semibold dark:text-gray-200 text-gray-900">{lga.name}</td>
                   <td className="px-6 py-3 text-gray-500 dark:text-gray-400">{lga.emirate}</td>
                   <td className="px-6 py-3 font-mono">
                     <span className={lga.pastSupportLevel > 60 ? 'text-emerald-500' : lga.pastSupportLevel > 50 ? 'text-amber-500' : 'text-red-500'}>
                       {lga.pastSupportLevel.toFixed(1)}%
                     </span>
                   </td>
                   <td className="px-6 py-3">
                     <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                       lga.pastSupportLevel > 60 ? 'bg-emerald-500/10 text-emerald-500' : 
                       lga.pastSupportLevel > 50 ? 'bg-amber-500/10 text-amber-500' : 'bg-red-500/10 text-red-500'
                     }`}>
                       {lga.pastSupportLevel > 60 ? 'Fortress' : lga.pastSupportLevel > 50 ? 'Stable' : 'Vulnerable'}
                     </span>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>
      </div>
    </div>
  );
};

export default Demographics;
