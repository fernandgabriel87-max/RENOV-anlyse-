import React, { useState } from 'react';
import { Search, Loader2, Calendar, FileText, Filter } from 'lucide-react';
import { SearchDepth, SearchFilters } from '../types';

interface SearchInputProps {
  onSearch: (query: string, depth: SearchDepth, filters: SearchFilters) => void;
  isLoading: boolean;
}

const DOCUMENT_TYPES = [
  "Thèses & Mémoires",
  "Articles Académiques",
  "Rapports Gouvernementaux",
  "Presse Spécialisée"
];

const SearchInput: React.FC<SearchInputProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState("Modifications et rénovations par les propriétaires");
  const [depth, setDepth] = useState<SearchDepth>(SearchDepth.GENERAL);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filters State
  const [startYear, setStartYear] = useState(2010);
  const [endYear, setEndYear] = useState(new Date().getFullYear());
  const [selectedDocTypes, setSelectedDocTypes] = useState<string[]>([]);

  const handleDocTypeToggle = (type: string) => {
    setSelectedDocTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query, depth, {
        startYear,
        endYear,
        docTypes: selectedDocTypes
      });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <form onSubmit={handleSubmit} className="relative z-10">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 transition-all duration-300 overflow-hidden">
          
          {/* Top Bar: Search Input */}
          <div className="flex flex-col md:flex-row gap-2 p-2">
            <div className="flex-1 flex items-center px-4 h-12">
              <Search className="w-5 h-5 text-slate-400 mr-3" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Sujet (ex: auto-construction, extensions...)"
                className="w-full bg-transparent outline-none text-slate-700 placeholder:text-slate-400"
                disabled={isLoading}
              />
            </div>

            <div className="h-px md:h-12 w-full md:w-px bg-slate-100 mx-1" />

            <div className="flex items-center gap-2 px-2 pb-2 md:pb-0">
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                className={`h-10 px-3 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors border ${showFilters ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-slate-50 text-slate-600 border-transparent hover:bg-slate-100'}`}
              >
                <Filter size={16} />
                Filtres
              </button>
              
              <button
                type="submit"
                disabled={isLoading}
                className={`h-10 px-6 rounded-lg font-medium text-white transition-all duration-200 flex items-center gap-2
                  ${isLoading 
                    ? 'bg-slate-300 cursor-not-allowed' 
                    : 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg active:scale-95'
                  }`}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Recherche...</span>
                  </>
                ) : (
                  <span>Lancer</span>
                )}
              </button>
            </div>
          </div>

          {/* Expanded Filters Section */}
          {showFilters && (
            <div className="bg-slate-50 border-t border-slate-100 p-4 animate-fade-in text-sm">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Years */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 font-semibold text-slate-700">
                    <Calendar size={14} /> Période
                  </label>
                  <div className="flex items-center gap-2">
                    <input 
                      type="number" 
                      value={startYear} 
                      onChange={e => setStartYear(parseInt(e.target.value))}
                      className="w-20 p-2 rounded border border-slate-200 focus:border-blue-500 outline-none"
                    />
                    <span className="text-slate-400">-</span>
                    <input 
                      type="number" 
                      value={endYear}
                      onChange={e => setEndYear(parseInt(e.target.value))}
                      className="w-20 p-2 rounded border border-slate-200 focus:border-blue-500 outline-none"
                    />
                  </div>
                </div>

                {/* Depth */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 font-semibold text-slate-700">
                    <FileText size={14} /> Profondeur
                  </label>
                  <select
                    value={depth}
                    onChange={(e) => setDepth(e.target.value as SearchDepth)}
                    className="w-full p-2 rounded border border-slate-200 bg-white focus:border-blue-500 outline-none cursor-pointer"
                  >
                    {Object.values(SearchDepth).map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                {/* Doc Types */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 font-semibold text-slate-700">
                    <FileText size={14} /> Types de Documents
                  </label>
                  <div className="grid grid-cols-1 gap-1">
                    {DOCUMENT_TYPES.map(type => (
                      <label key={type} className="flex items-center gap-2 cursor-pointer hover:text-blue-600">
                        <input 
                          type="checkbox" 
                          checked={selectedDocTypes.includes(type)}
                          onChange={() => handleDocTypeToggle(type)}
                          className="rounded text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-slate-600">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>
      </form>
      
      <p className="mt-3 text-center text-xs text-slate-400">
        Recherche temps réel avec filtres (International → Afrique → Bénin). Sources vérifiées.
      </p>
    </div>
  );
};

export default SearchInput;