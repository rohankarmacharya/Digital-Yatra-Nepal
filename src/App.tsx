import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Updates from './components/Updates';
import Contact from './components/Contact';
import Map from './components/Map';
import Destinations from './components/Destinations';
import DestinationDetails from './components/DestinationDetails';
import Apply from './components/Apply';
import CulturalCalendar from './components/CulturalCalendar';
import Footer from './components/Footer';
import AuthForm from './components/AuthForm';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <Toaster />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/updates" element={<Updates />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/map" element={<Map />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destination/:name" element={<DestinationDetails />} />
            <Route path="/apply" element={<Apply />} />
            <Route path="/culturalcalendar" element={<CulturalCalendar />} />
            <Route path="/auth" element={<AuthForm />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
