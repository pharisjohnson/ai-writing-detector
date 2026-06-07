'use client';

import { useState } from 'react';
import { AuditResult } from '@/app/api/audit/route';
import Results from './Results';

export default function AuditForm() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<AuditResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAudit = async () => {
    if (!text.trim()) {
      setError('Please paste some text to audit');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Audit failed');
      }
      
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setText('');
    setResult(null);
    setError('');
  };

  const sampleText = `In today's world, it is important to note that artificial intelligence has become a pivotal technology. Furthermore, businesses must leverage these tools to stay competitive. The landscape of digital innovation is truly multifaceted, and companies need to navigate these complexities carefully.

Moreover, it is crucial to understand that implementing robust AI solutions requires a comprehensive approach. Organizations should strive to cultivate a culture of innovation while simultaneously optimizing their existing workflows. The synergy between human creativity and machine intelligence can be truly transformative.

In conclusion, we must acknowledge that the future of work will be fundamentally altered by these technologies. Companies that fail to adapt will find themselves at a significant disadvantage.`;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-medium text-gray-700">
            Paste your text (max 5000 words)
          </label>
          <div className="space-x-2">
            <button
              onClick={() => setText(sampleText)}
              className="text-sm text-blue-600 hover:text-blue-800"
              disabled={loading}
            >
              Try sample
            </button>
            <button
              onClick={handleClear}
              className="text-sm text-gray-500 hover:text-gray-700"
              disabled={loading}
            >
              Clear
            </button>
          </div>
        </div>
        
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste text from ChatGPT, Claude, or any AI writer here..."
          className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none font-mono text-sm"
          disabled={loading}
        />
        
        <div className="flex justify-between items-center mt-2">
          <span className="text-sm text-gray-500">
            {text.split(/\s+/).length} words
          </span>
          
          <button
            onClick={handleAudit}
            disabled={loading || !text.trim()}
            className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            {loading ? 'Auditing...' : 'Audit Text'}
          </button>
        </div>
      </div>
      
      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}
      
      {result && <Results data={result} />}
    </div>
  );
}
