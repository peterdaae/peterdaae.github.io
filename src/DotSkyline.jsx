import { useEffect, useRef } from "react";

// Bryggen and the mountains in Bergen, drawn with dots that move away from the pointer.

const SCENE_HEIGHT = 340;
const HOUSES = [
  [84, 170], [72, 196], [82, 178], [74, 206], [88, 172],
  [72, 192], [84, 200], [76, 176], [86, 194], [74, 170],
];

// The scene is painted once in flat colours. Red = houses, green = mountains, blue = lit windows.
// The houses keep their size in the middle, and the mountains stretch to fill the width.
function paintScene(ctx, w, h) {
  ctx.fillStyle = "#0f0";
  ctx.beginPath();
  ctx.moveTo(0, h);
  [[0, 210], [110, 140], [210, 200], [345, 60], [470, 165], [585, 105], [715, 175], [865, 40], [1010, 160], [1100, 120], [1200, 190]]
    .forEach(([x, y]) => ctx.lineTo((x / 1200) * w, y));
  ctx.lineTo(w, h);
  ctx.fill();

  let x = (w - HOUSES.reduce((sum, [width]) => sum + width + 6, -6)) / 2;
  HOUSES.forEach(([width, height], n) => {
    const top = h - height;
    ctx.clearRect(x - 6, top + 56, width + 12, height);
    ctx.fillStyle = "#f00";
    ctx.beginPath();
    ctx.moveTo(x, h);
    ctx.lineTo(x, top + 56);
    ctx.lineTo(x + width / 2, top);
    ctx.lineTo(x + width, top + 56);
    ctx.lineTo(x + width, h);
    ctx.fill();
    for (let y = top + 70, row = 0; y < h - 30; y += 38, row++) {
      [0.22, 0.5, 0.78].forEach((c, col) => {
        const wx = x + width * c - 7;
        ctx.clearRect(wx, y, 14, 20);
        if ((row + col + n) % 4 === 0) {
          ctx.fillStyle = "#00f";
          ctx.fillRect(wx, y, 14, 20);
        }
      });
    }
    x += width + 6;
  });
}

function makeDots(width, height) {
  const canvas = document.createElement("canvas");
  const scale = height / SCENE_HEIGHT;
  const sceneWidth = Math.ceil(width / scale);
  canvas.width = sceneWidth;
  canvas.height = SCENE_HEIGHT;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  paintScene(ctx, sceneWidth, SCENE_HEIGHT);
  const { data } = ctx.getImageData(0, 0, sceneWidth, SCENE_HEIGHT);

  const step = width < 700 ? 4 : 5;
  const dots = [];
  for (let y = step / 2; y < height; y += step) {
    for (let x = step / 2; x < width; x += step) {
      const sx = Math.floor(x / scale);
      const sy = Math.floor(y / scale);
      const i = (sy * sceneWidth + sx) * 4;
      if (data[i + 3] < 128) continue;
      const kind = data[i] > 128 ? "house" : data[i + 2] > 128 ? "window" : "hill";
      dots.push({ kind, hx: x, hy: y, x, y, vx: 0, vy: 0 });
    }
  }
  return dots;
}

export default function DotSkyline({ theme, motion }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const calm = motion === "off";
    const styles = getComputedStyle(document.documentElement);
    const look = {
      hill: [styles.getPropertyValue("--dot-hill"), 0.9],
      house: [styles.getPropertyValue("--text"), 1.35],
      window: [styles.getPropertyValue("--blue"), 1.7],
    };
    let dots = [];
    let size = { w: 0, h: 0 };
    let pointer = null;
    let frame = 0;

    function draw() {
      ctx.clearRect(0, 0, size.w, size.h);
      for (const [kind, [color, r]] of Object.entries(look)) {
        ctx.fillStyle = color;
        ctx.beginPath();
        for (const d of dots) {
          if (d.kind !== kind) continue;
          ctx.moveTo(d.x + r, d.y);
          ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    }

    // Runs only while dots are moving, so the page is idle the rest of the time.
    function tick() {
      let moving = false;
      for (const d of dots) {
        d.vx += (d.hx - d.x) * 0.04;
        d.vy += (d.hy - d.y) * 0.04;
        if (pointer) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < 90) {
            const push = (1 - dist / 90) * 2.6;
            d.vx += (dx / dist) * push;
            d.vy += (dy / dist) * push;
          }
        }
        d.vx *= 0.84;
        d.vy *= 0.84;
        d.x += d.vx;
        d.y += d.vy;
        if (Math.abs(d.vx) + Math.abs(d.vy) > 0.03) moving = true;
      }
      draw();
      frame = moving ? requestAnimationFrame(tick) : 0;
    }

    function wake() {
      if (!calm && !frame) frame = requestAnimationFrame(tick);
    }

    function resize() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w === size.w && h === size.h) return;
      size = { w, h };
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      dots = makeDots(w, h);
      draw();
    }

    function move(event) {
      const box = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
      wake();
    }

    function leave() {
      pointer = null;
      wake();
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [theme, motion]);

  return <canvas ref={ref} className="skyline" aria-hidden="true" />;
}
