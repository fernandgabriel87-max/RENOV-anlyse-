import React, { useState } from 'react';
import { performDocumentSearch } from './services/geminiService';
import { AnalysisResult, GroundingSource, SearchDepth, SearchFilters, SearchState } from './types';
import Dashboard from './components/Dashboard';
import SearchInput from './components/SearchInput';
import { Layout, BrainCircuit, Search as SearchIcon, Globe, Layers } from 'lucide-react';

export default function App() {
  const [searchState, setSearchState] = useState<SearchState>({
    isLoading: false,
    error: null,
    data: null,
    sources: []
  });

  const handleSearch = async (query: string, depth: SearchDepth, filters: SearchFilters) => {
    setSearchState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const { result, sources } = await performDocumentSearch(query, depth, filters);
      setSearchState({
        isLoading: false,
        error: null,
        data: result,
        sources: sources
      });
    } catch (err: any) {
      setSearchState(prev => ({
        ...prev,
        isLoading: false,
        error: err.message || "Une erreur inconnue est survenue."
      }));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      
      {/* Header / Hero */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <Layout size={18} />
            </div>
            <h1 className="font-bold text-xl tracking-tight text-slate-800">
              Rénov'<span className="text-blue-600">Analytica</span>
            </h1>
          </div>
          <div className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
            Powered by Gemini Grounding
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-12">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Exploration Documentaire Multi-Echelle
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Détectez les modifications résidentielles (auto-construction) avec une analyse séquentielle : International, Afrique, et focus Bénin.
          </p>
        </div>

        <SearchInput onSearch={handleSearch} isLoading={searchState.isLoading} />

        {searchState.error && (
          <div className="max-w-4xl mx-auto mb-8 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 flex items-center gap-3 animate-fade-in">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            {searchState.error}
          </div>
        )}

        {searchState.isLoading && (
          <div className="max-w-4xl mx-auto py-20 text-center animate-pulse">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 text-blue-500 rounded-full mb-4">
              <BrainCircuit className="w-8 h-8 animate-pulse" />
            </div>
            <h3 className="text-xl font-semibold text-slate-700">Exploration Géographique...</h3>
            <p className="text-slate-500 mt-2">Analyse des corpus : International &rarr; Afrique &rarr; Bénin</p>
          </div>
        )}

        {!searchState.isLoading && searchState.data && (
          <Dashboard data={searchState.data} sources={searchState.sources} />
        )}
        
        {!searchState.isLoading && !searchState.data && !searchState.error && (
          <div className="max-w-4xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             <div className="p-6 bg-white rounded-xl border border-slate-200 text-center">
                <Globe className="w-8 h-8 mx-auto text-blue-500 mb-3" />
                <h4 className="font-semibold mb-2">Segmentation Géographique</h4>
                <p className="text-sm text-slate-500">Analyse comparative : Monde vs Afrique vs Bénin.</p>
             </div>
             <div className="p-6 bg-white rounded-xl border border-slate-200 text-center">
                <BrainCircuit className="w-8 h-8 mx-auto text-purple-500 mb-3" />
                <h4 className="font-semibold mb-2">Mots-clés & Thèmes</h4>
                <p className="text-sm text-slate-500">Extraction intelligente des termes récurrents et pertinence.</p>
             </div>
             <div className="p-6 bg-white rounded-xl border border-slate-200 text-center">
                <Layers className="w-8 h-8 mx-auto text-emerald-500 mb-3" />
                <h4 className="font-semibold mb-2">Filtres Avancés</h4>
                <p className="text-sm text-slate-500">Tri par date (2010-2023) et type de document.</p>
             </div>
          </div>
        )}

      </main>
    </div>
  );
}