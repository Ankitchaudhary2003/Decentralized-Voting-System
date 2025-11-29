// src/components/AdminDashboard.tsx
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

interface Candidate {
  name: string;
}

interface Election {
  name: string;
  candidates: Candidate[];
  startTime: string;
  endTime: string;
  status: 'Active' | 'Completed';
}

const AdminDashboard: React.FC = () => {
  const [elections, setElections] = useState<Election[]>([]);
  const [electionName, setElectionName] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [candidateName, setCandidateName] = useState('');
  const [candidates, setCandidates] = useState<Candidate[]>([]);

  // Load elections from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('elections');
    if (saved) {
      const parsed = JSON.parse(saved) as Election[];
      // Correct status assignment
      const updated = parsed.map(e => ({
        ...e,
        status: new Date().getTime() > new Date(e.endTime).getTime() ? 'Completed' : 'Active'
      })) as Election[];
      setElections(updated);
    }
  }, []);

  // Save elections to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('elections', JSON.stringify(elections));
  }, [elections]);

  // Periodically update election status
  useEffect(() => {
    const interval = setInterval(() => {
      setElections(prev =>
        prev.map(e => ({
          ...e,
          status: new Date().getTime() > new Date(e.endTime).getTime() ? 'Completed' : 'Active'
        }))
      );
    }, 30000); // every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const addCandidate = () => {
    if (!candidateName.trim()) {
      toast.error('Candidate name cannot be empty');
      return;
    }
    setCandidates(prev => [...prev, { name: candidateName }]);
    setCandidateName('');
  };

  const removeCandidate = (index: number) => {
    setCandidates(prev => prev.filter((_, idx) => idx !== index));
  };

  const createElection = () => {
    if (!electionName.trim() || !startTime || !endTime || candidates.length === 0) {
      toast.error('Please fill all fields and add at least one candidate');
      return;
    }

    const startMs = new Date(startTime).getTime();
    const endMs = new Date(endTime).getTime();
    const now = Date.now();

    if (endMs <= startMs) {
      toast.error('End time must be after start time');
      return;
    }

    if (endMs <= now) {
      toast.error('End time must be in the future');
      return;
    }

    const newElection: Election = {
      name: electionName,
      startTime,
      endTime,
      candidates,
      status: 'Active'
    };

    setElections(prev => [...prev, newElection]);

    // Reset form
    setElectionName('');
    setStartTime('');
    setEndTime('');
    setCandidates([]);
    toast.success('Election created successfully!');
  };

  const deleteElection = (index: number) => {
    const election = elections[index];
    if (election.status === 'Active') {
      toast.error('Cannot delete active election');
      return;
    }
    const confirmed = window.confirm('Are you sure you want to delete this election?');
    if (confirmed) {
      setElections(prev => prev.filter((_, idx) => idx !== index));
      toast.info('Election deleted');
    }
  };

  const activeElections = elections.filter(e => e.status === 'Active');
  const completedElections = elections.filter(e => e.status === 'Completed');

  return (
    <div className="space-y-6">
      {/* Create New Election */}
      <h2 className="text-2xl font-bold mb-4">Create New Election</h2>
      <div className="bg-white p-4 rounded shadow space-y-3">
        <div>
          <label htmlFor="electionName" className="block font-medium text-gray-700 mb-1">
            Election Name
          </label>
          <input
            id="electionName"
            type="text"
            placeholder="Enter election name"
            value={electionName}
            onChange={e => setElectionName(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="startTime" className="block font-medium text-gray-700 mb-1">
              Start Time
            </label>
            <input
              id="startTime"
              type="datetime-local"
              value={startTime}
              onChange={e => setStartTime(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>
          <div>
            <label htmlFor="endTime" className="block font-medium text-gray-700 mb-1">
              End Time
            </label>
            <input
              id="endTime"
              type="datetime-local"
              value={endTime}
              onChange={e => setEndTime(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
            />
          </div>
        </div>

        {/* Add Candidates */}
        <div className="space-y-2">
          <label htmlFor="candidateName" className="block font-medium text-gray-700 mb-1">
            Candidate Name
          </label>
          <div className="flex space-x-2">
            <input
              id="candidateName"
              type="text"
              placeholder="Candidate name"
              value={candidateName}
              onChange={e => setCandidateName(e.target.value)}
              className="flex-1 border border-gray-300 rounded px-3 py-2"
            />
            <button
              onClick={addCandidate}
              type="button"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Add
            </button>
          </div>

          {candidates.length > 0 && (
            <ul className="mt-2 space-y-1">
              {candidates.map((c, idx) => (
                <li key={idx} className="flex justify-between items-center bg-gray-100 p-2 rounded">
                  <span>{c.name}</span>
                  <button
                    onClick={() => removeCandidate(idx)}
                    type="button"
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          onClick={createElection}
          type="button"
          className="bg-green-600 text-white px-4 py-2 rounded mt-3"
        >
          Create Election
        </button>
      </div>

      {/* Active Elections */}
      <h2 className="text-2xl font-bold mt-6 mb-3">Active Elections</h2>
      {activeElections.length === 0 && <p>No active elections.</p>}
      {activeElections.map((election, idx) => {
        const originalIndex = elections.findIndex(
          e => e.name === election.name && e.startTime === election.startTime
        );
        return (
          <div key={originalIndex} className="bg-white p-4 rounded shadow mb-3 border-l-4 border-green-500">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-lg">{election.name}</h3>
              <button
                onClick={() => deleteElection(originalIndex)}
                type="button"
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                Delete
              </button>
            </div>
            <p className="text-green-600 font-medium">Status: {election.status}</p>
            <p>Start: {new Date(election.startTime).toLocaleString()}</p>
            <p>End: {new Date(election.endTime).toLocaleString()}</p>
            <p>Candidates: {election.candidates.map(c => c.name).join(', ')}</p>
          </div>
        );
      })}

      {/* Completed Elections */}
      <h2 className="text-2xl font-bold mt-6 mb-3">Completed Elections</h2>
      {completedElections.length === 0 && <p>No completed elections.</p>}
      {completedElections.map((election, idx) => {
        const originalIndex = elections.findIndex(
          e => e.name === election.name && e.startTime === election.startTime
        );
        return (
          <div key={originalIndex} className="bg-white p-4 rounded shadow mb-3 border-l-4 border-gray-500">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-lg">{election.name}</h3>
              <button
                onClick={() => deleteElection(originalIndex)}
                type="button"
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                Delete
              </button>
            </div>
            <p className="text-gray-600 font-medium">Status: {election.status}</p>
            <p>Start: {new Date(election.startTime).toLocaleString()}</p>
            <p>End: {new Date(election.endTime).toLocaleString()}</p>
            <p>Candidates: {election.candidates.map(c => c.name).join(', ')}</p>
          </div>
        );
      })}
    </div>
  );
};

export default AdminDashboard;
