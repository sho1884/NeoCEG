import { useEffect, useState } from 'react';
import GraphCanvas from './components/GraphCanvas';
import MainToolbar from './components/MainToolbar';
import DecisionTablePanel from './components/DecisionTablePanel';
import { useGraphStore } from './stores/graphStore';
import { parseLogicalDSL } from './services/logicalDslParser';
import { applyLogicalModelToStore } from './services/modelConverter';
import admissionSample from '../Verification/TDD/graphs/17_admission_fee.nceg?raw';
import './App.css';

const layouts = [
  ['graph', 'グラフ / Graph'],
  ['upper', 'マップを上段に / Map above'],
  ['lower', 'マップを下段に / Map below'],
] as const;

type Layout = (typeof layouts)[number][0];

function App() {
  const canUndo = useGraphStore((s) => s.canUndo);
  const [fileError, setFileError] = useState<string | null>(null);

  const isAdmissionDemo = new URLSearchParams(window.location.search).get('sample') === 'admission';
  const [layout, setLayout] = useState<Layout>(isAdmissionDemo ? 'upper' : 'graph');
  const [mapArea, setMapArea] = useState<HTMLDivElement | null>(null);

  // Load a bundled sample or a file URL on startup.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fileUrl = params.get('file');
    if (isAdmissionDemo) {
      const result = parseLogicalDSL(admissionSample);
      if (result.success) applyLogicalModelToStore(result.model);
      return;
    }
    if (!fileUrl) return;

    // Security: HTTPS only
    if (!fileUrl.startsWith('https://')) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-shot mount effect reporting an invalid ?file= URL param
      setFileError('File URL must use HTTPS.');
      return;
    }

    fetch(fileUrl)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        return res.text();
      })
      .then((content) => {
        const result = parseLogicalDSL(content);
        if (!result.success) {
          const msgs = result.errors.map((e) => `Line ${e.line}: ${e.message}`);
          setFileError(`Parse error:\n${msgs.join('\n')}`);
          return;
        }
        applyLogicalModelToStore(result.model);
      })
      .catch((err) => {
        setFileError(`Failed to load file: ${err.message}`);
      });
  }, [isAdmissionDemo]);

  useEffect(() => {
    if (!canUndo) return;
    const handler = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [canUndo]);

  return (
    <div className="app">
      <MainToolbar />
      {fileError && (
        <div style={{
          padding: '8px 16px',
          background: '#ffebee',
          color: '#c62828',
          fontSize: '13px',
          borderBottom: '1px solid #ef9a9a',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <span style={{ whiteSpace: 'pre-wrap' }}>{fileError}</span>
          <button
            onClick={() => setFileError(null)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '16px', color: '#c62828' }}
          >✕</button>
        </div>
      )}
      <div className="layout-selector" role="group" aria-label="表示配置 / View layout">
        {layouts.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={layout === id} onClick={() => setLayout(id)}>
            {label}
          </button>
        ))}
      </div>
      <main className="app-main">
        <div className="graph-area" hidden={layout === 'upper'}>
          <GraphCanvas />
        </div>
        <div className="graph-area example-map-area" hidden={layout !== 'upper'} ref={setMapArea} />
        <DecisionTablePanel
          mapTarget={layout === 'upper' ? mapArea : null}
          mapBelow={layout === 'lower'}
          onLeaveMapBelow={() => setLayout('graph')}
          initialStory={isAdmissionDemo ? '入場料金を決める / Determine admission fees' : ''}
        />
      </main>
    </div>
  );
}

export default App;
