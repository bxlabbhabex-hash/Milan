
import React from 'react';
import { DeepMatchInsight } from '../types';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer 
} from 'recharts';

interface CelestialInsightProps {
  insight: DeepMatchInsight;
  onClose?: () => void;
  inline?: boolean;
}

const MetricLabel: React.FC<{ label: string; score: number; color: string }> = ({ label, score, color }) => (
  <div className="flex justify-between items-center py-2 border-b border-white/5">
    <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{label}</span>
    <span className={`text-xs font-bold ${color}`}>{score}%</span>
  </div>
);

const CelestialInsight: React.FC<CelestialInsightProps> = ({ insight, onClose, inline = false }) => {
  const chartData = [
    { subject: 'Values', A: insight.sharedValuesScore, fullMark: 100 },
    { subject: 'Comm.', A: insight.communicationSyncScore, fullMark: 100 },
    { subject: 'Goals', A: insight.lifeGoalsAlignmentScore, fullMark: 100 },
    { subject: 'EQ', A: insight.emotionalIntelligenceScore, fullMark: 100 },
    { subject: 'Growth', A: insight.growthMindsetScore, fullMark: 100 },
  ];

  const averageResonance = Math.round(
    (insight.sharedValuesScore + insight.communicationSyncScore + insight.lifeGoalsAlignmentScore + insight.emotionalIntelligenceScore + insight.growthMindsetScore) / 5
  );

  const containerClasses = inline 
    ? "w-full glass rounded-[4rem] border border-rose-500/30 shadow-[0_0_100px_rgba(225,29,72,0.15)] relative overflow-hidden" 
    : "max-w-4xl w-full glass rounded-[3rem] border border-rose-500/30 shadow-[0_0_100px_rgba(225,29,72,0.2)] relative overflow-hidden max-h-[90vh] overflow-y-auto custom-scrollbar";

  const Content = (
    <>
      {/* Animated Sparkles Background */}
      <div className="absolute top-0 right-0 p-12 opacity-10 -z-10 scale-150 rotate-12">
        <i className="fa-solid fa-wand-magic-sparkles text-[12rem] text-rose-500"></i>
      </div>

      <div className="p-8 md:p-14">
        <div className="flex justify-between items-start mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-500/15 rounded-full border border-rose-500/30 mb-4">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse shadow-[0_0_8px_#e11d48]"></span>
              <span className="text-[9px] font-black text-rose-500 uppercase tracking-[0.3em]">AI Psychographic Alignment</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">Celestial Synthesis</h2>
            <p className="text-slate-500 text-xs mt-2 uppercase tracking-widest font-bold">Processed by Gemini 3 Pro Cluster</p>
          </div>
          {onClose && !inline && (
            <button 
              onClick={onClose}
              className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-rose-600 transition-all group"
            >
              <i className="fa-solid fa-xmark text-xl group-hover:rotate-90 transition-transform"></i>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Chart and Metrics */}
          <div className="lg:col-span-5 space-y-10">
            <div className="glass bg-white/[0.02] p-8 rounded-[3rem] border-white/5 relative overflow-hidden h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10, fontWeight: 'bold' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="Compatibility"
                    dataKey="A"
                    stroke="#e11d48"
                    fill="#e11d48"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <p className="text-[8px] font-black text-rose-500 uppercase tracking-[0.2em]">Overall</p>
                  <p className="text-2xl font-black text-white">{averageResonance}%</p>
                </div>
              </div>
            </div>

            <div className="space-y-2 glass p-6 rounded-[2rem] border-white/5">
              <MetricLabel label="Shared Values" score={insight.sharedValuesScore} color="text-emerald-400" />
              <MetricLabel label="Communication" score={insight.communicationSyncScore} color="text-sky-400" />
              <MetricLabel label="Life Trajectory" score={insight.lifeGoalsAlignmentScore} color="text-amber-400" />
              <MetricLabel label="Emotional Intelligence" score={insight.emotionalIntelligenceScore} color="text-rose-400" />
              <MetricLabel label="Growth Mindset" score={insight.growthMindsetScore} color="text-indigo-400" />
            </div>
          </div>

          {/* Right: Narrative and Reasoning */}
          <div className="lg:col-span-7 space-y-10">
            <div className="p-8 md:p-12 bg-rose-600/5 border border-rose-500/20 rounded-[3rem] relative group overflow-hidden">
              <div className="absolute top-0 left-0 w-20 h-20 bg-rose-500/10 blur-3xl -z-10"></div>
              <h3 className="text-[10px] font-black text-rose-500 uppercase tracking-[0.4em] mb-6 flex items-center">
                <i className="fa-solid fa-feather-pointed mr-3"></i> Celestial Narrative
              </h3>
              <p className="text-lg md:text-xl text-slate-200 italic font-serif leading-relaxed mb-6">
                "{insight.compatibilityNarrative}"
              </p>
              <div className="h-0.5 w-16 bg-rose-500/30 rounded-full"></div>
              <p className="text-xs text-slate-400 mt-6 leading-relaxed font-medium">
                {insight.summary}
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] px-2">Deep Logic Traces</h3>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { title: 'Values Alignment', content: insight.reasoning.values, color: 'border-emerald-500/20' },
                  { title: 'Communication Pulse', content: insight.reasoning.communication, color: 'border-sky-500/20' },
                  { title: 'Goal Integration', content: insight.reasoning.goals, color: 'border-amber-500/20' }
                ].map((trace, i) => (
                  <div key={i} className={`p-6 glass rounded-[2rem] border ${trace.color} hover:bg-white/[0.03] transition-all`}>
                    <h4 className="text-[10px] font-bold text-white uppercase tracking-widest mb-2">{trace.title}</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed italic">"{trace.content}"</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {!inline && (
          <div className="mt-16 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-rose-500 shadow-[0_0_15px_rgba(225,29,72,0.3)]">
                <i className="fa-solid fa-infinity text-xl"></i>
              </div>
              <div>
                <p className="text-[10px] font-black text-white uppercase tracking-widest leading-none mb-1">Soul Bound Verification</p>
                <p className="text-[8px] text-slate-500 uppercase font-bold tracking-widest">Calculated via 128-bit Resonance Hash</p>
              </div>
            </div>
            {onClose && (
              <button 
                onClick={onClose}
                className="bg-white text-slate-950 px-12 py-5 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] hover:bg-rose-600 hover:text-white transition-all shadow-2xl shadow-rose-900/40"
              >
                Seal Analysis
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );

  if (inline) {
    return <div className={containerClasses}>{Content}</div>;
  }

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4 md:p-8 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-500">
      <div className={containerClasses}>{Content}</div>
    </div>
  );
};

export default CelestialInsight;
