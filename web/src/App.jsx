import React, { useState } from 'react';

function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handleGenerate = async () => {
    if (!input.trim()) return alert("Requirement likhiye!");
    setResult("AI thinking... 🧠");

    try {
      // Backend (Port 5000) ko call kar rahe hain
      const response = await fetch('http://localhost:5000/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requirement: input }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data.data);
      } else {
        setResult("Error: " + data.error);
      }
    } catch (err) {
      setResult("Backend server nahi chal raha!");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-10 flex flex-col items-center">
      <h1 className="text-4xl font-bold mb-8 text-blue-400">AI Test Case Generator</h1>
      <div className="w-full max-w-2xl bg-slate-800 p-6 rounded-lg">
        <textarea
          className="w-full h-40 p-3 bg-slate-700 rounded mb-4"
          placeholder="Enter requirement..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleGenerate} className="w-full bg-blue-600 py-3 rounded font-bold">
          Generate Test Cases ✨
        </button>
      </div>
      {result && Array.isArray(result) ? (
        <div className="w-full max-w-6xl mt-8 overflow-x-auto rounded-lg shadow-2xl border border-slate-700">
          <table className="w-full text-left text-slate-300">
            <thead className="bg-slate-800 text-slate-100 uppercase text-sm font-semibold tracking-wider">
              <tr>
                <th className="p-4 border-b border-slate-700">ID</th>
                <th className="p-4 border-b border-slate-700 w-1/4">Scenario</th>
                <th className="p-4 border-b border-slate-700 w-1/4">Steps</th>
                <th className="p-4 border-b border-slate-700 w-1/4">Expected Result</th>
                <th className="p-4 border-b border-slate-700">Priority</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700 bg-slate-900/50">
              {result.map((tc, index) => (
                <tr key={tc.id || index} className="hover:bg-slate-800/50 transition-colors">
                  <td className="p-4 font-mono text-sm text-blue-400 font-bold">{tc.id}</td>
                  <td className="p-4 font-medium text-white">{tc.scenario}</td>
                  <td className="p-4 text-sm whitespace-pre-wrap font-mono text-slate-400 bg-black/20 rounded m-2">
                    {tc.steps}
                  </td>
                  <td className="p-4 text-sm text-green-300 font-medium">
                    {tc.expectedResult}
                  </td>
                  <td className="p-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${tc.priority === 'High' ? 'bg-red-900/30 text-red-400 border-red-800' :
                      tc.priority === 'Medium' ? 'bg-yellow-900/30 text-yellow-400 border-yellow-800' :
                        'bg-green-900/30 text-green-400 border-green-800'
                      }`}>
                      {tc.priority}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        result && typeof result === 'string' && (
          <div className={`mt-8 p-4 rounded-lg w-full max-w-2xl ${result.startsWith('Error') || result.includes('fail') ? 'bg-red-900/20 text-red-400 border border-red-800' : 'bg-slate-800 text-blue-300 animate-pulse'}`}>
            <p className="text-center font-mono">{result}</p>
          </div>
        )
      )}
    </div>
  );
}
export default App;