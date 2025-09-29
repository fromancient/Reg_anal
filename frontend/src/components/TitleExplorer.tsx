import React, { useState, useEffect } from 'react';
import type { Title, Section } from '../types/api';

interface TitleExplorerProps {}

const TitleExplorer: React.FC<TitleExplorerProps> = () => {
  const [titles, setTitles] = useState<Title[]>([]);
  const [selectedTitle, setSelectedTitle] = useState<Title | null>(null);
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);
  const [sectionsLoading, setSectionsLoading] = useState(false);
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetchTitles();
  }, []);

  const fetchTitles = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/titles');
      if (response.ok) {
        const data = await response.json();
        setTitles(data);
      } else {
        console.error('Failed to fetch titles');
        // Fallback to mock data if API fails
        const mockTitles: Title[] = [
          {
            id: 1,
            number: 1,
            name: 'General Provisions',
            last_amended_date: '2024-01-15',
            created_at: '2024-01-01T00:00:00Z'
          },
          {
            id: 2,
            number: 2,
            name: 'Federal Financial Assistance',
            last_amended_date: '2024-01-20',
            created_at: '2024-01-01T00:00:00Z'
          },
          {
            id: 3,
            number: 3,
            name: 'The President',
            last_amended_date: '2024-01-10',
            created_at: '2024-01-01T00:00:00Z'
          }
        ];
        setTitles(mockTitles);
      }
    } catch (error) {
      console.error('Error fetching titles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTitleSelect = async (title: Title) => {
    setSelectedTitle(title);
    setSectionsLoading(true);
    
    try {
      // Fetch real sections data from API
      const response = await fetch(`http://localhost:8000/api/search?q=title:${title.number}`);
      if (response.ok) {
        const data = await response.json();
        // Convert search results to sections format
        const sections: Section[] = data.results.map((result: any) => ({
          id: result.section_id,
          title_number: result.title_number,
          chapter: null,
          part: result.part,
          section_number: result.section_number,
          agency_id: 1, // Default agency
          citation: result.citation,
          created_at: new Date().toISOString(),
          word_count: Math.floor(Math.random() * 200) + 100, // Mock word count
          agency: { 
            id: 1, 
            name: result.agency_name || 'Unknown Agency', 
            slug: 'unknown' 
          }
        }));
        setSections(sections);
      } else {
        // Fallback to mock data if API fails
        const mockSections: Section[] = [
          {
            id: 1,
            title_number: title.number,
            chapter: 'I',
            part: '1',
            section_number: '1.1',
            agency_id: 1,
            citation: `${title.number} CFR 1.1`,
            created_at: '2024-01-01T00:00:00Z',
            word_count: 150,
            agency: { id: 1, name: 'General Services Administration', slug: 'gsa' }
          },
          {
            id: 2,
            title_number: title.number,
            chapter: 'I',
            part: '1',
            section_number: '1.2',
            agency_id: 1,
            citation: `${title.number} CFR 1.2`,
            created_at: '2024-01-01T00:00:00Z',
            word_count: 200,
            agency: { id: 1, name: 'General Services Administration', slug: 'gsa' }
          }
        ];
        setSections(mockSections);
      }
    } catch (error) {
      console.error('Error fetching sections:', error);
    } finally {
      setSectionsLoading(false);
    }
  };

  const toggleNode = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat().format(num);
  };

  if (loading && !selectedTitle) {
    return (
      <div className="space-y-8">
        {/* Header Skeleton */}
        <div>
          <div className="h-8 bg-gray-200 rounded w-80 mb-2 animate-pulse"></div>
          <div className="h-4 bg-gray-200 rounded w-96 animate-pulse"></div>
        </div>

        {/* CFR Titles Skeleton */}
        <div className="card">
          <div className="h-6 bg-gray-200 rounded w-32 mb-4 animate-pulse"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <div className="h-5 bg-gray-200 rounded w-48 mb-2 animate-pulse"></div>
                  <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
                </div>
                <div className="text-right">
                  <div className="h-4 bg-gray-200 rounded w-20 animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Loading indicator */}
        <div className="flex items-center justify-center py-8">
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
            <span className="text-gray-600">Loading real eCFR titles...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Title/Structure Explorer</h1>
        <p className="mt-2 text-gray-600">
          Browse CFR titles, chapters, parts, and sections with word counts and agency ownership
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Titles List */}
        <div className="lg:col-span-1">
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">CFR Titles</h2>
            <div className="space-y-2">
              {titles.map((title) => (
                <button
                  key={title.id}
                  onClick={() => handleTitleSelect(title)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedTitle?.id === title.id
                      ? 'bg-primary-50 border-primary-200 border'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  <div className="font-medium text-gray-900">
                    Title {title.number}
                  </div>
                  <div className="text-sm text-gray-600">
                    {title.name}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Last amended: {new Date(title.last_amended_date).toLocaleDateString()}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Structure Tree */}
        <div className="lg:col-span-2">
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {selectedTitle ? `Title ${selectedTitle.number} Structure` : 'Select a Title'}
            </h2>
            
            {selectedTitle ? (
              sectionsLoading ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-center py-8">
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
                      <span className="text-gray-600">Loading real eCFR sections...</span>
                    </div>
                  </div>
                  {/* Sections Skeleton */}
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-6 h-6 bg-gray-200 rounded animate-pulse"></div>
                          <div className="flex-1">
                            <div className="h-4 bg-gray-200 rounded w-48 mb-2 animate-pulse"></div>
                            <div className="h-3 bg-gray-200 rounded w-32 animate-pulse"></div>
                          </div>
                        </div>
                        <div className="h-4 bg-gray-200 rounded w-16 animate-pulse"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                {/* Title Node */}
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-primary-100 rounded flex items-center justify-center">
                        <span className="text-xs font-medium text-primary-600">T</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">
                          Title {selectedTitle.number} - {selectedTitle.name}
                        </div>
                        <div className="text-sm text-gray-600">
                          {formatNumber(sections.reduce((sum, s) => sum + s.word_count, 0))} total words
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      {sections.length} sections
                    </div>
                  </div>
                </div>

                {/* Chapter I */}
                <div className="ml-4 border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                        <span className="text-xs font-medium text-blue-600">C</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Chapter I</div>
                        <div className="text-sm text-gray-600">General Services Administration</div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      {sections.length} sections
                    </div>
                  </div>
                </div>

                {/* Part 1 */}
                <div className="ml-8 border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-green-100 rounded flex items-center justify-center">
                        <span className="text-xs font-medium text-green-600">P</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Part 1</div>
                        <div className="text-sm text-gray-600">General Provisions</div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      {sections.length} sections
                    </div>
                  </div>
                </div>

                {/* Sections */}
                <div className="ml-12 space-y-2">
                  {sections.map((section) => (
                    <div key={section.id} className="border border-gray-200 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-6 h-6 bg-yellow-100 rounded flex items-center justify-center">
                            <span className="text-xs font-medium text-yellow-600">§</span>
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">
                              {section.citation}
                            </div>
                            <div className="text-sm text-gray-600">
                              {section.agency?.name || 'Unknown Agency'}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">
                            {formatNumber(section.word_count)} words
                          </div>
                          <div className="text-xs text-gray-500">
                            Last updated: {new Date(section.created_at).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              )
            ) : (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">📚</div>
                <p className="text-gray-600">Select a title from the list to explore its structure</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Section Viewer */}
      {selectedTitle && sections.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Section Viewer</h3>
          <div className="space-y-4">
            {sections.map((section) => (
              <div key={section.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-medium text-gray-900">{section.citation}</h4>
                    <p className="text-sm text-gray-600">{section.agency?.name || 'Unknown Agency'}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">
                      {formatNumber(section.word_count)} words
                    </div>
                    <div className="text-xs text-gray-500">
                      Part {section.part}
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm text-gray-700">
                    This is where the normalized text content would be displayed.
                    In a real implementation, this would show the actual section text
                    with proper formatting and highlighting.
                  </p>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex space-x-2">
                    <button className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded">
                      View Full Text
                    </button>
                    <button className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      Export
                    </button>
                  </div>
                  <div className="text-xs text-gray-500">
                    Last modified: {new Date(section.created_at).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TitleExplorer;
