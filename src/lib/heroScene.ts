import { smooth } from "./drawReaction";

const { PI, sin, cos, hypot } = Math;
const atoms = [
  // x, y, depth, radius, orange, parent
  [0, 0, 0, 53, 0, 0],
  [-104, -76, 43, 31, 1, 0],
  [86, -99, -42, 24, 0, 0],
  [50, 100, 42, 32, 1, 0],
  [-36, 38, -110, 26, 0, 0],
  [133, 161, 6, 21, 0, 3],
  [-171, -141, -30, 20, 0, 1],
];

// Fixed starting positions keep the field stable across resizes and reverse scrolling.
function particles() {
  let seed = 1863;
  const next = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  return Array.from({ length: 168 }, () => ({
    x: next(), y: next(), size: next(), speed: next(), phase: next(),
  }));
}

const field = particles();

function gradient(g: CanvasGradient, ...colors: string[]) {
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}

function glow(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, ...colors: string[]) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(rx, ry);
  ctx.fillStyle = gradient(ctx.createRadialGradient(0, 0, 0, 0, 0, 1), ...colors);
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
}

// Paint the reflections once. Every atom and bubble reuses one of three sprites.
function sphere(kind: "glass" | "orange" | "bubble") {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 256;
  const c = sprite.getContext("2d")!;
  c.translate(128, 128);
  c.scale(126, 126);
  c.lineCap = "round";
  c.beginPath();
  c.arc(0, 0, 1, 0, 2 * PI);
  c.fillStyle = kind === "orange"
    ? gradient(c.createRadialGradient(-.34, -.47, 0, -.34, -.47, 1.61),
      "#fff7da", "#ffb062", "#f46c19", "#d34306", "#9d320c", "#ffba71")
    : gradient(c.createRadialGradient(-.12, -.19, 0, -.12, -.19, 1.26),
      ...(kind === "bubble"
        ? ["#ffffff08", "#ffffff03", "#ffecce24", "#ffffff16", "#a17d5844", "#fffdf5da"]
        : ["#ffffffb8", "#ffffff6a", "#ffffff44", "#acaaa089", "#8884799a", "#fffdf6"]));
  c.fill();
  c.strokeStyle = "#fffc";
  c.lineWidth = .024;
  c.stroke();
  for (const [start, end, radius, width, color] of [
    [3.4, 4.52, .84, .066, "#ffffffd0"], [.27, 1.4, .88, .043, "#fff7dabb"],
    [2.28, 2.92, .89, .023, "#fff9"], [4.89, 5.72, .95, .026, "#fff9"],
  ] as const) {
    c.beginPath();
    c.arc(0, 0, radius, start, end);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }
  glow(c, -.44, -.57, .32, .22, "#fff", "#ffffff00");
  return sprite;
}

function diffusion(c: CanvasRenderingContext2D, time: number) {
  const u = time * .83;
  c.save();
  c.globalAlpha *= .76;
  for (let i = 0; i < 9; i++) {
    const angle = u + i * .66;
    c.save();
    c.translate(138 + 136 * cos(angle) + 44 * i, 653 + 90 * sin(angle * 1.4) - i * 29);
    c.rotate(.9 * sin(angle));
    glow(c, 0, 0, 286, 168, "#ed5a13af", "#ff843659", "#e6541600");
    c.restore();
  }
  c.restore();
  glow(c, 1230, 320 + 165 * cos(u), 340, 380, "#fb9b599c", "#f88d463b", "#f88d4600");
  glow(c, 613, 294, 605, 365, "#e1ded1", "#d8d6c9de", "#d8d6c900");
}

