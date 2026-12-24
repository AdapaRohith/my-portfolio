import { useEffect, useRef } from "react";

// The name, drawn as white dots. The dots fly in and assemble on load, move
// away from the cursor, and drift apart as you scroll down.
export default function DotName({ text }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas.parentElement;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999 };
    let dots = [];
    let width = 0, height = 0, size = 3, reach = 100;
    let frame = 0, last = 0, clock = 0, visible = true, gone = false;

    function layout(firstTime) {
      const newWidth = hero.clientWidth;
      const newHeight = hero.clientHeight;
      // Phone browsers resize the page when the address bar hides. Ignore that.
      if (!firstTime && newWidth === width && Math.abs(newHeight - height) < 120) return;
      width = newWidth;
      height = newHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      // The name sits between the header and the hero text, centered, at most 760px wide
      const gutter = parseFloat(getComputedStyle(hero).paddingLeft);
      const top = 84;
      const bottom = hero.querySelector(".hero-text").offsetTop - 36;
      const boxWidth = Math.min(width - gutter * 2, 760);
      const boxHeight = Math.max(80, bottom - top);

      const sheet = document.createElement("canvas");
      sheet.width = width;
      sheet.height = height;
      const pen = sheet.getContext("2d", { willReadFrequently: true });
      const font = (px) => `800 ${px}px "Fira Sans", sans-serif`;
      pen.font = font(100);
      const box = pen.measureText(text);
      const textWidth = box.actualBoundingBoxLeft + box.actualBoundingBoxRight;
      const px = Math.min((boxWidth / textWidth) * 100, (boxHeight / box.actualBoundingBoxAscent) * 100);
      pen.font = font(px);
      const scale = px / 100;
      const letterHeight = box.actualBoundingBoxAscent * scale;
      pen.fillText(text, (width - textWidth * scale) / 2 + box.actualBoundingBoxLeft * scale, top + (boxHeight + letterHeight) / 2);

      const step = Math.max(3.4, Math.min(8.5, px / 48));
      size = step * 0.7;
      reach = Math.max(60, px * 0.28);
      const pixels = pen.getImageData(0, 0, sheet.width, sheet.height).data;
      dots = [];
      for (let y = step / 2; y < height; y += step) {
        for (let x = step / 2; x < width; x += step) {
          if (pixels[(Math.floor(y) * sheet.width + Math.floor(x)) * 4 + 3] < 128) continue;
          const angle = Math.random() * Math.PI * 2;
          const settle = still || !firstTime;
          dots.push({
            homeX: x, homeY: y,
            x: settle ? x : Math.random() * width,
            // Start above the hero text so it stays readable
            y: settle ? y : Math.random() * bottom,
            vx: 0, vy: 0,
            driftX: Math.cos(angle) * (0.3 + Math.random()),
            driftY: Math.sin(angle) * (0.3 + Math.random()),
            pull: 0.012 + Math.random() * 0.02,
            wait: (x / width) * 45 + Math.random() * 20,
          });
        }
      }
      draw();
    }

    function move() {
      clock += 1;
      const spread = Math.min(1, Math.max(0, window.scrollY / height));
      const push = spread * spread * 420;
      for (const d of dots) {
        if (clock < d.wait) continue;
        d.vx += (d.homeX + d.driftX * push - d.x) * d.pull;
        d.vy += (d.homeY + d.driftY * push - d.y) * d.pull;
        const dx = d.x - pointer.x;
        const dy = d.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < reach && distance > 0.1) {
          const force = (1 - distance / reach) * 2.6;
          d.vx += (dx / distance) * force;
          d.vy += (dy / distance) * force;
        }
        d.vx *= 0.86;
        d.vy *= 0.86;
        d.x += d.vx;
        d.y += d.vy;
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#fff";
      ctx.globalAlpha = 1 - Math.min(1, window.scrollY / height) * 0.85;
      ctx.beginPath();
      for (const d of dots) {
        // A slow wave swells the dots from left to right
        const wave = still ? 0 : Math.sin(d.homeX * 0.006 + d.homeY * 0.003 - clock * 0.022);
        const r = (size / 2) * (1 + wave * 0.22);
        ctx.moveTo(d.x + r, d.y);
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
      }
      ctx.fill();
    }

    function tick(now) {
      frame = requestAnimationFrame(tick);
      // Same speed on 60 Hz and 120 Hz screens
      const steps = Math.min(3, Math.floor((now - last) / 16));
      if (steps < 1) return;
      last = now;
      for (let i = 0; i < steps; i++) move();
      draw();
    }

    function run() {
      cancelAnimationFrame(frame);
      if (!still && visible && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    const onPointer = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const offPointer = () => { pointer.x = pointer.y = -9999; };
    const onTouchEnd = (e) => e.pointerType !== "mouse" && offPointer();
    const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); });
    const onResize = () => layout(false);

    document.fonts.load('800 100px "Fira Sans"', text).catch(() => {}).then(() => {
      if (gone) return;
      layout(true);
      watcher.observe(hero);
      window.addEventListener("resize", onResize);
      if (still) return;
      hero.addEventListener("pointermove", onPointer);
      hero.addEventListener("pointerdown", onPointer);
      hero.addEventListener("pointerleave", offPointer);
      window.addEventListener("pointerup", onTouchEnd);
      window.addEventListener("pointercancel", onTouchEnd);
      document.addEventListener("visibilitychange", run);
    });

    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      watcher.disconnect();
      window.removeEventListener("resize", onResize);
      hero.removeEventListener("pointermove", onPointer);
      hero.removeEventListener("pointerdown", onPointer);
      hero.removeEventListener("pointerleave", offPointer);
      window.removeEventListener("pointerup", onTouchEnd);
      window.removeEventListener("pointercancel", onTouchEnd);
      document.removeEventListener("visibilitychange", run);
    };
  }, [text]);

  return <canvas ref={canvasRef} className="dot-name" aria-hidden="true" />;
}
