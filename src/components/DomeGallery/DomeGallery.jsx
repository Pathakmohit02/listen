import React, { useState, useEffect, useRef, useCallback } from 'react';
import styles from './DomeGallery.module.css';

const DomeGallery = ({
  images = [],
  radius = 500,
  autoRotate = true,
  rotationSpeed = 0.005,
  zoomEffect = true,
  zoomScale = 1.1,
  onClick = () => {},
}) => {
  const galleryRef = useRef(null);
  const [rotation, setRotation] = useState(0);
  const [activeImage, setActiveImage] = useState(null);
  const [isRotating, setIsRotating] = useState(autoRotate); // New state for rotation
  const [isHovered, setIsHovered] = useState(false); // New state for hover
  const animationRef = useRef(0);

  const animate = useCallback(() => {
    if (!isRotating || isHovered || activeImage !== null) { // Added isHovered and activeImage check
      cancelAnimationFrame(animationRef.current);
      return;
    }
    setRotation((prev) => prev + rotationSpeed);
    animationRef.current = requestAnimationFrame(animate);
  }, [isRotating, isHovered, activeImage, rotationSpeed]); // Added isHovered and activeImage to dependencies

  useEffect(() => {
    animationRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationRef.current);
  }, [animate]);

  const handleImageClick = useCallback((index) => {
    if (activeImage === index) {
      setActiveImage(null); // Unselect image
      setIsRotating(autoRotate); // Resume rotation if autoRotate was true
    } else {
      setActiveImage(index);
      setIsRotating(false); // Stop rotation on click
    }
    onClick(images[index], index);
  }, [activeImage, images, onClick, autoRotate]); // Added autoRotate to dependencies

  return (
    <div 
      className={styles.domeGalleryContainer} 
      ref={galleryRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={styles.domeGalleryInner}
        style={{
          transform: `rotateY(${rotation}rad)`,
        }}
      >
        {images.map((image, index) => {
          const angle = (index / images.length) * 2 * Math.PI;
          const x = radius * Math.sin(angle);
          const z = radius * Math.cos(angle);

          return (
            <img
              key={index}
              src={image}
              alt={`Gallery image ${index + 1}`}
              className={`${styles.domeGalleryImage} ${zoomEffect ? styles.zoomEffect : ''} ${activeImage === index ? styles.active : ''}`}
              style={{
                transform:
                  `translateX(${x}px) translateZ(${z}px) rotateY(${angle}rad) ` +
                  (activeImage === index ? `scale(${zoomScale})` : 'scale(1)'),
                zIndex: activeImage === index ? 100 : 1,
              }}
              onClick={() => handleImageClick(index)}
            />
          );
        })}
        </div>
      </div>
  );
};

export default DomeGallery;
