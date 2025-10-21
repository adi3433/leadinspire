import { useState, useEffect } from 'react';
import { Plus, ExternalLink, Trash2, RefreshCw, CheckCircle, XCircle, Clock } from 'lucide-react';
import CreateInstituteForm from './components/CreateInstituteForm';
import InstituteCard from './components/InstituteCard';
import './App.css';

const API_URL = 'http://localhost:3001/api';

function App() {
  const [institutes, setInstitutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [healthStatus, setHealthStatus] = useState(null);

  useEffect(() => {
    fetchInstitutes();
    checkHealth();
    
    // Poll for status updates every 5 seconds
    const interval = setInterval(fetchInstitutes, 5000);
    return () => clearInterval(interval);
  }, []);

  const checkHealth = async () => {
    try {
      const response = await fetch(`${API_URL}/health`);
      const data = await response.json();
      setHealthStatus(data);
    } catch (error) {
      console.error('Health check failed:', error);
    }
  };

  const fetchInstitutes = async () => {
    try {
      const response = await fetch(`${API_URL}/institutes`);
      const data = await response.json();
      setInstitutes(data);
    } catch (error) {
      console.error('Failed to fetch institutes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateInstitute = async (formData) => {
    try {
      const response = await fetch(`${API_URL}/institutes`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create institute');
      }

      const result = await response.json();
      alert(`Institute created successfully! Build and deployment in progress.\nSlug: ${result.slug}`);
      setShowForm(false);
      fetchInstitutes();
    } catch (error) {
      alert(`Error: ${error.message}`);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this institute?')) return;

    try {
      const response = await fetch(`${API_URL}/institutes/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Failed to delete');

      alert('Institute deleted successfully');
      fetchInstitutes();
    } catch (error) {
      alert(`Error: ${error.message}`);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'deployed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'building':
      case 'deploying':
        return <Clock className="w-5 h-5 text-yellow-500 animate-pulse" />;
      default:
        return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Header */}
      <header className="bg-gray-900/50 backdrop-blur-sm border-b border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                LeadInspire Admin Panel
              </h1>
              <p className="text-gray-400">
                Automated Institute Setup & Deployment
              </p>
            </div>
            <div className="flex items-center gap-4">
              {healthStatus && (
                <div className="flex items-center gap-2 text-sm">
                  <div className={`w-2 h-2 rounded-full ${healthStatus.vercelConfigured ? 'bg-green-500' : 'bg-red-500'}`} />
                  <span className="text-gray-400">
                    Vercel: {healthStatus.vercelConfigured ? 'Connected' : 'Not Configured'}
                  </span>
                </div>
              )}
              <button
                onClick={() => setShowForm(!showForm)}
                className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-all"
              >
                <Plus className="w-5 h-5" />
                New Institute
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Create Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-gray-900 rounded-2xl border border-gray-800 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-800 flex items-center justify-between sticky top-0 bg-gray-900">
                <h2 className="text-2xl font-bold text-white">Create New Institute</h2>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>
              <CreateInstituteForm onSubmit={handleCreateInstitute} onCancel={() => setShowForm(false)} />
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <div className="text-gray-400 text-sm mb-2">Total Institutes</div>
            <div className="text-3xl font-bold text-white">{institutes.length}</div>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <div className="text-gray-400 text-sm mb-2">Deployed</div>
            <div className="text-3xl font-bold text-green-500">
              {institutes.filter(i => i.status === 'deployed').length}
            </div>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <div className="text-gray-400 text-sm mb-2">Building</div>
            <div className="text-3xl font-bold text-yellow-500">
              {institutes.filter(i => ['building', 'deploying'].includes(i.status)).length}
            </div>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
            <div className="text-gray-400 text-sm mb-2">Failed</div>
            <div className="text-3xl font-bold text-red-500">
              {institutes.filter(i => i.status === 'failed').length}
            </div>
          </div>
        </div>

        {/* Institutes List */}
        <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Institutes</h2>
            <button
              onClick={fetchInstitutes}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
              <p className="text-gray-400">Loading institutes...</p>
            </div>
          ) : institutes.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400 mb-4">No institutes yet</p>
              <button
                onClick={() => setShowForm(true)}
                className="text-white hover:underline"
              >
                Create your first institute
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {institutes.map((institute) => (
                <InstituteCard
                  key={institute.id}
                  institute={institute}
                  onDelete={handleDelete}
                  getStatusIcon={getStatusIcon}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-gray-400 text-sm">
          <p>LeadInspire Admin Panel - Automated Institute Management</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
