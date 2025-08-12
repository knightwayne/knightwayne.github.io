// Footer.jsx
import React from 'react'

export default function Footer() {
  return (
    <footer style={{
      width: '100%',
      padding: '0.5rem 1rem',
      backgroundColor: 'transparent',
      color: 'white',
      position: 'fixed',
      bottom: 0,
      left: 0,
      zIndex: 10,
      textAlign: 'center',
      fontSize: '0.9rem',
      userSelect: 'none',
    }}>
      <p>© Not Arnav Ishaan</p>
      {/* <p>
  Super cool Spaceman 3d Model 
  <br />
  by{' '}
  <a href="https://sketchfab.com/wallmasterr" target="_blank" rel="noopener noreferrer">
    Wallmasterr
  </a>{' '}
  on <a href="https://sketchfab.com/3d-models/tenhun-falling-spaceman-fanart-9fd80b6a259f41fd99e6f56eee686dc5" target="_blank" rel="noopener noreferrer">
    Sketchfab
  </a>.
</p> */}
    </footer>
  )
}
