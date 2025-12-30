import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
}

interface Orb {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  speedX: number;
  speedY: number;
}

interface CursorPos {
  x: number;
  y: number;
}

export default function Hero({ onExplore }: { onExplore: () => void }) {
  const text = "Ashreeef";
  const subtitle = "Premium Phones Collection";
  const [particles, setParticles] = useState<Particle[]>([]);
  const [orbs, setOrbs] = useState<Orb[]>([]);
  const [cursorPos, setCursorPos] = useState<CursorPos>({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [cursorTrail, setCursorTrail] = useState<CursorPos[]>([]);

  useEffect(() => {
    const particleCount = 50;
    const newParticles: Particle[] = [];
    const colors = ['#00ffff', '#ff00ff', '#00ff88', '#8800ff'];

    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    setParticles(newParticles);

    const newOrbs: Orb[] = [
      {
        id: 1,
        x: 20,
        y: 30,
        size: 200,
        color: 'rgba(0, 255, 255, 0.15)',
        speedX: 0.3,
        speedY: 0.2,
      },
      {
        id: 2,
        x: 70,
        y: 60,
        size: 150,
        color: 'rgba(255, 0, 255, 0.15)',
        speedX: -0.2,
        speedY: 0.3,
      },
      {
        id: 3,
        x: 50,
        y: 50,
        size: 180,
        color: 'rgba(0, 255, 136, 0.12)',
        speedX: 0.25,
        speedY: -0.25,
      },
    ];
    setOrbs(newOrbs);
  }, []);

  useEffect(() => {
    const animateParticles = () => {
      setParticles(prev =>
        prev.map(p => {
          let newX = p.x + p.speedX;
          let newY = p.y + p.speedY;
          let newSpeedX = p.speedX;
          let newSpeedY = p.speedY;

          if (newX < 0 || newX > window.innerWidth) newSpeedX *= -1;
          if (newY < 0 || newY > window.innerHeight) newSpeedY *= -1;

          if (isHovering) {
            const textCenterX = window.innerWidth / 2;
            const textCenterY = window.innerHeight / 2;
            const dx = textCenterX - newX;
            const dy = textCenterY - newY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance > 50) {
              newX += dx * 0.005;
              newY += dy * 0.005;
            }
          }

          return {
            ...p,
            x: newX,
            y: newY,
            speedX: newSpeedX,
            speedY: newSpeedY,
          };
        })
      );

      setOrbs(prev =>
        prev.map(orb => {
          let newX = orb.x + orb.speedX;
          let newY = orb.y + orb.speedY;
          let newSpeedX = orb.speedX;
          let newSpeedY = orb.speedY;

          if (newX < -10 || newX > 110) newSpeedX *= -1;
          if (newY < -10 || newY > 110) newSpeedY *= -1;

          return {
            ...orb,
            x: newX,
            y: newY,
            speedX: newSpeedX,
            speedY: newSpeedY,
          };
        })
      );
    };

    const interval = setInterval(animateParticles, 30);
    return () => clearInterval(interval);
  }, [isHovering]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      setCursorTrail(prev => [...prev.slice(-8), { x: e.clientX, y: e.clientY }]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden cursor-none">
      <div className="absolute inset-0 animated-gradient opacity-80" />
      <div className="absolute inset-0 noise-overlay opacity-5" />

      {orbs.map(orb => (
        <div
          key={orb.id}
          className="absolute rounded-full transition-all duration-1000 glow-orb"
          style={{
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            background: orb.color,
            filter: `blur(${isHovering ? '60px' : '80px'})`,
            transform: `translate(-50%, -50%) scale(${isHovering ? 1.2 : 1})`,
          }}
        />
      ))}

      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: particle.color,
            boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
            opacity: 0.6,
          }}
        />
      ))}

      <div className="relative z-10 flex flex-col items-center justify-center h-full">
        <div className="absolute top-8 left-8">
          <img src="/achraf.png" alt="Logo" className="h-16 w-16 rounded-full object-cover shadow-2xl border-2 border-cyan-400/50" />
        </div>

        <div
          className="text-container"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-center relative mb-6">
            {text.split('').map((char, index) => (
              <span
                key={index}
                className="inline-block letter-animation"
                style={{
                  animationDelay: `${0.5 + index * 0.05}s`,
                  color: char === ' ' ? 'transparent' : '#ffffff',
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h1>
          <p className="text-xl md:text-2xl text-center text-cyan-300/80 font-light tracking-widest">
            {subtitle.split('').map((char, index) => (
              <span
                key={index}
                className="inline-block letter-animation"
                style={{
                  animationDelay: `${1.5 + index * 0.03}s`,
                  color: char === ' ' ? 'transparent' : '#67e8f9',
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </p>
          <div className="line-animation mt-8" />
        </div>

        <button
          onClick={onExplore}
          className="mt-16 px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-cyan-500/50 flex items-center gap-3 group"
          style={{ animation: 'letterAppear 1s ease-out 2.5s forwards', opacity: 0 }}
        >
          <span>Explore Collection</span>
          <ChevronDown className="w-5 h-5 animate-bounce group-hover:translate-y-1 transition-transform" />
        </button>
      </div>

      {cursorTrail.map((pos, index) => (
        <div
          key={index}
          className="fixed rounded-full pointer-events-none transition-opacity duration-300"
          style={{
            left: `${pos.x}px`,
            top: `${pos.y}px`,
            width: `${12 - index}px`,
            height: `${12 - index}px`,
            background: isHovering ? 'rgba(0, 255, 255, 0.4)' : 'rgba(255, 255, 255, 0.3)',
            transform: 'translate(-50%, -50%)',
            opacity: ((index + 1) / cursorTrail.length) * 0.5,
            filter: 'blur(2px)',
          }}
        />
      ))}

      <div
        className="fixed rounded-full pointer-events-none cursor-dot"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          width: isHovering ? '24px' : '16px',
          height: isHovering ? '24px' : '16px',
          background: isHovering ? 'rgba(0, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.8)',
          transform: 'translate(-50%, -50%)',
          boxShadow: isHovering
            ? '0 0 30px rgba(0, 255, 255, 0.8), 0 0 60px rgba(0, 255, 255, 0.4)'
            : '0 0 15px rgba(255, 255, 255, 0.6)',
          transition: 'all 0.15s ease-out',
        }}
      />
    </div>
  );
}