export function createHeroScene(c: CanvasRenderingContext2D, placement: "hero" | "content" = "hero") {
  const content = placement === "content";
  const glass = sphere("glass");
  const orange = sphere("orange");
  const bubble = sphere("bubble");
  // The soft colour field needs much less resolution than the glass highlights.
  const layer = document.createElement("canvas");
  layer.width = 320;
  layer.height = 180;
  const wash = layer.getContext("2d")!;
  wash.scale(.25, .25);

  function globe(sprite: HTMLCanvasElement, x: number, y: number, r: number) {
    c.drawImage(sprite, x - r, y - r, 2 * r, 2 * r);
  }

  function molecule(x: number, y: number, size: number, side: number, time: number, release: number) {
    const phase = side === 1 ? .3 : 2;
    const angle = time * .55 + phase;
    const points = atoms.map(([a, b, z, radius, hot, parent], i) => {
      const depth = z * cos(angle) - a * sin(angle);
      const scale = 480 / (480 - depth * .66);
      const offset = (a * cos(angle) + z * sin(angle)) * scale + release * 85 * sin(i * 7.3 + angle * 2);
      return {
        x: side * (offset > 15 ? 15 + 65 * Math.tanh((offset - 15) / 75) : offset),
        y: (b * cos(.39) - depth * sin(.39)) * scale - release * (140 + i * 34),
        radius: radius * scale * (1 - .63 * release),
        hot, depth, parent,
      };
    });
    c.save();
    c.translate(x, y + size * 19 * sin(time * .9 + phase));
    c.rotate(.15 * sin(angle * .8));
    c.scale(size, size);
    c.globalAlpha *= .93;
    for (const point of points.slice(1)) {
      const parent = points[point.parent];
      const dx = point.x - parent.x;
      const dy = point.y - parent.y;
      c.save();
      c.globalAlpha *= 1 - release;
      c.translate(parent.x, parent.y);
      c.rotate(Math.atan2(dy, dx));
      c.fillStyle = gradient(c.createLinearGradient(0, -6, 0, 6),
        "#69655c99", "#fff", "#dfded3ac", "#88867dab", "#fff9");
      c.fillRect(0, -6, hypot(dx, dy), 12);
      c.restore();
    }
    for (const point of points.sort((a, b) => a.depth - b.depth)) {
      globe(point.hot ? orange : glass, point.x, point.y, point.radius);
    }
    c.restore();
  }

  return (time: number, progress: number, width: number, height: number) => {
    const release = smooth(progress / .61);
    const compact = width < 760;
    const scale = Math.min(width / 1280, height / 720);
    c.save();
    c.scale(c.canvas.width / width, c.canvas.height / height);
    c.globalAlpha = 1 - smooth((progress - .1) / .68);
    wash.clearRect(0, 0, 1280, 720);
    diffusion(wash, time);
    c.save();
    if (content) c.globalAlpha *= .24;
    c.drawImage(layer, 0, 0, width, height);
    c.restore();

    // On phones the heading spans the viewport. Frame it from opposite corners.
    const size = compact ? Math.min(width / 920, height / 1850) : scale;
    if (content) {
      // Anchor the clusters in the outer margins of the 80rem content wrapper.
      const inset = Math.max(width * .045, (width - 1280) / 4);
      molecule(inset, height * .72, size * .65, 1, time, release);
      molecule(width - inset, height * .31, size * .74, -1, time, release);
    } else {
      const inset = compact ? width * .11 : width * .071;
      molecule(inset, compact ? height * .19 : height * .468, size * .82, 1, time, release);
      molecule(width - inset, compact ? height * .81 : height * .59, size * .92, -1, time, release);
    }

    field.forEach(({ x, y, size, speed, phase }, i) => {
      const px = x * 1320 + 44 * cos(time + phase * 24);
      const py = 756 - (y * 820 + time * 27 + 65 * sin(3 * x + time * .4) + 830) % 820;
      if (Math.abs(px - 640) > (compact ? 555 : 415) || py > 570) {
        c.fillStyle = size > .6 ? "#fff9" : "#c94f135a";
        c.beginPath();
        c.arc(px * width / 1280, py * height / 720, (.7 + 2 * size) * scale, 0, 2 * PI);
        c.fill();
      }
      if (i >= 32 || (i >= 24 && !release)) return;
      const r = (5 + 50 * size ** 3 + (i % 11 === 0 ? 25 : 0)) * scale;
      const by = (830 - (time * (24 + 49 * speed) + y * 940 + release * (120 + 345 * phase)) % 940) * height / 720;
      const edge = (16 + x * 161 + 27 * sin(speed * 32 + time * .82) + release * 140 * phase) * scale - r * .32;
      const bx = i % 2 ? width - edge : edge;
      c.save();
      c.globalAlpha *= (.35 + .65 * size) * (i < 24 ? .73 : release * .89);
      if (compact) c.globalAlpha *= smooth((Math.abs(by / height - .5) - .19) / .13);
      globe(bubble, bx, by, r);
      if (i % 3 === 0) globe(orange, bx + r * .2 * cos(time + i), by + r * .31 * sin(time * .8 + i), r * .31);
      c.restore();
    });
    c.restore();
  };
}
