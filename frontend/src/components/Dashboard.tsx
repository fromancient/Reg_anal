import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { Agency, Snapshot } from '../types/api';

interface DashboardProps {
  agencies: Agency[];
}

const Dashboard: React.FC<DashboardProps> = ({ agencies }) => {
  const [snapshots, setSnapshots] = useState<Snapshot[]>([]);
  const [selectedTimeRange, setSelectedTimeRange] = useState('30d');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchSnapshots();
  }, []);

  const fetchSnapshots = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/snapshots');
      if (response.ok) {
        const data = await response.json();
        setSnapshots(data);
      }
    } catch (error) {
      console.error('Error fetching snapshots:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      const response = await fetch('http://localhost:8000/api/admin/refresh', {
        method: 'POST'
      });
      if (response.ok) {
        const data = await response.json();
        console.log('Refresh successful:', data);
        // Reload the page to get updated data
        window.location.reload();
      } else {
        console.error('Refresh failed');
        alert('Refresh failed. Please try again.');
      }
    } catch (error) {
      console.error('Refresh error:', error);
      alert('Refresh failed. Please try again.');
    } finally {
      setRefreshing(false);
    }
  };

  const getTopAgencies = (metric: keyof Agency) => {
    return [...agencies]
      .sort((a, b) => b[metric] - a[metric])
      .slice(0, 5);
  };

  const getTotalWords = () => {
    return agencies.reduce((sum, agency) => sum + agency.word_count, 0);
  };

  const getAverageRCI = () => {
    if (agencies.length === 0) return 0;
    const totalRCI = agencies.reduce((sum, agency) => sum + agency.rci, 0);
    return totalRCI / agencies.length;
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat().format(num);
  };

  const getRCIStatus = (rci: number) => {
    if (rci < 30) return { label: 'Low', color: 'text-green-600' };
    if (rci < 60) return { label: 'Medium', color: 'text-yellow-600' };
    return { label: 'High', color: 'text-red-600' };
  };

  if (loading) {
    return (
      <div className="space-y-8">
        {/* Header Skeleton */}
        <div className="flex items-center justify-between">
          <div>
            <div className="h-8 bg-gray-200 rounded w-80 mb-2 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-96 animate-pulse"></div>
          </div>
          <div className="h-10 bg-gray-200 rounded w-32 animate-pulse"></div>
        </div>

        {/* Time Range Selector Skeleton */}
        <div className="flex space-x-2">
          {['7d', '30d', '90d', '1y'].map((range) => (
            <div key={range} className="h-8 bg-gray-200 rounded w-16 animate-pulse"></div>
          ))}
        </div>

        {/* Metrics Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="metric-card">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-24 mb-2 animate-pulse"></div>
                  <div className="h-8 bg-gray-200 rounded w-16 animate-pulse"></div>
                </div>
                <div className="w-12 h-12 bg-gray-200 rounded-lg animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Agencies List Skeleton */}
        <div className="card">
          <div className="h-6 bg-gray-200 rounded w-40 mb-4 animate-pulse"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <div className="h-5 bg-gray-200 rounded w-48 mb-2 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
                </div>
                <div className="text-right">
                  <div className="h-5 bg-gray-200 rounded w-16 mb-1 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-12 animate-pulse"></div>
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

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary-600">Federal Regulatory Dashboard</h1>
          <p className="mt-2 text-gray-700">
            Official analysis of U.S. Code of Federal Regulations | Real-time data from eCFR.gov
          </p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {refreshing ? 'Refreshing...' : 'Refresh Data'}
        </button>
      </div>

      {/* Time Range Selector */}
      <div className="flex space-x-4">
        {['Today', '30d', 'YTD', 'Custom'].map((range) => (
          <button
            key={range}
            onClick={() => setSelectedTimeRange(range.toLowerCase())}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedTimeRange === range.toLowerCase()
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
            }`}
          >
            {range}
          </button>
        ))}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="metric-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Words (eCFR)</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatNumber(getTotalWords())}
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
              <p className="text-sm font-medium text-gray-600">Agencies (eCFR)</p>
              <p className="text-2xl font-bold text-gray-900">{agencies.length}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">🏛️</span>
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg RCI (eCFR)</p>
              <p className="text-2xl font-bold text-gray-900">
                {getAverageRCI().toFixed(1)}
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📈</span>
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Snapshots</p>
              <p className="text-2xl font-bold text-gray-900">{snapshots.length}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl">📸</span>
            </div>
          </div>
        </div>
      </div>

      {/* Top Agencies by Word Count */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Top Agencies by Word Count
        </h2>
        <div className="space-y-4">
          {getTopAgencies('word_count').map((agency, index) => (
            <div key={agency.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-primary-600">{index + 1}</span>
                </div>
                <div>
                  <Link 
                    to={`/agency/${agency.id}`}
                    className="font-medium text-gray-900 hover:text-primary-600"
                  >
                    {agency.name}
                  </Link>
                  <p className="text-sm text-gray-600">{agency.slug}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">{formatNumber(agency.word_count)}</p>
                <p className="text-sm text-gray-600">words</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Agencies by RCI */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Most Complex Agencies (RCI)
        </h2>
        <div className="space-y-4">
          {getTopAgencies('rci').map((agency, index) => {
            const rciStatus = getRCIStatus(agency.rci);
            return (
              <div key={agency.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-primary-600">{index + 1}</span>
                  </div>
                  <div>
                    <Link 
                      to={`/agency/${agency.id}`}
                      className="font-medium text-gray-900 hover:text-primary-600"
                    >
                      {agency.name}
                    </Link>
                    <p className="text-sm text-gray-600">{agency.slug}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${rciStatus.color}`}>
                    {agency.rci.toFixed(1)}
                  </p>
                  <p className="text-sm text-gray-600">{rciStatus.label} complexity</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Recent Snapshots
        </h2>
        <div className="space-y-3">
          {snapshots.slice(0, 5).map((snapshot) => (
            <div key={snapshot.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">
                  {new Date(snapshot.snapshot_date).toLocaleDateString()}
                </p>
                <p className="text-sm text-gray-600">
                  {snapshot.section_count} sections processed
                </p>
              </div>
              <div className="text-sm text-gray-500">
                Snapshot #{snapshot.id}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
