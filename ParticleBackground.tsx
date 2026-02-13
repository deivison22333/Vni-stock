
import React, { useMemo } from 'react';

const ParticleBackground: React.FC = () => {
  const particles = useMemo(() => {
    return [...Array(40)].map((_, i) => ({
      id: i,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 5 + 5,
      delay: Math.random() * 10,
      left: Math.random() * 100,
      top: Math.random() * 100,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#0a0518]">
      {/* Deep glow layer */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full"></div>

      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            top: `${p.top}%`,
            animation: `twinkle ${p.duration}s infinite ease-in-out ${p.delay}s`,
            opacity: 0,
          }}
        />
      ))}
      <style>{`
        @keyframes twinkle {
          0%, 100% { 
            opacity: 0; 
            transform: scale(0.5); 
          }
          50% { 
            opacity: 0.7; 
            transform: scale(1.2); 
          }
        }
      `}</style>
    </div>
  );
};

export default ParticleBackground;
