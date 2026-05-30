import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';

interface CinemaCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function CinemaCard({ children, className = '', delay = 0 }: CinemaCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const element = cardRef.current;
    const rect = element.getBoundingClientRect();
    
    // Position of the mouse relative to the card's middle
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Smooth angle output (max 10 degrees)
    const multiplier = 10;
    const rY = (mouseX / (width / 2)) * multiplier;
    const rX = -(mouseY / (height / 2)) * multiplier;
    
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ 
        duration: 0.65, 
        delay, 
        ease: [0.16, 1, 0.3, 1] // Custom refined spring-like ease curve
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        transform: hovered 
          ? `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`
          : 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transition: hovered ? 'none' : 'transform 0.5s ease-out, box-shadow 0.5s ease-out',
      }}
      className={`relative z-10 rounded-lg custom-glass bg-zinc-950/40 p-5 ${className} ${
        hovered ? 'border-gold/45 shadow-[0_15px_35px_rgba(212,175,55,0.12)]' : 'border-gold/15'
      }`}
    >
      {/* Decorative premium metallic corner layout */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-gold/30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-gold/30 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-gold/30 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-gold/30 pointer-events-none" />
      
      {/* Dynamic 3D depth overlay layer */}
      <div 
        style={{
          transform: hovered ? 'translateZ(10px)' : 'translateZ(0px)',
          transition: 'transform 0.3s ease-out'
        }}
        className="w-full h-full"
      >
        {children}
      </div>
    </motion.div>
  );
}
