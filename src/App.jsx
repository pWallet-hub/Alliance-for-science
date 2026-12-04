import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './Components/Header/Header';
import Sidebar from './Components/Header/Sidebar';
import Home from './Pages/Home/Home';
import About from './Pages/About/About';
import News from './Pages/News/News';
import Team from './Pages/Team/Team';
import Activities from './Pages/Activities/Activities';
import Gallery from './Pages/Gallery/Gallery';
import CollectionDetail from './Pages/Gallery/CollectionDetail';
import Footer from './Components/Footer/Footer';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <Header />
        <div className="sidebar-content">
          <Sidebar />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/news" element={<News />} />
              <Route path="/team" element={<Team />} />
              <Route path="/activities" element={<Activities />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/gallery/:slug" element={<CollectionDetail />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;