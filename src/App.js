// src/App.js
import React from 'react';
import Header from './components/Header';
import Intro from './components/Intro';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Intro />
        <Skills />
        <Projects />
        <Experience />
        <Certificates />
        <Contact/>
      </main>
    
    </div>
  );
}

export default App;