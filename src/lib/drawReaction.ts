// Motion is expressed in the 1280 × 720 coordinate space of Navitus-Beige.mp4.
const { sin, exp, PI } = Math;

export function smooth(value: number) {
  const x = Math.max(0, Math.min(1, value));
  return x * x * (3 - 2 * x);
}

export function drawReaction(ctx: CanvasRenderingContext2D, p: number) {
  const { width, height } = ctx.canvas;
  const sx = width / 1280;
  const sy = height / 720;
  // Keep drops round on portrait screens while spreading the splash across the width.
  const radiusScale = Math.min(sy, Math.max(sx, .6 * sy));
  const q = smooth((p - .06) / .8);
  const level = 751 - 823 * q;
  const amplitude = sin(PI * q);
  const impact = 60 * exp(-((p - .45) ** 2) / .004);
  const ripple = 38 * sin(smooth((p - .43) / .37) * PI);

  function surface(x: number, layer = 0) {
    const u = (x - 640) / 640;
    const distance = Math.abs(u) - (p - .43) * 2.4;
    const waves = 22 * sin(6 * u + 9 * p + layer * .6) + 16 * sin(3 * u - 11 * p);
    return level + amplitude * (waves - ripple * exp(-((distance / .19) ** 2))
      - impact * exp(-u * u * 16) - layer * 22);
  }

  const ink = "#303236";
  const orange = "#e65416";
  ctx.setTransform(sx, 0, 0, sy, 0, 0);
  // The wave is composited over the animated hero on the same canvas.
  const layers = [ink, ctx.createLinearGradient(0, 0, 1280, 0), ctx.createLinearGradient(0, 0, 1280, 0)] as const;
  ["#d8d6c9", orange, "#52555a", orange, "#d8d6c9"].forEach((color, i) => {
    layers[1].addColorStop(i / 4, color);
  });
  ["#52555a", orange, "#d8d6c9", orange, "#52555a"].forEach((color, i) => {
    layers[2].addColorStop(i / 4, color);
  });

  for (let layer = 2; layer >= 0; layer--) {
    ctx.beginPath();
    ctx.moveTo(0, 722);
    for (let x = 0; x <= 1280; x += 4) ctx.lineTo(x, surface(x, layer));
    ctx.lineTo(1280, 722);
    ctx.fillStyle = layers[layer];
    ctx.fill();
  }

  ctx.resetTransform();
  function dot(x: number, y: number, radius: number, color: string) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * PI);
    ctx.fillStyle = color;
    ctx.fill();
  }

  if (p > 0 && p < .44) {
    const approach = smooth(p / .44);
    const distance = 142 * (1 - approach) * radiusScale;
    const y = surface(640) + 28 - 162 * sin(PI * p / .44);
    for (const side of [-1, 1]) {
      const r = (16 + 5 * approach + 3 * side) * radiusScale;
      ctx.save();
      ctx.globalAlpha = 1 - smooth((p - .41) / .03);
      ctx.translate(width / 2 + side * distance, y * sy - side * 12 * sin(PI * approach) * radiusScale);
      ctx.rotate(-side * .36);
      ctx.scale(1, 1 + .19 * sin(PI * approach));
      dot(0, 0, r, side < 0 ? orange : ink);
      dot(-.32 * r, -.41 * r, .15 * r, "#f5f5f5");
      ctx.restore();
    }
  }

  // Stagger the launch and sample the moving wave beneath each particle.
  for (let i = 0; i < 24; i++) {
    const flight = smooth((p - .412 - (i % 5) * .009) / (.19 + .06 * (i % 3)));
    if (flight <= 0 || flight >= 1) continue;
    const arc = sin(PI * flight);
    const x = 640 + (i % 2 ? -1 : 1) * (60 + 14 * i) * flight;
    const y = surface(x) - (35 + (i % 7) * 12) * arc;
    dot(x * sx, y * sy, (2 + i % 5) * arc * radiusScale, i % 3 ? orange : "#52555a");
  }

  const opacity = .56 * amplitude * (1 - smooth((p - .64) / .19));
  if (opacity <= 0) return;
  ctx.strokeStyle = `rgba(255,191,121,${opacity})`;
  ctx.lineWidth = 1.2 * radiusScale;
  for (let i = 0; i < 34; i++) {
    const x = 22 + (i * 103) % 1236;
    const depth = (i * 47 + 210 * (1 - p)) % 125;
    const y = surface(x) + 18 + depth;
    ctx.beginPath();
    ctx.arc(x * sx, y * sy, (2 + i % 6) * radiusScale, 0, 2 * PI);
    ctx.stroke();
  }
}

