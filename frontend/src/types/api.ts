export interface Agency {
  id: number;
  name: string;
  slug: string;
  word_count: number;
  rci: number;
  checksum: string;
  last_updated: string | null;
}

export interface AgencyMetrics {
  agency_id: number;
  agency_name: string;
  snapshot_date: string;
  word_count: number;
  rci: number;
  checksum: string;
}

export interface TimeSeriesDataPoint {
  date: string;
  word_count: number;
  rci: number;
  words_added: number;
  words_removed: number;
  words_modified: number;
}

export interface TimeSeriesResponse {
  agency_id: number;
  agency_name: string;
  from_date: string;
  to_date: string;
  interval: string;
  data: TimeSeriesDataPoint[];
}

export interface SearchResult {
  section_id: number;
  citation: string;
  title_number: number;
  part: string;
  section_number: string;
  agency_name: string | null;
  snippet: string;
}

export interface SearchResponse {
  query: string;
  total_count: number;
  results: SearchResult[];
}

export interface Snapshot {
  id: number;
  snapshot_date: string;
  section_count: number;
}

export interface Title {
  id: number;
  number: number;
  name: string;
  last_amended_date: string;
  created_at: string;
}

export interface Section {
  id: number;
  title_number: number;
  chapter: string | null;
  part: string | null;
  section_number: string | null;
  agency_id: number;
  citation: string | null;
  created_at: string;
  word_count?: number;
  agency?: {
    id: number;
    name: string;
    slug: string;
  };
}
