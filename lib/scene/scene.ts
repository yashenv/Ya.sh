import { sceneLayout } from "./layout";
import { FRAGMENT, VERTEX } from "./shader";

export type SceneOptions = {
  /** The scene stops drawing while it is off screen. */
  root: HTMLElement;
  /** The page places these elements; the scene draws over them. */
  portrait: HTMLElement;
  name?: HTMLElement | null;
  calm?: HTMLElement | null;
  image: string;
  /** False draws the visor switched off, with no light. */
  lit: boolean;
  /** Draws a single frame, for people who prefer reduced motion. */
  still: boolean;
  /** Uses smaller pixels, for a small portrait. */
  fine: boolean;
  /** Aborting stops the scene and frees what it holds. */
  signal: AbortSignal;
  onReady: () => void;
  /** Breaks the bottom of the portrait into falling pixels, more so as the page scrolls. */
  dissolve: boolean;
  /** The browser took the graphics context away; show the fallback. */
  onLost: () => void;
};

const UNIFORMS = ["uSize", "uAim", "uLight", "uCell", "uTime", "uBeam", "uPower", "uPortrait", "uCalm", "uFade", "uImage", "uMask"] as const;
/** The scene takes its colours from these CSS variables. */
const COLORS = {
  uNight: "--color-night",
  uField: "--scene-field",
  uDeep: "--scene-deep",
  uPale: "--scene-pale",
  uPlum: "--scene-plum",
  uAccent: "--color-visor",
  uInk: "--color-sky",
};
const TOUCH_HOLD = 4000;
const NOWHERE = -1e5;

/** Compiles off the main thread where the browser allows it, so the page stays responsive. */
async function compile(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  while (parallel && !gl.isContextLost() && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
    await new Promise((resolve) => setTimeout(resolve, 16));
  }
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

function texture(gl: WebGL2RenderingContext, unit: number, min: number, mag: number) {
  const made = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, made);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, mag);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return made;
}

