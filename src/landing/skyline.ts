const scene = document.querySelector<HTMLElement>("#skyline")!;
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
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
  [back, middle, front]: CanvasRenderingContext2D[],
  [sky, clouds, city, lights, water, switches, stars, foreground]: HTMLImageElement[],
) {
  const { width, height } = back.canvas;
  const cityPlane = middle.canvas;
  const wirePlane = front.canvas;
  const shoreline = 248;
  const windowTop = 196;
  const frameHeight = height - windowTop;
  let elapsed = 0;
  let last = 0;
  let timer: number | undefined;
  let frame: number | undefined;
  let lastMove = 0;
  let visible = false;
  let targetX = 0;
  let targetY = 0;
  let x = 0;
  let y = 0;

  // Move already-rasterized planes in CSS pixels, never the low-res source pixels.
  function position() {
    cityPlane.style.transform = `translate3d(${-x * 5}px, ${-y * 2}px, 0)`;
    wirePlane.style.transform = `translate3d(${-x * 18}px, ${-y * 8}px, 0)`;
  }

  function glide(now: number) {
    const ease = 1 - Math.exp(-Math.max(0, now - lastMove) / 210);
    lastMove = now;
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    if (Math.abs(targetX - x) + Math.abs(targetY - y) < 0.0005) {
      x = targetX;
      y = targetY;
      frame = undefined;
    } else {
      frame = requestAnimationFrame(glide);
    }
    position();
  }

  function aim(nextX: number, nextY: number) {
    if (timer === undefined) return;
    targetX = nextX;
    targetY = nextY;
    if (frame === undefined) {
      lastMove = performance.now();
      frame = requestAnimationFrame(glide);
    }
  }

  function center() {
    aim(0, 0);
  }

  scene.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    aim((2 * event.offsetX) / scene.clientWidth - 1, (2 * event.offsetY) / scene.clientHeight - 1);
  });
  scene.addEventListener("pointerleave", center);
  scene.addEventListener("pointercancel", center);
  window.addEventListener("blur", center);

  function drawSky(ctx: CanvasRenderingContext2D) {
    ctx.drawImage(sky, 0, 0);
    // Desktop crops the top ~80 rows. Keep the brightest stars above the clouds.
    const starX = -Math.round(elapsed / 3) % width;
    const starY = 76;
    ctx.globalCompositeOperation = "lighter";
    ctx.drawImage(stars, 0, 0, width, 72, starX, starY, width, 72);
    ctx.drawImage(stars, 0, 0, width, 72, starX + width, starY, width, 72);
    ctx.globalCompositeOperation = "source-over";
    const drift = Math.floor(elapsed * 1.5) % width;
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
  }

  function drawCity(ctx: CanvasRenderingContext2D) {
    ctx.clearRect(0, 0, width, height);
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

  function draw() {
    const now = performance.now();
    elapsed += (now - last) / 1000;
    last = now;
    drawSky(back);
    drawCity(middle);
  }

  function sync() {
    const playing = visible && !document.hidden && motion.matches;
    if (playing && timer === undefined) {
      last = performance.now();
      front.drawImage(foreground, 0, 0);
      draw();
      timer = window.setInterval(draw, 1000 / 12);
    } else if (!playing && timer !== undefined) {
      clearInterval(timer);
      timer = undefined;
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = undefined;
      x = y = targetX = targetY = 0;
      position();
      for (const ctx of [back, middle, front]) ctx.clearRect(0, 0, width, height);
    }
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(scene);
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
}

// The original still is the canvas background until all layers decode.
async function start() {
  const contexts = Array.from(scene.querySelectorAll("canvas"), (canvas) =>
    canvas.getContext("2d"),
  );
  if (!contexts.every((ctx): ctx is CanvasRenderingContext2D => ctx !== null)) return;
  const layers = await Promise.all(
    ["sky", "clouds", "city", "lights", "water", "switches", "stars", "foreground"].map(layer),
  );
  animate(contexts, layers);
}

if (motion.matches) void start();
else motion.addEventListener("change", start, { once: true });
