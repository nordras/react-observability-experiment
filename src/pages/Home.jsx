import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h1>POC Sentry + React + Vite</h1>
      <ul>
        <li><Link to="/error">Experimento: Captura de Erro</Link></li>
        <li><Link to="/performance">Experimento: Performance</Link></li>
        <li><Link to="/scan">Experimento: React Scan</Link></li>
      </ul>
    </div>
  );
}
