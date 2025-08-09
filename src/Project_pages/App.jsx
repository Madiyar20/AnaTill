
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Header';
import Home from './Home';
import Vocabulary from './Vokabulary';
import Grammar from './Grammar';
// import Exercises from './pages/Exercises';
// import VideoLessons from './pages/VideoLessons';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/vocabulary" element={<Vocabulary />} />
            <Route path="/grammar" element={<Grammar />} />
            {/* <Route path="/exercises" element={<Exercises />} />
            <Route path="/video-lessons" element={<VideoLessons />} /> */}
          </Routes>
        </main>
        {/* <Footer /> */}
      </div>.
    </Router>
  );
}

export default App;