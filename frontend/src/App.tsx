import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import AgencyDetail from './components/AgencyDetail';
import TitleExplorer from './components/TitleExplorer';
import Search from './components/Search';
import type { Agency } from './types/api';

const API_BASE_URL = 'http://localhost:8000';

function App() {
  const [agencies, setAgencies] = useState<Agency[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAgencies();
  }, []);

  const fetchAgencies = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/agencies`);
      if (!response.ok) {
        throw new Error('Failed to fetch agencies');
      }
      const data = await response.json();
      setAgencies(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading eCFR Analyzer...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-xl mb-4">⚠️ Error</div>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={fetchAgencies}
            className="btn-primary"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Government Header */}
        <header className="bg-white border-b-4 border-primary-600 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center">
                <Link to="/" className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary-600 rounded flex items-center justify-center">
                    <span className="text-white font-bold text-xl">🏛️</span>
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-primary-600">Federal Regulatory Analysis System</h1>
                    <p className="text-xs text-gray-600">U.S. Code of Federal Regulations Data Platform</p>
                  </div>
                </Link>
              </div>
              <nav className="hidden md:flex space-x-6">
                <Link 
                  to="/" 
                  className="text-gray-700 hover:text-primary-600 font-semibold py-2 px-3 border-b-2 border-transparent hover:border-primary-600 transition-colors"
                >
                  Dashboard
                </Link>
                <Link 
                  to="/explorer" 
                  className="text-gray-700 hover:text-primary-600 font-semibold py-2 px-3 border-b-2 border-transparent hover:border-primary-600 transition-colors"
                >
                  Title Explorer
                </Link>
                <Link 
                  to="/search" 
                  className="text-gray-700 hover:text-primary-600 font-semibold py-2 px-3 border-b-2 border-transparent hover:border-primary-600 transition-colors"
                >
                  Search
                </Link>
              </nav>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Dashboard agencies={agencies} />} />
            <Route path="/agency/:id" element={<AgencyDetail />} />
            <Route path="/explorer" element={<TitleExplorer />} />
            <Route path="/search" element={<Search />} />
          </Routes>
        </main>

        {/* Government Footer */}
        <footer className="bg-white border-t-4 border-primary-600 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-bold text-gray-900 mb-3">About This System</h3>
                <p className="text-sm text-gray-600">
                  The Federal Regulatory Analysis System provides comprehensive analysis 
                  of the U.S. Code of Federal Regulations using official eCFR data.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-3">Resources</h3>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li><a href="https://www.ecfr.gov" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600">Official eCFR Website</a></li>
                  <li><a href="https://www.federalregister.gov" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600">Federal Register</a></li>
                  <li><a href="https://www.regulations.gov" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600">Regulations.gov</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-3">Contact & Support</h3>
                <p className="text-sm text-gray-600">
                  For technical support or questions about this system, 
                  please contact your system administrator.
                </p>
              </div>
            </div>
            <div className="border-t border-gray-200 mt-8 pt-6">
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-600">
                  © 2025 U.S. Government | Federal Regulatory Analysis System
                </p>
                <p className="text-sm text-gray-600">
                  Data provided by eCFR.gov | Last updated: {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;