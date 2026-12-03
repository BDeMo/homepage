function attachHomepageInk() {
  const canvas = document.querySelector(".homepage-ink__canvas");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!canvas || !window.matchMedia("(any-hover: hover)").matches) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const area = canvas.parentElement;
  const clouds = [];
  let frame = 0;
  let previousTime = 0;
  let lastPoint;

  const brush = document.createElement("canvas");
  brush.width = brush.height = 96;
  const brushContext = brush.getContext("2d");
  if (!brushContext) return;
  const wash = brushContext.createRadialGradient(48, 48, 0, 48, 48, 48);
  wash.addColorStop(0, "rgba(250, 250, 246, 0.7)");
  wash.addColorStop(0.42, "rgba(250, 250, 246, 0.3)");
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
      const x = cloud.x + cloud.vx * cloud.age * (1 - progress * 0.45) + Math.cos(turn) * 12 * progress;
      const y = cloud.y + cloud.vy * cloud.age * (1 - progress * 0.45) + Math.sin(turn) * 12 * progress;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(turn);
      ctx.globalAlpha = 0.065 * (1 - progress) ** 2;
      ctx.drawImage(brush, -radius, -radius * 0.54, radius * 2, radius * 1.08);
      ctx.restore();
    }

    frame = clouds.length ? requestAnimationFrame(paint) : 0;
    if (!frame) previousTime = 0;
  }

  area.addEventListener("pointermove", (event) => {
    if (motion.matches || event.pointerType === "touch") return;
    const rect = area.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const dx = lastPoint ? x - lastPoint.x : 0;
    const dy = lastPoint ? y - lastPoint.y : 0;
    const distance = Math.hypot(dx, dy);
    if (lastPoint && distance < 7) return;
    lastPoint = { x, y };

    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      clouds.length = 0;
    }

    const drift = Math.min(distance, 36);
    const heading = Math.atan2(dy, dx);
    for (let index = 0; index < 4; index++) {
      clouds.push({
        x: x + (Math.random() - 0.5) * 28,
        y: y + (Math.random() - 0.5) * 28,
        vx: Math.cos(heading) * drift * (0.4 + Math.random()),
        vy: Math.sin(heading) * drift * (0.4 + Math.random()) - 8,
        radius: 16 + Math.random() * 24,
        angle: heading + (Math.random() - 0.5) * 2,
        spin: (Math.random() - 0.5) * 3,
        lifetime: 0.9 + Math.random() * 0.8,
        age: 0,
      });
    }
    if (clouds.length > 88) clouds.splice(0, clouds.length - 88);
    if (!frame) frame = requestAnimationFrame(paint);
  }, { passive: true });

  area.addEventListener("pointerleave", () => { lastPoint = undefined; });
  motion.addEventListener("change", clear);
}

attachHomepageInk();
