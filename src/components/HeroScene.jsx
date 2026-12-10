import { useEffect, useRef } from "react";
import * as THREE from "three";

// A slowly breathing burgundy "silk" form with a silver rim light and a
// drifting field of dust. Follows the pointer gently; pauses off screen.

const noise = /* glsl */ `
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

const vertex = /* glsl */ `
uniform float uTime;
uniform vec2 uPointer;
varying vec3 vNormal;
varying vec3 vView;
varying float vDisp;
${noise}
float field(vec3 p){
  return snoise(p*0.75+vec3(uTime*0.16,uTime*0.11,0.0))*0.26
       + snoise(p*1.6-vec3(0.0,uTime*0.2,uTime*0.1))*0.05;
}
void main(){
  vec3 p=position;
  float d=field(p+vec3(uPointer*0.35,0.0));
  vec3 displaced=p+normal*d;
  // approximate the displaced normal with two neighbours
  vec3 t=normalize(cross(normal,vec3(0.0,1.0,0.0)+0.001));
  vec3 b=normalize(cross(normal,t));
  float e=0.02;
  vec3 pt=p+t*e; vec3 pb=p+b*e;
  vec3 dt=pt+normalize(pt)*field(pt+vec3(uPointer*0.35,0.0));
  vec3 db=pb+normalize(pb)*field(pb+vec3(uPointer*0.35,0.0));
  vec3 n=normalize(cross(dt-displaced,db-displaced));
  if(dot(n,normal)<0.0) n=-n;
  vec4 mv=modelViewMatrix*vec4(displaced,1.0);
  vNormal=normalize(normalMatrix*n);
  vView=normalize(-mv.xyz);
  vDisp=d;
  gl_Position=projectionMatrix*mv;
}`;

const fragment = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
varying float vDisp;
void main(){
  vec3 n=normalize(vNormal);
  vec3 deep=vec3(0.16,0.02,0.05);
  vec3 wine=vec3(0.50,0.07,0.16);
  vec3 rose=vec3(0.86,0.45,0.50);
  vec3 silver=vec3(0.93,0.91,0.92);
  vec3 L=normalize(vec3(-0.5,0.8,0.6));
  float diff=clamp(dot(n,L),0.0,1.0);
  float fres=pow(1.0-clamp(dot(n,vView),0.0,1.0),2.6);
  vec3 H=normalize(L+vView);
  float spec=pow(clamp(dot(n,H),0.0,1.0),48.0);
  vec3 col=mix(deep,wine,diff);
  col=mix(col,rose,smoothstep(0.05,0.4,vDisp)*0.35);
  col+=silver*fres*0.75+silver*spec*0.55;
  gl_FragColor=vec4(col,1.0);
}`;

export default function HeroScene() {
  const mount = useRef(null);

  useEffect(() => {
    const el = mount.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      el.classList.add("no-webgl");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 7);

    const uniforms = { uTime: { value: 0 }, uPointer: { value: new THREE.Vector2() } };
    const blob = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.15, 96),
      new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms }),
    );
    scene.add(blob);

    // dust
    const count = 420;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.2 + Math.random() * 3.2;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.7;
      pos[i * 3 + 2] = r * Math.cos(ph) - 1.5;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({ color: 0xe9d6d9, size: 0.022, transparent: true, opacity: 0.55, depthWrite: false }),
    );
    scene.add(dust);

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // keep the form to the right on wide screens, centred on phones
      blob.position.x = w > 900 ? 1.6 : 0;
      blob.position.y = w > 900 ? 0 : 0.55;
      const s = w > 900 ? 1 : 0.78;
      blob.scale.setScalar(s);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const target = new THREE.Vector2();
    const onMove = (e) => {
      target.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);

    const clock = new THREE.Clock();
    let raf;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();
      uniforms.uTime.value = reduced ? 4 : t;
      uniforms.uPointer.value.lerp(target, 0.04);
      if (!reduced) {
        blob.rotation.y = t * 0.08 + uniforms.uPointer.value.x * 0.25;
        blob.rotation.x = uniforms.uPointer.value.y * -0.2;
        dust.rotation.y = t * 0.015;
      }
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      blob.geometry.dispose();
      blob.material.dispose();
      dustGeo.dispose();
      dust.material.dispose();
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="hero-scene" ref={mount} aria-hidden="true" />;
}