/** Starts the scene. Where it can't run well it does nothing, and the fallback stays. */
export async function createScene(canvas: HTMLCanvasElement, options: SceneOptions): Promise<void> {
  const { root, portrait, name, calm, lit, still } = options;
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, failIfMajorPerformanceCaveat: true });
  const program = gl && (await compile(gl));
  if (!gl || !program) return;
  if (options.signal.aborted) {
    gl.deleteProgram(program);
    return;
  }

  gl.useProgram(program);
  const u = Object.fromEntries(UNIFORMS.map((n) => [n, gl.getUniformLocation(program, n)])) as Record<
    (typeof UNIFORMS)[number],
    WebGLUniformLocation | null
  >;
  const textures = [texture(gl, 0, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR), texture(gl, 1, gl.NEAREST, gl.NEAREST)];
  gl.uniform1i(u.uImage, 0);
  gl.uniform1i(u.uMask, 1);

  const stop = new AbortController();
  const signal = AbortSignal.any([stop.signal, options.signal]);
  let width = 0;
  let height = 0;
  let size = 0;
  let bottom = 0;
  let light = { x: 0, y: 0 };
  let pointer: { x: number; y: number } | null = null;
  let aim: { x: number; y: number } | null = null;
  let release = 0;
  let loaded = false;
  let visible = false;
  let frame = 0;
  let started = 0;
  let ready = false;

  const style = getComputedStyle(root);
  for (const [uniform, variable] of Object.entries(COLORS)) {
    const hex = parseInt(style.getPropertyValue(variable).trim().slice(1), 16);
    gl.uniform3f(gl.getUniformLocation(program, uniform), (hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255);
  }

  const box = (element: HTMLElement) => {
    const a = element.getBoundingClientRect();
    const b = root.getBoundingClientRect();
    return { x: a.left - b.left, y: a.top - b.top, width: a.width, height: a.height };
  };

  function measure() {
    let cleared = false;
    width = root.clientWidth;
    height = root.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const cell = options.fine ? 3 : width <= 760 ? 4 : 6;
    const p = box(portrait);
    size = p.width;
    bottom = p.y + size;
    const layout = sceneLayout({
      width,
      height,
      cell,
      portrait: { x: p.x, y: p.y, size },
      name: name ? box(name) : undefined,
    });
    light = layout.visor;

    // Resizing clears the canvas, so only do it when the size really changed.
    const w = Math.round(width * dpr);
    const h = Math.round(height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl!.viewport(0, 0, w, h);
      cleared = true;
    }
    gl!.activeTexture(gl!.TEXTURE1);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, layout.cols, layout.rows, 0, gl!.RGBA, gl!.UNSIGNED_BYTE, layout.mask);
    gl!.uniform2f(u.uSize, w, h);
    gl!.uniform1f(u.uCell, cell * dpr);
    gl!.uniform3f(u.uPortrait, p.x * dpr, p.y * dpr, size * dpr);
    const c = calm ? box(calm) : null;
    if (c) gl!.uniform4f(u.uCalm, (c.x + 20) * dpr, (c.y + 10) * dpr, (c.x + c.width - 20) * dpr, (c.y + c.height - 16) * dpr);
    else gl!.uniform4f(u.uCalm, NOWHERE, NOWHERE, NOWHERE, NOWHERE);

    // Redraw before the browser paints, or a resize shows an empty canvas.
    if (cleared && ready) {
      cancelAnimationFrame(frame);
      draw(performance.now());
    } else start();
  }

  function draw(now: number) {
    frame = 0;
    started ||= now;
    const time = still ? 0 : (now - started) / 1000;
    if (pointer && release && now > release) pointer = null;

    const drift = {
      x: light.x - Math.min(width * 0.5, 720) + Math.sin(time * 0.5) * width * 0.12,
      y: light.y + (Math.sin(time * 0.37) * 0.16 - (width <= 760 && height > 400 ? 0.2 : 0)) * height,
    };
    const target = pointer ?? drift;
    aim ??= { ...target };
    aim.x += (target.x - aim.x) * 0.09;
    aim.y += (target.y - aim.y) * 0.09;
    const slide = Math.max(-1, Math.min(1, (aim.x - light.x) / (width * 0.35))) * size * 0.115;

    const dpr = canvas.width / width;
    const scrolled = still ? 0 : Math.max(0, Math.min(1, -root.getBoundingClientRect().top / innerHeight));
    const end = options.dissolve ? bottom - scrolled * size * 0.06 : 1e6;
    gl!.uniform2f(u.uFade, (end - size * (0.2 + scrolled * 0.65)) * dpr, end * dpr);
    gl!.uniform2f(u.uAim, aim.x * dpr, aim.y * dpr);
    gl!.uniform2f(u.uLight, (light.x + slide) * dpr, light.y * dpr);
    gl!.uniform1f(u.uTime, time);
    gl!.uniform1f(u.uBeam, lit ? (still ? 1 : Math.min(1, time / 1.2)) : 0);
    gl!.uniform1f(u.uPower, lit ? 1 : 0);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);

    if (!ready) {
      ready = true;
      options.onReady();
    }
    if (!still) start();
  }

  function start() {
    if (!frame && loaded && visible && width && !signal.aborted) frame = requestAnimationFrame(draw);
  }

  function point(event: PointerEvent) {
    const rect = root.getBoundingClientRect();
    pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    release = event.pointerType === "touch" ? performance.now() + TOUCH_HOLD : 0;
  }

  if (!still && lit) {
    window.addEventListener("pointermove", (e) => e.pointerType !== "touch" && point(e), { signal, passive: true });
    root.addEventListener("pointerdown", point, { signal, passive: true });
    document.documentElement.addEventListener(
      "pointerleave",
      // Lifting a finger also counts as leaving; the light should stay on the tap for a while.
      (e) => e.pointerType !== "touch" && (pointer = null),
      { signal },
    );
  }

  const resize = new ResizeObserver(measure);
  for (const element of [root, portrait, name, calm]) if (element) resize.observe(element);

  const sight = new IntersectionObserver((entries) => {
    // A busy page can deliver several at once; only the last is current.
    visible = entries[entries.length - 1].isIntersecting;
    if (visible) start();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  });
  sight.observe(root);

  const image = new Image();
  image.onload = () => {
    if (signal.aborted) return;
    gl.activeTexture(gl.TEXTURE0);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    loaded = true;
    start();
  };
  image.src = options.image;

  signal.addEventListener("abort", () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    sight.disconnect();
    for (const made of textures) gl.deleteTexture(made);
    gl.deleteProgram(program);
  });

  canvas.addEventListener(
    "webglcontextlost",
    () => {
      stop.abort();
      options.onLost();
    },
    { signal },
  );
}
