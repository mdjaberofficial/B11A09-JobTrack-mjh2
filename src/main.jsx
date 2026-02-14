
  import { createRoot } from 'react-dom/client';
  import React from 'react';
  import './styles/index.css';

  // helpful startup log
  // eslint-disable-next-line no-console
  console.log('Starting app...');

  // expose React as a global for any legacy modules that reference it without import
  globalThis.React = React;

  const root = createRoot(document.getElementById('root'));

  // Dynamically import app modules after global React is set
  Promise.all([import('./ErrorBoundary.jsx'), import('./app/App.jsx')]).then((modules) => {
    const ErrorBoundary = modules[0].default;
    const App = modules[1].default;

    root.render(
      <React.StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </React.StrictMode>
    );
  }).catch((err) => {
    // render a minimal error if dynamic imports fail
    // eslint-disable-next-line no-console
    console.error('Failed to load app:', err);
    root.render(
      React.createElement('pre', { style: { color: 'red', padding: 20 } }, String(err))
    );
  });
  