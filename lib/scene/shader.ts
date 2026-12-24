export const VERTEX = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2. - 1., 0, 1);
}`;

/**
 * Draws the scene one cell at a time: works out how bright a cell is and what
 * colour, then fills a square whose size matches the brightness.
 */
export const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uSize, uAim, uLight;
uniform float uCell, uTime, uBeam, uPower;
uniform vec2 uFade;       // where the pixels start and finish breaking up
uniform vec3 uNight, uField, uDeep, uPale, uPlum, uAccent, uInk;
uniform vec3 uPortrait;  // x, y, size
uniform vec4 uCalm;      // left, top, right, bottom: kept dim behind text
uniform sampler2D uImage, uMask;
out vec4 color;

float hash(vec2 p) {
  p = fract(p * vec2(.1031, .1030));
  p += dot(p, p.yx + 33.33);
  return fract((p.x + p.y) * p.x * 7.31);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float clouds(vec2 p) {
  return noise(p) * .58 + noise(p * 2.1 + 7.) * .28 + noise(p * 4.3 + 3.) * .14;
}
float dither(vec2 c) {
  ivec2 p = ivec2(mod(c, 4.));
  int m[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
  return (float(m[p.y * 4 + p.x]) + .5) / 16.;
}
float peak(vec3 c) { return max(c.r, max(c.g, c.b)); }

float beam(vec2 p) {
  vec2 dir = uAim - uLight, q = p - uLight;
  float len = length(dir) + .001;
  dir /= len;
  float along = dot(q, dir), across = abs(q.x * dir.y - q.y * dir.x);
  float width = uCell * 1.4 + along * .17;
  return step(0., along) * exp(-across * across / (width * width))
    * exp(-along / (uSize.x * .55)) * smoothstep(len * 1.35 + uCell * 12., len * .7, along) * uBeam;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  vec2 cell = floor(px / uCell), p = (cell + .5) * uCell, inner = (px - p) / uCell;
  float order = dither(cell);

  // Plum haze behind the lower half of the portrait, gone before the scene ends.
  vec2 haze = (p - uPortrait.xy) / uPortrait.z;
  float plum = smoothstep(.15, .85, haze.y) * smoothstep(1.25, .85, haze.y) * exp(-pow((haze.x - .5) / .85, 2.));
  vec3 ground = mix(uNight, uPlum, plum * .7);

  // Now and then a few rows slip sideways, like a bad signal.
  float beat = floor(uTime * 9.), band = floor(cell.y / 5.);
  float slip = step(.985, hash(vec2(beat, 3.))) * step(.72, hash(vec2(band, beat)));
  p.x += slip * floor(hash(vec2(beat, band)) * 7. - 3.) * uCell;

  // Towards the end of the scene, columns stretch down and pixels drop out.
  float gone = smoothstep(uFade.x, uFade.y, p.y);
  p.y -= floor(gone * gone * hash(vec2(cell.x, 7.)) * 26.) * uCell;
  float light = beam(p);

  vec2 u = (p - uPortrait.xy) / uPortrait.z;
  float inside = step(0., u.x) * step(u.x, 1.) * step(0., u.y) * step(u.y, 1.);
  float edge = smoothstep(0., .16, u.x) * smoothstep(1., .86, u.x) * smoothstep(0., .1, u.y) * inside;
  vec3 pic = textureLod(uImage, clamp(u, 0., 1.), .6).rgb;
  float value = peak(pic);
  // Push lines away from their surroundings so the face survives the pixels.
  value = clamp(value + (value - peak(textureLod(uImage, clamp(u, 0., 1.), 3.6).rgb)) * 1.5, 0., 1.);

  float red = smoothstep(.12, .4, pic.r - pic.b * .75);
  float v = smoothstep(.3, .95, value) * edge;
  vec3 k = mix(mix(uDeep, uPale, smoothstep(.45, .95, value)), uAccent, red);

  float visor = step(.33, u.x) * step(u.x, .67) * step(.355, u.y) * step(u.y, .455) * red;
  float hot = exp(-pow((p.x - uLight.x) / uPortrait.z / .05, 2.)) * uPower;
  v = mix(v, mix(.3, .62 + .38 * hot, uPower), visor);
  k = mix(k, mix(mix(uNight, uAccent, .25), mix(uAccent * .93, mix(uAccent, vec3(1.), .88), hot), uPower), visor);

  float sky = .1 + .1 * clouds(cell * .035 + vec2(uTime * .03, 0.));
  if (v < sky) { v = sky; k = mix(uField, uAccent, plum * .3); }

  // A faint scan line drifts down the portrait.
  float scan = exp(-pow((u.y - fract(uTime * .09) * 1.5 + .2) * 45., 2.));
  v += scan * .16 * inside * step(.001, uTime) * smoothstep(.1, .3, v);

  float spill = exp(-length((p - uLight) / uPortrait.z) * 6.) * .22 * uPower;
  float add = (light * .6 + spill) * (1. - visor);
  k = mix(k, uAccent, clamp(add * 1.7, 0., .9));
  v += add * (.45 + order * .5);

  vec2 away = max(max(uCalm.xy - p, p - uCalm.zw), 0.);
  v *= 1. - .86 * exp(-dot(away, away) / pow(uCell * 9., 2.));

  if (texelFetch(uMask, ivec2(cell), 0).r > .5) {
    v = .94;
    k = mix(uInk, uAccent, smoothstep(.12, .5, light));
  }

  v *= 1. - gone * .55;
  v *= step(gone * 1.02, hash(cell + 11.) + .001);

  v = min(floor(clamp(v, 0., 1.) * 7. + order * .9) / 7., 1.);
  float r = .46 * sqrt(v), blur = .7 / uCell, d = max(abs(inner.x), abs(inner.y));
  color = vec4(mix(ground, k, smoothstep(r + blur, r - blur, d) * step(.02, v)), 1.);
}`;
