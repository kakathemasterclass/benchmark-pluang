"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import styles from "./agentic-hero.module.css";

const VERTEX_SHADER = "attribute vec2 corner; void main() { gl_Position = vec4(corner, 0.0, 1.0); }";

/** Two soft bands of brand blue rolling slowly down the hero, faded at the top and bottom edges. */
const FRAGMENT_SHADER = `
precision highp float;
uniform vec2 size;
uniform float time;

float band(float along, float across, float seed) {
  float bend = 0.9 * sin(across * 1.6 + time * 0.4 + seed * 2.1) + 0.6 * cos(across * 0.7 - time * 0.25);
  float wave = 0.5 + 0.5 * cos(along * 6.2832 + bend + time * 0.3 + seed * 1.7);
  return pow(wave, 5.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / size;
  vec2 point = (uv - 0.5) * vec2(size.x / size.y, 1.0);
  float tilt = radians(100.0);
  float along = dot(point, vec2(cos(tilt), sin(tilt)));
  float across = dot(point, vec2(-sin(tilt), cos(tilt)));
  float light = 0.5 * (band(along, across, 0.0) + band(along, across, 1.0));
  float grain = fract(sin(dot(uv + time * 0.5, vec2(41.3, 289.1))) * 43758.5453) - 0.5;
  float edges = (1.0 - smoothstep(0.38, 1.0, uv.y)) * smoothstep(0.0, 0.29, uv.y);
  gl_FragColor = vec4(vec3(0.2745, 0.2353, 1.0) * (light + grain * 0.06) * 0.8 * edges, 1.0);
}`;

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX_SHADER], [gl.FRAGMENT_SHADER, FRAGMENT_SHADER]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Without WebGL or with reduced motion the hero keeps its plain black background. */
export function WaveCanvas() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = element.getContext("webgl");
    const program = gl && createProgram(gl);
    if (!gl || !program) return;

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, "corner");
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    const size = gl.getUniformLocation(program, "size");
    const time = gl.getUniformLocation(program, "time");

    const resize = new ResizeObserver(() => {
      const scale = Math.min(window.devicePixelRatio, window.innerWidth <= 600 ? 1.5 : 2);
      element.width = Math.max(1, Math.floor(element.clientWidth * scale));
      element.height = Math.max(1, Math.floor(element.clientHeight * scale));
      gl.viewport(0, 0, element.width, element.height);
      gl.uniform2f(size, element.width, element.height);
    });
    resize.observe(element);

    let frame = 0;
    const draw = (now: number) => {
      gl.uniform1f(time, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      setReady(true);
      frame = window.requestAnimationFrame(draw);
    };
    const visible = new IntersectionObserver(([entry]) => {
      window.cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = window.requestAnimationFrame(draw);
    });
    visible.observe(element);

    return () => {
      window.cancelAnimationFrame(frame);
      visible.disconnect();
      resize.disconnect();
    };
  }, []);

  return <canvas ref={canvas} className={cn(styles.glCanvas, ready && styles.glCanvasReady)} aria-hidden />;
}
