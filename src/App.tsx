import React, { useState, lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import Panel2 from './panels/Panel2';

// Tipi per i pannelli
type PanelKey = 
  | 'panel1' | 'panel2' | 'panel3' | 'panel4' | 'panel5'
  | 'panel6' | 'panel7' | 'panel8' | 'panel9' | 'panel10';

// Lazy loading dei pannelli
const panels: Record<PanelKey, React.LazyExoticComponent<React.FC<{}>> | React.FC<{}>> = {
  panel1: lazy(() => import('./panels/Panel1')),
  panel2: Panel2,
  panel3: lazy(() => import('./panels/Panel3')),
  panel4: lazy(() => import('./panels/Panel4')),
  panel5: lazy(() => import('./panels/Panel5')),
  panel6: lazy(() => import('./panels/Panel6')),
  panel7: lazy(() => import('./panels/Panel7')),
  panel8: lazy(() => import('./panels/Panel8')),
  panel9: lazy(() => import('./panels/Panel9')),
  panel10: lazy(() => import('./panels/Panel10')),
};

// Toolbar component
interface ToolbarProps {
  onSelectPanel: (panel: PanelKey) => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ onSelectPanel }) => (
  <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
    {Object.keys(panels).map((key) => (
      <button
        key={key}
        onClick={() => onSelectPanel(key as PanelKey)}
      >
        {key}
      </button>
    ))}
  </div>
);

// App component
const App: React.FC = () => {
  const [activePanel, setActivePanel] = useState<PanelKey | null>(null);
  const [mountedPanels, setMountedPanels] = useState<Record<PanelKey, boolean>>({} as Record<PanelKey, boolean>);

  const handleOpenPanel = (panel: PanelKey) => {
    setMountedPanels((prev) => ({ ...prev, [panel]: true }));
    setActivePanel(panel);
  };

  return (
    <div>
      <Toolbar onSelectPanel={handleOpenPanel} />
      <Suspense fallback={<div>Caricamento pannello...</div>}>
        {Object.keys(panels).map((key) => {
          const panelKey = key as PanelKey;
          if (!mountedPanels[panelKey]) return null;
          const PanelComponent = panels[panelKey];
          return (
            <div
              key={panelKey}
              style={{ display: activePanel === panelKey ? 'block' : 'none' }}
            >
              <PanelComponent />
            </div>
          );
        })}
      </Suspense>
    </div>
  );
};

// Render dell'app
const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(<App />);

export default App;