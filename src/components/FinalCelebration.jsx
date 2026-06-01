import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function FinalCelebration({ onReplay }) {
  const canvasRef = useRef(null);
  const [lanterns, setLanterns] = useState([]);

  // Auto trigger gold confetti rain
  useEffect(() => {
    const duration = 4.5 * 1000;
    const animationEnd = Date.now() + duration;
    const goldPalette = ['#d4af37', '#f7e7b4', '#ffffff', '#b8860b', '#e2e8f0'];
    const defaults = { startVelocity: 25, spread: 360, ticks: 50, zIndex: 0, colors: goldPalette };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 45 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  // Continuous floating gold lanterns
  useEffect(() => {
    const spawnLantern = () => {
      const newLantern = {
        id: Math.random(),
        x: Math.random() * 80 + 10,
        duration: Math.random() * 4 + 4,
        size: Math.random() * 20 + 14
      };
      setLanterns((prev) => [...prev.slice(-10), newLantern]);
    };

    const lanternInterval = setInterval(spawnLantern, 1400);
    return () => clearInterval(lanternInterval);
  }, []);

  // Canvas Fireworks physics simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let fireworks = [];
    let particles = [];

    class Firework {
      constructor(sx, sy, tx, ty) {
        this.x = sx;
        this.y = sy;
        this.sx = sx;
        this.sy = sy;
        this.tx = tx;
        this.ty = ty;
        this.distanceToTarget = calculateDistance(sx, sy, tx, ty);
        this.distanceTraveled = 0;
        this.coordinates = [];
        this.coordinateCount = 3;
        while (this.coordinateCount--) {
          this.coordinates.push([this.x, this.y]);
        }
        this.angle = Math.atan2(ty - sy, tx - sx);
        this.speed = 2.5;
        this.acceleration = 1.05;
        this.brightness = Math.random() * 40 + 60;
        this.hue = Math.random() > 0.6 ? 45 : Math.random() * 30 + 10; // Gold/Warm hues
      }

      update(index) {
        this.coordinates.pop();
        this.coordinates.unshift([this.x, this.y]);
        this.speed *= this.acceleration;

        let vx = Math.cos(this.angle) * this.speed;
        let vy = Math.sin(this.angle) * this.speed;
        this.distanceTraveled = calculateDistance(this.sx, this.sy, this.x + vx, this.y + vy);

        if (this.distanceTraveled >= this.distanceToTarget) {
          createParticles(this.tx, this.ty, this.hue);
          fireworks.splice(index, 1);
        } else {
          this.x += vx;
          this.y += vy;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.moveTo(this.coordinates[this.coordinates.length - 1][0], this.coordinates[this.coordinates.length - 1][1]);
        ctx.lineTo(this.x, this.y);
        ctx.strokeStyle = `hsl(${this.hue}, 100%, ${this.brightness}%)`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    class Particle {
      constructor(x, y, hue) {
        this.x = x;
        this.y = y;
        this.coordinates = [];
        this.coordinateCount = 5;
        while (this.coordinateCount--) {
          this.coordinates.push([this.x, this.y]);
        }
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 5 + 1;
        this.hue = hue + Math.random() * 20 - 10;
        this.gravity = 0.08;
        this.friction = 0.95;
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.01;
      }

      update(index) {
        this.coordinates.pop();
        this.coordinates.unshift([this.x, this.y]);
        this.speed *= this.friction;
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed + this.gravity;
        this.alpha -= this.decay;

        if (this.alpha <= 0) {
          particles.splice(index, 1);
        }
      }

      draw() {
        ctx.beginPath();
        ctx.moveTo(this.coordinates[this.coordinates.length - 1][0], this.coordinates[this.coordinates.length - 1][1]);
        ctx.lineTo(this.x, this.y);
        ctx.strokeStyle = `hsla(${this.hue}, 100%, 65%, ${this.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    const calculateDistance = (p1x, p1y, p2x, p2y) => {
      return Math.sqrt(Math.pow(p1x - p2x, 2) + Math.pow(p1y - p2y, 2));
    };

    const createParticles = (x, y, hue) => {
      let count = 45;
      while (count--) {
        particles.push(new Particle(x, y, hue));
      }
    };

    let launchTimer = 0;
    const launchInterval = 45;

    const handleTap = (clientX, clientY) => {
      const sx = clientX;
      const sy = height;
      const tx = clientX;
      const ty = clientY;
      fireworks.push(new Firework(sx, sy, tx, ty));
    };

    const onClick = (e) => {
      handleTap(e.clientX, e.clientY);
    };

    window.addEventListener('click', onClick);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    let animationFrameId;
    const loop = () => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      let i = fireworks.length;
      while (i--) {
        fireworks[i].draw();
        fireworks[i].update(i);
      }

      let j = particles.length;
      while (j--) {
        particles[j].draw();
        particles[j].update(j);
      }

      if (launchTimer >= launchInterval) {
        const sx = Math.random() * width;
        const sy = height;
        const tx = Math.random() * width;
        const ty = Math.random() * (height / 2) + 50;
        fireworks.push(new Firework(sx, sy, tx, ty));
        launchTimer = 0;
      } else {
        launchTimer++;
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="relative w-full h-svh flex flex-col items-center justify-center overflow-hidden z-10">
      
      {/* Fireworks Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full -z-10 bg-transparent"
      />

      {/* Floating Gold Lanterns overlay */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <AnimatePresence>
          {lanterns.map((l) => (
            <motion.div
              key={l.id}
              initial={{ y: '110vh', x: `${l.x}vw`, opacity: 0 }}
              animate={{ y: '-20vh', opacity: [0, 0.8, 0.8, 0] }}
              exit={{ opacity: 0 }}
              transition={{ y: { duration: l.duration, ease: 'linear' } }}
              style={{
                position: 'absolute',
                width: l.size,
                height: l.size,
                background: 'radial-gradient(circle, rgba(247,231,180,0.85) 0%, rgba(212,175,55,0.3) 70%, transparent 100%)',
                borderRadius: '50%',
                boxShadow: '0 0 12px rgba(212, 175, 55, 0.45)',
              }}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Greeting Card Overlay */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, type: 'spring' }}
        className="glass-panel p-8 md:p-12 rounded-3xl text-center max-w-sm sm:max-w-md mx-4 shadow-2xl relative select-none z-10 flex flex-col items-center border border-gold-accent/20"
      >
        {/* Decorative sparkles */}
        <div className="flex gap-1.5 text-gold-accent mb-4 animate-bounce">
          <Sparkles size={24} fill="currentColor" />
          <Sparkles size={24} fill="currentColor" className="scale-75 translate-y-[-4px]" />
          <Sparkles size={24} fill="currentColor" className="scale-90" />
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-wide leading-snug text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold-accent to-gold-dark text-glow-gold font-serif">
          Once Again, Happy Birthday Ankita Ji ✨🎂✨
        </h1>
        
        <p className="text-gray-300 text-sm mt-5 tracking-wide font-light leading-relaxed">
          May this coming year bring you immense happiness, elegant breakthroughs, and continuous peace. It is a true privilege to have you on this journey!
        </p>

        {/* Replay action button */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={onReplay}
          className="mt-8 px-8 py-3.5 rounded-full bg-gradient-to-r from-gold-dark to-gold-accent text-[#08070d] font-bold text-sm tracking-widest uppercase glow-btn-gold flex items-center gap-2 cursor-pointer"
        >
          <RotateCcw size={16} />
          Replay The Surprise
        </motion.button>
      </motion.div>

    </div>
  );
}
