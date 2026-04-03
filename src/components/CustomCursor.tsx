import React, { useEffect, useState } from 'react';

const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [trailingPos, setTrailingPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let animationFrameId: number;
    let currentTrailingX = trailingPos.x;
    let currentTrailingY = trailingPos.y;
    let targetX = pos.x;
    let targetY = pos.y;

    const onMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const updateTrailing = () => {
      currentTrailingX += (targetX - currentTrailingX) * 0.15;
      currentTrailingY += (targetY - currentTrailingY) * 0.15;
      setTrailingPos({ x: currentTrailingX, y: currentTrailingY });
      animationFrameId = requestAnimationFrame(updateTrailing);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName.toLowerCase() === 'a' || target.tagName.toLowerCase() === 'button' || target.closest('a') || target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    animationFrameId = requestAnimationFrame(updateTrailing);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, [pos.x, pos.y, trailingPos.x, trailingPos.y]);

  return (
    <>
      {/* Primary Dot */}
      <div style={{
        position: 'fixed', top: 0, left: 0,
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        width: 8, height: 8, marginLeft: -4, marginTop: -4,
        background: isHovering ? '#7c3aed' : '#0a0a0a',
        borderRadius: '50%',
        pointerEvents: 'none', zIndex: 9999,
        transition: 'background 0.2s, transform 0.1s',
      }} />
      
      {/* Trailing Ring */}
      <div style={{
        position: 'fixed', top: 0, left: 0,
        transform: `translate(${trailingPos.x}px, ${trailingPos.y}px) scale(${isHovering ? 1.5 : 1})`,
        width: 32, height: 32, marginLeft: -16, marginTop: -16,
        border: `1px solid ${isHovering ? 'rgba(124,58,237,0.5)' : 'rgba(10,10,10,0.2)'}`,
        background: isHovering ? 'rgba(124,58,237,0.05)' : 'transparent',
        borderRadius: '50%',
        pointerEvents: 'none', zIndex: 9998,
        transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), background 0.3s, border 0.3s',
      }} />
    </>
  );
};

export default CustomCursor;
