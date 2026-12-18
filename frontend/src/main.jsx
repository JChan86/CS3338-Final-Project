import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

function App() {
  const [result, setResult] = useState(null);
  const [working, setWorking] = useState(false);
  async function runCheck() {
    setWorking(true);
    setResult(null);
    try {
      const resp = await fetch('/api/flow-test', { method: 'POST' });
      const json = await resp.json();
      setResult({ ok: resp.ok, data: json });
    } catch (e) {
      setResult({ ok: false, data: { error: String(e) } });
    } finally {
      setWorking(false);
    }
  }
  return <main>
    <div className="eyebrow">CS 3338 · Group 1</div>
    <h1>Solar Filament Segmentation (SFS)</h1>
    <p className="lede">Docker component-flow demonstration</p>
    <div className="warning"><strong>Not the solar analysis application.</strong> This page checks the proposed architecture's service connections. No solar images are analyzed, no model is loaded, and no account system exists.</div>
    <div className="flow">
      <span>React + Nginx</span><b>→</b><span>Node + Express</span><b>→</b><span>FastAPI placeholder</span>
    </div>
    <div className="flow secondary"><span>Express</span><b>→</b><span>PostgreSQL</span><b>·</b><span>Shared upload volume</span></div>
    <button onClick={runCheck} disabled={working}>{working ? 'Checking components…' : 'Check service flow'}</button>
    {result && <section className={result.ok ? 'success' : 'failure'}>
      <h2>{result.ok ? 'Connectivity response returned' : 'Connection check failed'}</h2>
      <pre>{JSON.stringify(result.data, null, 2)}</pre>
    </section>}
    <footer>Proposed project features: image upload, segmentation masks, morphology, tracking, and visualizations. These are not implemented in this scaffold.</footer>
  </main>;
}
createRoot(document.getElementById('root')).render(<App />);
