import React, { useRef, useEffect, useState } from 'react';

const LightRays = ({
  raysOrigin = "center", // can be "top-left", "top-center", "top-right", "center", etc.
  raysColor = "#00ffff",
  raysSpeed = 1.0,
  lightSpread = 0.5,
  rayLength = 1.0,
  followMouse = false,
  mouseInfluence = 0.05,
  noiseAmount = 0.0,
  distortion = 0.0,
  className = "",
  style = {},
}) => {
  const canvasRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });
  const animationFrameRef = useRef();

  const getOrigin = (ctx) => {
    const rect = canvasRef.current.getBoundingClientRect();
    let originX, originY;

    switch (raysOrigin) {
      case "top-left":     [originX, originY] = [0, 0]; break;
      case "top-center":   [originX, originY] = [ctx.canvas.width / 2, 0]; break;
      case "top-right":    [originX, originY] = [ctx.canvas.width, 0]; break;
      case "center-left":  [originX, originY] = [0, ctx.canvas.height / 2]; break;
      case "center":       [originX, originY] = [ctx.canvas.width / 2, ctx.canvas.height / 2]; break;
      case "center-right": [originX, originY] = [ctx.canvas.width, ctx.canvas.height / 2]; break;
      case "bottom-left":  [originX, originY] = [0, ctx.canvas.height]; break;
      case "bottom-center":[originX, originY] = [ctx.canvas.width / 2, ctx.canvas.height]; break;
      case "bottom-right": [originX, originY] = [ctx.canvas.width, ctx.canvas.height]; break;
      default:             [originX, originY] = [ctx.canvas.width / 2, ctx.canvas.height / 2];
    }

    if (followMouse) {
      const normalizedMouseX = (mousePos.x - rect.left) / rect.width;
      const normalizedMouseY = (mousePos.y - rect.top) / rect.height;
      originX += (normalizedMouseX - 0.5) * ctx.canvas.width * mouseInfluence;
      originY += (normalizedMouseY - 0.5) * ctx.canvas.height * mouseInfluence;
    }

    return { x: originX, y: originY };
  };

  const draw = (ctx, frameCount) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    const { x: originX, y: originY } = getOrigin(ctx);

    for (let i = 0; i < 30; i++) {
      ctx.beginPath();
      ctx.moveTo(originX, originY);

      const angle = (i / 30) * Math.PI * 2 + frameCount * 0.001 * raysSpeed;
      const length = ctx.canvas.width * rayLength;

      const noise = noiseAmount * (Math.random() - 0.5) * 20;
      const distortedAngle = angle + distortion * Math.sin(frameCount * 0.01 + i) + noise;

      const x = originX + Math.cos(distortedAngle) * length;
      const y = originY + Math.sin(distortedAngle) * length;

      ctx.lineTo(x, y);
      ctx.strokeStyle = `rgba(${parseInt(raysColor.slice(1, 3), 16)}, ${parseInt(raysColor.slice(3, 5), 16)}, ${parseInt(raysColor.slice(5, 7), 16)}, ${0.1 * lightSpread})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  };

  const animate = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let frameCount = 0;

    const render = () => {
      frameCount++;
      draw(ctx, frameCount);
      animationFrameRef.current = requestAnimationFrame(render);
    };
    render();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      setCanvasSize({ width: canvas.width, height: canvas.height });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, [raysOrigin, raysColor, raysSpeed, lightSpread, rayLength, followMouse, mouseInfluence, noiseAmount, distortion, canvasSize]);

  useEffect(() => {
    if (followMouse) {
      const handleMouseMove = (e) => {
        setMousePos({ x: e.clientX, y: e.clientY });
      };
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [followMouse]);

  return (
    <div className={`light-rays-container ${className}`} style={{ position: 'absolute', inset: 0, overflow: 'hidden', ...style }}>
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
    </div>
  );
};

export default LightRays;
