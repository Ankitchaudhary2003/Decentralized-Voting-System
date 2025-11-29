// src/pages/Results.tsx
import React, { useState, useEffect } from 'react';
import { BarChart3, RefreshCw, Calendar, Users } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ResultsChart from '../components/ResultsChart';

interface VoteOption {
  name: string;
  votes: number;
  percentage: number;
}

interface VoteResult {
  proposal: string;
  options: VoteOption[];
}

// Fetch votes from localStorage dynamically
const fetchVotes = async (): Promise<{ [proposal: string]: { [option: string]: number } }> => {
  await new Promise(resolve => setTimeout(resolve, 300)); // simulate API call

  const storedVotes = localStorage.getItem('votes');
  if (storedVotes) {
    const parsed = JSON.parse(storedVotes) as Array<{ vote: string; proposal?: string }>;

    // Convert array into object structure for results
    const voteObj: { [proposal: string]: { [option: string]: number } } = {};

    parsed.forEach(v => {
      const proposal = v.proposal || 'Default Proposal';
      if (!voteObj[proposal]) voteObj[proposal] = {};
      voteObj[proposal][v.vote] = (voteObj[proposal][v.vote] || 0) + 1;
    });

    return voteObj;
  }

  // Initial default proposals
  return {
    'Budget Allocation for Public Infrastructure': {
      'Roads and Transportation': 0,
      'Parks and Recreation': 0,
      'Public Safety': 0,
      'Education': 0,
    },
    'Environmental Policy Initiative': {
      'Renewable Energy': 0,
      'Green Spaces': 0,
      'Water Conservation': 0,
      'Waste Reduction': 0,
    },
  };
};

export default function Results() {
  const [results, setResults] = useState<VoteResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [totalVotes, setTotalVotes] = useState<number>(0);

  const loadResults = async () => {
    setIsLoading(true);
    try {
      const votesObj = await fetchVotes();

      const dynamicResults: VoteResult[] = Object.keys(votesObj).map(proposal => {
        const optionsObj = votesObj[proposal];
        const optionValues = Object.values(optionsObj) as number[];
        const total = optionValues.reduce((a, b) => a + b, 0);

        const options: VoteOption[] = Object.keys(optionsObj).map(option => ({
          name: option,
          votes: optionsObj[option],
          percentage: total > 0 ? parseFloat(((optionsObj[option] / total) * 100).toFixed(1)) : 0,
        }));

        return { proposal, options };
      });

      const totalVotesCount = Object.values(votesObj).reduce((sum, proposalOptions) => {
        const vals = Object.values(proposalOptions) as number[];
        return sum + vals.reduce((a, b) => a + b, 0);
      }, 0);

      setResults(dynamicResults);
      setTotalVotes(totalVotesCount);
      setLastUpdated(new Date());
    } catch (err) {
      console.error('Failed to load results:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadResults();
    // Optional: Refresh results every 5 seconds for live update
    const interval = setInterval(loadResults, 10000);
    return () => clearInterval(interval);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-center min-h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading voting results...</p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Voting Results</h1>
          <p className="text-lg text-gray-600 mb-6">
            Real-time results from our anonymous voting system
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto mb-8">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-center space-x-2">
                <Users className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-500">Total Votes</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-1">{totalVotes}</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-center space-x-2">
                <BarChart3 className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium text-gray-500">Active Proposals</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mt-1">{results.length}</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-center space-x-2">
                <Calendar className="h-5 w-5 text-purple-600" />
                <span className="text-sm font-medium text-gray-500">Last Updated</span>
              </div>
              <p className="text-sm font-semibold text-gray-900 mt-1">
                {lastUpdated.toLocaleTimeString()}
              </p>
            </div>
          </div>

          <button
            onClick={loadResults}
            className="inline-flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Refresh Results</span>
          </button>
        </div>

        {/* Results Charts */}
        <ResultsChart results={results} />

        {/* Privacy Notice */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Privacy & Transparency</h3>
          <p className="text-blue-800">
            These results are aggregated from anonymous votes. Individual voter privacy is
            maintained through ephemeral public addresses, while vote integrity is ensured.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
