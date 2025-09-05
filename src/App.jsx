
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ErrorExperiment from './pages/ErrorExperiment';
import PerformanceExperiment from './pages/PerformanceExperiment';
import ScanExperiment from './pages/ScanExperiment';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/error" element={<ErrorExperiment />} />
        <Route path="/performance" element={<PerformanceExperiment />} />
        <Route path="/scan" element={<ScanExperiment />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
