'use client';

import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

// ============================================================================
// Particle field that samples points from a text canvas, then morphs
// ============================================================================

function sampleTextPoints(
  text: string,
  density: number = 4,
  fontSize: number = 200
): Float32Array {
  if (typeof window === 'undefined') return new Float32Array(0);

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  const padding = 60;

  ctx.font = `900 ${fontSize}px Geist, system-ui, sans-serif`;
  const metrics = ctx.measureText(text);
  const w = Math.ceil(metrics.width) + padding * 2;
  const h = fontSize * 1.4 + padding * 2;

  canvas.width = w;
  canvas.height = h;

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#fff';
  ctx.font = `900 ${fontSize}px Geist, system-ui, sans-serif`;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, padding, h / 2);

  const data = ctx.getImageData(0, 0, w, h).data;
  const pts: number[] = [];
  for (let y = 0; y < h; y += density) {
    for (let x = 0; x < w; x += density) {
      const i = (y * w + x) * 4;
      if (data[i] > 128) {
        // Center and scale to world units
        pts.push((x - w / 2) / 80, -(y - h / 2) / 80, (Math.random() - 0.5) * 0.2);
      }
    }
  }
  return new Float32Array(pts);
}

function generateSpherePoints(count: number, radius: number = 4): Float32Array {
  const pts = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    // Fibonacci sphere distribution — more even than random
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = radius * (0.7 + Math.random() * 0.3);
    pts[i * 3] = r * Math.cos(theta) * Math.sin(phi);
    pts[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
    pts[i * 3 + 2] = r * Math.cos(phi);
  }
  return pts;
}

// Vertex shader — handles morphing between two position arrays + mouse parallax
const vertexShader = /* glsl */ `
  attribute vec3 targetPosition;
  uniform float uMorph;        // 0 = text, 1 = sphere
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uSize;

  varying float vDistance;

  // Simple noise for organic drift
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  void main() {
    // Smooth easing curve for the morph
    float t = smoothstep(0.0, 1.0, uMorph);

    vec3 startPos = position;
    vec3 endPos = targetPosition;

    // Mid-point chaos — particles fly outward slightly during transition
    float chaos = sin(t * 3.14159) * 0.5;
    vec3 chaosOffset = vec3(
      hash(position) - 0.5,
      hash(position + vec3(1.0)) - 0.5,
      hash(position + vec3(2.0)) - 0.5
    ) * chaos;

    vec3 pos = mix(startPos, endPos, t) + chaosOffset;

    // Idle drift — gentle organic motion
    float drift = sin(uTime * 0.5 + position.x * 2.0) * 0.02;
    pos.y += drift;
    pos.x += cos(uTime * 0.3 + position.y * 2.0) * 0.02;

    // Mouse parallax — particles drift toward cursor
    vec2 mouseInfluence = uMouse * 0.3;
    pos.x += mouseInfluence.x * (1.0 - t * 0.5);
    pos.y += mouseInfluence.y * (1.0 - t * 0.5);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Size with perspective
    gl_PointSize = uSize * (300.0 / -mvPosition.z);

    vDistance = length(pos);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  varying float vDistance;

  void main() {
    // Circular soft particle
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float alpha = smoothstep(0.5, 0.0, d);
    alpha = pow(alpha, 2.0);

    // Subtle color variation by distance from center
    vec3 color = uColor;
    color += vec3(0.1, 0.05, 0.2) * sin(uTime + vDistance);

    gl_FragColor = vec4(color, alpha * 0.9);
  }
`;

function ParticleField() {
  const points = useRef<THREE.Points>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const { viewport, mouse } = useThree();

  // Generate starting (text) and target (sphere) positions
  const { positions, targets, count } = useMemo(() => {
    const textPts = sampleTextPoints('SUDARSHAN', 3, 220);
    // Pad or truncate to a fixed count for stable buffer
    const TARGET_COUNT = Math.min(8000, textPts.length / 3);
    const finalPositions = new Float32Array(TARGET_COUNT * 3);
    finalPositions.set(textPts.slice(0, TARGET_COUNT * 3));

    // Generate sphere targets matching exact count
    const spherePts = generateSpherePoints(TARGET_COUNT, 3.5);

    return {
      positions: finalPositions,
      targets: spherePts,
      count: TARGET_COUNT,
    };
  }, []);

  // Scroll-driven morph value
  const [morphValue, setMorphValue] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const max = window.innerHeight * 0.8;
      const v = Math.min(scrolled / max, 1);
      setMorphValue(v);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame((state) => {
    if (!material.current) return;
    material.current.uniforms.uTime.value = state.clock.elapsedTime;
    material.current.uniforms.uMorph.value = THREE.MathUtils.lerp(
      material.current.uniforms.uMorph.value,
      morphValue,
      0.05
    );
    material.current.uniforms.uMouse.value.set(
      mouse.x * 0.5,
      mouse.y * 0.5
    );

    // Subtle full-system rotation when morphed to sphere
    if (points.current && morphValue > 0.5) {
      points.current.rotation.y += 0.0015;
    }
  });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uColor: { value: new THREE.Color('#9D85FF') },
      uSize: { value: 6 },
    }),
    []
  );

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-targetPosition"
          count={count}
          array={targets}
          itemSize={3}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ============================================================================
// Static fallback (reduced motion / SSR / WebGL fail)
// ============================================================================

function StaticFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <h1 className="font-sans font-black text-display-xl text-bone glow-text tracking-tight">
        SUDARSHAN
      </h1>
    </div>
  );
}

// ============================================================================
// Main hero canvas
// ============================================================================

export function ParticleHero() {
  const [mounted, setMounted] = useState(false);
  const [supportsWebGL, setSupportsWebGL] = useState(true);

  useEffect(() => {
    setMounted(true);
    // Quick WebGL feature check
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setSupportsWebGL(false);
    } catch {
      setSupportsWebGL(false);
    }
  }, []);

  if (!mounted) return <StaticFallback />;
  if (!supportsWebGL) return <StaticFallback />;

  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 50 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
      >
        <ParticleField />
        <EffectComposer>
          <Bloom
            intensity={0.6}
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
