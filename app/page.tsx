'use client';
import { useState } from 'react';

export default function Home() {
  const [owner, setOwner] = useState('');
  const [repo, setRepo] = useState('');
  const [releaseNotes, setReleaseNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [tone, setTone] = useState<'professional' | 'casual' | 'technical'>('professional');

  const generateNotes = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setCopied(false);
    
    try {
      const res = await fetch('/api/commits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ owner, repo, tone}),
      });
      const data = await res.json();
     if (data.releaseNotes) {
  setReleaseNotes(data.releaseNotes);
} else {
  setReleaseNotes(`Error: ${data.error || 'Failed to generate release notes'}`);
}
    } catch (err: any) {
      setReleaseNotes(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(releaseNotes);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-8 flex flex-col items-center">
      <h1 className="text-3xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500">
        🚀 AI Git Release Note Generator
      </h1>
      <p className="text-slate-400 mb-8">Turn messy commit histories into clean, professional release notes instantly.</p>

      <form onSubmit={generateNotes} className="grid grid-cols-1 gap-4">
  <input
    type="text"
    placeholder="GitHub Owner (e.g. vercel)"
    value={owner}
    onChange={(e) => setOwner(e.target.value)}
    className="bg-slate-900 border border-slate-800 px-4 py-2"
    required
  />
  <input
    type="text"
    placeholder="Repository (e.g. swr)"
    value={repo}
    onChange={(e) => setRepo(e.target.value)}
    className="bg-slate-900 border border-slate-800 px-4 py-2"
    required
  />

  {/* 👇 DROP THE TONE SELECTOR HERE 👇 */}
  <div className="flex flex-col gap-1">
    <label className="text-xs text-slate-400 font-medium">Release Note Tone</label>
    <select 
      value={tone} 
      onChange={(e) => setTone(e.target.value as any)}
      className="bg-slate-900 border border-slate-800 px-4 py-2 text-slate-100 rounded"
    >
      <option value="professional">💼 Professional & Corporate</option>
      <option value="casual">🎉 Casual & Emoji-Heavy</option>
      <option value="technical">🛠️ Technical & Detailed</option>
    </select>
  </div>

  <button
    type="submit"
    disabled={loading}
    className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded"
  >
    {loading ? 'Generating...' : 'Generate Notes'}
  </button>
</form>
      {releaseNotes && (
        <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-xl p-6 relative">
          <button
            onClick={copyToClipboard}
            className="absolute top-4 right-4 bg-slate-800 hover:bg-slate-700 text-xs px-3 py-1.5 rounded-md font-medium text-slate-300 transition"
          >
            {copied ? 'Copied! ✨' : 'Copy Markdown'}
          </button>
          <h2 className="text-lg font-bold mb-4 text-slate-200">Generated Release Notes</h2>
          <pre className="whitespace-pre-wrap font-mono text-xs text-slate-300 bg-slate-950 p-4 rounded-lg border border-slate-900 overflow-x-auto">
            {releaseNotes}
          </pre>
        </div>
      )}
    </main>
  );
}