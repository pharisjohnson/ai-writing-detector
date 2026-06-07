import { AuditResult } from '@/app/api/audit/route';

interface ResultsProps {
  data: AuditResult;
}

export default function Results({ data }: ResultsProps) {
  const { score, findings, rewritten, changes, diff, wordCount } = data;
  
  const getScoreColor = (s: number) => {
    if (s >= 80) return 'text-green-600';
    if (s >= 60) return 'text-yellow-600';
    if (s >= 40) return 'text-orange-600';
    return 'text-red-600';
  };
  
  const getScoreLabel = (s: number) => {
    if (s >= 80) return 'Likely Human';
    if (s >= 60) return 'Some AI Patterns';
    if (s >= 40) return 'Probably AI';
    return 'Definitely AI';
  };
  
  const getSeverityColor = (s: string) => {
    switch (s) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  return (
    <div className="space-y-8">
      {/* Score Card */}
      <div className="bg-white border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Audit Results</h2>
          <span className="text-sm text-gray-500">{wordCount} words</span>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="text-center">
            <div className={`text-5xl font-bold ${getScoreColor(score)}`}>
              {score}
            </div>
            <div className="text-sm text-gray-600 mt-1">Human Score</div>
          </div>
          
          <div className="flex-1">
            <div className={`text-lg font-semibold ${getScoreColor(score)}`}>
              {getScoreLabel(score)}
            </div>
            <div className="text-sm text-gray-600 mt-1">
              {findings.length} pattern{findings.length !== 1 ? 's' : ''} detected
            </div>
          </div>
        </div>
        
        {/* Progress bar */}
        <div className="mt-4 h-3 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all ${
              score >= 80 ? 'bg-green-500' :
              score >= 60 ? 'bg-yellow-500' :
              score >= 40 ? 'bg-orange-500' : 'bg-red-500'
            }`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
      
      {/* Findings */}
      {findings.length > 0 && (
        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-lg font-bold mb-4">Detected Patterns</h3>
          
          <div className="space-y-3">
            {findings.map((finding, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <span className={`px-2 py-1 rounded text-xs font-medium uppercase ${getSeverityColor(finding.severity)}`}>
                  {finding.severity}
                </span>
                
                <div className="flex-1">
                  <div className="font-medium">{finding.category.replace(/_/g, ' ')}</div>
                  <div className="text-sm text-gray-600">{finding.description}</div>
                  
                  {finding.matches.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {finding.matches.slice(0, 5).map((match, j) => (
                        <span key={j} className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs">
                          {match}
                        </span>
                      ))}
                      {finding.matches.length > 5 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                          +{finding.matches.length - 5} more
                        </span>
                      )}
                    </div>
                  )}
                  
                  <div className="text-sm text-gray-500 mt-1">
                    {finding.count} instance{finding.count !== 1 ? 's' : ''}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Changes */}
      {changes.length > 0 && (
        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-lg font-bold mb-4">Replacements Made</h3>
          
          <div className="space-y-2">
            {changes.map((change, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <span className="px-2 py-1 bg-red-100 text-red-700 rounded line-through">
                  {change.original}
                </span>
                <span className="text-gray-400">→</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded">
                  {change.replacement}
                </span>
                <span className="text-gray-500">({change.count}x)</span>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Rewritten Text */}
      <div className="bg-white border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Rewritten Text</h3>
          <button
            onClick={() => navigator.clipboard.writeText(rewritten)}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Copy to clipboard
          </button>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg font-mono text-sm whitespace-pre-wrap">
          {rewritten}
        </div>
      </div>
      
      {/* Diff View */}
      <div className="bg-white border rounded-lg p-6">
        <h3 className="text-lg font-bold mb-4">Changes Highlighted</h3>
        
        <div className="bg-gray-50 p-4 rounded-lg font-mono text-sm leading-relaxed">
          {diff.slice(0, 200).map((item, i) => (
            <span
              key={i}
              className={
                item.type === 'removed' ? 'bg-red-100 text-red-800 line-through' :
                item.type === 'added' ? 'bg-green-100 text-green-800' :
                ''
              }
            >
              {item.text}{' '}
            </span>
          ))}
          {diff.length > 200 && (
            <span className="text-gray-500">... ({diff.length - 200} more changes)</span>
          )}
        </div>
        
        <div className="flex gap-4 mt-3 text-sm">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-red-100 rounded" />
            Removed
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-green-100 rounded" />
            Added
          </span>
        </div>
      </div>
    </div>
  );
}
