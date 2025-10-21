import { ExternalLink, Trash2, Copy, Check } from 'lucide-react';
import { useState } from 'react';

export default function InstituteCard({ institute, onDelete, getStatusIcon }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'deployed':
        return 'Deployed';
      case 'building':
        return 'Building...';
      case 'deploying':
        return 'Deploying...';
      case 'failed':
        return 'Failed';
      default:
        return 'Pending';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'deployed':
        return 'text-green-500';
      case 'failed':
        return 'text-red-500';
      case 'building':
      case 'deploying':
        return 'text-yellow-500';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6 hover:border-gray-600 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold text-white">{institute.name}</h3>
            <div className="flex items-center gap-2">
              {getStatusIcon(institute.status)}
              <span className={`text-sm font-medium ${getStatusColor(institute.status)}`}>
                {getStatusText(institute.status)}
              </span>
            </div>
          </div>

          {institute.tagline && (
            <p className="text-gray-400 mb-3">{institute.tagline}</p>
          )}

          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>Slug: <span className="text-gray-300 font-mono">{institute.slug}</span></span>
            <span>•</span>
            <span>Created: {new Date(institute.created_at).toLocaleDateString()}</span>
          </div>

          {institute.deployment_url && (
            <div className="mt-4 flex items-center gap-2">
              <div className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 font-mono text-sm text-gray-300">
                {institute.deployment_url}
              </div>
              <button
                onClick={() => copyToClipboard(institute.deployment_url)}
                className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                title="Copy URL"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4 text-gray-300" />
                )}
              </button>
              <a
                href={`https://${institute.deployment_url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                title="Open in new tab"
              >
                <ExternalLink className="w-4 h-4 text-white" />
              </a>
            </div>
          )}
        </div>

        <button
          onClick={() => onDelete(institute.id)}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
          title="Delete institute"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
