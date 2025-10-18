import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

import './i18n';
import { BrowserRouter } from 'react-router-dom';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  // <React.StrictMode>
    // <React.Suspense fallback="Loading...">
      <BrowserRouter>
        <App />
      </BrowserRouter>
    // </React.Suspense>
  // {/* </React.StrictMode> */}
);