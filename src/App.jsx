import { useEffect } from 'react';
import './App.css';
import LandingPage from './LandingPage';
import FloatingContact from './components/FloatingContact';

function App() {
  useEffect(() => {
    const cursor = document.querySelector('.custom-cursor');
    const glow = document.querySelector('.cursor-glow');

    const moveCursor = (e) => {
      if (cursor && glow) {
        // Direct positioning
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      }
    };

    // Expand cursor on hoverable elements
    const handleHover = () => glow.classList.add('cursor-active');
    const handleUnhover = () => glow.classList.remove('cursor-active');

    window.addEventListener('mousemove', moveCursor);
    
    // Add listeners to all buttons/links
    const interactiveElements = document.querySelectorAll('button, a');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleHover);
      el.addEventListener('mouseleave', handleUnhover);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleHover);
        el.removeEventListener('mouseleave', handleUnhover);
      });
    };
  }, []);

  return (
    <>
      <div className="custom-cursor" />
      <div className="cursor-glow" />
      <LandingPage />
      <FloatingContact/>
    </>
  );
}

export default App;