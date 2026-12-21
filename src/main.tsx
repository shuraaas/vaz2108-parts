import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router';
import { App } from './App';
import { BASENAME, OFFLINE } from './base';
import { ListProvider } from './list';
import { legacyPath } from './route';
import { applyTheme } from './theme';
import './index.css';

applyTheme();

const old = legacyPath(location.hash);
if (old !== null) {
  if (OFFLINE) location.replace('#' + old);
  else history.replaceState(null, '', BASENAME + old);
}

const Router = OFFLINE ? HashRouter : BrowserRouter;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router basename={OFFLINE ? undefined : BASENAME}>
      <ListProvider>
        <App />
      </ListProvider>
    </Router>
  </StrictMode>,
);
