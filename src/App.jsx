import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Directory from './pages/Directory';
import NgoProfile from './pages/NgoProfile';
import ForRestaurants from './pages/ForRestaurants';
import ForNgos from './pages/ForNgos';
import About from './pages/About';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/directory" element={<Directory />} />
          <Route path="/directory/:id" element={<NgoProfile />} />
          <Route path="/restaurants" element={<ForRestaurants />} />
          <Route path="/for-ngos" element={<ForNgos />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
