"use client";

import { useEffect, useRef } from "react";

// The light behind every page, drawn pixel by pixel. A screen has only about 25 shades between this black and this hint of
// blue, so a plain gradient, or a picture of one at any size, shows them as steps. Here each pixel's colour is worked out
// exactly and rounded up or down by chance, so neighbours average to the true colour and no step is left to see.
// The colour is one light seen through water: deep blue opening into sky and ice blue, drifting on its own. One family on purpose.
// Orange, rose and cream were tried on the black: anything warm that dim turns brown. The ring has the warm colours instead.
// On the light page warmth stays clean, so a little cream sits across from the blue. It is slow, so a few drawings a second are
// enough; none are made in a tab nobody is looking at, and it stays still for someone who asked for less movement.
// The page's own colours come from daytone.css (--light, --glow, --warm, --lifted). Without WebGL the CSS gradients stay.
const WHERE = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID == 1 ? 3 : -1, gl_VertexID == 2 ? 3 : -1), 0, 1); }`;

const LIGHT = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 size;     // the canvas, in real pixels
uniform vec2 page;     // how far down the page its top is, and how tall the page is
uniform vec4 stops[6]; // the page's own gradient: a colour and where it sits
uniform float glow;    // how strong the hint of colour is
uniform float warm;    // and the cream across from it
uniform float turn;    // where the colours are in their round, 0 to 1
uniform vec3 rings[2]; // the light inside each big ring: middle and radius
uniform float lift;
out vec4 color;

uvec3 scatter(uvec3 v) { // pcg3d: even, patternless noise
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}

const vec3 DEEP = vec3(0.08, 0.47, 1.0), SKY = vec3(0.24, 0.64, 1.0), ICE = vec3(0.38, 0.75, 1.0), CREAM = vec3(1.0, 0.86, 0.7);

vec3 blend(vec3 a, vec3 b, float k) { // mixed as light, so the way from one to the next stays clean
  return sqrt(mix(a * a, b * b, smoothstep(0.0, 1.0, clamp(k, 0.0, 1.0))));
}
float soft(float far, float wide) { return exp(-far * far / (2.0 * wide * wide)); }

void main() {
  vec2 at = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);

  float down = (page.x + at.y) / page.y;
  vec3 c = stops[0].rgb;
  for (int i = 1; i < 6; i++) c = mix(c, stops[i].rgb, clamp((down - stops[i - 1].a) / max(stops[i].a - stops[i - 1].a, 1e-5), 0.0, 1.0));

  // one long, low wave with no edge, brightest where the light is passing
  vec2 p = at / size * vec2(1.6, 1.0);
  float round = turn * 6.2831853;
  float below = p.y - 0.6 + 0.09 * cos(p.x * 2.0 - round);
  float wave = soft(below, below < 0.0 ? 0.17 : 0.24);
  float light = 0.8 + 0.5 * sin(round + 0.6);
  float open = 0.5 + 0.5 * sin(p.x * 1.9 - round + 0.4);
  vec3 blue = blend(blend(DEEP, SKY, open * 2.0), ICE, open * 2.0 - 1.0);
  c = mix(c, CREAM, warm * (1.0 - 0.75 * wave) * soft(p.x - 1.6 + light, 0.4) * soft(p.y - 0.78, 0.2));
  c = mix(c, blue, glow * wave * (0.5 + 0.5 * soft(p.x - light, 0.45)));

  for (int i = 0; i < 2; i++) c = mix(c, vec3(1), lift * clamp(1.0 - distance(at, rings[i].xy) / max(rings[i].z, 1.0), 0.0, 1.0));

  uvec2 q = uvec2(gl_FragCoord.xy);
  vec3 a = vec3(scatter(uvec3(q, 1u))) / 4294967295.0, b = vec3(scatter(uvec3(q, 2u))) / 4294967295.0;
  color = vec4(c + (a - b) / 255.0, 1);
}`;

const TURN = 28; // seconds for the colours to come round. At 60 nobody noticed it was moving
const PAUSE = 80; // milliseconds between drawings

