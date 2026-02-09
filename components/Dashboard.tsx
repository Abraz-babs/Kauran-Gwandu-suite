
import React from 'react';
import { LGAData } from '../types';
import { COLORS } from '../constants';
import { Users, Vote, AlertTriangle, TrendingUp } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

interface DashboardProps {
  lgaData: LGAData[];
}

const Dashboard: React.FC<DashboardProps> = ({ lgaData }) => {
  const totalVoters = lgaData.reduce((acc, curr) => acc + curr.registeredVoters, 0);
  const weightedSupport = lgaData.reduce((acc, curr) => acc + (curr.registeredVoters * curr.pastSupportLevel), 0) / totalVoters;
  const lowSupportAreas = lgaData.filter(l => l.pastSupportLevel < 50).length;

  const cardClass = "p-6 rounded-xl shadow-sm border transition-all duration-300 dark:bg-navy-800/50 dark:border-white/10 bg-white border-gray-100 dark:backdrop-blur-md";

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="mb-8">
        <h2 className="text-2xl font-bold dark:text-white text-gray-800 american-header">Executive Summary</h2>
        <p className="text-gray-500 dark:text-gray-400">Live indicators for the 2027 Re-election Campaign</p>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className={cardClass}>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Projected Voter Base</p>
              <h3 className="text-2xl font-bold dark:text-white text-gray-900 mt-2">{(totalVoters / 1000000).toFixed(2)}M</h3>
            </div>
            <div className="p-2 bg-emerald-100 dark:bg-emerald-500/20 rounded-lg text-emerald-600 dark:text-emerald-400">
              <Users size={20} />
            </div>
          </div>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2 font-medium">+12% from 2023</p>
        </div>

        <div className={cardClass}>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Current Approval</p>
              <h3 className="text-2xl font-bold dark:text-white text-gray-900 mt-2">{weightedSupport.toFixed(1)}%</h3>
            </div>
            <div className="p-2 bg-blue-100 dark:bg-blue-500/20 rounded-lg text-blue-600 dark:text-blue-400">
              <Vote size={20} />
            </div>
          </div>
          <div className="w-full bg-gray-200 dark:bg-white/10 rounded-full h-1.5 mt-3">
            <div className="bg-blue-600 dark:bg-blue-400 h-1.5 rounded-full transition-all duration-1000" style={{ width: `${weightedSupport}%` }}></div>
          </div>
        </div>

        <div className={cardClass}>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Critical LGAs</p>
              <h3 className="text-2xl font-bold dark:text-white text-gray-900 mt-2">{lowSupportAreas}</h3>
            </div>
            <div className="p-2 bg-amber-100 dark:bg-amber-500/20 rounded-lg text-amber-600 dark:text-amber-400">
              <AlertTriangle size={20} />
            </div>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Areas needing immediate intervention</p>
        </div>

        <div className={cardClass}>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Win Probability</p>
              <h3 className="text-2xl font-bold dark:text-white text-gray-900 mt-2">High</h3>
            </div>
            <div className="p-2 bg-purple-100 dark:bg-purple-500/20 rounded-lg text-purple-600 dark:text-purple-400">
              <TrendingUp size={20} />
            </div>
          </div>
          <p className="text-xs text-purple-600 dark:text-purple-400 mt-2 font-medium">AI Confidence: 82%</p>
        </div>
      </div>

      {/* Chart */}
      <div className={cardClass}>
        <h3 className="text-lg font-semibold dark:text-white text-gray-800 mb-4">Real-time Support Projection</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={[{ year: 2015, support: 55 }, { year: 2019, support: 62 }, { year: 2023, support: 58 }, { year: 2027, support: weightedSupport }]}>
              <defs>
                <linearGradient id="colorSupport" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="year" stroke="#888" fontSize={12} />
              <YAxis domain={[0, 100]} stroke="#888" fontSize={12} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
              />
              <Area 
                type="monotone" 
                dataKey="support" 
                stroke={COLORS.primary} 
                fillOpacity={1} 
                fill="url(#colorSupport)" 
                animationDuration={2000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
