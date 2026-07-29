import React, { useEffect, useRef } from 'react';

interface Point {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  speed: number;
}

export const InteractiveGrid: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false, radius: 180 });
  const rippleRef = useRef<{ x: number; y: number; progress: number; maxRadius: number; active: boolean } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Grid configuration
    const spacing = 50;
    const points: Point[] = [];

    const initPoints = () => {
      points.length = 0;
      const cols = Math.ceil(width / spacing) + 2;
      const rows = Math.ceil(height / spacing) + 2;

      for (let c = -1; c < cols; c++) {
        for (let r = -1; r < rows; r++) {
          const x = c * spacing;
          const y = r * spacing;
          points.push({
            baseX: x,
            baseY: y,
            x: x,
            y: y,
            vx: 0,
            vy: 0,
            angle: Math.random() * Math.PI * 2,
            speed: 0.2 + Math.random() * 0.4,
          });
        }
      }
    };

    initPoints();

    // Event listeners
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current.x = e.touches[0].clientX;
        mouseRef.current.y = e.touches[0].clientY;
        mouseRef.current.active = true;
      }
    };

    const handleTouchEnd = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    const handleClick = (e: MouseEvent) => {
      // Create a click ripple effect
      // Ignore click if clicking on buttons or interactive elements to avoid noisy ripples
      const target = e.target as HTMLElement;
      if (target.closest('button, a, input, textarea, select, .magic-bento-card, .project-card, .contact-link-card')) {
        return;
      }

      rippleRef.current = {
        x: e.clientX,
        y: e.clientY,
        progress: 0,
        maxRadius: 400,
        active: true
      };
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initPoints();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('click', handleClick);
    window.addEventListener('resize', handleResize);

    let time = 0;

    // Animation Loop
    const draw = () => {
      time += 0.01;
      ctx.clearRect(0, 0, width, height);

      // Update ripple
      let rip = rippleRef.current;
      if (rip && rip.active) {
        rip.progress += 8;
        if (rip.progress > rip.maxRadius) {
          rip.active = false;
          rippleRef.current = null;
        }
      }

      // 1. Update points physics
      points.forEach((p) => {
        // Wave-like floating drift
        p.angle += 0.01 * p.speed;
        const driftX = Math.sin(p.angle + p.baseY * 0.01) * 12;
        const driftY = Math.cos(p.angle + p.baseX * 0.01) * 12;

        const targetX = p.baseX + driftX;
        const targetY = p.baseY + driftY;

        // Mouse magnetic push
        let forceX = 0;
        let forceY = 0;
        
        if (mouseRef.current.active) {
          const dx = targetX - mouseRef.current.x;
          const dy = targetY - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = mouseRef.current.radius;

          if (dist < maxDist) {
            // Push force: stronger when closer
            const strength = (maxDist - dist) / maxDist;
            const push = strength * 30; // Max push pixels
            forceX = (dx / dist) * push;
            forceY = (dy / dist) * push;
          }
        }

        // Click Ripple push
        if (rip && rip.active) {
          const rdx = targetX - rip.x;
          const rdy = targetY - rip.y;
          const rdist = Math.sqrt(rdx * rdx + rdy * rdy);
          const ripWidth = 60; // thickness of the ripple wave

          const diff = Math.abs(rdist - rip.progress);
          if (diff < ripWidth) {
            const ripForce = (1 - diff / ripWidth) * 25 * (1 - rip.progress / rip.maxRadius);
            forceX += (rdx / rdist) * ripForce;
            forceY += (rdy / rdist) * ripForce;
          }
        }

        // Apply forces with smooth interpolation
        const destX = targetX + forceX;
        const destY = targetY + forceY;

        p.x += (destX - p.x) * 0.1;
        p.y += (destY - p.y) * 0.1;
      });

      // 2. Draw connections (lines)
      ctx.lineWidth = 1;
      const connectionDistance = spacing * 1.5;

      for (let i = 0; i < points.length; i++) {
        const p1 = points[i];

        // Draw connections to nearby points to form a grid mesh
        for (let j = i + 1; j < points.length; j++) {
          const p2 = points[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            const opacity = (1 - dist / connectionDistance) * 0.08;

            // Gradient line blending Cyan -> Blue -> Violet based on horizontal position
            const grad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
            const ratio = (p1.x + p2.x) / (2 * width);
            
            // Generate glowing colors based on screen ratio
            if (ratio < 0.3) {
              grad.addColorStop(0, `rgba(0, 242, 254, ${opacity})`); // Cyan
              grad.addColorStop(1, `rgba(0, 112, 243, ${opacity})`); // Blue
            } else if (ratio < 0.7) {
              grad.addColorStop(0, `rgba(0, 112, 243, ${opacity})`); // Blue
              grad.addColorStop(1, `rgba(121, 40, 202, ${opacity})`); // Violet
            } else {
              grad.addColorStop(0, `rgba(121, 40, 202, ${opacity})`); // Violet
              grad.addColorStop(1, `rgba(0, 242, 254, ${opacity})`); // Back to Cyan
            }

            ctx.strokeStyle = grad;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Draw small grid nodes
        const distToMouse = mouseRef.current.active
          ? Math.sqrt((p1.x - mouseRef.current.x) ** 2 + (p1.y - mouseRef.current.y) ** 2)
          : 9999;
        
        let size = 1;
        let opacity = 0.2;

        if (distToMouse < mouseRef.current.radius) {
          const ratio = (mouseRef.current.radius - distToMouse) / mouseRef.current.radius;
          size = 1 + ratio * 2;
          opacity = 0.2 + ratio * 0.6;
        }

        ctx.fillStyle = `rgba(0, 242, 254, ${opacity})`;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 1,
        pointerEvents: 'none',
        display: 'block',
      }}
    />
  );
};

export default InteractiveGrid;
