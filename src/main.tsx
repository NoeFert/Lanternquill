import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { addGuide, requestPersistentStorage } from './db';
import { addGuideDraft } from './data/guideDraft';
requestPersistentStorage();
addGuide();
// DEV : brouillon du guide, à retirer avant la mise en production
if (import.meta.env.DEV) addGuideDraft();

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);