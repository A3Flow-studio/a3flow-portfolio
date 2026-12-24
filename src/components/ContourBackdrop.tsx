import { useEffect, useRef, useState } from "react";
import type { StrataTheme } from "../data/strataContent";
import { clamp, damp, useReducedMotion } from "../lib/motion";

const CYCLE_SECONDS = 40;
const SECTION_IDS = ["top", "about", "work", "pricing", "contact"] as const;
const SECTION_STRENGTH = [1, 0.8, 0.8, 0.72, 0.9] as const;

interface ThemePreset {
  color: [number, number, number];
  strength: number;
}

const THEME_PRESETS: Record<StrataTheme, ThemePreset> = {
  dark: { color: [0.945, 0.941, 0.925], strength: 0.17 },
  light: { color: [0.07, 0.07, 0.063], strength: 0.13 },
};

const VERTEX_SHADER = `#version 300 es
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTheta;
uniform vec2 uFocus;
uniform float uFocusRadius;
uniform vec2 uPointer;
uniform float uPresence;
uniform float uEnergy;
uniform vec3 uPulse;
uniform vec4 uWeightsA;
uniform float uWeightE;
uniform float uHeroScroll;
uniform float uWorkScroll;
uniform vec3 uInk;
uniform float uStrength;
out vec4 outColor;

const float TAU = 6.2831853;

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float aspect = uRes.x / uRes.y;

  vec2 q = p + 0.075 * vec2(
    sin(p.y * 3.1 + uTheta) + 0.6 * sin(p.y * 1.7 + p.x * 2.3 - 2.0 * uTheta),
    cos(p.x * 2.7 - uTheta) + 0.6 * cos(p.x * 1.3 - p.y * 2.1 + 2.0 * uTheta)
  );

  vec2 toPointer = p - uPointer;
  float pointerDist = length(toPointer);
  q -= toPointer * uPresence * (0.32 + 0.3 * uEnergy) * exp(-pointerDist * pointerDist * 11.0);

  float pulseGlow = 0.0;
  if (uPulse.z >= 0.0) {
    vec2 toPulse = p - uPulse.xy;
    float pulseDist = length(toPulse);
    float front = (pulseDist - uPulse.z * 0.85) * 8.0;
    float wave = exp(-uPulse.z * 1.5) * exp(-front * front);
    q += toPulse / max(pulseDist, 0.001) * wave * 0.07;
    pulseGlow = wave;
  }

  float field = 0.0;
  if (uWeightsA.x > 0.001) {
    vec2 v = q - uFocus;
    float r = length(v);
    float angle = atan(v.y, v.x);
    field += uWeightsA.x * (
      r * (11.0 - 4.0 * uHeroScroll)
      + 0.9 * smoothstep(0.0, uFocusRadius, r) * sin(angle * 3.0 + r * 5.0 - uTheta)
      - uTheta * 5.0 / TAU
    );
  }
  if (uWeightsA.y > 0.001) {
    field += uWeightsA.y * (
      q.y * 15.0
      + 1.3 * sin(q.x * 2.2 + uTheta)
      + 0.5 * sin(q.x * 5.1 + q.y * 3.0 - 2.0 * uTheta)
    );
  }
  if (uWeightsA.z > 0.001) {
    field += uWeightsA.z * (
      atan(q.x * 1.7) * 13.0
      + uWorkScroll * 10.0
      + 0.35 * sin(q.y * 2.6 + uTheta)
    );
  }
  if (uWeightsA.w > 0.001) {
    field += uWeightsA.w * (
      (q.x + q.y) * 9.0
      + 0.7 * sin((q.x - q.y) * 3.0 + uTheta)
    );
  }
  if (uWeightE > 0.001) {
    float r = length(q - vec2(aspect * 0.26, -0.04));
    field += uWeightE * (
      r * 13.0
      + 0.5 * sin(q.x * 3.0 - uTheta)
      + uTheta * 5.0 / TAU
    );
  }

  float width = max(fwidth(field), 0.0001);
  float minor = 1.0 - smoothstep(0.0, 1.25, abs(fract(field - 0.5) - 0.5) / width);
  float major = 1.0 - smoothstep(0.0, 1.5, abs(fract(field / 5.0 - 0.5) - 0.5) * 5.0 / width);
  float density = 1.0 - smoothstep(0.22, 0.6, width);

  float glow = uPresence * (0.5 + 0.5 * uEnergy) * exp(-pointerDist * pointerDist * 8.0);
  float copyVeil = mix(1.0, 0.5 + 0.5 * smoothstep(-0.55, 0.1, p.x / max(aspect, 1.0) * 1.6), uWeightsA.x);
  float towerClear = smoothstep(uFocusRadius * 0.55, uFocusRadius * 1.15, length(p - uFocus));
  float towerVeil = mix(1.0, towerClear, uWeightsA.x);
  float alpha = (minor * 0.55 + major * 0.45) * density * towerVeil * (uStrength * copyVeil + glow * 0.42 + pulseGlow * 0.5);
  outColor = vec4(uInk * alpha, alpha);
}`;

