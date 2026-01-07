import React, { useState, useEffect } from 'react';
import BackendSimulator from './services/BackendSimulator';
import Header from './components/Header';
import TeamMembers from './components/TeamMembers';
import ControlPanel from './components/ControlPanel';
import SecurityFeatures from './components/SecurityFeatures';
import SystemMetrics from './components/SystemMetrics';
import ResponseLog from './components/ResponseLog';

const backend = new BackendSimulator();

function App() {
  const [stats, setStats] = useState(backend.getStats());
  const [loading, setLoading] = useState(false);
  const [responses, setResponses] = useState([]);
  const [requestCount, setRequestCount] = useState(1);
  const [workerCount, setWorkerCount] = useState(5);
  const [error, setError] = useState('');
  const [clientId] = useState('user-' + Math.random().toString(36).substr(2, 9));

  useEffect(() => {
    const interval = setInterval(() => {
      setStats(backend.getStats());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSingleRequest = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await backend.processRequest(`req-${Date.now()}`, clientId);
      setResponses(prev => [response, ...prev.slice(0, 9)]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setStats(backend.getStats());
    }
  };

  const handleMultipleRequests = async () => {
    setLoading(true);
    setError('');
    const promises = [];
    
    for (let i = 0; i < requestCount; i++) {
      promises.push(
        backend.processRequest(`req-${Date.now()}-${i}`, clientId)
          .catch(err => ({ error: err.message }))
      );
      await new Promise(resolve => setTimeout(resolve, 50));
    }

    try {
      const results = await Promise.all(promises);
      setResponses(prev => [...results.filter(r => !r.error), ...prev].slice(0, 10));
      const errors = results.filter(r => r.error);
      if (errors.length > 0) {
        setError(`${errors.length} requests were rejected due to rate limiting`);
      }
    } finally {
      setLoading(false);
      setStats(backend.getStats());
    }
  };

  const handleScaleWorkers = () => {
    backend.scaleWorkers(workerCount);
    setStats(backend.getStats());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        <Header />
        <TeamMembers />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <ControlPanel
              loading={loading}
              error={error}
              requestCount={requestCount}
              setRequestCount={setRequestCount}
              workerCount={workerCount}
              setWorkerCount={setWorkerCount}
              onSingleRequest={handleSingleRequest}
              onMultipleRequests={handleMultipleRequests}
              onScaleWorkers={handleScaleWorkers}
            />
            <SecurityFeatures />
          </div>

          <div className="lg:col-span-2">
            <SystemMetrics stats={stats} />
            <ResponseLog responses={responses} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;