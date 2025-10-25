import React, { useRef, useState } from 'react';
import styles from './SpotlightCard.module.css';

const SpotlightCard = ({
  children,
  className = '',
  spotlightColor = "rgba(0, 229, 255, 0.2)",
}) => {
  const cardRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (cardRef.current) {
      const { left, top, width, height } = cardRef.current.getBoundingClientRect();
      const x = e.clientX - left;
      const y = e.clientY - top;
      setMousePosition({ x, y });
    }
  };

  return (
    <div
      ref={cardRef}
      className={`${styles.spotlightCardContainer} ${className}`}
      onMouseMove={handleMouseMove}
      style={{
        '--x': `${mousePosition.x}px`,
        '--y': `${mousePosition.y}px`,
        '--spotlight-color': spotlightColor,
      }}
    >
      <div className={styles.spotlightCardContent}>
        {children}
      </div>
    </div>
  );
};

export default SpotlightCard;
