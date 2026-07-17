import { useState } from 'react';

// Import components 
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Import pages 
import Home from './pages/Home';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Contact from './pages/Contact';

function App() {
  const [page, setPage] = useState('home');

  function renderMainContent() {
    if (page === 'projects') {
      return <Projects />;
    }
    if (page === 'skills') {
      return <Skills />;
    }
    if (page === 'contact') {
      return <Contact />;
    }
    return <Home setPage={setPage} />;
  }

  return (
    <div className="app-wrapper">
      <Navbar activePage={page} setPage={setPage} />
      <div className="content-container">
        {renderMainContent()}
      </div>
      <Footer />
    </div>
  );
}

export default App;