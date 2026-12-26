"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

import { Circuit, initialRotation, makeProjector } from "@/scene/circuit";
import { lap, lift, phaseOffset, spinRate, tech, viewWidth, type Route } from "@/scene/labels";

type Props = {
  running: boolean; turn: number; ready: () => void; lost: () => void;
  advance: (dt: number, path: Route) => number;
};

function buildTube() {
  const curve = new Circuit();
  const geo = new THREE.TubeGeometry(curve, 300, .67, 144, true);
  const samples = curve.getSpacedPoints(62);
  const pos = geo.getAttribute("position"), normal = geo.getAttribute("normal");
  const vertex = new THREE.Vector3(), ray = new THREE.Vector3(), n = new THREE.Vector3();
  const shade = new Float32Array(pos.count);
  // Bake approximate self-occlusion once instead of running shadow passes.
  for (let i = 0; i < pos.count; i++) {
    vertex.fromBufferAttribute(pos, i);
    n.fromBufferAttribute(normal, i);
    let occlusion = 0;
    for (const p of samples) {
      ray.subVectors(p, vertex);
      const d2 = ray.lengthSq();
      occlusion += Math.max(0, n.dot(ray)) / (d2 * d2 + .55);
    }
    shade[i] = Math.max(.16, 1 - occlusion * .13);
  }
  geo.setAttribute("occlusion", new THREE.BufferAttribute(shade, 1));
  return geo;
}
const vertexShader = `
  attribute float occlusion;
  varying vec2 vUv;
  varying vec3 N;
  varying float ambient;
  void main(){
    vUv=uv;
    ambient=occlusion;
    N=normalMatrix*normal;
    float ridge=cos(uv.y*226.194671);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*ridge*.018,1.);
  }`;
const fragmentShader = `
  uniform float time;
  uniform float phase;
  uniform vec2 lightShift;
  varying vec2 vUv;
  varying vec3 N;
  varying float ambient;
  float band(float x,float w){return exp(-x*x/(w*w));}
  void main(){
    vec3 n=normalize(N);
    vec3 along=normalize(dFdx(vUv.x)*dFdy(n)-dFdy(vUv.x)*dFdx(n));
    float lane=vUv.y*36.;
    float phi=lane*6.2831853;
    float mask=1.-smoothstep(.23,.69,fwidth(lane));
    vec3 micro=normalize(n+along*sin(phi)*.32*mask);
    vec3 r=reflect(vec3(0.,0.,-1.),micro);
    r.xy+=lightShift*.2;
    float strip=band(r.y+.24*r.x-.58,.19)*.58+band(r.x-.25*r.y+.68,.107)*.38;
    strip+=band(r.y+.84,.054)*.4+band(r.x-.86,.06)*.45;
    float rim=pow(1.-max(0.,n.z),2.);
    float lum=.082+.14*max(0.,n.y)+strip+.13*rim;
    float seam=1.-smoothstep(.29,.5,abs(fract(lane+.5)-.5));
    vec3 metal=vec3(.94,.965,1.)*lum*mix(1.,.27+.73*seam,mask);
    float index=floor(lane+.5);
    float trace=1.-step(.5,abs(mod(index+2.,12.)-4.));
    float pulse=band(fract(vUv.x*3.-time*.22+index*.021)-.5,.062);
    float packet=band(fract((vUv.x-phase)*${tech.length}.+.5)-.5,.087);
    vec3 copper=vec3(1.,.24,.036)*(.84+strip*.48)+vec3(.07,.50,.18)*pulse+vec3(.18,.61,.35)*packet;
    vec3 color=mix(metal,copper,trace*(.74+.26*seam));
    gl_FragColor=vec4(color*ambient,1.);
  }`;

function Cable({ running, turn, ready, lost, advance }: Props) {
  const rotor = useRef<THREE.Group>(null);
  const object = useRef<THREE.Mesh>(null);
  const { gl, invalidate, size, camera } = useThree();
  const geometry = useMemo(() => buildTube(), []);
  const project = useMemo(() => makeProjector(geometry), [geometry]);
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ time: { value: 0 }, phase: { value: 0 }, lightShift: { value: new THREE.Vector2() } }), []);
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", lost);
    let frame = requestAnimationFrame(() => { frame = requestAnimationFrame(ready) });
    return () => { cancelAnimationFrame(frame); canvas.removeEventListener("webglcontextlost", lost) };
  }, [gl, ready, lost]);
  useEffect(() => {
    // The orthographic camera belongs to this Canvas and must follow its measured size.
    // oxlint-disable-next-line react/immutability
    camera.zoom = Math.min(size.width, size.height) / viewWidth;
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, invalidate, size]);
  useFrame(({ pointer }, dt) => {
    if (!object.current || !material.current || !rotor.current || !running) return;
    const shader = material.current.uniforms;
    const t = shader.time.value;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1);
    const rot = object.current.rotation;
    const ease = 1 - Math.exp(-5 * dt);
    rot.x += (-.15 - pointer.y * .17 + Math.sin(t * .41) * .12 + scroll * .5 - rot.x) * ease;
    rot.y += (.2 + pointer.x * .28 + Math.cos(t * .36) * .14 + turn - rot.y) * ease;
    rot.z += (.34 + scroll * .56 + .05 * Math.sin(t * .35) - rot.z) * ease;
    const elapsed = advance(dt, project(rot));
    rotor.current.rotation.z = elapsed * spinRate;
    shader.time.value = elapsed;
    shader.phase.value = elapsed / lap + phaseOffset;
    shader.lightShift.value.lerp(pointer, ease);
  });
  return <group ref={rotor} position={[0, lift, 0]}>
    <mesh ref={object} geometry={geometry} rotation={[...initialRotation]}>
      <shaderMaterial ref={material} vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} />
    </mesh>
  </group>
}
export default function HeroScene(props: Props) {
  return <Canvas orthographic camera={{ position: [0, 0, 12], near: .1, far: 24 }}
    dpr={[1, 1.5]} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    frameloop={props.running ? "always" : "demand"} fallback={null}>
    <Cable {...props} />
  </Canvas>
}
