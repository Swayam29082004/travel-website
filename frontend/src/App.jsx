import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './components/Home'
import Destinations from './components/Destinations'
import About from './components/About'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="app">
      <header className="site-header">
        <div className="brand">Travelly</div>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/destinations">Destinations</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer className="site-footer">© {new Date().getFullYear()} Travelly — Built with ❤️</footer>
    </div>
  )
}
