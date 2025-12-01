import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { AnalysisResult, GroundingSource } from '../types';
import { FileText, ExternalLink, BookOpen, TrendingUp, AlertCircle, Globe, MapPin, Tag } from 'lucide-react';

interface DashboardProps {
  data: AnalysisResult;
  sources: GroundingSource[];
}

const COLORS = ['#0ea5e9', '#22c55e', '#eab308', '#f97316', '#ef4444', '#8b5cf6'];

const Dashboard: React.FC<DashboardProps> = ({ data, sources }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Global Summary */}
      <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-bold text-slate-800">Synthèse Générale</h2>
        </div>
        <p className="text-slate-600 leading-relaxed whitespace-pre-line mb-4">
          {data.summary}
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          {data.keyFindings.map((finding, idx) => (
             <span key={idx} className="bg-slate-100 text-slate-700 text-xs font-medium px-2.5 py-0.5 rounded border border-slate-200">
               {finding}
             </span>
          ))}
        </div>
      </section>

      {/* GEOGRAPHICAL BREAKDOWN */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* International */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Globe className="w-24 h-24 text-blue-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
            <Globe className="w-5 h-5 text-blue-500" /> International
          </h3>
          <p className="text-sm text-slate-600 mb-3 leading-relaxed">{data.geoBreakdown.international.summary}</p>
          <ul className="space-y-1">
            {data.geoBreakdown.international.keyStats.map((stat, i) => (
              <li key={i} className="text-xs text-blue-700 font-medium bg-blue-50 p-2 rounded">{stat}</li>
            ))}
          </ul>
        </div>

        {/* Africa */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <MapPin className="w-24 h-24 text-emerald-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-emerald-500" /> Afrique
          </h3>
          <p className="text-sm text-slate-600 mb-3 leading-relaxed">{data.geoBreakdown.africa.summary}</p>
          <ul className="space-y-1">
            {data.geoBreakdown.africa.keyStats.map((stat, i) => (
              <li key={i} className="text-xs text-emerald-700 font-medium bg-emerald-50 p-2 rounded">{stat}</li>
            ))}
          </ul>
        </div>

        {/* Benin (Priority) */}
        <div className="bg-white rounded-xl border-2 border-amber-400 p-5 shadow-md relative overflow-hidden ring-4 ring-amber-500/10">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <MapPin className="w-24 h-24 text-amber-600" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-amber-100 text-amber-700 text-xs">BJ</span>
            Bénin (Focus)
          </h3>
          <p className="text-sm text-slate-600 mb-3 leading-relaxed">{data.geoBreakdown.benin.summary}</p>
          <ul className="space-y-1">
            {data.geoBreakdown.benin.keyStats.map((stat, i) => (
              <li key={i} className="text-xs text-amber-800 font-medium bg-amber-50 p-2 rounded border border-amber-100">{stat}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Keywords & Themes */}
      <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
         <div className="flex items-center gap-3 mb-6">
            <Tag className="w-6 h-6 text-purple-600" />
            <h2 className="text-xl font-bold text-slate-800">Mots-clés & Thèmes Récurrents</h2>
         </div>
         <div className="flex flex-wrap gap-3">
            {data.keywords.map((kw, idx) => (
              <div 
                key={idx} 
                className="group relative flex flex-col items-start p-3 rounded-lg border border-slate-100 bg-slate-50 hover:bg-purple-50 hover:border-purple-200 transition-all cursor-default"
                style={{ flexBasis: `${Math.max(150, kw.relevance * 3)}px` }}
              >
                <div className="flex justify-between w-full items-center mb-1">
                  <span className="font-semibold text-slate-800 group-hover:text-purple-800">{kw.word}</span>
                  <span className="text-xs font-bold text-slate-400 group-hover:text-purple-500">{kw.relevance}%</span>
                </div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mb-2">
                   <div className="h-full bg-purple-500 rounded-full" style={{ width: `${kw.relevance}%` }}></div>
                </div>
                <p className="text-xs text-slate-500 line-clamp-2 leading-tight group-hover:text-slate-600">
                  {kw.context}
                </p>
              </div>
            ))}
         </div>
      </section>

      {/* Statistics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Modification Types Chart */}
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <h3 className="text-lg font-semibold text-slate-800">Types de Modifications</h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.statistics.modificationTypes} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={120} tick={{fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#0ea5e9" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Motivations Chart */}
        <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-5 h-5 rounded-full border-2 border-orange-500" />
            <h3 className="text-lg font-semibold text-slate-800">Motivations</h3>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.statistics.motivations}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.statistics.motivations.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Sources List */}
      <section className="bg-slate-50 rounded-xl border border-slate-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-5 h-5 text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-800">Sources Vérifiées (Web & Académique)</h3>
        </div>
        
        {sources.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {sources.map((source, index) => (
              <a 
                key={index}
                href={source.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="bg-slate-100 p-2 rounded text-slate-500 group-hover:text-blue-600 group-hover:bg-blue-50 transition-colors">
                    <ExternalLink size={16} />
                  </div>
                  <span className="text-sm font-medium text-slate-700 truncate group-hover:text-blue-700">
                    {source.title}
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2 text-amber-600 bg-amber-50 p-4 rounded-lg">
            <AlertCircle size={20} />
            <span className="text-sm">Aucune source directe détectée dans les métadonnées. L'IA a utilisé ses connaissances générales.</span>
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;