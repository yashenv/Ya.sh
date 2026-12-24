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
uniform vec3 uPortrait;  // x, y, size
uniform vec4 uCalm;      // left, top, right, bottom: kept dim behind text
uniform sampler2D uImage, uMask;
out vec4 color;

const vec3 NIGHT = vec3(.0353, .0275, .1333);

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
  float order = dither(cell), light = beam(p);

  vec2 u = (p - uPortrait.xy) / uPortrait.z;
  float inside = step(0., u.x) * step(u.x, 1.) * step(0., u.y) * step(u.y, 1.);
  float edge = smoothstep(0., .16, u.x) * smoothstep(1., .86, u.x) * smoothstep(0., .1, u.y) * inside;
  vec3 pic = textureLod(uImage, clamp(u, 0., 1.), .6).rgb;
  float value = peak(pic);
  // Push lines away from their surroundings so the face survives the pixels.
  value = clamp(value + (value - peak(textureLod(uImage, clamp(u, 0., 1.), 3.6).rgb)) * 1.5, 0., 1.);

  float red = smoothstep(.12, .4, pic.r - pic.b * .75);
  float v = smoothstep(.3, .95, value) * edge;
  vec3 k = mix(mix(vec3(.13, .2, .78), vec3(.55, .83, 1.), smoothstep(.45, .95, value)), vec3(1., .22, .36), red);

  float visor = step(.33, u.x) * step(u.x, .67) * step(.355, u.y) * step(u.y, .455) * red;
  float hot = exp(-pow((p.x - uLight.x) / uPortrait.z / .05, 2.)) * uPower;
  v = mix(v, mix(.3, .62 + .38 * hot, uPower), visor);
  k = mix(k, mix(vec3(.3, .1, .28), mix(vec3(.93, .13, .3), vec3(1., .9, .88), hot), uPower), visor);

  float sky = .1 + .1 * clouds(cell * .035 + vec2(uTime * .03, 0.));
  if (v < sky) { v = sky; k = vec3(.27, .2, .62); }

  float spill = exp(-length((p - uLight) / uPortrait.z) * 6.) * .22 * uPower;
  float add = (light * .6 + spill) * (1. - visor);
  k = mix(k, vec3(1., .25, .38), clamp(add * 1.7, 0., .9));
  v += add * (.45 + order * .5);

  vec2 away = max(max(uCalm.xy - p, p - uCalm.zw), 0.);
  v *= 1. - .86 * exp(-dot(away, away) / pow(uCell * 9., 2.));

  if (texelFetch(uMask, ivec2(cell), 0).r > .5) {
    v = .94;
    k = mix(vec3(.863, .91, 1.), vec3(1., .27, .39), smoothstep(.12, .5, light));
  }

  v = min(floor(clamp(v, 0., 1.) * 7. + order * .9) / 7., 1.);
  float r = .46 * sqrt(v), blur = .7 / uCell, d = max(abs(inner.x), abs(inner.y));
  color = vec4(mix(NIGHT, k, smoothstep(r + blur, r - blur, d) * step(.02, v)), 1.);
}`;
