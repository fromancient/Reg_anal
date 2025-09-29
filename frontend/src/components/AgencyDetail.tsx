import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { AgencyMetrics, TimeSeriesDataPoint } from '../types/api';

const AgencyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [metrics, setMetrics] = useState<AgencyMetrics | null>(null);
  const [timeSeriesData, setTimeSeriesData] = useState<TimeSeriesDataPoint[]>([]);
  const [changingSections, setChangingSections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchAgencyData();
    }
  }, [id]);

  const fetchAgencyData = async () => {
    try {
      setLoading(true);
      
      // Fetch current metrics
      const metricsResponse = await fetch(`http://localhost:8000/api/agencies/${id}/metrics`);
      if (metricsResponse.ok) {
        const metricsData = await metricsResponse.json();
        setMetrics(metricsData);
      }

      // Fetch time series data (last 6 months)
      const sixMonthsAgo = new Date();
      sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
      const fromDate = sixMonthsAgo.toISOString().split('T')[0];
      const toDate = new Date().toISOString().split('T')[0];

      try {
        const timeSeriesResponse = await fetch(
          `http://localhost:8000/api/agencies/${id}/timeseries?from_date=${fromDate}&to_date=${toDate}&interval=monthly`
        );
        if (timeSeriesResponse.ok) {
          const timeSeriesData = await timeSeriesResponse.json();
          setTimeSeriesData(timeSeriesData.data);
        } else {
          console.log('No timeseries data available, using empty array');
          setTimeSeriesData([]);
        }
      } catch (timeseriesError) {
        console.log('Timeseries fetch failed, using empty array:', timeseriesError);
        setTimeSeriesData([]);
      }

      // Fetch changing sections
      try {
        const sectionsResponse = await fetch(`http://localhost:8000/api/agencies/${id}/changing-sections`);
        if (sectionsResponse.ok) {
          const sectionsData = await sectionsResponse.json();
          setChangingSections(sectionsData.sections || []);
        } else {
          console.log('No changing sections data available');
          setChangingSections([]);
        }
      } catch (sectionsError) {
        console.log('Changing sections fetch failed:', sectionsError);
        setChangingSections([]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat().format(num);
  };

  const getRCIStatus = (rci: number) => {
    if (rci < 30) return { label: 'Low', color: 'text-green-600 bg-green-100' };
    if (rci < 60) return { label: 'Medium', color: 'text-yellow-600 bg-yellow-100' };
    return { label: 'High', color: 'text-red-600 bg-red-100' };
  };

  if (loading) {
    return (
      <div className="space-y-8">
        {/* Header Skeleton */}
        <div className="flex items-center justify-between">
          <div>
            <div className="h-8 bg-gray-200 rounded w-64 mb-2 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-48 animate-pulse"></div>
          </div>
          <div className="flex space-x-3">
            <div className="h-10 bg-gray-200 rounded w-24 animate-pulse"></div>
            <div className="h-10 bg-gray-200 rounded w-32 animate-pulse"></div>
          </div>
        </div>

        {/* Metrics Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="metric-card">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-24 mb-2 animate-pulse"></div>
                  <div className="h-8 bg-gray-200 rounded w-16 mb-2 animate-pulse"></div>
                  <div className="h-3 bg-gray-200 rounded w-20 animate-pulse"></div>
                </div>
                <div className="w-12 h-12 bg-gray-200 rounded-lg animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2].map((i) => (
            <div key={i} className="card">
              <div className="h-6 bg-gray-200 rounded w-48 mb-4 animate-pulse"></div>
              <div className="h-64 bg-gray-200 rounded animate-pulse"></div>
            </div>
          ))}
        </div>

        {/* Recent Changes Skeleton */}
        <div className="card">
          <div className="h-6 bg-gray-200 rounded w-40 mb-4 animate-pulse"></div>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-32 mb-2 animate-pulse"></div>
                  <div className="h-3 bg-gray-200 rounded w-48 animate-pulse"></div>
                </div>
                <div className="text-right">
                  <div className="h-4 bg-gray-200 rounded w-16 mb-1 animate-pulse"></div>
                  <div className="h-3 bg-gray-200 rounded w-20 animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Loading indicator */}
        <div className="flex items-center justify-center py-8">
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
            <span className="text-gray-600">Loading real eCFR data...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error || !metrics) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 text-xl mb-4">⚠️ Error</div>
        <p className="text-gray-600 mb-4">
          {error || 'Agency not found'}
        </p>
        <Link to="/" className="btn-primary">
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const rciStatus = getRCIStatus(metrics.rci);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link to="/" className="text-primary-600 hover:text-primary-700 font-medium">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-2">
            {metrics.agency_name}
          </h1>
          <p className="text-gray-600 mt-1">
            Last updated: {new Date(metrics.snapshot_date).toLocaleDateString()}
          </p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={() => window.open(`http://localhost:8000/api/export/agency/${id}.csv`, '_blank')}
            className="btn-secondary"
          >
            Export CSV
          </button>
          <button 
            onClick={() => {
              navigator.clipboard.writeText(metrics.checksum);
              alert('Checksum copied to clipboard!');
            }}
            className="btn-primary"
          >
            Copy Checksum
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Words</p>
              <p className="text-3xl font-bold text-gray-900">
                {formatNumber(metrics.word_count)}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📊</span>
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Regulatory Complexity</p>
              <p className="text-3xl font-bold text-gray-900">
                {metrics.rci.toFixed(1)}
              </p>
              <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${rciStatus.color}`}>
                {rciStatus.label}
              </span>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📈</span>
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Data Integrity</p>
              <p className="text-sm font-mono text-gray-600 break-all">
                {metrics.checksum.substring(0, 16)}...
              </p>
              <p className="text-xs text-gray-500 mt-1">SHA256 checksum</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🔒</span>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Word Count Over Time */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Word Count Over Time
          </h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <div className="text-4xl mb-2">📊</div>
              <p className="text-gray-600">Chart visualization would go here</p>
              <p className="text-sm text-gray-500 mt-1">
                {timeSeriesData.length} data points available
              </p>
            </div>
          </div>
        </div>

        {/* RCI Trend */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Complexity Trend (RCI)
          </h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <div className="text-4xl mb-2">📈</div>
              <p className="text-gray-600">RCI trend chart would go here</p>
              <p className="text-sm text-gray-500 mt-1">
                Current RCI: {metrics.rci.toFixed(1)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Change Tracking */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Recent Changes
        </h3>
        <div className="space-y-4">
          {timeSeriesData.slice(-5).map((dataPoint, index) => (
            <div key={dataPoint.date} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">
                  {new Date(dataPoint.date).toLocaleDateString()}
                </p>
                <p className="text-sm text-gray-600">
                  {formatNumber(dataPoint.word_count)} words
                </p>
              </div>
              <div className="text-right">
                <div className="flex space-x-4 text-sm">
                  <div>
                    <p className="text-green-600 font-medium">+{dataPoint.words_added}</p>
                    <p className="text-gray-500">added</p>
                  </div>
                  <div>
                    <p className="text-red-600 font-medium">-{dataPoint.words_removed}</p>
                    <p className="text-gray-500">removed</p>
                  </div>
                  <div>
                    <p className="text-blue-600 font-medium">{dataPoint.words_modified}</p>
                    <p className="text-gray-500">modified</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Changing Sections */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Top Changing Sections
        </h3>
        <div className="space-y-3">
          {changingSections.length > 0 ? (
            changingSections.map((section, i) => (
              <div key={section.id || i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{section.title}</p>
                  <p className="text-sm text-gray-600">
                    {section.citation} • Part {section.part} • Last modified: {section.last_modified}
                  </p>
                </div>
                <div className="text-right ml-4">
                  <p className="text-sm font-medium text-gray-900">+{section.words_added} words</p>
                  <p className="text-xs text-gray-500">This month</p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-gray-500 py-4">
              <div className="text-4xl mb-2">📊</div>
              <p>No changing sections data available from eCFR</p>
              <p className="text-sm mt-1">Try refreshing the data</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgencyDetail;
