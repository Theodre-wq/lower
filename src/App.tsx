import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import RangelandsManagement from './pages/RangelandsManagement';
import WildlifeMonitoring from './pages/WildlifeMonitoring';
import CommunityLivelihoods from './pages/CommunityLivelihoods';
import PeaceSecurity from './pages/PeaceSecurity';
import EcoTourism from './pages/EcoTourism';
import Campsite from './pages/Campsite';
import News from './pages/News';
import Publications from './pages/Publications';
import ContactUs from './pages/ContactUs';
import './App.css';

function App() {
  return (
    <Router>
      <div className="relative bg-forest min-h-screen">
        {/* Grain overlay */}
        <div className="grain-overlay" />
        
        {/* Navigation */}
        <Navigation />
        
        {/* Main content */}
        <main className="relative">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/rangelands-management" element={<RangelandsManagement />} />
            <Route path="/wildlife-monitoring-protection" element={<WildlifeMonitoring />} />
            <Route path="/community-livelihoods-enhancement" element={<CommunityLivelihoods />} />
            <Route path="/peace-security-enhancement" element={<PeaceSecurity />} />
            <Route path="/eco-tourism" element={<EcoTourism />} />
            <Route path="/campsite/:name" element={<Campsite />} />
            <Route path="/news" element={<News />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/contact-us" element={<ContactUs />} />
          </Routes>
        </main>
        
        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
