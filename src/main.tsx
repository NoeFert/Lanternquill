import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { addGuide, requestPersistentStorage } from './db';
requestPersistentStorage();
addGuide();

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);