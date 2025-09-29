from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import date, datetime

class AgencyResponse(BaseModel):
    id: int
    name: str
    slug: str
    word_count: int
    rci: float
    checksum: str
    last_updated: Optional[date]

class AgencyMetricsResponse(BaseModel):
    agency_id: int
    agency_name: str
    snapshot_date: date
    word_count: int
    rci: float
    checksum: str

class TimeSeriesDataPoint(BaseModel):
    date: str
    word_count: int
    rci: float
    words_added: int
    words_removed: int
    words_modified: int

class TimeSeriesResponse(BaseModel):
    agency_id: int
    agency_name: str
    from_date: str
    to_date: str
    interval: str
    data: List[TimeSeriesDataPoint]

class SearchResult(BaseModel):
    section_id: int
    citation: str
    title_number: int
    part: str
    section_number: str
    agency_name: Optional[str]
    snippet: str

class SearchResponse(BaseModel):
    query: str
    total_count: int
    results: List[SearchResult]

class SnapshotResponse(BaseModel):
    id: int
    snapshot_date: date
    section_count: int

class ErrorResponse(BaseModel):
    detail: str
    error_code: Optional[str] = None
