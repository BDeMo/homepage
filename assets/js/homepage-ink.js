function attachHomepageInk() {
  const canvas = document.querySelector(".homepage-ink__canvas");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!canvas || !window.matchMedia("(any-hover: hover)").matches) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  document.body.append(canvas);
  const clouds = [];
  let frame = 0;
  let previousTime = 0;
  let lastPoint;

  const brush = document.createElement("canvas");
  brush.width = brush.height = 96;
  const brushContext = brush.getContext("2d");
  if (!brushContext) return;
  const wash = brushContext.createRadialGradient(48, 48, 0, 48, 48, 48);
  wash.addColorStop(0, "rgba(250, 250, 246, 0.86)");
  wash.addColorStop(0.42, "rgba(250, 250, 246, 0.42)");
  wash.addColorStop(1, "rgba(250, 250, 246, 0)");
  brushContext.fillStyle = wash;
  brushContext.fillRect(0, 0, 96, 96);

  function clear() {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    lastPoint = undefined;
    clouds.length = 0;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function paint(now) {
    const dt = previousTime ? Math.min((now - previousTime) / 1000, 0.05) : 0;
    previousTime = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let index = clouds.length - 1; index >= 0; index--) {
      const cloud = clouds[index];
      cloud.age += dt;
      const progress = cloud.age / cloud.lifetime;
      if (progress >= 1) {
        clouds.splice(index, 1);
        continue;
      }
      const radius = cloud.radius + 26 * progress;
      const turn = cloud.angle + cloud.spin * cloud.age;
      const drag = Math.exp(-1.3 * dt);
      cloud.vx = cloud.vx * drag + Math.cos(turn) * 22 * dt;
      cloud.vy = cloud.vy * drag + Math.sin(turn) * 22 * dt - 8 * dt;
      cloud.x += cloud.vx * dt;
      cloud.y += cloud.vy * dt;
      const stretch = 1 + Math.min(Math.hypot(cloud.vx, cloud.vy) / 140, 0.8);
      ctx.save();
      ctx.translate(cloud.x, cloud.y);
      ctx.rotate(Math.hypot(cloud.vx, cloud.vy) > 14 ? Math.atan2(cloud.vy, cloud.vx) : turn);
      ctx.scale(stretch, 1 / Math.sqrt(stretch));
      ctx.globalAlpha = 0.12 * (1 - progress) ** 1.7;
      ctx.drawImage(brush, -radius, -radius * 0.54, radius * 2, radius * 1.08);
      ctx.restore();
    }

    frame = clouds.length ? requestAnimationFrame(paint) : 0;
    if (!frame) previousTime = 0;
  }

  window.addEventListener("pointermove", (event) => {
    if (motion.matches || event.pointerType === "touch") return;
    const x = event.clientX;
    const y = event.clientY;
    const dx = lastPoint ? x - lastPoint.x : 0;
    const dy = lastPoint ? y - lastPoint.y : 0;
    const distance = Math.hypot(dx, dy);
    if (lastPoint && distance < 7) return;
    lastPoint = { x, y };

    const width = window.innerWidth;
    const height = window.innerHeight;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      clouds.length = 0;
    }

    const drift = Math.min(distance, 48);
    const heading = Math.atan2(dy, dx);
    if (distance) {
      // Give nearby ink both a shove along the stroke and a tangential kick.
      for (const cloud of clouds) {
        const alongStroke = Math.max(0, Math.min(1,
          ((cloud.x - x) * -dx + (cloud.y - y) * -dy) / (distance * distance),
        ));
        const offsetX = cloud.x - (x - dx * alongStroke);
        const offsetY = cloud.y - (y - dy * alongStroke);
        const offset = Math.hypot(offsetX, offsetY);
        if (offset >= 110) continue;
        const weight = (1 - offset / 110) ** 2;
        const swirl = (offsetX * dy - offsetY * dx >= 0 ? 1 : -1) * weight * drift;
        cloud.vx += Math.cos(heading) * weight * drift - (offsetY / 110) * swirl * 3;
        cloud.vy += Math.sin(heading) * weight * drift + (offsetX / 110) * swirl * 3;
        const speed = Math.hypot(cloud.vx, cloud.vy);
        if (speed > 190) {
          cloud.vx *= 190 / speed;
          cloud.vy *= 190 / speed;
        }
      }
    }
    for (let index = 0; index < 4; index++) {
      clouds.push({
        x: x + (Math.random() - 0.5) * 28,
        y: y + (Math.random() - 0.5) * 28,
        vx: Math.cos(heading) * drift * (0.4 + Math.random()),
        vy: Math.sin(heading) * drift * (0.4 + Math.random()) - 8,
        radius: 16 + Math.random() * 24,
        angle: heading + (Math.random() - 0.5) * 2,
        spin: (Math.random() - 0.5) * 3,
        lifetime: 2 + Math.random() * 1.2,
        age: 0,
      });
    }
    if (clouds.length > 88) clouds.splice(0, clouds.length - 88);
    if (!frame) frame = requestAnimationFrame(paint);
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", () => { lastPoint = undefined; });
  window.addEventListener("resize", clear);
  motion.addEventListener("change", clear);
}

attachHomepageInk();
