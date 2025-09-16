import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import NameGenerator from './pages/NameGenerator';
import NicheFinder from './pages/NicheFinder';
import LandingPage from './pages/LandingPage';
import LaunchPlan from './pages/LaunchPlan';
import MarketingAdvisor from './pages/MarketingAdvisor';
import Vault from './pages/Vault';
import NotFound from './pages/NotFound';

const App: React.FC = () => (
  <Router>
    <div className="bg-gray-900 min-h-screen text-white">
      <nav className="flex justify-between items-center px-8 py-4 border-b border-gray-800">
        <div className="font-bold text-2xl flex items-center">
          <span className="mr-3">🧰</span> AI Toolbox
        </div>
        <ul className="flex gap-8">
          <li><Link to="/">Dashboard</Link></li>
          <li><Link to="/tools">Tools</Link></li>
          <li><Link to="/resources">Resources</Link></li>
          <li><Link to="/community">Community</Link></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tools/name-generator" element={<NameGenerator />} />
        <Route path="/tools/niche-finder" element={<NicheFinder />} />
        <Route path="/tools/landing-page" element={<LandingPage />} />
        <Route path="/tools/launch-plan" element={<LaunchPlan />} />
        <Route path="/tools/marketing-advisor" element={<MarketingAdvisor />} />
        <Route path="/tools/vault" element={<Vault />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  </Router>
);

export default App;
