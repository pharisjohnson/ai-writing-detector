import AuditForm from '@/components/AuditForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-white font-bold text-xl">
              AI
            </div>
            <div>
              <h1 className="text-2xl font-bold">AI Writing Detector</h1>
              <p className="text-sm text-gray-600">Pattern-level detection and rewriting</p>
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Hero */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-3">
            Not just another AI detector
          </h2>
          <p className="text-lg text-gray-600">
            We identify <strong>43 structural patterns</strong> that AI writing produces, 
            then rewrite your text with <strong>109 natural alternatives</strong>.
          </p>
        </div>
        
        {/* How it works */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-2xl font-bold text-blue-600 mb-2">1</div>
            <h3 className="font-semibold mb-1">Pattern Scan</h3>
            <p className="text-sm text-gray-600">Detect 43 categories of AI writing patterns</p>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-2xl font-bold text-blue-600 mb-2">2</div>
            <h3 className="font-semibold mb-1">Rewrite</h3>
            <p className="text-sm text-gray-600">Replace AI patterns with natural alternatives</p>
          </div>
          <div className="bg-white p-4 rounded-lg border">
            <div className="text-2xl font-bold text-blue-600 mb-2">3</div>
            <h3 className="font-semibold mb-1">Re-scan</h3>
            <p className="text-sm text-gray-600">Catch any survivors with a second pass</p>
          </div>
        </div>
        
        {/* Audit Form */}
        <AuditForm />
      </div>
      
      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
          <p>Open source AI writing detection. No API keys, no rate limits.</p>
          <p className="mt-1">
            <a href="https://github.com" className="text-blue-600 hover:underline">View on GitHub</a>
          </p>
        </div>
      </footer>
    </main>
  );
}
