
import React, { useEffect, useState } from 'react';
import { KEBBI_LGAS, COLORS, SOCIAL_PLATFORMS, HASHTAGS } from '../constants';
import { fetchSentimentHistory, fetchAdvancedSentiment, generateSocialStrategies, fetchHashtagSentimentTrends } from '../services/geminiService';
import { SentimentDataPoint, AdvancedSentimentData, SocialStrategy, ThemeType } from '../types';
import { MessageCircle, RefreshCw, BrainCircuit, Info, Copy, TrendingUp, TrendingDown, Sparkles, Loader2, ThumbsUp, ThumbsDown, Hash } from 'lucide-react';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis, Tooltip, Legend, Cell, PieChart, Pie, CartesianGrid, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar } from 'recharts';

interface SocialMediaAnalysisProps {
    theme: ThemeType;
}

const PLATFORM_TRENDS = [
  { period: '2 Months Ago', Facebook: 62, TikTok: 48, 'X (Twitter)': 35, Instagram: 58 },
  { period: 'Last Month', Facebook: 65, TikTok: 52, 'X (Twitter)': 30, Instagram: 60 },
  { period: 'Current', Facebook: 70, TikTok: 55, 'X (Twitter)': 40, Instagram: 65 },
];

const SocialMediaAnalysis: React.FC<SocialMediaAnalysisProps> = ({ theme }) => {
  const avgSentiment = KEBBI_LGAS.reduce((acc, curr) => acc + curr.socialSentimentScore, 0) / KEBBI_LGAS.length;
  const totalReach = "2.4M";

  const [sentimentTrend, setSentimentTrend] = useState<SentimentDataPoint[]>([]);
  const [hashtagTrends, setHashtagTrends] = useState<any[]>([]);
  const [advancedData, setAdvancedData] = useState<AdvancedSentimentData | null>(null);
  const [strategies, setStrategies] = useState<SocialStrategy[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingStrategies, setLoadingStrategies] = useState(false);

  const isDark = theme === 'NAVY_CRYSTAL';
  const cardClass = `p-6 rounded-xl shadow-sm border transition-all duration-300 ${isDark ? 'crystal-card border-white/10' : 'bg-white border-gray-100 shadow-sm'}`;
  const textColor = isDark ? 'text-gray-100' : 'text-gray-800';
  const subTextColor = isDark ? 'text-gray-400' : 'text-gray-500';

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
        const [history, hashtagHistory, advanced] = await Promise.all([
            fetchSentimentHistory(),
            fetchHashtagSentimentTrends(),
            fetchAdvancedSentiment()
        ]);

        if (!history || history.length === 0) {
            const fallback: SentimentDataPoint[] = [
                { month: 'Prev 5', score: 50, keyEvent: 'Data Unavailable' },
                { month: 'Current', score: avgSentiment, keyEvent: 'Current Status' }
            ];
            setSentimentTrend(fallback);
        } else {
            setSentimentTrend(history);
        }

        setHashtagTrends(hashtagHistory);
        setAdvancedData(advanced);

        if (advanced) {
            setLoadingStrategies(true);
            generateSocialStrategies(advanced).then(s => {
                setStrategies(s);
                setLoadingStrategies(false);
            });
        }

    } catch (e) {
        console.error("Error loading social data", e);
        setLoadingStrategies(false);
    } finally {
        setLoading(false);
    }
  };

  const getEmotionData = () => {
      if (!advancedData) return [];
      const e = advancedData.emotions;
      return [
          { subject: 'Joy', A: e.joy, fullMark: 100 },
          { subject: 'Trust', A: e.trust, fullMark: 100 },
          { subject: 'Fear', A: e.fear, fullMark: 100 },
          { subject: 'Sadness', A: e.sadness, fullMark: 100 },
          { subject: 'Anger', A: e.anger, fullMark: 100 },
      ];
  };

  const top3Tags = HASHTAGS.slice(0, 3).map(h => h.tag);

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header Stats */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-2 gap-4">
        <div>
          <h2 className={`text-2xl font-bold flex items-center gap-2 american-header ${textColor}`}>
            <MessageCircle className={isDark ? 'text-crystal-gold' : 'text-emerald-600'} /> Social Intelligence
          </h2>
          <p className={subTextColor}>AI-driven analysis of digital sentiment and online voting trajectory</p>
        </div>
        <div className="flex gap-4 items-center">
            <button onClick={loadData} className={`p-2 rounded-full transition-colors ${isDark ? 'text-crystal-gold hover:bg-white/5' : 'text-emerald-600 hover:bg-emerald-50'}`} title="Refresh Analysis">
                <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
            </button>
            <div className={`${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'} px-4 py-2 rounded-lg border shadow-sm`}>
                <span className="text-[10px] font-bold uppercase tracking-widest block opacity-60">Net Sentiment</span>
                <span className={`text-2xl font-bold ${avgSentiment > 60 ? (isDark ? 'text-crystal-gold' : 'text-emerald-600') : 'text-amber-600'}`}>
                    {avgSentiment.toFixed(1)}/100
                </span>
            </div>
            <div className={`${isDark ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'} px-4 py-2 rounded-lg border shadow-sm`}>
                <span className="text-[10px] font-bold uppercase tracking-widest block opacity-60">Est. Reach</span>
                <span className={`text-2xl font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                    {totalReach}
                </span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
                <div className={cardClass + " flex flex-col"}>
                    <h3 className={`font-bold mb-4 ${textColor}`}>Platform Dominance (Share of Voice)</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={SOCIAL_PLATFORMS}
                                    innerRadius={60}
                                    outerRadius={90}
                                    paddingAngle={5}
                                    dataKey="share"
                                    nameKey="name"
                                >
                                    {SOCIAL_PLATFORMS.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    contentStyle={{ backgroundColor: isDark ? '#0a192f' : '#fff', borderRadius: '8px', border: isDark ? '1px solid rgba(255,255,255,0.1)' : 'none' }}
                                    itemStyle={{ fontSize: '12px' }}
                                />
                                <Legend verticalAlign="bottom" height={36} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className={cardClass + " flex flex-col"}>
                    <h3 className={`font-bold mb-4 ${textColor}`}>Sentiment Trends by Platform (3 Months)</h3>
                    <div className="h-[300px] w-full">
                         <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={PLATFORM_TRENDS} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "rgba(255,255,255,0.05)" : "#f3f4f6"} />
                                <XAxis dataKey="period" tick={{fontSize: 10, fill: isDark ? '#94a3b8' : '#6b7280'}} axisLine={false} tickLine={false} />
                                <YAxis domain={[0, 100]} tick={{fontSize: 10, fill: isDark ? '#94a3b8' : '#6b7280'}} axisLine={false} tickLine={false} />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: isDark ? '#0a192f' : '#fff', border: isDark ? '1px solid rgba(255,255,255,0.1)' : 'none' }}
                                    cursor={{fill: isDark ? 'rgba(255,255,255,0.02)' : '#f9fafb'}}
                                />
                                <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                                {SOCIAL_PLATFORMS.map((platform) => (
                                    <Bar key={platform.name} dataKey={platform.name} fill={platform.color} radius={[4, 4, 0, 0]} maxBarSize={40} />
                                ))}
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className={cardClass + " flex flex-col h-full min-h-[500px]"}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`font-bold ${textColor}`}>AI Sentiment Track (6 Months)</h3>
                  <div className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest opacity-50">
                    <Info size={14} />
                    <span>Live Tracking</span>
                  </div>
                </div>
                {loading ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                        <Loader2 className={`animate-spin mb-2 ${isDark ? 'text-crystal-gold' : 'text-emerald-600'}`} size={24} />
                        <span className="text-xs">Analyzing historical patterns...</span>
                    </div>
                ) : (
                    <div className="flex-1 h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={sentimentTrend} margin={{ top: 10, right: 10, bottom: 0, left: -10 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "rgba(255,255,255,0.05)" : "#f3f4f6"} />
                                <XAxis dataKey="month" tick={{fontSize: 10, fill: isDark ? '#94a3b8' : '#6b7280'}} axisLine={false} tickLine={false} dy={10} />
                                <YAxis domain={[0, 100]} tick={{fontSize: 10, fill: isDark ? '#94a3b8' : '#6b7280'}} axisLine={false} tickLine={false} dx={-10} />
                                <Tooltip 
                                    contentStyle={{ backgroundColor: isDark ? '#0a192f' : '#fff', border: isDark ? '1px solid rgba(255,255,255,0.1)' : 'none' }}
                                    content={({ active, payload, label }) => {
                                        if (active && payload && payload.length) {
                                            const data = payload[0].payload as SentimentDataPoint;
                                            return (
                                                <div className={`${isDark ? 'bg-navy-900 border-white/10' : 'bg-white border-gray-100'} p-4 rounded-xl shadow-xl border min-w-[200px]`}>
                                                    <div className="flex justify-between items-center mb-3 pb-2 border-b border-white/5">
                                                        <span className="font-bold text-sm">{label}</span>
                                                        <span className={`font-bold text-lg ${data.score >= 50 ? 'text-emerald-500' : 'text-red-500'}`}>
                                                            {data.score}
                                                        </span>
                                                    </div>
                                                    <p className="text-[10px] uppercase font-bold tracking-wider opacity-60 mb-1">Key Dynamic</p>
                                                    <p className="text-sm font-medium leading-snug">{data.keyEvent}</p>
                                                </div>
                                            );
                                        }
                                        return null;
                                    }}
                                />
                                <Line type="monotone" dataKey="score" stroke={isDark ? '#ffd700' : COLORS.primary} strokeWidth={3} dot={{ r: 5, fill: isDark ? '#ffd700' : COLORS.primary, strokeWidth: 2, stroke: isDark ? '#0a192f' : '#fff' }} activeDot={{ r: 8, strokeWidth: 0, fill: isDark ? '#fff' : COLORS.accent }} animationDuration={1500} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>
      </div>

      <div className={cardClass}>
          <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                  <Hash className={isDark ? 'text-crystal-gold' : 'text-sky-600'} />
                  <div>
                      <h3 className={`font-bold ${textColor}`}>Hashtag Narrative Impact</h3>
                      <p className={subTextColor}>6-month sentiment tracking for top trending narratives</p>
                  </div>
              </div>
          </div>
          <div className="h-[350px] w-full">
              {loading ? (
                  <div className="h-full flex flex-col items-center justify-center text-gray-400">
                      <Loader2 className={`animate-spin mb-2 ${isDark ? 'text-crystal-gold' : 'text-emerald-600'}`} />
                      <span className="text-xs">Analyzing narrative trajectories...</span>
                  </div>
              ) : (
                  <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={hashtagTrends} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "rgba(255,255,255,0.05)" : "#f3f4f6"} />
                          <XAxis dataKey="month" tick={{fontSize: 10, fill: isDark ? '#94a3b8' : '#6b7280'}} axisLine={false} tickLine={false} />
                          <YAxis domain={[0, 100]} tick={{fontSize: 10, fill: isDark ? '#94a3b8' : '#6b7280'}} axisLine={false} tickLine={false} />
                          <Tooltip contentStyle={{ backgroundColor: isDark ? '#0a192f' : '#fff', border: isDark ? '1px solid rgba(255,255,255,0.1)' : 'none' }} />
                          <Legend verticalAlign="top" align="right" iconType="circle" />
                          <Line type="monotone" dataKey={top3Tags[0]} stroke={isDark ? '#ffd700' : COLORS.primary} strokeWidth={2} dot={{r: 4}} />
                          <Line type="monotone" dataKey={top3Tags[1]} stroke={isDark ? '#38bdf8' : COLORS.secondary} strokeWidth={2} dot={{r: 4}} />
                          <Line type="monotone" dataKey={top3Tags[2]} stroke={isDark ? '#f59e0b' : COLORS.accent} strokeWidth={2} dot={{r: 4}} />
                      </LineChart>
                  </ResponsiveContainer>
              )}
          </div>
      </div>

      <div className={cardClass}>
          <div className="flex items-center gap-2 mb-6">
              <BrainCircuit className={isDark ? 'text-purple-400' : 'text-purple-600'} />
              <div>
                  <h3 className={`font-bold ${textColor}`}>Advanced NLP: Emotion & Topic Analysis</h3>
                  <p className={subTextColor}>Deep learning analysis of linguistic markers in social discourse</p>
              </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="h-[350px]">
                  <h4 className={`text-[10px] font-bold uppercase tracking-widest text-center mb-4 opacity-60 ${textColor}`}>Emotional Tone</h4>
                  <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={getEmotionData()}>
                          <PolarGrid stroke={isDark ? "rgba(255,255,255,0.1)" : "#e5e7eb"} />
                          <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fontWeight: 'bold', fill: isDark ? '#94a3b8' : '#4b5563' }} />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                          <Radar name="Emotion" dataKey="A" stroke={isDark ? '#ffd700' : COLORS.primary} strokeWidth={2} fill={isDark ? '#ffd700' : COLORS.primary} fillOpacity={0.4} />
                          <Tooltip contentStyle={{ backgroundColor: isDark ? '#0a192f' : '#fff', border: isDark ? '1px solid rgba(255,255,255,0.1)' : 'none' }} />
                      </RadarChart>
                  </ResponsiveContainer>
              </div>

              <div className="h-[350px] flex flex-col">
                  <h4 className={`text-[10px] font-bold uppercase tracking-widest text-center mb-4 opacity-60 ${textColor}`}>Sentiment by Topic</h4>
                  <ResponsiveContainer width="100%" height="100%">
                      <BarChart layout="vertical" data={advancedData?.topics || []} margin={{ left: 40, right: 20 }}>
                          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={isDark ? "rgba(255,255,255,0.05)" : "#f3f4f6"} />
                          <XAxis type="number" domain={[0, 100]} hide />
                          <YAxis dataKey="topic" type="category" width={100} tick={{fontSize: 10, fill: isDark ? '#94a3b8' : '#4b5563'}} />
                          <Tooltip 
                              cursor={{fill: isDark ? 'rgba(255,255,255,0.02)' : '#f9fafb'}}
                              content={({ active, payload }) => {
                                  if (active && payload && payload.length) {
                                      const data = payload[0].payload;
                                      return (
                                          <div className={`${isDark ? 'bg-navy-900 border-white/10' : 'bg-white border-gray-100'} p-3 border shadow-lg rounded-lg text-xs min-w-[150px]`}>
                                              <p className="font-bold mb-1">{data.topic}</p>
                                              <div className="flex justify-between items-center mb-1">
                                                  <span className="opacity-60">Sentiment</span>
                                                  <span className={`font-bold ${data.sentiment > 50 ? 'text-emerald-500' : 'text-red-500'}`}>{data.sentiment}/100</span>
                                              </div>
                                              <div className="flex justify-between items-center">
                                                  <span className="opacity-60">Volume</span>
                                                  <span className="font-medium">{data.mentions.toLocaleString()}</span>
                                              </div>
                                          </div>
                                      );
                                  }
                                  return null;
                              }}
                          />
                          <Bar dataKey="sentiment" barSize={20} radius={[0, 4, 4, 0]}>
                              {advancedData?.topics.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.sentiment > 60 ? (isDark ? '#ffd700' : COLORS.primary) : entry.sentiment < 40 ? COLORS.danger : COLORS.accent} />
                              ))}
                          </Bar>
                      </BarChart>
                  </ResponsiveContainer>
              </div>
          </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
            <div className={cardClass + " h-full"}>
                <h3 className={`font-bold mb-4 ${textColor}`}>Trending Narratives</h3>
                <div className="flex flex-col gap-3">
                    {HASHTAGS.map((tag, idx) => (
                        <div key={idx} className={`${isDark ? 'bg-white/5 border-white/5 hover:bg-white/10' : 'bg-gray-50 border-gray-100 hover:shadow-sm'} flex items-center justify-between p-3 rounded-lg border transition-all`}>
                            <div>
                                <p className="font-bold text-sm">{tag.tag}</p>
                                <p className="text-[10px] opacity-60 font-medium">{tag.volume} mentions</p>
                            </div>
                            <div className="flex items-center gap-2">
                                {tag.trend === 'up' && <TrendingUp size={14} className="text-green-500" />}
                                {tag.trend === 'down' && <TrendingDown size={14} className="text-red-500" />}
                                <span className={`w-2 h-2 rounded-full ${
                                    tag.sentiment === 'positive' ? 'bg-green-500' :
                                    tag.sentiment === 'negative' ? 'bg-red-500' :
                                    'bg-gray-400'
                                }`}></span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        <div className="lg:col-span-2">
            <div className={cardClass + " min-h-[400px]"}>
                <div className="mb-6">
                    <h3 className={`font-bold ${textColor}`}>Digital vs. Reality Matrix</h3>
                    <p className={subTextColor}>X: Online Sentiment | Y: Real Ground Support</p>
                </div>
                <div className="h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "rgba(255,255,255,0.05)" : "#f3f4f6"} />
                            <XAxis type="number" dataKey="socialSentimentScore" name="Online" unit="%" domain={[0, 100]} tick={{fontSize: 10, fill: isDark ? '#94a3b8' : '#6b7280'}} />
                            <YAxis type="number" dataKey="pastSupportLevel" name="Real" unit="%" domain={[0, 100]} tick={{fontSize: 10, fill: isDark ? '#94a3b8' : '#6b7280'}} />
                            <ZAxis type="number" dataKey="internetPenetration" range={[50, 400]} />
                            <Tooltip cursor={{ strokeDasharray: '3 3' }} 
                                content={({ active, payload }) => {
                                    if (active && payload && payload.length) {
                                        const data = payload[0].payload;
                                        return (
                                            <div className={`${isDark ? 'bg-navy-900 border-white/10' : 'bg-white border-gray-100'} p-3 border shadow-lg rounded-lg text-xs`}>
                                                <p className="font-bold mb-2">{data.name}</p>
                                                <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                                                    <span className="opacity-60">Online Score:</span>
                                                    <span className={`font-bold text-right ${isDark ? 'text-crystal-gold' : 'text-blue-600'}`}>{data.socialSentimentScore.toFixed(0)}%</span>
                                                    <span className="opacity-60">Real Support:</span>
                                                    <span className="font-bold text-emerald-500 text-right">{data.pastSupportLevel.toFixed(0)}%</span>
                                                </div>
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Scatter name="LGAs" data={KEBBI_LGAS}>
                                {KEBBI_LGAS.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={
                                        entry.socialSentimentScore < 40 ? COLORS.danger : 
                                        entry.socialSentimentScore > 70 ? (isDark ? '#ffd700' : COLORS.primary) : COLORS.accent
                                    } />
                                ))}
                            </Scatter>
                        </ScatterChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
      </div>
      
      <div className="space-y-4 pt-6">
        <h3 className={`text-xl font-bold flex items-center gap-2 american-header ${textColor}`}>
            <Sparkles className={isDark ? 'text-crystal-gold' : 'text-purple-600'} /> AI Crisis & Opportunity Response Manager
        </h3>
        
        {loadingStrategies ? (
            <div className={`p-12 text-center rounded-xl border border-dashed ${isDark ? 'bg-white/5 border-white/10' : 'bg-gray-50 border-gray-200'}`}>
                <Loader2 className={`animate-spin mx-auto mb-2 ${isDark ? 'text-crystal-gold' : 'text-gray-400'}`} />
                <p className={subTextColor}>Generating strategic drafts based on NLP data...</p>
            </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {strategies.map((strategy) => (
                    <div key={strategy.id} className={`p-6 rounded-xl border flex flex-col transition-all transform hover:scale-[1.01] ${
                            strategy.type === 'OPPORTUNITY' 
                            ? (isDark ? 'bg-blue-900/20 border-blue-500/30' : 'bg-blue-50 border-blue-100 shadow-sm') 
                            : (isDark ? 'bg-red-900/20 border-red-500/30' : 'bg-red-50 border-red-100 shadow-sm')
                        }`}>
                        <div className="flex items-center justify-between mb-4">
                            <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest ${
                                strategy.type === 'OPPORTUNITY' 
                                ? (isDark ? 'bg-blue-500 text-white' : 'bg-blue-200 text-blue-800') 
                                : (isDark ? 'bg-red-500 text-white' : 'bg-red-200 text-red-800')
                            }`}>
                                {strategy.type}
                            </span>
                            <span className={`text-[10px] font-bold uppercase tracking-widest opacity-60 ${textColor}`}>
                                {strategy.channel}
                            </span>
                        </div>
                        
                        <h4 className={`font-bold text-lg mb-3 ${textColor}`}>
                            {strategy.title}
                        </h4>

                        <div className={`p-4 rounded-lg border mb-4 italic ${isDark ? 'bg-navy-900/40 border-white/10 text-gray-200' : 'bg-white border-gray-200 text-gray-800'}`}>
                            <p className="text-sm font-medium">"{strategy.draftMessage}"</p>
                        </div>

                        <div className="flex items-center justify-between mt-auto">
                            <p className={`text-xs opacity-80 ${textColor}`}>
                                <strong>Rationale:</strong> {strategy.rationale}
                            </p>
                            <button className={`p-2 rounded-full transition-colors ${isDark ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-black/5 text-gray-400'}`} title="Copy Draft">
                                <Copy size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default SocialMediaAnalysis;
