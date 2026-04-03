'use client';

import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({
    projectType: '',
    location: '',
    projectScale: 'Medium-scale',
    environmentalMedia: 'Air, Water, Land',
    regulatoryFramework: 'NEPA and standard federal/state environmental laws',
  });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.projectType) {
      setError('Project type is required.');
      return;
    }
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-4xl">🌿</span>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-400 to-violet-600 bg-clip-text text-transparent">
              AI Environmental Impact Assessment Report
            </h1>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Generate comprehensive environmental compliance reports with impact summaries, mitigation measures, and monitoring plans.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 mb-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Project Type *</label>
              <select name="projectType" value={form.projectType} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500" required>
                <option value="">Select project type...</option>
                <option value="Commercial Development">Commercial Development</option>
                <option value="Residential Development">Residential Development</option>
                <option value="Industrial / Manufacturing">Industrial / Manufacturing</option>
                <option value="Energy Infrastructure (Solar/Wind)">Energy Infrastructure (Solar/Wind)</option>
                <option value="Highway / Transportation">Highway / Transportation</option>
                <option value="Mining / Extraction">Mining / Extraction</option>
                <option value="Water Resources / Dam">Water Resources / Dam</option>
                <option value="Telecommunications Infrastructure">Telecommunications Infrastructure</option>
                <option value="Pipeline / Utility Infrastructure">Pipeline / Utility Infrastructure</option>
                <option value="Airport / Transportation Hub">Airport / Transportation Hub</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Location / State</label>
              <input type="text" name="location" value={form.location} onChange={handleChange} placeholder="e.g., California, Texas, Nevada" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Project Scale</label>
              <select name="projectScale" value={form.projectScale} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500">
                <option value="Small-scale (< 1 acre)">Small-scale (&lt; 1 acre)</option>
                <option value="Medium-scale">Medium-scale</option>
                <option value="Large-scale (> 100 acres)">Large-scale (&gt; 100 acres)</option>
                <option value="Major infrastructure project">Major infrastructure project</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Regulatory Framework</label>
              <select name="regulatoryFramework" value={form.regulatoryFramework} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500">
                <option value="NEPA and standard federal/state environmental laws">NEPA and standard federal/state laws</option>
                <option value="State-only environmental review (CEQA)">State-only environmental review (CEQA)</option>
                <option value="Federal Nexus (Army Corps, FERC)">Federal Nexus (Army Corps, FERC)</option>
                <option value="Minimal NEPA (categorical exclusion)">Minimal NEPA (categorical exclusion)</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">Environmental Media Affected</label>
              <select name="environmentalMedia" value={form.environmentalMedia} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500">
                <option value="Air">Air only</option>
                <option value="Water">Water / Wetlands</option>
                <option value="Land / Soil">Land / Soil</option>
                <option value="Air, Water, Land">Air, Water, Land (comprehensive)</option>
                <option value="Sensitive habitats / Wildlife">Sensitive habitats / Wildlife</option>
              </select>
            </div>
          </div>

          {error && <div className="bg-red-900/30 border border-red-800 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}

          <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-violet-600 to-violet-800 hover:from-violet-500 hover:to-violet-700 text-white font-semibold py-4 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? 'Generating EIA Report...' : 'Generate Environmental Impact Report'}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8">
            <h2 className="text-xl font-semibold text-violet-400 mb-4">Environmental Impact Assessment</h2>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
