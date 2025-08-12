import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
   <header style={{
  width: '100%',
  padding: '0.5rem 1rem',
  backgroundColor: 'rgba(0, 0, 0, 0)',  // fully transparent
  backdropFilter: 'saturate(100%) blur(100px)',  // blur + saturation
//   WebkitBackdropFilter: 'saturate(180%) blur(10px)', // Safari support
  color: 'white',
  position: 'fixed',
  top: 0,
  left: 0,
  zIndex: 9999,
  display: 'flex',
  gap: '1.5rem',
  fontSize: '1rem',
  userSelect: 'none'
}}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
      <Link to="/projects" style={{ color: 'white', textDecoration: 'none' }}>Projects</Link>
      <Link to="/about" style={{ color: 'white', textDecoration: 'none' }}>About</Link>
    </header>
  )
}
