const canvas = document.querySelector<HTMLCanvasElement>("#skyline")!;
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
const { width, height } = canvas;
const flock = [
  [0, 0],
  [9, -5],
  [19, -9],
  [13, 4],
  [28, 8],
  [35, 7],
];

async function layer(name: string) {
  const image = new Image();
  image.src = `/dusk-${name}.png`;
  await image.decode();
  return image;
}

function animate(
  ctx: CanvasRenderingContext2D,
  [sky, clouds, city, lights, water, switches]: HTMLImageElement[],
) {
  const shoreline = 248;
  const windowTop = 196;
  const frameHeight = height - windowTop;
  let elapsed = 0;
  let last = 0;
  let timer: number | undefined;
  let visible = false;

  function draw() {
    const now = performance.now();
    elapsed += (now - last) / 1000;
    last = now;
    const drift = Math.floor(elapsed * 1.5) % width;
    ctx.drawImage(sky, 0, 0);
    ctx.drawImage(clouds, drift, 0);
    ctx.drawImage(clouds, drift - width, 0);

    // Draw wings one pixel at a time to keep their edges crisp at low resolution.
    ctx.fillStyle = "#3e2549";
    for (const [offset, rise] of flock) {
      const x = width + 10 - Math.floor((elapsed * 14 + 155) % (width + 96)) + offset;
      const y = 138 + rise + Math.round(7 * Math.sin(elapsed * 0.6 + offset / 30));
      const flap = Math.sin(elapsed * 9 + offset);
      ctx.fillRect(x, y, 1, 1);
      for (let wing = 1; wing <= 3; wing++) {
        const tip = y - Math.round(Math.sin(wing * 0.8) + wing * flap * 0.65);
        ctx.fillRect(x - wing, tip, 1, 1);
        ctx.fillRect(x + wing, tip, 1, 1);
      }
    }
    // Offset narrow bands behind the city so buildings and power lines stay still.
    for (let row = 0; row < water.height; row += 2) {
      const wave = Math.sin(elapsed * 1.8 + row * 0.41);
      const ripple = Math.sin(elapsed * 2.4 - row * 1.13);
      const dx = Math.round(3 * wave + 2 * ripple);
      ctx.globalAlpha = 0.8 + 0.2 * ripple;
      ctx.drawImage(water, 0, row, width, 2, dx, shoreline + row, width, 2);
    }
    ctx.globalAlpha = 1;
    ctx.drawImage(city, 0, 0);
    // Each frame contains a different set of windows, with independent fade periods.
    for (let i = 0; i < 3; i++) {
      ctx.globalAlpha = (1 - Math.cos(elapsed * (0.46 + i * 0.13) + i * 2)) / 2;
      ctx.drawImage(lights, 0, i * height, width, height, 0, 0, width, height);
    }
    ctx.globalAlpha = 1;

    // Each strip restores the facade under a different scattering of lit windows.
    // Vary both period and phase so lights switch independently of the color fades.
    for (let i = 0; i < switches.height / frameHeight; i++) {
      const period = 16 + i * 1.37;
      if ((elapsed + i * 7.31) % period < period * 0.32) {
        ctx.drawImage(
          switches,
          0,
          i * frameHeight,
          width,
          frameHeight,
          0,
          windowTop,
          width,
          frameHeight,
        );
      }
    }
  }

  function sync() {
    const playing = visible && !document.hidden && motion.matches;
    if (playing && timer === undefined) {
      last = performance.now();
      draw();
      timer = window.setInterval(draw, 1000 / 12);
    } else if (!playing && timer !== undefined) {
      clearInterval(timer);
      timer = undefined;
    }
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
}

// The original still is the canvas background until all layers decode.
async function start() {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const layers = await Promise.all(
    ["sky", "clouds", "city", "lights", "water", "switches"].map(layer),
  );
  animate(ctx, layers);
}

if (motion.matches) void start();
else motion.addEventListener("change", start, { once: true });
