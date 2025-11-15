import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Remove or comment out this line:
// import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);