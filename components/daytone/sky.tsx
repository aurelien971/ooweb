"use client";

import { useEffect, useRef } from "react";

// The light behind every page, drawn pixel by pixel. A screen has only about 25 shades between this black and this hint of
// blue, so a plain gradient, or a picture of one at any size, shows them as steps. Here each pixel's colour is worked out
// exactly and rounded up or down by chance, so neighbours average to the true colour and no step is left to see.
// It is one still picture at the screen's own pixels: drawn again only when the page scrolls, resizes or changes colour.
// Its colours are the page's own (--light, --sky, --glow, --lifted in daytone.css). Without WebGL the CSS gradients stay.
const WHERE = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID == 1 ? 3 : -1, gl_VertexID == 2 ? 3 : -1), 0, 1); }`;

const LIGHT = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 size;     // the canvas, in real pixels
uniform vec2 page;     // how far down the page its top is, and how tall the page is
uniform vec4 stops[6]; // the page's own gradient: a colour and where it sits
uniform vec4 sky;      // the hint of colour and its strength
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

void main() {
  vec2 at = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);

  float down = (page.x + at.y) / page.y;
  vec3 c = stops[0].rgb;
  for (int i = 1; i < 6; i++) c = mix(c, stops[i].rgb, clamp((down - stops[i - 1].a) / max(stops[i].a - stops[i - 1].a, 1e-5), 0.0, 1.0));

  // one long, low wave: it comes up softly along its crest and fades out below (the shape of wave.svg, as a formula)
  vec2 p = at / size * vec2(1440.0, 900.0);
  float crest = 503.0 - 45.0 * cos(p.x * 3.14159265 / 1080.0);
  float wave = pow(clamp((945.0 - p.y) / 565.0, 0.0, 1.0), 1.6) / (1.0 + exp((crest - p.y) / 70.0));
  c = mix(c, sky.rgb, wave * sky.a);

  for (int i = 0; i < 2; i++) c = mix(c, vec3(1), lift * clamp(1.0 - distance(at, rings[i].xy) / max(rings[i].z, 1.0), 0.0, 1.0));

  uvec2 q = uvec2(gl_FragCoord.xy);
  vec3 a = vec3(scatter(uvec3(q, 1u))) / 4294967295.0, b = vec3(scatter(uvec3(q, 2u))) / 4294967295.0;
  color = vec4(c + (a - b) / 255.0, 1);
}`;

const numbers = (color: string) => (color.match(/[\d.]+/g) || []).map(Number);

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
      at = Object.fromEntries(["size", "page", "stops", "sky", "rings", "lift"].map((name) => [name, gl.getUniformLocation(program, name)]));
      return true;
    };

    let ready = start();
    let waiting = 0;
    let turning = false; // the colour is on its way to the next one
    let [wide, tall] = [0, 0];
    let stops = new Float32Array(24);
    let [glow, lift] = [0, 0];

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
      lift = parseFloat(css.getPropertyValue("--lifted"));
    };

    const draw = () => {
      waiting = 0;
      if (!ready || !wide) return;
      if (el.width !== wide || el.height !== tall) [el.width, el.height] = [wide, tall];
      const box = el.getBoundingClientRect();
      const dots = wide / box.width;
      const whole = day.getBoundingClientRect();
      const [r, g, b] = numbers(getComputedStyle(el).color);
      const rings = [...day.querySelectorAll(".round")].slice(0, 2).flatMap((ring) => {
        const its = ring.getBoundingClientRect();
        return [(its.left + its.width / 2 - box.left) * dots, (its.top + its.height / 2 - box.top) * dots, its.width * 0.46 * dots];
      });
      gl.viewport(0, 0, wide, tall);
      gl.uniform2f(at.size, wide, tall);
      gl.uniform2f(at.page, (box.top - whole.top) * dots, whole.height * dots);
      gl.uniform4fv(at.stops, stops);
      gl.uniform4f(at.sky, r / 255, g / 255, b / 255, glow);
      gl.uniform3fv(at.rings, [...rings, 0, 0, 0, 0, 0, 0].slice(0, 6));
      gl.uniform1f(at.lift, lift);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      el.classList.add("on");
      if (turning) ask();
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
    const turn = () => { turning = true; ask(); };
    const settle = () => { turning = false; ask(); };
    const lost = (event: Event) => { event.preventDefault(); ready = false; el.classList.remove("on"); };
    const back = () => { ready = start(); ask(); };
    read();
    dark.addEventListener("change", recolor);
    window.addEventListener("scroll", ask, { passive: true });
    el.addEventListener("transitionrun", turn);
    el.addEventListener("transitionend", settle);
    el.addEventListener("webglcontextlost", lost);
    el.addEventListener("webglcontextrestored", back);
    return () => {
      cancelAnimationFrame(waiting);
      sizes.disconnect();
      length.disconnect();
      dark.removeEventListener("change", recolor);
      window.removeEventListener("scroll", ask);
      el.removeEventListener("transitionrun", turn);
      el.removeEventListener("transitionend", settle);
      el.removeEventListener("webglcontextlost", lost);
      el.removeEventListener("webglcontextrestored", back);
    };
  }, []);

  return <canvas ref={canvas} className="sky" aria-hidden="true" />;
}
