export const fullscreenVert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const inkBgFrag = /* glsl */ `
  precision highp float;
  uniform vec2  uRes;
  uniform float uTime;
  uniform vec2  uMouse;     // -1..1, smoothed
  uniform vec2  uLight;     // light origin in aspect space, e.g. (-0.9, 0.65)
  uniform float uRayDir;    // radians, e.g. -0.6
  varying vec2 vUv;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = r * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
    float t = uTime * 0.025;

    // Ink-in-water: two-level domain warp
    vec2 q = vec2(fbm(p * 1.6 + vec2(0.0, t)), fbm(p * 1.6 + vec2(5.2, -t)));
    vec2 r = vec2(
      fbm(p * 1.6 + 3.5 * q + vec2(1.7, 9.2) + 0.6 * t),
      fbm(p * 1.6 + 3.5 * q + vec2(8.3, 2.8) - 0.4 * t)
    );
    float ink = fbm(p * 1.6 + 3.0 * r);

    vec3 lampBlack = vec3(0.047, 0.039, 0.063); // --ink-950
    vec3 prussian  = vec3(0.078, 0.125, 0.200); // --prussian-800
    vec3 velvet    = vec3(0.165, 0.078, 0.125); // --velvet-800
    vec3 col = mix(lampBlack, prussian, smoothstep(0.35, 0.85, ink));
    col = mix(col, velvet, smoothstep(0.55, 0.95, r.x) * 0.45);
    col += vec3(0.06, 0.07, 0.09) * smoothstep(0.02, 0.0, abs(ink - 0.55)) * 0.6;

    // God rays from upper-left window
    vec2 d = p - (uLight + uMouse * 0.03);
    float ang = atan(d.y, d.x);
    float spread = exp(-pow((ang - uRayDir) / 0.32, 2.0));
    float bars = 0.55 + 0.45 * sin(ang * 42.0 + fbm(vec2(ang * 7.0, t * 3.0)) * 5.0);
    float fall = exp(-length(d) * 1.15);
    vec3 lamp = vec3(1.0, 0.78, 0.50);
    col += lamp * spread * bars * fall * 0.20 * (0.75 + 0.25 * ink);

    // Warm lamplight vignette (off-centre toward light)
    float v = smoothstep(1.15, 0.2, length(p - vec2(-0.22, 0.18)));
    col *= mix(0.45, 1.0, v);
    col += vec3(0.035, 0.022, 0.008) * v;

    // Animated grain + dither
    float g = hash(gl_FragCoord.xy + fract(uTime * 7.0) * 113.0) - 0.5;
    col += g * 0.035;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const moteVert = /* glsl */ `
  attribute float aSeed;
  uniform float uTime, uPixelRatio, uAspect, uRayDir;
  uniform vec2  uLight;
  varying float vLit, vTw;

  void main() {
    vec3 pos = position;
    pos.x += sin(uTime * 0.15 + aSeed * 6.283) * 0.7;
    pos.y += cos(uTime * 0.11 + aSeed * 12.0) * 0.5 + sin(uTime * 0.05 + aSeed * 3.0) * 0.8;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    vec2 ndc = gl_Position.xy / gl_Position.w;
    vec2 pa  = vec2(ndc.x * uAspect, ndc.y) * 0.5;
    vec2 dir = vec2(cos(uRayDir), sin(uRayDir));
    vec2 rel = pa - uLight;
    float along  = dot(rel, dir);
    float across = abs(rel.x * dir.y - rel.y * dir.x);
    vLit = smoothstep(0.42, 0.0, across / max(along, 0.2)) * smoothstep(0.0, 0.25, along) * exp(-along * 0.7);
    vTw  = 0.6 + 0.4 * sin(uTime * 1.3 + aSeed * 50.0);
    gl_PointSize = (1.0 + aSeed * 2.4) * uPixelRatio * (20.0 / -mv.z) * (0.7 + vLit * 1.3);
  }
`;

export const moteFrag = /* glsl */ `
  precision mediump float;
  uniform vec3 uColor;
  varying float vLit, vTw;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    a *= a;
    gl_FragColor = vec4(uColor, a * mix(0.12, 0.9, vLit) * vTw);
  }
`;
