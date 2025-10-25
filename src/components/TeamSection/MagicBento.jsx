import React, { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import './MagicBento.css';

const MagicBento = ({
  textAutoHide = false,
  enableStars = true,
  enableSpotlight = true,
  enableBorderGlow = true,
  enableTilt = true,
  enableMagnetism = true,
  clickEffect = true,
  spotlightRadius = 300,
  particleCount = 12,
  glowColor = "132, 0, 255",
  children,
}) => {
  const containerRef = useRef(null);
  const contentRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });
  const [isClicked, setIsClicked] = useState(false);

  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    setMousePosition({ x, y });

    if (enableTilt) {
      const tiltX = (y / height - 0.5) * 20; // -10 to 10
      const tiltY = (x / width - 0.5) * -20; // -10 to 10
      setTilt({ x: tiltX, y: tiltY });
    }

    if (enableMagnetism && contentRef.current) {
      const contentRect = contentRef.current.getBoundingClientRect();
      const contentCenterX = contentRect.left + contentRect.width / 2;
      const contentCenterY = contentRect.top + contentRect.height / 2;

      const dx = e.clientX - contentCenterX;
      const dy = e.clientY - contentCenterY;

      const distance = Math.sqrt(dx * dx + dy * dy);
      const maxDistance = 100; // Adjust as needed

      if (distance < maxDistance) {
        setMagnet({ x: dx * 0.1, y: dy * 0.1 });
      } else {
        setMagnet({ x: 0, y: 0 });
      }
    }
  }, [enableTilt, enableMagnetism]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
    setMagnet({ x: 0, y: 0 });
  }, []);

  const handleClick = useCallback(() => {
    if (clickEffect) {
      setIsClicked(true);
      setTimeout(() => setIsClicked(false), 300); // Animation duration
    }
  }, [clickEffect]);

  const createStar = useCallback((containerRect) => {
    const star = document.createElement('div');
    star.className = 'bento-star';
    const size = Math.random() * 2 + 1; // 1 to 3px
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * containerRect.width}px`;
    star.style.top = `${Math.random() * containerRect.height}px`;
    star.style.animationDuration = `${Math.random() * 1 + 0.5}s`; // 0.5 to 1.5s
    containerRef.current.appendChild(star);
    setTimeout(() => star.remove(), parseFloat(star.style.animationDuration) * 1000);
  }, []);

  useEffect(() => {
    if (!enableStars || !isHovered || !containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const interval = setInterval(() => createStar(containerRect), 100);

    return () => clearInterval(interval);
  }, [enableStars, isHovered, createStar]);

  return (
    <div
      ref={containerRef}
      className={`magic-bento-container ${isHovered ? 'hovered' : ''} ${isClicked ? 'clicked' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{
        '--mouse-x': `${mousePosition.x}px`,
        '--mouse-y': `${mousePosition.y}px`,
        '--spotlight-radius': `${spotlightRadius}px`,
        '--glow-color': glowColor,
        transform: enableTilt ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` : 'none',
      }}
    >
      {enableBorderGlow && <div className="bento-border-glow" />} 
      {enableSpotlight && (
        <div
          className="bento-spotlight"
          style={{
            background: `radial-gradient(
              circle ${spotlightRadius}px at var(--mouse-x) var(--mouse-y),
              rgba(${glowColor}, 0.2) 0%,
              transparent 100%
            )`,
          }}
        />
      )}
      {textAutoHide && <div className="bento-text-autohide" />} 
      <div
        ref={contentRef}
        className="bento-content"
        style={{
          transform: enableMagnetism ? `translate(${magnet.x}px, ${magnet.y}px)` : 'none',
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default MagicBento;
