import React, { useEffect, useRef } from 'react';

export default function ParticleSystem() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationId;
    let particles = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.life = Math.random() * 100;
        this.color = Math.random() > 0.5 ? 'rgba(255, 215, 0, ' : 'rgba(255, 182, 193, ';
        this.alpha = Math.random() * 0.5 + 0.1;
        this.type = Math.random() > 0.8 ? 'petal' : 'firefly';
        if (this.type === 'petal') {
          this.size = Math.random() * 6 + 3;
          this.speedY = Math.random() * 1.5 + 0.5;
          this.y = -10;
          this.rotation = Math.random() * 360;
          this.rotSpeed = Math.random() * 2 - 1;
        }
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.type === 'petal') {
          this.rotation += this.rotSpeed;
          if (this.y > canvas.height + 10) this.reset();
        } else {
          this.life--;
          if (this.life <= 0) this.reset();
        }
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        if (this.type === 'petal') {
          ctx.translate(this.x, this.y);
          ctx.rotate(this.rotation * Math.PI / 180);
          ctx.fillStyle = this.color + '0.7)';
          ctx.beginPath();
          ctx.ellipse(0, 0, this.size, this.size/2, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = this.color + this.alpha + ')';
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 10;
          ctx.shadowColor = this.color + '1)';
        }
        ctx.restore();
      }
    }

    particles = Array.from({ length: 150 }, () => new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 3 }} />;
}
