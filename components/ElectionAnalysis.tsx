
import React, { useState } from 'react';
import { LGAData, Emirate } from '../types';
import { COLORS } from '../constants';
import { Sliders, RefreshCw, CheckCircle2, AlertCircle, Settings2, ChevronDown, ChevronUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine, CartesianGrid } from 'recharts';

interface ElectionAnalysisProps {
  lgaData: LGAData[];
}

const ElectionAnalysis: React.FC<ElectionAnalysisProps> = ({ lgaData }) => {
  const [params, setParams] = useState({ agriculture: 5, infrastructure: 5, youth: 5, security: 5 });
  const [weights, setWeights] = useState({ agriculture: 1.5, security: 2.0, youth: 1.2, infrastructure: 0.8 });
  const [activeEmirate, setActiveEmirate] = useState<Emirate | 'ALL'>('ALL');
  const [showCalibration, setShowCalibration] = useState(false);

  const calculateSimulatedSupport = (lga: LGAData) => {
    let boost = 0;
    const issues = lga.keyIssues.join(' ').toLowerCase();
    if (issues.includes('agriculture')) boost += (params.agriculture - 5) * weights.agriculture;
    if (issues.includes('security')) boost += (params.security - 5) * weights.security;
    if (lga.youthPopulationPercentage > 58) boost += (params.youth - 5) * weights.youth;
    boost += (params.infrastructure - 5) * weights.infrastructure;
    return Math.min(100, Math.max(0, lga.pastSupportLevel + boost));
  };

  const simulatedData = lgaData.map(lga => ({
    ...lga,
    simulatedSupport: calculateSimulatedSupport(lga)
  })).filter(lga => activeEmirate === 'ALL' || lga.emirate === activeEmirate);

  const averageSimulated = simulatedData.reduce((acc, curr) => acc + curr.simulatedSupport, 0) / simulatedData.length;

  const cardClass = "p-6 rounded-xl shadow-sm border transition-all duration-300 dark:bg-navy-800/50 dark:border-white/10 bg-white border-gray-100 dark:backdrop-blur-md";

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6 animate-fade-in">
      <div className="w-full lg:w-1/3 space-y-6">
        <div className={cardClass}>
          <h2 className="text-xl font-bold dark:text-white text-gray-800 flex items-center gap-2 american-header mb-4">
            <Sliders className="text-emerald-500" /> Policy Simulator
          </h2>
          <div className="space-y-5">
            {['agriculture', 'security', 'youth', 'infrastructure'].map(key => (
               <div key={key}>
                 <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2 dark:text-gray-400">
                   <span>{key} focus</span>
                   <span className="text-emerald-500">{(params as any)[key]}</span>
                 </div>
                 <input 
                   type="range" min="1" max="10" 
                   value={(params as any)[key]}
                   onChange={(e) => setParams({...params, [key]: parseInt(e.target.value)})}
                   className="w-full h-1.5 bg-gray-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                 />
               </div>
            ))}
          </div>
          <button 
            onClick={() => setParams({ agriculture: 5, infrastructure: 5, youth: 5, security: 5 })}
            className="mt-6 w-full py-2 px-4 border dark:border-white/10 dark:text-gray-300 rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-white/5 transition-colors flex items-center justify-center gap-2"
          >
            <RefreshCw size={14} /> Reset Scenario
          </button>
        </div>

        <div className="bg-emerald-900 dark:bg-navy-800 text-white p-6 rounded-xl shadow-lg border border-white/5">
          <h3 className="font-bold flex items-center gap-2 mb-3 text-emerald-400">
            <CheckCircle2 size={18} /> Projected State Avg
          </h3>
          <div className="text-4xl font-bold american-header">{averageSimulated.toFixed(1)}%</div>
          <p className="text-xs text-emerald-300/80 mt-2">Based on current LGA volatility and simulated policy weights.</p>
        </div>
      </div>

      <div className="w-full lg:w-2/3 flex flex-col gap-6">
        <div className={cardClass}>
           <h3 className="text-lg font-bold dark:text-white text-gray-800 mb-6 american-header">LGA Vote Share Impact</h3>
           <div className="h-[500px]">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={simulatedData} layout="vertical">
                 <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.05)" />
                 <XAxis type="number" domain={[0, 100]} hide />
                 <YAxis dataKey="name" type="category" width={100} stroke="#888" fontSize={11} />
                 <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                 <Bar dataKey="simulatedSupport" barSize={14} radius={[0, 4, 4, 0]}>
                   {simulatedData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.simulatedSupport < 50 ? COLORS.danger : COLORS.primary} />
                   ))}
                 </Bar>
                 <ReferenceLine x={50} stroke="rgba(255,255,255,0.2)" strokeDasharray="3 3" label={{ position: 'top', value: 'Win Line', fill: '#888', fontSize: 10 }} />
               </BarChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ElectionAnalysis;
