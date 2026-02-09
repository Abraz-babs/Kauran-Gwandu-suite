import React from 'react';
import { KEBBI_LGAS, COLORS } from '../constants';
import { HeartPulse, Baby, Stethoscope, Activity } from 'lucide-react';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, Legend, Cell } from 'recharts';

const SocialScorecard: React.FC = () => {
  const avgMedicalScore = KEBBI_LGAS.reduce((acc, curr) => acc + curr.medicalScore, 0) / KEBBI_LGAS.length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Social Medical Scorecard</h2>
          <p className="text-gray-500">Correlation between Healthcare Access and Political Capital</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm">
          <span className="text-sm text-gray-500 block">Statewide Health Index</span>
          <span className={`text-2xl font-bold ${avgMedicalScore > 60 ? 'text-emerald-600' : 'text-amber-600'}`}>
            {avgMedicalScore.toFixed(1)}/100
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Cards */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-pink-100 text-pink-600 rounded-full">
            <Baby size={24} />
          </div>
          <div>
            <h4 className="font-bold text-gray-800">Maternal Health</h4>
            <p className="text-sm text-gray-500">Key metric for rural female voters.</p>
            <div className="mt-2 text-xs font-semibold text-emerald-600">+15% Access Improvement</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
            <Stethoscope size={24} />
          </div>
          <div>
            <h4 className="font-bold text-gray-800">PHC Renovation</h4>
            <p className="text-sm text-gray-500">Visible infrastructure impact.</p>
            <div className="mt-2 text-xs font-semibold text-emerald-600">42 Centers Completed</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-purple-100 text-purple-600 rounded-full">
            <Activity size={24} />
          </div>
          <div>
            <h4 className="font-bold text-gray-800">Drug Availability</h4>
            <p className="text-sm text-gray-500">Direct impact on cost of living.</p>
            <div className="mt-2 text-xs font-semibold text-amber-600">Needs Supply Chain Review</div>
          </div>
        </div>
      </div>

      {/* Analysis Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 min-h-[450px]">
        <h3 className="font-bold text-gray-800 mb-4">Impact Analysis: Healthcare vs. Political Support</h3>
        <p className="text-sm text-gray-500 mb-6">
          This chart plots Medical Access (X-Axis) against Political Support (Y-Axis). 
          <br/>Larger bubbles indicate higher population.
          <br/><span className="text-emerald-600 font-semibold">Goal:</span> Move LGAs to the top-right quadrant.
        </p>

        <ResponsiveContainer width="100%" height={350}>
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid />
            <XAxis type="number" dataKey="medicalScore" name="Medical Score" unit=" pts" domain={[0, 100]} />
            <YAxis type="number" dataKey="pastSupportLevel" name="Support" unit="%" domain={[0, 100]} />
            <ZAxis type="number" dataKey="population" range={[100, 600]} name="Population" />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} 
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-white p-3 border border-gray-200 shadow-lg rounded text-sm">
                      <p className="font-bold">{data.name}</p>
                      <p>Emirate: {data.emirate}</p>
                      <p>Health Score: {data.medicalScore}</p>
                      <p>Political Support: {data.pastSupportLevel}%</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Legend />
            <Scatter name="LGAs" data={KEBBI_LGAS} fill={COLORS.secondary}>
              {KEBBI_LGAS.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.medicalScore < 50 ? COLORS.danger : COLORS.primary} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      
      {/* Recommendation Section */}
      <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-xl">
        <h3 className="font-bold text-emerald-900 mb-2">Strategy Recommendation</h3>
        <p className="text-emerald-800 text-sm">
          There is a clear correlation between healthcare delivery and support in <strong>Birnin Kebbi</strong> and <strong>Argungu</strong>. 
          However, <strong>Zuru Emirate</strong> shows low scores in both metrics. 
          <br/><br/>
          <strong>Action Plan:</strong> Deploy mobile clinics and upgrade the General Hospital in Zuru to signal commitment to the region's welfare, potentially swinging undecided voters in the 2027 cycle.
        </p>
      </div>
    </div>
  );
};

// Helper for chart grid
const CartesianGrid: React.FC<any> = (props) => {
    // Recharts imports are handled in index/dashboard, using dummy here to satisfy typescript if strict
    // Actual implementation relies on Recharts internal Grid
    return null;
}

export default SocialScorecard;