const UNIFORM_NAMES = [
  "uRes",
  "uTheta",
  "uFocus",
  "uFocusRadius",
  "uPointer",
  "uPresence",
  "uEnergy",
  "uPulse",
  "uWeightsA",
  "uWeightE",
  "uHeroScroll",
  "uWorkScroll",
  "uInk",
  "uStrength",
] as const;

type UniformName = (typeof UNIFORM_NAMES)[number];

interface ContourBackdropProps {
  theme: StrataTheme;
}

export function ContourBackdrop({ theme }: ContourBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const presetRef = useRef<ThemePreset>(THEME_PRESETS[theme]);
  const redrawRef = useRef<() => void>(() => {});
  const reducedMotion = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    presetRef.current = THEME_PRESETS[theme];
    redrawRef.current();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
      powerPreference: "low-power",
    });
    if (!gl) return;

    let rafId = 0;
    let staticRafId = 0;
    let program: WebGLProgram | null = null;
    let vao: WebGLVertexArrayObject | null = null;
    let uniforms: Partial<Record<UniformName, WebGLUniformLocation | null>> = {};
    let dprScale = 1;
    let sampleFrames = 0;
    let sampleElapsed = 0;
    let lastNow = performance.now();
    let elapsed = 0;

    const pointer = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      presence: 0,
      targetPresence: 0,
      energy: 0,
    };

    const pulse = { x: 0, y: 0, age: -1 };
    const weights = [1, 0, 0, 0, 0];
    let heroScroll = 0;
    let workScroll = 0;
    let sectionStrength = 1;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const initPipeline = () => {
      const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      program = gl.createProgram();
      if (!vs || !fs || !program) return false;

      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;

      gl.useProgram(program);
      vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      uniforms = {};
      for (const name of UNIFORM_NAMES) {
        uniforms[name] = gl.getUniformLocation(program, name);
      }
      return true;
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5) * dprScale;
      const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const toShaderCoords = (clientX: number, clientY: number) => {
      const h = canvas.clientHeight || 1;
      return {
        x: (clientX - canvas.clientWidth / 2) / h,
        y: (h / 2 - clientY) / h,
      };
    };

    const draw = (dt: number) => {
      if (!program) return;
      resize();

      const vh = window.innerHeight;
      const mid = vh / 2;
      const rawWeights = SECTION_IDS.map((id) => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect
          ? clamp(Math.min(mid - rect.top, rect.bottom - mid) / (vh * 0.4) + 0.5)
          : 0;
      });
      const total = rawWeights.reduce((sum, w) => sum + w, 0);
      if (total === 0) rawWeights[rawWeights.length - 1] = 1;
      const denom = total || 1;

      let blendedStrength = 0;
      rawWeights.forEach((w, idx) => {
        const target = w / denom;
        weights[idx] = reducedMotion ? target : damp(weights[idx], target, 6, dt);
        blendedStrength += weights[idx] * SECTION_STRENGTH[idx];
      });
      sectionStrength = blendedStrength;

      const heroRect = document.getElementById("top")?.getBoundingClientRect();
      if (heroRect) {
        heroScroll = clamp(-heroRect.top / Math.max(heroRect.height, 1));
      }

      const workRect = document.getElementById("work")?.getBoundingClientRect();
      if (workRect) {
        const targetWork = clamp(
          -workRect.top / Math.max(workRect.height - vh, 1),
        );
        workScroll = reducedMotion ? targetWork : damp(workScroll, targetWork, 6, dt);
      }

      const focusEl = canvas.parentElement?.querySelector("[data-strata-focus]");
      const focusRect = focusEl?.getBoundingClientRect();
      const focusPos = focusRect
        ? toShaderCoords(
            focusRect.left + focusRect.width / 2,
            focusRect.top + focusRect.height / 2,
          )
        : { x: 0, y: 0 };
      const focusRadius = focusRect
        ? ((focusRect.width / 2) / (canvas.clientHeight || 1)) * 0.8
        : 0.3;

      pointer.x = damp(pointer.x, pointer.targetX, 7, dt);
      pointer.y = damp(pointer.y, pointer.targetY, 7, dt);
      pointer.presence = damp(pointer.presence, pointer.targetPresence, 4, dt);
      pointer.energy = damp(pointer.energy, 0, 2.2, dt);

      if (pulse.age >= 0) {
        pulse.age += dt;
        if (pulse.age > 3.2) pulse.age = -1;
      }
      elapsed += dt;

      const preset = presetRef.current;
      gl.uniform2f(uniforms.uRes ?? null, canvas.width, canvas.height);
      gl.uniform1f(
        uniforms.uTheta ?? null,
        ((elapsed % CYCLE_SECONDS) / CYCLE_SECONDS) * Math.PI * 2,
      );
      gl.uniform2f(uniforms.uFocus ?? null, focusPos.x, focusPos.y);
      gl.uniform1f(uniforms.uFocusRadius ?? null, focusRadius);
      gl.uniform2f(uniforms.uPointer ?? null, pointer.x, pointer.y);
      gl.uniform1f(uniforms.uPresence ?? null, pointer.presence);
      gl.uniform1f(uniforms.uEnergy ?? null, pointer.energy);
      gl.uniform3f(uniforms.uPulse ?? null, pulse.x, pulse.y, pulse.age);
      gl.uniform4f(
        uniforms.uWeightsA ?? null,
        weights[0],
        weights[1],
        weights[2],
        weights[3],
      );
      gl.uniform1f(uniforms.uWeightE ?? null, weights[4]);
      gl.uniform1f(uniforms.uHeroScroll ?? null, heroScroll);
      gl.uniform1f(uniforms.uWorkScroll ?? null, workScroll);
      gl.uniform3f(
        uniforms.uInk ?? null,
        preset.color[0],
        preset.color[1],
        preset.color[2],
      );
      gl.uniform1f(uniforms.uStrength ?? null, preset.strength * sectionStrength);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      const dt = (now - lastNow) / 1000;
      lastNow = now;
      if (dt < 0.25) {
        sampleFrames += 1;
        sampleElapsed += dt;
        if (sampleFrames >= 90) {
          if (sampleElapsed / sampleFrames > 1 / 40 && dprScale > 0.55) {
            dprScale *= 0.8;
          }
          sampleFrames = 0;
          sampleElapsed = 0;
        }
      }
      draw(Math.min(dt, 0.05));
      rafId = requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const pos = toShaderCoords(event.clientX, event.clientY);
      const dist = Math.hypot(pos.x - pointer.targetX, pos.y - pointer.targetY);
      pointer.targetX = pos.x;
      pointer.targetY = pos.y;
      if (pointer.targetPresence === 0) {
        pointer.x = pos.x;
        pointer.y = pos.y;
      }
      pointer.targetPresence = 1;
      pointer.energy = Math.min(1, pointer.energy + dist * 3);
    };

    const handlePointerDown = (event: PointerEvent) => {
      handlePointerMove(event);
      const pos = toShaderCoords(event.clientX, event.clientY);
      pulse.x = pos.x;
      pulse.y = pos.y;
      pulse.age = 0;
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        pointer.targetPresence = 0;
      }
    };

    const handlePointerLeave = () => {
      pointer.targetPresence = 0;
    };

    const scheduleStaticDraw = () => {
      cancelAnimationFrame(staticRafId);
      staticRafId = requestAnimationFrame(() => draw(0));
    };

    const start = () => {
      if (reducedMotion) {
        elapsed = CYCLE_SECONDS * 0.2;
        draw(0);
        return;
      }
      lastNow = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      cancelAnimationFrame(rafId);
      program = null;
    };

    const handleContextRestored = () => {
      if (initPipeline()) start();
    };

    if (!initPipeline()) return;
    resize();
    start();
    setReady(true);

    redrawRef.current = () => {
      if (reducedMotion) scheduleStaticDraw();
    };

    const resizeObserver = new ResizeObserver(() =>
      reducedMotion ? scheduleStaticDraw() : resize(),
    );
    resizeObserver.observe(canvas);
    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    if (reducedMotion) {
      window.addEventListener("scroll", scheduleStaticDraw, { passive: true });
    } else {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerdown", handlePointerDown, { passive: true });
      window.addEventListener("pointerup", handlePointerUp, { passive: true });
      window.addEventListener("pointercancel", handlePointerUp, { passive: true });
      document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    }

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(staticRafId);
      resizeObserver.disconnect();
      redrawRef.current = () => {};
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      window.removeEventListener("scroll", scheduleStaticDraw);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave,
      );
      if (program) gl.deleteProgram(program);
      if (vao) gl.deleteVertexArray(vao);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-ready={ready}
      className="pointer-events-none fixed inset-x-0 top-0 z-0 block h-[100lvh] w-full transition-opacity duration-[1600ms] data-[ready=false]:opacity-0"
    />
  );
}
