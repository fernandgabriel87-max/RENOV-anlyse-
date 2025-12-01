export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface KeywordAnalysis {
  word: string;
  relevance: number; // 0-100
  context: string;
}

export interface GeoRegionData {
  summary: string;
  keyStats: string[];
}

export interface GeoBreakdown {
  international: GeoRegionData;
  africa: GeoRegionData;
  benin: GeoRegionData;
}

export interface AnalysisResult {
  summary: string;
  keyFindings: string[];
  geoBreakdown: GeoBreakdown;
  keywords: KeywordAnalysis[];
  statistics: {
    modificationTypes: ChartDataPoint[];
    motivations: ChartDataPoint[];
    documentTypes: ChartDataPoint[];
  };
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface SearchFilters {
  startYear: number;
  endYear: number;
  docTypes: string[];
}

export interface SearchState {
  isLoading: boolean;
  error: string | null;
  data: AnalysisResult | null;
  sources: GroundingSource[];
}

export enum SearchDepth {
  GENERAL = "Général",
  ACADEMIC = "Académique (Thèses/Mémoires)",
  TECHNICAL = "Rapports Techniques"
}