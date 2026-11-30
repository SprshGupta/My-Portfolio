import { useEffect, useRef } from "react";
import * as THREE from "three";

// Ashima 3D simplex noise (MIT), used to make the sphere breathe and ripple.
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const VERT = /* glsl */ `
uniform float uTime;
uniform vec3 uPointer;
uniform float uPointerStrength;
uniform float uPixelRatio;
varying float vGlow;
varying float vDepth;
${NOISE}
void main(){
  vec3 n = normalize(position);
  float wave = snoise(n * 1.6 + vec3(0.0, uTime * 0.18, uTime * 0.12));
  float fine = snoise(n * 4.0 - uTime * 0.25) * 0.35;
  // Points nearest the cursor's direction lift off the surface.
  float near = smoothstep(0.55, 1.0, dot(n, normalize(uPointer))) * uPointerStrength;
  float disp = wave * 0.16 + fine * 0.06 + near * 0.32;
  vec3 p = n * (1.0 + disp);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  vGlow = clamp(disp * 2.6 + 0.45 + near * 0.9, 0.0, 1.0);
  vDepth = clamp((mv.z + 5.0) / 1.6, 0.0, 1.0);
  gl_PointSize = (2.4 + vGlow * 3.4) * uPixelRatio * (3.4 / -mv.z);
}`;

const FRAG = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uLight;
varying float vGlow;
varying float vDepth;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  // Back of the sphere in the deep accent, front in the bright accent, ripple crests near white.
  vec3 col = mix(uColorA, uColorB, smoothstep(0.15, 0.85, vDepth));
  if (uLight > 0.5) {
    // On a light background: solid, deeper dots (additive glow would vanish).
    col = mix(uColorA, uColorB, smoothstep(0.55, 1.0, vGlow) * 0.6) * 0.9;
    gl_FragColor = vec4(col, a * (0.45 + 0.55 * vDepth));
  } else {
    col = mix(col, vec3(1.0), smoothstep(0.6, 1.0, vGlow) * 0.6);
    gl_FragColor = vec4(col * 1.25, a * (0.35 + 0.65 * vDepth));
  }
}`;

function cssColor(name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return new THREE.Color(v || fallback);
}

/** A living particle sphere: breathes with noise and leans toward the cursor. */
export default function ParticleOrb({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return; // No WebGL: the hero still works without the sphere.
    }
    const dpr = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.set(0, 0, 4.2);

    // Evenly spread points over the sphere (Fibonacci lattice).
    const COUNT = window.innerWidth < 768 ? 4200 : 9000;
    const pos = new Float32Array(COUNT * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < COUNT; i++) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      pos.set([Math.cos(t) * r, y, Math.sin(t) * r], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));

    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector3(0.4, 0.3, 1) },
      uPointerStrength: { value: 0 },
      uPixelRatio: { value: dpr },
      uColorA: { value: cssColor("--a1", "#3a5bff") },
      uColorB: { value: cssColor("--a2", "#4cc9ff") },
      uLight: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    scene.add(points);

    const resize = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    let pending = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(resize);
    });
    ro.observe(el);

    // Cursor direction relative to the sphere's centre, in its local space.
    const target = new THREE.Vector3(0.4, 0.3, 1);
    let strength = 0;
    let tilt = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      const nx = ((e.clientX - (b.left + b.width / 2)) / (b.width / 2));
      const ny = -((e.clientY - (b.top + b.height / 2)) / (b.height / 2));
      target.set(nx, ny, 0.9).normalize();
      strength = Math.max(0, 1 - Math.min(1, Math.hypot(nx, ny) / 2.2));
      tilt = { x: ny * 0.25, y: nx * 0.35 };
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const clock = new THREE.Clock();
    let raf = 0;
    const local = new THREE.Vector3();
    const inv = new THREE.Matrix4();
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const t = clock.getElapsedTime();
      uniforms.uTime.value = t;
      points.rotation.y += ((t * 0.08 + tilt.y) - points.rotation.y) * 0.04;
      points.rotation.x += (tilt.x - points.rotation.x) * 0.04;
      points.updateMatrixWorld();
      inv.copy(points.matrixWorld).invert();
      local.copy(target).transformDirection(inv);
      uniforms.uPointer.value.lerp(local, 0.08);
      uniforms.uPointerStrength.value += (strength - uniforms.uPointerStrength.value) * 0.06;
      renderer.render(scene, camera);
    };
    if (reduce) {
      uniforms.uTime.value = 2;
      renderer.render(scene, camera);
    } else {
      frame();
    }

    // Re-read the accent colours when the theme or palette changes.
    const applyTheme = () => {
      const light = !document.documentElement.classList.contains("dark");
      uniforms.uLight.value = light ? 1 : 0;
      mat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
      mat.needsUpdate = true;
      uniforms.uColorA.value = cssColor("--a1", "#3a5bff");
      uniforms.uColorB.value = cssColor("--a2", "#4cc9ff");
      if (reduce) renderer.render(scene, camera);
    };
    applyTheme();
    const mo = new MutationObserver(applyTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-palette"] });

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(pending);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className={className} aria-hidden />;
}
