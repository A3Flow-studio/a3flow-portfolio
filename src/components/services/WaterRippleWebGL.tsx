import { type Ref, useEffect, useImperativeHandle, useRef, useState } from "react";

export interface WaterBayBound {
  clipLeft: number;
  clipRight: number;
  center: number;
}

export interface WaterRippleWebGLHandle {
  disturb: (
    normX: number,
    normY: number,
    strength?: number,
    radius?: number
  ) => void;
  resetPointer: () => void;
}

interface WaterRippleWebGLProps {
  bays: readonly WaterBayBound[];
  activeIndex: number;
  hoveredIndex?: number | null;
  litEnabled?: boolean;
  enabled: boolean;
  active?: boolean;
  onReadyChange?: (ready: boolean) => void;
  darkSrc: string;
  litSrc: string;
  className?: string;
  ref?: Ref<WaterRippleWebGLHandle>;
}

const SIM_W = 192;
const SIM_H = 54;
const SIM_SIZE = SIM_W * SIM_H;
const DAMPING = 0.976;
const WAVE_C2 = 0.21;
const BAY_COUNT = 7;

const VERT_SRC = `
attribute vec2 a_pos;
attribute vec2 a_uv;
varying vec2 v_uv;
void main() {
  v_uv = a_uv;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
varying vec2 v_uv;
uniform sampler2D u_waterDark;
uniform sampler2D u_waterLit;
uniform sampler2D u_simTex;
uniform float u_bayWeights[7];
uniform vec2 u_bayBounds[7];
uniform float u_darkTone;

void main() {
  vec4 sim = texture2D(u_simTex, v_uv);
  float nx = (sim.r - 0.5) * 2.0;
  float ny = (sim.g - 0.5) * 2.0;
  float h = (sim.b - 0.5) * 2.0;

  float depthScale = mix(0.55, 1.0, v_uv.y);
  vec2 disp = vec2(nx * 0.022, ny * 0.052) * depthScale;
  vec2 rUV = clamp(v_uv + disp, vec2(0.002), vec2(0.998));

  vec3 darkTex = texture2D(u_waterDark, rUV).rgb;
  vec3 litTex = texture2D(u_waterLit, rUV).rgb;

  float litMix = 0.0;
  for (int i = 0; i < 7; i++) {
    vec2 b = u_bayBounds[i];
    float mL = smoothstep(b.x - 0.008, b.x + 0.008, rUV.x);
    float mR = 1.0 - smoothstep(b.y - 0.008, b.y + 0.008, rUV.x);
    litMix += mL * mR * u_bayWeights[i];
  }
  litMix = clamp(litMix, 0.0, 1.0);

  vec3 baseCol = mix(darkTex * u_darkTone, litTex, litMix);

  vec3 N = normalize(vec3(nx * 2.6, ny * 2.6, 1.0));
  vec3 L = normalize(vec3(0.06, -0.52, 0.85));
  float slopeMag = length(vec2(nx, ny));
  float spec = pow(max(dot(N, L), 0.0), 22.0) * min(1.0, slopeMag * 3.8);

  vec3 coolSpec = vec3(0.84, 0.90, 0.88);
  vec3 warmSpec = vec3(1.0, 0.84, 0.52);
  vec3 specColor = mix(coolSpec, warmSpec, litMix);

  baseCol *= (1.0 + h * 0.14);
  gl_FragColor = vec4(baseCol + specColor * spec * 0.36, 1.0);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function getThemeDarkTone(): number {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? 0.72
    : 1.0;
}

export function WaterRippleWebGL({
  bays,
  activeIndex,
  hoveredIndex = null,
  litEnabled = true,
  enabled,
  active = true,
  onReadyChange,
  darkSrc,
  litSrc,
  className,
  ref,
}: WaterRippleWebGLProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [contextEpoch, setContextEpoch] = useState(0);
  const onReadyChangeRef = useRef(onReadyChange);
  onReadyChangeRef.current = onReadyChange;

  const currRef = useRef<Float32Array>(new Float32Array(SIM_SIZE));
  const prevRef = useRef<Float32Array>(new Float32Array(SIM_SIZE));
  const nextRef = useRef<Float32Array>(new Float32Array(SIM_SIZE));
  const simPixelsRef = useRef<Uint8Array>(new Uint8Array(SIM_SIZE * 4));
  const bayWeightsRef = useRef<Float32Array>(new Float32Array(BAY_COUNT));
  const bayBoundsFlatRef = useRef<Float32Array>(new Float32Array(BAY_COUNT * 2));

  const activeIndexRef = useRef(activeIndex);
  const hoveredIndexRef = useRef(hoveredIndex);
  const litEnabledRef = useRef(litEnabled);
  const enabledRef = useRef(enabled);
  const activeRef = useRef(active);
  const darkToneRef = useRef(1.0);
  const rafIdRef = useRef(0);
  const lastFrameTimeRef = useRef(0);
  const pointerLastRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const wakeRef = useRef<(() => void) | null>(null);
  const initializedWeightsRef = useRef(false);

  activeIndexRef.current = activeIndex;
  hoveredIndexRef.current = hoveredIndex;
  litEnabledRef.current = litEnabled;
  enabledRef.current = enabled;
  activeRef.current = active;

  if (!initializedWeightsRef.current) {
    initializedWeightsRef.current = true;
    const w = bayWeightsRef.current;
    for (let i = 0; i < BAY_COUNT; i += 1) {
      w[i] = litEnabled && i === activeIndex ? 1 : 0;
    }
  }

  for (let i = 0; i < BAY_COUNT; i += 1) {
    const bay = bays[i];
    if (bay) {
      bayBoundsFlatRef.current[i * 2] = bay.clipLeft / 100;
      bayBoundsFlatRef.current[i * 2 + 1] = bay.clipRight / 100;
    }
  }

  useEffect(() => {
    onReadyChangeRef.current?.(ready);
  }, [ready]);

  useEffect(() => {
    return () => {
      onReadyChangeRef.current?.(false);
    };
  }, []);

  useEffect(() => {
    if (!active) {
      if (rafIdRef.current !== 0) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      lastFrameTimeRef.current = 0;
      return;
    }
    wakeRef.current?.();
  }, [active]);

  useEffect(() => {
    if (active) {
      wakeRef.current?.();
    }
  }, [activeIndex, hoveredIndex, litEnabled, active]);

  useEffect(() => {
    if (!enabled) {
      setReady(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });
    if (!gl || gl.isContextLost()) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }
    gl.useProgram(program);

    const quadData = new Float32Array([
      -1, 1, 0, 0,
      1, 1, 1, 0,
      -1, -1, 0, 1,
      1, -1, 1, 1,
    ]);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, quadData, gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, "a_pos");
    const aUv = gl.getAttribLocation(program, "a_uv");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(aUv);
    gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 16, 8);

    const uWaterDark = gl.getUniformLocation(program, "u_waterDark");
    const uWaterLit = gl.getUniformLocation(program, "u_waterLit");
    const uSimTex = gl.getUniformLocation(program, "u_simTex");
    const uBayWeights = gl.getUniformLocation(program, "u_bayWeights[0]");
    const uBayBounds = gl.getUniformLocation(program, "u_bayBounds[0]");
    const uDarkTone = gl.getUniformLocation(program, "u_darkTone");

    gl.uniform1i(uWaterDark, 0);
    gl.uniform1i(uWaterLit, 1);
    gl.uniform1i(uSimTex, 2);

    const createLinearTex = (unit: number): WebGLTexture | null => {
      const tex = gl.createTexture();
      if (!tex) return null;
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      return tex;
    };

    const texDark = createLinearTex(0);
    const texLit = createLinearTex(1);
    const texSim = createLinearTex(2);
    if (!texDark || !texLit || !texSim) return;

    const simPixels = simPixelsRef.current;
    for (let i = 0; i < SIM_SIZE; i += 1) {
      const p = i * 4;
      simPixels[p] = 128;
      simPixels[p + 1] = 128;
      simPixels[p + 2] = 128;
      simPixels[p + 3] = 255;
    }
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, texSim);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      SIM_W,
      SIM_H,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      simPixels
    );

    darkToneRef.current = getThemeDarkTone();

    let disposed = false;
    let contextLost = false;
    let texturesUploaded = false;

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      texturesUploaded = false;
      if (rafIdRef.current !== 0) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      lastFrameTimeRef.current = 0;
      setReady(false);
    };

    const handleContextRestored = () => {
      if (!disposed) {
        setContextEpoch((prev) => prev + 1);
      }
    };

    canvas.addEventListener("webglcontextlost", handleContextLost, false);
    canvas.addEventListener("webglcontextrestored", handleContextRestored, false);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.round(rect.width * dpr);
      const ch = Math.round(rect.height * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const renderTick = (now: number) => {
      if (disposed || contextLost || !texturesUploaded || !activeRef.current) {
        rafIdRef.current = 0;
        return;
      }

      const dt =
        lastFrameTimeRef.current > 0
          ? Math.min(0.05, Math.max(0.008, (now - lastFrameTimeRef.current) / 1000))
          : 1 / 60;
      lastFrameTimeRef.current = now;

      const curr = currRef.current;
      const prev = prevRef.current;
      const next = nextRef.current;
      let maxEnergy = 0;

      for (let y = 1; y < SIM_H - 1; y += 1) {
        const row = y * SIM_W;
        for (let x = 1; x < SIM_W - 1; x += 1) {
          const idx = row + x;
          const lap =
            curr[idx - 1] +
            curr[idx + 1] +
            curr[idx - SIM_W] +
            curr[idx + SIM_W] -
            curr[idx] * 4.0;
          const val = (2.0 * curr[idx] - prev[idx] + lap * WAVE_C2) * DAMPING;
          next[idx] = val;
          const av = val < 0 ? -val : val;
          if (av > maxEnergy) maxEnergy = av;
        }
      }

      for (let x = 1; x < SIM_W - 1; x += 1) {
        next[x] = next[SIM_W + x] * 0.65;
        const bot = (SIM_H - 1) * SIM_W + x;
        next[bot] = next[bot - SIM_W] * 0.72;
      }
      for (let y = 0; y < SIM_H; y += 1) {
        const row = y * SIM_W;
        next[row] = next[row + 1] * 0.6;
        next[row + SIM_W - 1] = next[row + SIM_W - 2] * 0.6;
      }

      prevRef.current = curr;
      currRef.current = next;
      nextRef.current = prev;

      const field = currRef.current;
      const pixels = simPixelsRef.current;
      for (let y = 0; y < SIM_H; y += 1) {
        const row = y * SIM_W;
        const yUp = y > 0 ? y - 1 : 0;
        const yDn = y < SIM_H - 1 ? y + 1 : SIM_H - 1;
        for (let x = 0; x < SIM_W; x += 1) {
          const xL = x > 0 ? x - 1 : 0;
          const xR = x < SIM_W - 1 ? x + 1 : SIM_W - 1;
          const dx = field[row + xR] - field[row + xL];
          const dy = field[yDn * SIM_W + x] - field[yUp * SIM_W + x];
          const h = field[row + x];

          const p = (row + x) * 4;
          const rv = 128 + dx * 125;
          const gv = 128 + dy * 125;
          const bv = 128 + h * 115;
          pixels[p] = rv < 0 ? 0 : rv > 255 ? 255 : rv;
          pixels[p + 1] = gv < 0 ? 0 : gv > 255 ? 255 : gv;
          pixels[p + 2] = bv < 0 ? 0 : bv > 255 ? 255 : bv;
        }
      }

      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, texSim);
      gl.texSubImage2D(
        gl.TEXTURE_2D,
        0,
        0,
        0,
        SIM_W,
        SIM_H,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        pixels
      );

      const weights = bayWeightsRef.current;
      const targetIdx = activeIndexRef.current;
      const hoveredIdx = hoveredIndexRef.current;
      const isLit = litEnabledRef.current;
      const alpha = 1 - Math.exp(-dt * 4.8);
      let bayDelta = 0;
      for (let i = 0; i < BAY_COUNT; i += 1) {
        const target = !isLit
          ? 0
          : i === targetIdx
            ? 1
            : i === hoveredIdx
              ? 0.26
              : 0;
        const diff = target - weights[i];
        if (Math.abs(diff) < 0.001) {
          weights[i] = target;
        } else {
          weights[i] += diff * alpha;
          const ad = diff < 0 ? -diff : diff;
          if (ad > bayDelta) bayDelta = ad;
        }
      }

      gl.uniform1fv(uBayWeights, weights);
      gl.uniform2fv(uBayBounds, bayBoundsFlatRef.current);
      gl.uniform1f(uDarkTone, darkToneRef.current);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (maxEnergy > 0.00035 || bayDelta > 0.001) {
        rafIdRef.current = requestAnimationFrame(renderTick);
      } else {
        for (let i = 0; i < SIM_SIZE; i += 1) {
          currRef.current[i] = 0;
          prevRef.current[i] = 0;
        }
        rafIdRef.current = 0;
        lastFrameTimeRef.current = 0;
      }
    };

    const wake = () => {
      if (disposed || contextLost || !texturesUploaded || !activeRef.current) {
        return;
      }
      if (rafIdRef.current === 0) {
        lastFrameTimeRef.current = 0;
        rafIdRef.current = requestAnimationFrame(renderTick);
      }
    };

    wakeRef.current = wake;

    const ro = new ResizeObserver(() => {
      resize();
      wake();
    });
    ro.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      darkToneRef.current = getThemeDarkTone();
      wake();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    Promise.all([loadImage(darkSrc), loadImage(litSrc)])
      .then(([darkImg, litImg]) => {
        if (disposed || contextLost || gl.isContextLost()) return;

        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texDark);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGB,
          gl.RGB,
          gl.UNSIGNED_BYTE,
          darkImg
        );

        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, texLit);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGB,
          gl.RGB,
          gl.UNSIGNED_BYTE,
          litImg
        );

        texturesUploaded = true;
        resize();
        gl.uniform1fv(uBayWeights, bayWeightsRef.current);
        gl.uniform2fv(uBayBounds, bayBoundsFlatRef.current);
        gl.uniform1f(uDarkTone, darkToneRef.current);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        setReady(true);
        wake();
      })
      .catch(() => {
        if (!disposed) setReady(false);
      });

    return () => {
      disposed = true;
      wakeRef.current = null;
      canvas.removeEventListener("webglcontextlost", handleContextLost, false);
      canvas.removeEventListener(
        "webglcontextrestored",
        handleContextRestored,
        false
      );
      if (rafIdRef.current !== 0) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      ro.disconnect();
      themeObserver.disconnect();
      if (!contextLost && !gl.isContextLost()) {
        gl.deleteTexture(texDark);
        gl.deleteTexture(texLit);
        gl.deleteTexture(texSim);
        gl.deleteBuffer(buf);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      }
      setReady(false);
    };
  }, [enabled, darkSrc, litSrc, contextEpoch]);

  useImperativeHandle(
    ref,
    () => ({
      disturb(normX: number, normY: number, strength = 0.28, radius = 2.4) {
        if (!enabledRef.current || !activeRef.current) return;
        const cx = Math.max(2, Math.min(SIM_W - 3, normX * (SIM_W - 1)));
        const cy = Math.max(2, Math.min(SIM_H - 3, normY * (SIM_H - 1)));
        const curr = currRef.current;

        const deposit = (px: number, py: number, s: number) => {
          const rCeil = Math.ceil(radius);
          const x0 = Math.max(1, Math.floor(px - rCeil));
          const x1 = Math.min(SIM_W - 2, Math.ceil(px + rCeil));
          const y0 = Math.max(1, Math.floor(py - rCeil));
          const y1 = Math.min(SIM_H - 2, Math.ceil(py + rCeil));
          const invR2 = 1 / (radius * radius);

          for (let y = y0; y <= y1; y += 1) {
            const dy = y - py;
            const row = y * SIM_W;
            for (let x = x0; x <= x1; x += 1) {
              const dx = x - px;
              const d2 = (dx * dx + dy * dy) * invR2;
              if (d2 >= 1) continue;
              const falloff = (1 - d2) * (1 - d2);
              const nextVal = curr[row + x] + s * falloff;
              curr[row + x] =
                nextVal > 1.4 ? 1.4 : nextVal < -1.4 ? -1.4 : nextVal;
            }
          }
        };

        const last = pointerLastRef.current;
        if (strength < 0.5 && last.active) {
          const segDx = cx - last.x;
          const segDy = cy - last.y;
          const segLen = Math.hypot(segDx, segDy);
          const steps = Math.max(1, Math.min(10, Math.ceil(segLen / 1.4)));
          const perStep = strength / Math.sqrt(steps);
          for (let s = 1; s <= steps; s += 1) {
            const t = s / steps;
            deposit(last.x + segDx * t, last.y + segDy * t, perStep);
          }
        } else {
          deposit(cx, cy, strength);
        }

        if (strength < 0.5) {
          last.x = cx;
          last.y = cy;
          last.active = true;
        }
        wakeRef.current?.();
      },
      resetPointer() {
        pointerLastRef.current.active = false;
      },
    }),
    []
  );

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`${className ?? ""} transition-opacity duration-300 ${
        ready ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