export function Sky() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const day = el?.parentElement;
    const gl = el?.getContext("webgl2", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
    if (!el || !day || !gl) return;

    let at: Record<string, WebGLUniformLocation | null> = {};
    const start = () => {
      const program = gl.createProgram();
      for (const [kind, source] of [[gl.VERTEX_SHADER, WHERE], [gl.FRAGMENT_SHADER, LIGHT]] as const) {
        const shader = gl.createShader(kind);
        if (!shader) return false;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
      gl.useProgram(program);
      at = Object.fromEntries(["size", "page", "stops", "glow", "warm", "turn", "rings", "lift"].map((name) => [name, gl.getUniformLocation(program, name)]));
      return true;
    };

    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let ready = start();
    let waiting = 0;
    let rest = 0;
    let [wide, tall] = [0, 0];
    let stops = new Float32Array(24);
    let [glow, warm, lift] = [0, 0, 0];

    // the page's colours, read once and again when it goes from light to dark
    const read = () => {
      const css = getComputedStyle(day);
      const found = [...css.getPropertyValue("--light").matchAll(/#([\da-f]{6})\s*([\d.]+%)?/gi)];
      stops = new Float32Array(Array.from({ length: 6 }, (_, i) => {
        const [, hex, place] = found[Math.min(i, found.length - 1)];
        const rgb = parseInt(hex, 16);
        return [(rgb >> 16) / 255, ((rgb >> 8) & 255) / 255, (rgb & 255) / 255, place ? parseFloat(place) / 100 : i / 5];
      }).flat());
      glow = parseFloat(css.getPropertyValue("--glow")) / 100;
      warm = parseFloat(css.getPropertyValue("--warm")) / 100;
      lift = parseFloat(css.getPropertyValue("--lifted"));
    };

    const draw = () => {
      waiting = 0;
      if (!ready || !wide) return;
      if (el.width !== wide || el.height !== tall) [el.width, el.height] = [wide, tall];
      const box = el.getBoundingClientRect();
      const dots = wide / box.width;
      const whole = day.getBoundingClientRect();
      const rings = [...day.querySelectorAll(".round")].slice(0, 2).flatMap((ring) => {
        const its = ring.getBoundingClientRect();
        return [(its.left + its.width / 2 - box.left) * dots, (its.top + its.height / 2 - box.top) * dots, its.width * 0.46 * dots];
      });
      gl.viewport(0, 0, wide, tall);
      gl.uniform2f(at.size, wide, tall);
      gl.uniform2f(at.page, (box.top - whole.top) * dots, whole.height * dots);
      gl.uniform4fv(at.stops, stops);
      gl.uniform1f(at.glow, glow);
      gl.uniform1f(at.warm, warm);
      gl.uniform1f(at.turn, still.matches ? 0 : (performance.now() / 1000 / TURN) % 1);
      gl.uniform3fv(at.rings, [...rings, 0, 0, 0, 0, 0, 0].slice(0, 6));
      gl.uniform1f(at.lift, lift);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      el.classList.add("on");
      window.clearTimeout(rest);
      if (glow && !still.matches) rest = window.setTimeout(ask, PAUSE);
    };
    const ask = () => { waiting ||= requestAnimationFrame(draw); };

    const sizes = new ResizeObserver(([entry]) => {
      const exact = entry.target === el && entry.devicePixelContentBoxSize?.[0];
      if (exact) [wide, tall] = [exact.inlineSize, exact.blockSize];
      else [wide, tall] = [Math.round(el.clientWidth * devicePixelRatio), Math.round(el.clientHeight * devicePixelRatio)];
      ask();
    });
    try {
      sizes.observe(el, { box: "device-pixel-content-box" });
    } catch {
      sizes.observe(el); // Safari
    }
    const length = new ResizeObserver(ask);
    length.observe(day);

    const dark = matchMedia("(prefers-color-scheme: dark)");
    const recolor = () => { read(); ask(); };
    const lost = (event: Event) => { event.preventDefault(); ready = false; el.classList.remove("on"); };
    const back = () => { ready = start(); ask(); };
    read();
    dark.addEventListener("change", recolor);
    window.addEventListener("scroll", ask, { passive: true });
    still.addEventListener("change", ask);
    el.addEventListener("webglcontextlost", lost);
    el.addEventListener("webglcontextrestored", back);
    return () => {
      cancelAnimationFrame(waiting);
      window.clearTimeout(rest);
      sizes.disconnect();
      length.disconnect();
      dark.removeEventListener("change", recolor);
      window.removeEventListener("scroll", ask);
      still.removeEventListener("change", ask);
      el.removeEventListener("webglcontextlost", lost);
      el.removeEventListener("webglcontextrestored", back);
    };
  }, []);

  return <canvas ref={canvas} className="sky" aria-hidden="true" />;
}
