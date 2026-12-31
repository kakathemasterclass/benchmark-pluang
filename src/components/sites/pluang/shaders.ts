/** Drifting indigo bands behind the hero (two octaves, rotated 100deg, faded top and bottom). */
export const HERO_BANDS = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
const vec3 TINT = vec3(70.0, 60.0, 255.0) / 255.0;

float grain(vec2 v) { return fract(sin(dot(v, vec2(41.3, 289.1))) * 43758.5453); }

float band(float along, float across, float t, float octave) {
  float phase = along * 6.2832 + t * 0.6 + octave * 1.7
    + sin(across * 1.6 + t * 0.8 + octave * 2.1) * 0.9
    + cos(across * 0.7 - t * 0.5) * 0.6;
  return pow(0.5 + 0.5 * cos(phase), 5.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 q = (uv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  vec2 dir = vec2(cos(radians(100.0)), sin(radians(100.0)));
  float along = dot(q, dir);
  float across = dot(q, vec2(-dir.y, dir.x));
  float t = uTime * 0.5;
  float light = (band(along, across, t, 0.0) + band(along, across, t, 1.0)) * 0.5;
  light += (grain(uv + t) - 0.5) * 0.06;
  float fade = (1.0 - smoothstep(0.38, 1.0, uv.y)) * smoothstep(0.0, 0.29, uv.y);
  gl_FragColor = vec4(TINT * light * 0.8 * fade, 1.0);
}`;

/** Forty hairlines that leave the left edge as one stroke and fan out to the right. */
export const FEE_THREADS = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
const int LINES = 40;
const vec3 TINT = vec3(0.37, 0.23, 0.96);

vec2 gradient(vec2 cell) {
  cell = mod(cell, 71.0) + vec2(26.0, 161.0);
  cell *= cell;
  float k = cell.x * cell.y;
  return normalize(fract(k / vec2(951.135664, 642.949883)) - 0.49999);
}

float noise(vec2 v) {
  vec2 cell = floor(v), f = v - cell;
  vec2 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(gradient(cell), f);
  float b = dot(gradient(cell + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(gradient(cell + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(gradient(cell + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y) * 1.41421356;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float px = 1.0 / max(uRes.x, uRes.y);
  float t = uTime / 10.0;
  float gap = 1.0;
  for (int i = 0; i < LINES; i++) {
    float k = float(i) / float(LINES);
    float split = 0.1 + k * 0.4;
    float swing = smoothstep(split, 0.7, uv.x);
    float soft = 10.0 * px * smoothstep(split, split + 0.05, uv.x) * k;
    float wobble = mix(
      noise(vec2(t, uv.x + k) * 2.5),
      noise(vec2(t, uv.x + t) * 3.5) / 1.5,
      uv.x * 0.3);
    float y = 0.5 + wobble * 0.5 * swing;
    float edge = 3.5 * px * (1.0 - k) + soft;
    float stroke = 1.0 - smoothstep(0.0, edge, abs(uv.y - y));
    gap *= 1.0 - clamp(stroke * (1.0 - smoothstep(0.0, 1.0, pow(k, 0.3))), 0.0, 1.0);
  }
  float ink = 1.0 - gap;
  gl_FragColor = vec4(TINT * ink, ink);
}`;
