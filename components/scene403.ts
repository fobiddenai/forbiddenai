/**
 * The 403 logo as a light source, drawn in one fragment shader (plain WebGL2,
 * no library). Shapes are measured from the logo artwork: 1 unit = 500 px of
 * the 1254 px original, origin at the middle of the zero.
 *
 * `open` runs 0 → 1: the slash widens, the halves part, and the camera goes
 * through the gap. `turn` runs 0 → 1 after that: the two edges of the gap stay
 * on screen and turn until they are a horizon above and below. `leave` clears it.
 */
const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes, uLight; uniform float uTime, uOpen, uTurn, uLeave, uUnit, uLift;
out vec4 o;

const vec2 N = vec2(-.700, .714); // across the slash
const vec2 T = vec2(.714, .700);  // along the slash

float quad(vec2 p, vec2 v[4]) {
  float d = dot(p-v[0], p-v[0]), s = 1.;
  for (int i=0, j=3; i<4; j=i, i++) {
    vec2 e = v[j]-v[i], w = p-v[i];
    vec2 b = w - e*clamp(dot(w,e)/dot(e,e), 0., 1.);
    d = min(d, dot(b,b));
    bvec3 c = bvec3(p.y>=v[i].y, p.y<v[j].y, e.x*w.y>e.y*w.x);
    if (all(c) || all(not(c))) s = -s;
  }
  return s*sqrt(d);
}
// r: top right, bottom right, top left, bottom left
float pill(vec2 p, vec2 b, vec4 r) {
  r.xy = p.x>0. ? r.xy : r.zw;
  r.x = p.y>0. ? r.x : r.y;
  vec2 q = abs(p)-b+r.x;
  return min(max(q.x,q.y),0.) + length(max(q,0.)) - r.x;
}
float mark(vec2 p, float gap) {
  vec2 v[4] = vec2[4](vec2(-.494,.272), vec2(-.494,-.27), vec2(-.896,-.27), vec2(-.896,-.156));
  float d = quad(p + vec2(gap*1.5, 0.), v) - .08;
  vec2 a = p - N*gap, b = p + N*gap;
  d = min(d, max(length(a)-.372, .057-dot(a,N)));
  d = min(d, max(length(b)-.372, dot(b,N)+.045));
  vec2 c = p - vec2(gap*1.5, 0.);
  d = min(d, pill(c-vec2(.692, .194), vec2(.282,.158), vec4(.158,.158,.05,.158)));
  d = min(d, pill(c-vec2(.699,-.174), vec2(.289,.182), vec4(.182,.182,.15,.05)));
  return d;
}
void main() {
  vec2 q = (gl_FragCoord.xy - .5*uRes) / uUnit;
  float e = uOpen*uOpen*(3.-2.*uOpen);
  float zoom = exp(e*2.9);
  vec2 p = vec2(q.x, q.y - uLift*(1.-e)) / zoom;
  float gap = e*.34;

  // Once the edges reach the corners, hold them there and turn them
  vec2 screen = .5*uRes/uUnit;
  float corner = dot(screen, abs(N))*.84;
  float turn = uTurn*uTurn*(3.-2.*uTurn);
  bool held = (gap+.05)*zoom > corner;

  float d = mark(p, gap);
  float h = .004;
  vec2 g = normalize(vec2(mark(p+vec2(h,0.),gap)-mark(p-vec2(h,0.),gap),
                          mark(p+vec2(0.,h),gap)-mark(p-vec2(0.,h),gap)) + 1e-5);
  if (held) {
    zoom = corner/.39;
    float a = turn*.775;
    vec2 n = mat2(cos(a), -sin(a), sin(a), cos(a))*N;
    float across = dot(q, n);
    p = q/zoom;
    d = (mix(corner, screen.y*.8, turn) + uLeave*screen.y*.5 - abs(across))/zoom;
    g = -sign(across)*n;
  }
  vec2 toLight = uLight - p;
  float facing = dot(g, normalize(toLight+1e-4));
  float near = exp(-dot(toLight,toLight)*1.1);

  vec3 blue = vec3(.20,.32,1.), violet = vec3(.56,.18,1.), pink = vec3(.92,.45,1.), ice = vec3(.90,.93,1.);
  float side = smoothstep(-.9, .9, held ? q.x*.55 : p.x - p.y*.35);
  vec3 hue = mix(blue, violet, side);

  // Glass: dark in the body, lit from above, bright where an edge faces the light
  float depth = -d;
  vec3 body = mix(vec3(.13,.15,.40), vec3(.70,.74,.98), smoothstep(-.12,.42,p.y));
  body = mix(body, mix(blue,pink,side)*.75, smoothstep(-.02,-.42,p.y)*.55);
  float rim = exp(-depth*15.);
  if (held) { body *= .2; rim = exp(-depth*130.); } // darker, so the menu above stays readable
  vec3 glass = body*(.72+.35*near) + rim*mix(hue*1.3, ice, .5+.5*facing)*(.65+.5*near);
  float px = 1.2/(uUnit*zoom);
  float fill = smoothstep(px, -px, d);

  // Light spilling out
  float out_ = max(d, 0.);
  vec3 spill = hue*(exp(-out_*26.)*.75 + exp(-out_*6.)*.26);
  spill *= .75+.5*near;

  // The streak where the slash leaves the zero
  float along = dot(p, T), across = dot(p, N) - .004;
  float streak = exp(-abs(across+.03)*90.) * smoothstep(.34,.42,along) * smoothstep(.72,.40,along);
  if (!held) spill += pink*streak*.9*(1.-e);

  // Ring behind the mark
  float a = atan(p.y, p.x), rr = abs(length(p)-1.12);
  float arc = .55+.45*sin(a*1. + .5 + uTime*.12);
  vec3 ring = mix(blue, violet, .5+.5*sin(a-.6)) * (exp(-rr*70.)*.75 + exp(-rr*7.)*.20) * arc;

  // Two ribbons of light coming in from the sides
  float ax = abs(q.x);
  float wave = -.92 + .20*ax*ax*.6 + .05*sin(q.x*1.7 + uTime*.35);
  float rb = abs(q.y - uLift - wave);
  vec3 ribbon = mix(blue, violet, step(0.,q.x)) * (.0045/(rb+.004) + exp(-rb*7.)*.10) * smoothstep(.75,1.9,ax);

  vec3 col = vec3(.0196,.0196,.051) + (held ? vec3(0.) : ring*(1.-e) + ribbon*(1.-e))*(1.-fill) + spill*(1.-fill);
  col = mix(col, glass, fill);
  col = mix(col, vec3(.0196,.0196,.051), uLeave);
  float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898,78.233)))*43758.5453);
  o = vec4(col + (n-.5)/160., 1.);
}`;

export type Scene = { draw: (time: number, open: number, turn: number, leave: number, light: [number, number]) => void; resize: () => void; stop: () => void };

/** Returns null when the browser cannot run it; the still logo stays in place. */
export function createScene(canvas: HTMLCanvasElement): Scene | null {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("403 scene:", gl.getProgramInfoLog(program), gl.getAttachedShaders(program)?.map((s) => gl.getShaderInfoLog(s)).join("\n"));
    return null;
  }
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const slot = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(slot);
  gl.vertexAttribPointer(slot, 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = { res: at("uRes"), light: at("uLight"), time: at("uTime"), open: at("uOpen"), turn: at("uTurn"), leave: at("uLeave"), unit: at("uUnit"), lift: at("uLift") };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const unit = unitFor(w, h);
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform1f(u.unit, unit * ratio);
    gl.uniform1f(u.lift, (h * LIFT) / unit);
  };
  resize();
  return {
    resize,
    draw(time, open, turn, leave, light) {
      gl.uniform1f(u.time, time);
      gl.uniform1f(u.open, open);
      gl.uniform1f(u.turn, turn);
      gl.uniform1f(u.leave, leave);
      gl.uniform2f(u.light, light[0], light[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    stop() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}

/** The mark sits this share of the screen height above the middle. */
export const LIFT = 0.13;
/** Screen pixels per logo unit: the mark fits the width on phones, the height on desktops. */
export const unitFor = (w: number, h: number) => Math.min(w / 2.35, h / 3.1);
