const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_app/ExploreMode-BboEY9v0.js","_app/rolldown-runtime-BLXQ4ufn.js","_app/three-vendor-DI2X69gp.js","_app/motion-vendor-CISoPb_i.js","_app/react-vendor-By-3ALCf.js","_app/boards-BrsYWi2M.js","_app/fest-hXrQFK-r.js","_app/accommodation-B8b6CbRF.js","_app/competitions-DmqAMD8B.js","_app/index-CFnTjpPr.js","_app/device-BnHiC91_.js","_app/motion-QRKvPqqR.js","_app/store-BJYlc116.js","_app/showTimeline-Bp63AMPH.js","_app/index-3Rbi8RDm.css","_app/workshops-D9BvCEQB.js","_app/state-Jw9mrYq1.js","_app/compile-uoWLWUg4.js","_app/evict-p6G8bwKD.js","_app/countdown-B9JFvVKb.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import"./packed-DfQ_rX6w.js";import{a as t,i as n,n as r,r as i,t as a}from"./store-BJYlc116.js";import{$t as o,A as s,At as c,B as l,Bt as u,C as d,Cn as f,D as p,Dt as m,E as h,Et as g,F as _,G as v,H as y,I as b,J as x,L as S,Mt as C,O as w,Ot as T,Q as E,Rt as D,S as O,T as k,U as A,V as j,Vt as M,Wt as N,Y as ee,Yt as P,Z as te,_ as ne,_n as re,a as ie,at as ae,b as F,bn as I,c as oe,cn as se,d as ce,dn as le,en as L,et as ue,f as de,g as fe,gn as pe,h as me,hn as he,ht as ge,i as _e,in as ve,j as ye,jt as be,k as xe,kt as R,l as Se,m as Ce,mn as we,n as Te,nn as z,nt as Ee,o as et,ot as tt,p as nt,pn as rt,pt as it,q as at,qt as ot,r as st,rn as ct,rt as lt,s as ut,t as dt,u as ft,v as pt,vn as mt,vt as ht,xn as gt,yn as B,yt as _t,z as vt}from"./three-vendor-DI2X69gp.js";import{a as yt,u as bt}from"./motion-vendor-CISoPb_i.js";import{a as xt,i as St,m as Ct,n as wt,p as Tt,r as Et,t as en}from"./device-BnHiC91_.js";import{a as V,c as H,i as U,o as tn,r as nn,s as W}from"./evict-p6G8bwKD.js";import{a as rn,i as an,n as G,o as on,r as sn,s as K,t as cn}from"./state-Jw9mrYq1.js";import{l as ln,n as un,o as dn,t as fn,u as q}from"./showTimeline-Bp63AMPH.js";import{_ as pn,a as mn,c as hn,d as gn,f as _n,g as vn,h as yn,i as bn,l as xn,m as Sn,n as Cn,o as wn,p as J,r as Tn,s as En,t as er,u as Y}from"./compile-uoWLWUg4.js";import{r as tr}from"./react-vendor-By-3ALCf.js";import{a as nr,n as rr,o as ir,r as ar,s as or,t as sr}from"./countdown-B9JFvVKb.js";import{f as cr,r as lr,t as ur}from"./index-CFnTjpPr.js";var dr=ee,fr=0,pr=0,mr=()=>{window.clearTimeout(pr),fr>0||(pr=window.setTimeout(()=>{fr===0&&t.getState().setStageFilesIn()},250))},hr=dr.itemStart.bind(dr),gr=dr.itemEnd.bind(dr),_r=dr.itemError.bind(dr);dr.itemStart=e=>{fr++,window.clearTimeout(pr),hr(e)},dr.itemEnd=e=>{fr=Math.max(0,fr-1),gr(e),mr()},dr.itemError=e=>{_r(e)};var vr=t.subscribe(e=>{e.lineSlow&&(vr(),dr.abort())}),yr=/^\/(assets|models|hdri|draco|campus-3d|fonts)\//,br=[400,1200,3e3];if(typeof window<`u`&&!window.fetch.retried){let e=window.fetch.bind(window),t=(async(t,n)=>{let r=``;try{let e=new URL(t instanceof Request?t.url:String(t),location.href);e.origin===location.origin&&(r=e.pathname)}catch{}let i=(n?.method??(t instanceof Request?t.method:`GET`)).toUpperCase();if(!yr.test(r)||i!==`GET`)return e(t,n);let a=n?.signal??(t instanceof Request?t.signal:void 0);for(let r=0;;r++)try{return await e(t instanceof Request?t.clone():t,n)}catch(e){if(a?.aborted||e?.name===`AbortError`||r>=br.length||(await new Promise(e=>setTimeout(e,br[r])),a?.aborted))throw e}});t.retried=!0,window.fetch=t}var X=e(bt(),1);function xr(e,t=new Set){if(!e||typeof e!=`object`||t.has(e))return;t.add(e);let n=e.dispose;if(typeof n==`function`){n.call(e);return}let r=Array.isArray(e)?e:Object.values(e);for(let e of r)xr(e,t)}function Z(e){let t=X.useMemo(e,[]);return X.useEffect(()=>()=>xr(t),[t]),t}var Sr={uWind:{value:0}},Cr=typeof window<`u`&&Tt();function wr(e,t,n,r=!1){let i=e.onBeforeCompile;return e.onBeforeCompile=(a,o)=>{i?.call(e,a,o),a.uniforms.uWind=Sr.uWind,a.vertexShader=`uniform float uWind;
${a.vertexShader}`.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      {
        vec3 wp = (modelMatrix * vec4(position, 1.0)).xyz;
        float gust = 0.6 + 0.4 * sin(uWind * 0.21 + wp.x * 0.05);
        float wave = sin(uWind * 0.9 + wp.x * ${n.toFixed(3)} + wp.z * ${(n*.7).toFixed(3)}) * 0.6
                   + sin(uWind * 1.7 - wp.y * ${(n*1.3).toFixed(3)} + wp.x * 0.4) * 0.4;
        float w = ${r?`clamp(-position.y * 2.5, 0.0, 1.0)`:`1.0`};
        transformed += normal * wave * ${t.toFixed(4)} * gust * w;
      }`)},e.customProgramCacheKey=()=>`windy-${t}-${n}-${r}`,e}var Q=tr(),{damp:Tr}=g,Er=`
  float h3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float n3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }
  // slow-drifting dust: brighter motes over a soft haze
  float dust(vec3 p, float t) {
    float a = n3(p * 0.55 + vec3(0.0, -t * 0.12, t * 0.05));
    float b = n3(p * 2.3 + vec3(t * 0.07, -t * 0.3, 0.0));
    return 0.55 + 0.6 * a * a + 0.5 * smoothstep(0.72, 0.95, b);
  }
`,ei={key:new A,haze:new A,lift:0},ti=`
  uniform vec3 uKey;
  uniform vec3 uHaze;
  uniform float uK;
  uniform float uTime;
  varying vec2 vUv;
  ${Er}
  void main() {
    vec2 p = (vUv - vec2(0.5, 0.4)) * vec2(1.0, 1.6);
    float r = length(p);
    // smoke the act's light hangs in, rolling slowly
    float n = n3(vec3(vUv * vec2(5.0, 3.0), uTime * 0.07)) * 0.6 + n3(vec3(vUv * vec2(11.0, 7.0) + 3.0, uTime * 0.11)) * 0.4;
    float a = exp(-r * r * 4.5) * (0.45 + 0.75 * n) * uK;
    vec3 c = mix(uKey, uHaze, smoothstep(0.05, 0.55, r));
    gl_FragColor = vec4(c * a, 1.0);
  }
`,ni=`
  uniform vec3 uKey;
  uniform float uK;
  varying vec2 vUv;
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    float a = (exp(-r * r * 3.0) - 0.05) * uK;
    gl_FragColor = vec4(uKey * max(a, 0.0), 1.0);
  }
`,ri=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,ii=(e,t)=>t.copy(e).multiplyScalar(1/Math.max(e.r,e.g,e.b,1e-4));function ai(){let e=w(e=>e.scene),t=X.useMemo(()=>({ambient:new A(Y.hemi[0]),fog:new A(Y.fog),under:new A(Y.under[0])}),[]),n=X.useMemo(()=>Y.acts.map(e=>({ambient:new A(e.ambient),fog:new A(e.fog),under:new A(e.under),key:new A(e.key??e.under),haze:new A(e.haze??e.fog)})),[]),r=X.useMemo(()=>({ambient:new A,fog:new A,under:new A}),[]),i=K.world,a=Z(()=>({haze:new z({vertexShader:ri,fragmentShader:ti,uniforms:{uKey:{value:new A},uHaze:{value:new A},uK:{value:0},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:2,fog:!1}),pool:new z({vertexShader:ri,fragmentShader:ni,uniforms:{uKey:{value:new A},uK:{value:0}},transparent:!0,depthWrite:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-4,fog:!1}),hazeGeo:new N(26,15),poolGeo:new N(9,9).rotateX(-Math.PI/2),tmp:new I,mark:rn()})),o=X.useRef(null),s=X.useRef(null),c=X.useRef(-1);return X.useEffect(()=>{i.ambient.copy(t.ambient),i.fog.copy(t.fog),i.under.copy(t.under)},[i,t]),h(({clock:l,camera:u},d)=>{if(function(e){Sr.uWind.value=Cr?0:e}(l.elapsedTime),!n.length)return;let f=K.beat,p=q(f.arrive)*(1-q(f.outro)),m=n[Math.min(f.act>0&&f.swap<.45?f.act-1:f.act,n.length-1)];r.ambient.copy(t.ambient).lerp(m.ambient,p),r.fog.copy(t.fog).lerp(m.fog,p),r.under.copy(t.under).lerp(m.under,p);let h=1-Math.exp(-d*(K.cut>.5?12:f.act>0?2.6:4));i.ambient.lerp(r.ambient,h),i.fog.lerp(r.fog,h),i.under.lerp(r.under,h),i.weight=Tr(i.weight,p,4,d),ei.key.lerp(m.key,h),ei.haze.lerp(m.haze,h);let g=f.close>0?q((f.approach-.5)/.2)*(1-q((f.approach-.72)/.28)):0;ei.lift=(f.close*.75+g*.9)*(1-K.cut)*(1-f.outro);let _=e.fog;_&&(_.color.copy(i.fog),c.current<0&&(c.current=_.density),_.density=c.current*(1+1.4*f.close*(1-f.outro)));let v=o.current,y=s.current;if(!v||!y)return;let b=ei.lift>.003;if(v.visible=y.visible=b,!b)return;a.tmp.subVectors(a.mark,u.position).setY(0).normalize(),v.position.copy(a.mark).addScaledVector(a.tmp,7.5),v.position.y=cn+4.2,v.quaternion.copy(u.quaternion),y.position.set(a.mark.x,cn+.2,a.mark.z);let x=Tt();ii(ei.key,a.haze.uniforms.uKey.value),ii(ei.haze,a.haze.uniforms.uHaze.value),a.haze.uniforms.uK.value=.42*ei.lift,a.haze.uniforms.uTime.value=x?0:l.elapsedTime,ii(ei.key,a.pool.uniforms.uKey.value),a.pool.uniforms.uK.value=.55*ei.lift},-1),Q.jsxs(Q.Fragment,{children:[Q.jsx(`mesh`,{ref:o,geometry:a.hazeGeo,material:a.haze,renderOrder:1,frustumCulled:!1,visible:!1}),Q.jsx(`mesh`,{ref:s,geometry:a.poolGeo,material:a.pool,renderOrder:1,frustumCulled:!1,visible:!1})]})}var oi=`
  varying vec3 vPosW;
  varying vec3 vNormalW;
  varying float vAlong;
  void main() {
    vAlong = uv.y;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vPosW = w.xyz;
    vNormalW = normalize(transpose(inverse(mat3(modelMatrix))) * normal); // the cones are scaled along their length: normals need the inverse transpose
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,si=`
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uTime;
  varying vec3 vPosW;
  varying vec3 vNormalW;
  varying float vAlong;
  ${Er}
  void main() {
    vec3 v = normalize(cameraPosition - vPosW);
    // soft at the cone's edge, brightest through its core
    float facing = pow(abs(dot(normalize(vNormalW), v)), 2.2);
    // strong where it comes through the canvas, thinning as it falls
    float fall = mix(0.25, 1.0, smoothstep(0.0, 0.85, vAlong)) * smoothstep(0.0, 0.08, vAlong);
    float a = clamp(facing * fall * dust(vPosW, uTime) * uIntensity, 0.0, 1.0);
    gl_FragColor = vec4(uColor * a, 1.0);
  }
`,ci=[[.6,40],[5,4],[-30,12],[27,24],[6,-44]],li=new I(-18,-60,40).normalize();function ui({count:e}){let t=Z(()=>{let e=new x(1.1,2.4,1,28,1,!0);return e.translate(0,-.5,0),{geo:e,mat:new z({vertexShader:oi,fragmentShader:si,uniforms:{uColor:{value:new A(Y.moon[0])},uIntensity:{value:0},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:2,side:2,fog:!1})}}),n=X.useMemo(()=>ci.slice(0,e).map(([e,t])=>{let n=Math.hypot(e,t),r=new I(e,n>16?on(n):0,t),i=(42-r.y)/-li.y;return{from:r.clone().addScaledVector(li,-i),len:i,q:new P().setFromUnitVectors(new I(0,-1,0),li)}}),[e]),r=X.useMemo(()=>Tt(),[]);return h(({clock:e})=>{t.mat.uniforms.uTime.value=r?0:e.elapsedTime;let n=.75+.25*Math.sin(e.elapsedTime*.11)*Math.sin(e.elapsedTime*.043);t.mat.uniforms.uIntensity.value=.045*n*(1-K.beat.outro*.6)*(1-.6*K.beat.close)*(1-.85*K.cut)}),e?Q.jsx(Q.Fragment,{children:n.map((e,n)=>Q.jsx(`mesh`,{geometry:t.geo,material:t.mat,position:e.from,quaternion:e.q,scale:[1,e.len,1],renderOrder:5,frustumCulled:!1},n))}):null}var di=[[2.35,5.5],[3.05,5.95]],fi=72,pi=new A(V(U.lightCore,U.lightHalo,.45)).multiplyScalar(1.6),mi=new A(U.lightHalo),hi=`
varying float vH;
varying vec3 vN;
varying vec3 vV;
void main() {
  vH = uv.y;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vN = normalize(transpose(inverse(mat3(modelMatrix))) * normal); // the cones are scaled along their length: normals need the inverse transpose
  vV = normalize(cameraPosition - w.xyz);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,gi=`
uniform vec3 uColor;
uniform float uAmt;
varying float vH;
varying vec3 vN;
varying vec3 vV;
void main() {
  // brightest along the axis as seen from the camera, fading to the floor
  float edge = pow(1.0 - abs(dot(normalize(vN), vV)), 1.6);
  float body = (1.0 - edge) * smoothstep(0.0, 0.85, vH) * (0.35 + 0.65 * vH);
  gl_FragColor = vec4(uColor * body * uAmt, 1.0);
}`;function _i({fine:e=!0}){let t=Tt(),n=Z(()=>{let e=di.map(([e])=>new he(e,.028,8,200)),t=di.map(([e])=>new he(e,.16,8,160)),n=new R({color:new A(V(U.metal,U.lightCore,.35)).multiplyScalar(2.6),transparent:!0,opacity:0,fog:!1,toneMapped:!1}),r=new R({color:U.lightHalo,transparent:!0,opacity:0,blending:2,depthWrite:!1,fog:!1,toneMapped:!1}),i=new S,a=new Float32Array(di.length*fi*3);di.forEach(([e,t],n)=>{for(let r=0;r<fi;r++){let i=r/fi*Math.PI*2;a.set([Math.cos(i)*e,t,Math.sin(i)*e],(n*fi+r)*3)}}),i.setAttribute(`position`,new b(a,3)),i.setAttribute(`color`,new b(new Float32Array(di.length*fi*3),3));let o=new ot({size:.11,vertexColors:!0,transparent:!0,opacity:0,blending:2,depthWrite:!1,fog:!1,toneMapped:!1}),s=new x(.35,1.9,1,32,1,!0);return s.translate(0,.5,0),{core:e,halo:t,coreMat:n,haloMat:r,bulbGeo:i,bulbMat:o,cone:s,coneMat:new z({uniforms:{uColor:{value:new A(U.lightHalo)},uAmt:{value:0}},vertexShader:hi,fragmentShader:gi,transparent:!0,blending:2,depthWrite:!1,side:2})}}),r=X.useRef(null),i=rn();return h(({clock:e})=>{let i=r.current;if(!i)return;let a=K.beat,o=a.close*(1-a.outro);if(i.visible=o>.005,!i.visible)return;let s=t?0:e.elapsedTime;n.coreMat.opacity=o,n.haloMat.opacity=o*(.16+.04*Math.sin(s*1.3)),n.bulbMat.opacity=o,n.coneMat.uniforms.uAmt.value=o*.075*(1+.8*ei.lift);let c=n.coneMat.uniforms.uColor.value;c.copy(ei.key).multiplyScalar(1/Math.max(ei.key.r,ei.key.g,ei.key.b,1e-4)).lerp(mi,.25),n.haloMat.color.copy(c);let l=n.bulbGeo.attributes.color;for(let e=0;e<di.length;e++)for(let t=0;t<fi;t++){let n=.45+.55*(.5+.5*Math.sin(t/fi*Math.PI*12-s*2.4*(e?-1:1)))**3;l.setXYZ(e*fi+t,pi.r*n,pi.g*n,pi.b*n)}l.needsUpdate=!0,i.rotation.y=s*.03}),Q.jsxs(`group`,{ref:r,position:[i.x,cn,i.z],visible:!1,children:[di.map(([,t],r)=>Q.jsxs(`group`,{position:[0,t,0],rotation:[Math.PI/2,0,0],children:[Q.jsx(`mesh`,{geometry:n.core[r],material:n.coreMat}),e&&Q.jsx(`mesh`,{geometry:n.halo[r],material:n.haloMat})]},r)),Q.jsx(`points`,{geometry:n.bulbGeo,material:n.bulbMat,frustumCulled:!1}),e&&[-1,1].map(e=>Q.jsx(`mesh`,{geometry:n.cone,material:n.coneMat,position:[e*1.3,0,-.6],scale:[1,5.6,1],rotation:[.05,0,e*.18]},e))]})}U.bg,U.curtain,H(U.curtain,1.25),U.hot,U.text,U.canvasB,U.metal,H(U.metal,.6),U.interact,U.hot,U.signal,U.lightCore;function vi(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,{c:n,ctx:n.getContext(`2d`)}}function yi(e,t={}){let n=new vt(e);return t.srgb!==!1&&(n.colorSpace=L),n.wrapS=n.wrapT=o,t.repeat&&n.repeat.set(...t.repeat),n.anisotropy=en(t.aniso??4),n.needsUpdate=!0,n}function bi(){let{c:e,ctx:t}=vi(8,512),n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,`#2c0407`),n.addColorStop(.45,`#5c0a10`),n.addColorStop(.93,`#3e060a`),n.addColorStop(.935,`#8a6a30`),n.addColorStop(.955,`#a8874a`),n.addColorStop(.965,`#4a3412`),n.addColorStop(.97,`#260306`),n.addColorStop(1,`#1a0204`),t.fillStyle=n,t.fillRect(0,0,8,512);let r=yi(e);return r.wrapS=r.wrapT=y,r}function xi(e=256,t=31){let{c:n,ctx:r}=vi(e,e),i=r.createImageData(e,e),a=i.data;for(let e=0;e<a.length;e+=4)a[e]=a[e+1]=a[e+2]=128,a[e+3]=255;let o=t,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;for(let t=0;t<e*e*.6;t++){let t=Math.floor(s()*255),n=Math.floor(s()*e),r=Math.floor(s()*e),i=Math.round(1+s()),o=Math.round(1+s()*3);for(let s=r;s<Math.min(e,r+o);s++)for(let r=n;r<Math.min(e,n+i);r++){let n=(s*e+r)*4;a[n]=a[n+1]=a[n+2]=a[n]+(t-a[n])*.35}}return r.putImageData(i,0,0),yi(n,{srgb:!1,repeat:[6,6]})}function Si(){let{c:e,ctx:t}=vi(64,64),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.35,W(U.lightCore,.5)),n.addColorStop(1,W(U.lightCore,0)),t.fillStyle=n,t.fillRect(0,0,64,64),yi(e)}var Ci=e=>e-Math.floor(e),wi=e=>Ci(Math.sin(e*127.1+311.7)*43758.5453),Ti=e=>e*e*(3-2*e);function Ei(e){let t=Math.floor(e);return wi(t)+(wi(t+1)-wi(t))*Ti(e-t)}function ea(e,t){let n=.8+.2*Ei(t*2.3+e*17.1),r=Ei(t*.45+e*31.7);return r>.84?wi(Math.floor(t*22)+e*13)>.45?n:.06:r>.78?n*(.55+.45*Ei(t*9+e)):n}function ta(e,t,n=.22){if(wi(e*91.3)<.1)return 0;let r=5+wi(e*3.1)*16,i=Math.floor((t+wi(e*7.7)*40)/r),a=wi(e*13.7+i*7.31);return a<n?.02:a<n+.07?wi(Math.floor(t*19)+e*5.3)>.4?1.25:.04:.62+.38*Ei(t*1.7+e*2.9)}var na=class{constructor(e,t,n,r=e){yt(this,`minGap`,void 0),yt(this,`maxGap`,void 0),yt(this,`duration`,void 0),yt(this,`next`,void 0),yt(this,`start`,-1),this.minGap=e,this.maxGap=t,this.duration=n,this.next=r+Math.random()*(t-e)*.5}phase(e,t=!0){if(this.start>=0){let t=(e-this.start)/this.duration;if(t<1)return t;this.start=-1,this.next=e+this.minGap+Math.random()*(this.maxGap-this.minGap)}return t&&e>this.next?(this.start=e,0):-1}},ra={halfWidth:6.2,floor:1,top:8.85},ia=6.55,aa=7.95,oa=120,sa=36,ca=11,la=-.5,ua=.16,da=e=>e*e*(3-2*e);function fa({material:e,castShadow:t,idle:n}){let r=Z(()=>({left:new N(1,1,oa,sa),right:new N(1,1,oa,sa)})),a=X.useRef({open:-1,t:0}),o=X.useMemo(()=>new na(9,22,3.2,12),[]),s=X.useRef({side:1,dir:1}),c=(e,t,n,r,i,a)=>{let o=e.attributes.position,c=e.attributes.uv;for(let e=0;e<o.count;e++){let l=c.getX(e),u=c.getY(e),d=t===-1?1-l:l,f=da(g.clamp(n*1.16-ua*(1-u),0,1)),p=ia*(1-.8*f),m=t*(ia-(1-d)*p)-t*.06*(1-f),h=.09+.25*f,_=la+(t===-1?.03:0)+h*Math.sin(d*ca*Math.PI*2+t)+h*.28*Math.sin(d*ca*4.6*Math.PI+1.7);if(_+=(1-u)**6*.08,i>0&&(_+=i*.03*(Ei(r*.35+d*3.1+t*7)-.5)*2*(1-u)*(.4+.6*Ei(r*.11+t))),a>0&&t===s.current.side){let e=d-(.55+(s.current.dir>0?a:1-a)*.45),t=u-.27;_+=.22*Math.sin(Math.PI*a)*Math.exp(-(e*e)/.006-t*t/.03)}let v=ra.top-(1-u)*aa;o.setXYZ(e,m,v,_)}o.needsUpdate=!0,e.computeVertexNormals(),e.computeBoundingSphere()};return h(({clock:e})=>{let t=i.curtain*(1-g.smoothstep(i.scroll,.08,.62)),l=e.elapsedTime,u=n&&t>.98?1:0,d=o.phase(l,u>0);d===0&&(s.current={side:Math.random()<.5?-1:1,dir:Math.random()<.5?-1:1});let f=d>=0?d:0;(Math.abs(t-a.current.open)>1e-4||u&&l-a.current.t>1/30)&&(a.current={open:t,t:l},c(r.left,-1,t,l,u,f),c(r.right,1,t,l,u,f))}),Q.jsxs(`group`,{children:[Q.jsx(`mesh`,{geometry:r.left,material:e,castShadow:t,receiveShadow:!0}),Q.jsx(`mesh`,{geometry:r.right,material:e,castShadow:t,receiveShadow:!0})]})}var pa=1.1,ma=150,ha=64,ga=e=>new A(e),_a=`
  uniform vec2 uHalf;      // half width / height of the frame at the curtain's distance
  uniform float uLambda;   // fold wavelength (metres of fabric)
  uniform float uSide;     // -1 left panel, +1 right panel
  uniform float uOpen;     // parting at the track 0..1
  uniform float uHem;      // parting at the hem (spring-follows uOpen)
  uniform float uSwing;    // hem swing (towards the lens)
  uniform float uTie;      // tie-back pinch 0..1 (overshoots)
  uniform float uTime;
  uniform vec3 uPress;     // amount, centre x, centre y (frame space) of something pushing from behind
  varying vec3 vPos;
  varying vec3 vN;
  varying vec2 vFab;       // fabric coordinates: along the cloth from the leading edge, height above the hem
  varying float vFold;     // -1 valley … +1 crest
  varying float vA;
`,va=`
  // panel extents in frame space
  float yTop() { return uHalf.y * 1.04; }
  float yHem() { return -uHalf.y * 0.84; }
  float yBot() { return -uHalf.y * 0.955; } // bottom of the fringe
  float panelW() { return uHalf.x * 1.06; }
  float xWing() { return uHalf.x * 1.03; }

  vec3 shape(vec2 uv, out float fold) {
    float a = uSide < 0.0 ? 1.0 - uv.x : uv.x; // 0 leading edge (the seam) … 1 the wing
    float y = mix(yBot(), yTop(), uv.y);
    float hemY = yHem();
    float h = clamp((y - hemY) / (yTop() - hemY), 0.0, 1.0); // 0 hem … 1 track
    // the hem lags the track and swings on its own
    float o = mix(uHem, uOpen, smoothstep(0.0, 1.0, pow(h, 0.55)));
    // gathered width: a traveller's bunch at the track, pinched at the tie, belling out below it
    float g = 0.15;
    g -= uTie * 0.085 * exp(-pow((h - 0.34) / 0.12, 2.0));
    g += uTie * 0.05 * smoothstep(0.3, 0.0, h);
    float w = 1.0 - o * (1.0 - g);
    float s = a * panelW(); // fabric coordinate
    float x = uSide * (xWing() - (1.0 - a) * panelW() * w);
    // pleats: phase in the fabric, so gathering compresses them; deeper as the cloth bunches
    float L = uLambda;
    float k = 6.2831853 / L;
    float ph = s * k + 1.5708 + 0.9 * sin(s * k * 0.23 + uSide * 2.1) + 0.35 * sin(s * k * 0.071 + 4.0);
    float f = sin(ph) + 0.28 * sin(ph * 2.13 + 1.7);
    fold = clamp(f / 1.1, -1.0, 1.0);
    float amp = L * (0.3 + 0.45 * o) * (0.75 + 0.25 * sin(s * k * 0.37 + 3.0));
    amp *= mix(1.0, 0.72, smoothstep(0.86, 1.0, h)); // tighter box pleats under the track
    float z = amp * f;
    // the hem kicks towards the lens a touch, and swings as it travels
    float low = pow(1.0 - h, 2.2);
    z += low * L * 0.12 + uSwing * low;
    // the gathered bunch hangs a little forward of the track
    z += o * L * 0.25 * (1.0 - a);
    // a body pressing from behind: the folds flatten across it and the cloth bellies towards you
    vec2 dp = vec2(x - uPress.y, y - uPress.z) / (uHalf.y * vec2(0.16, 0.26));
    float bump = exp(-dot(dp, dp));
    z = mix(z, z * 0.35, bump * min(uPress.x * 1.5, 1.0)) + uPress.x * bump * uHalf.y * 0.24;
    // a draught along the floor
    z += low * L * 0.05 * sin(uTime * 0.7 + s * 2.3 + uSide);
    // the right panel overlaps the left at the seam
    z += uSide > 0.0 ? 0.006 : 0.0;
    return vec3(x, y, z);
  }
  vec2 fabric(vec2 uv) {
    float a = uSide < 0.0 ? 1.0 - uv.x : uv.x;
    return vec2(a * panelW(), mix(yBot(), yTop(), uv.y) - yHem());
  }
`,ya=`
  uniform float uSwags;
  float vTop() { return uHalf.y * 1.12; }
  float vBase() { return uHalf.y * 0.74; }     // where the swags' cusps hang
  float vDepth() { return uHalf.y * 0.13; }    // how far each swag sags below its cusps
  float vBottom() { return vBase() - vDepth() - uHalf.y * 0.2; }
  float vHalfW() { return uHalf.x * 1.12; }
  float swagT(float x) { return fract((x + vHalfW()) / (2.0 * vHalfW()) * uSwags); }
  float edgeY(float x) { return vBase() - vDepth() * sin(3.14159 * swagT(x)); }

  vec3 shape(vec2 uv, out float fold) {
    float x = (uv.x * 2.0 - 1.0) * vHalfW();
    float y = mix(vBottom(), vTop(), uv.y);
    float t = swagT(x);
    float sag = sin(3.14159 * t);
    float e = edgeY(x);
    // folds run parallel to the swag's lower edge, shallow at the top and full at the belly
    float d = max(y - e, 0.0);
    float span = vTop() - e;
    float r = clamp(d / span, 0.0, 1.0);
    float f = sin(r * 6.2831853 * 2.6 + 0.4) * (1.0 - r) ;
    fold = f;
    float z = uLambda * 0.22 * f * (0.35 + 0.65 * sag) + uLambda * 0.6 * sag * (1.0 - r) * (1.0 - r);
    // a jabot at each cusp: the cloth is caught up, pleats vertical
    // below the edge (fringe, tassels) hang straight down from it
    z = y < e ? uLambda * 0.6 * sag * 1.0 + 0.0 : z;
    return vec3(x, y, z + 0.04);
  }
  vec2 fabric(vec2 uv) {
    float x = (uv.x * 2.0 - 1.0) * vHalfW();
    float y = mix(vBottom(), vTop(), uv.y);
    return vec2(x, y - edgeY(x));
  }
`,ba=e=>`
  ${_a}
  ${e}
  void main() {
    float fold, f1, f2;
    vec3 p = shape(uv, fold);
    vec3 px = shape(uv + vec2(${(1/ma).toFixed(5)}, 0.0), f1);
    vec3 py = shape(uv + vec2(0.0, ${(1/ha).toFixed(5)}), f2);
    vec3 n = normalize(cross(px - p, py - p));
    vFab = fabric(uv);
    vFold = fold;
    vA = uv.x;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vPos = mv.xyz;
    vN = normalize(normalMatrix * n);
    gl_Position = projectionMatrix * mv;
  }
`,xa=e=>`
  ${_a}
  uniform vec3 uVelvet;
  uniform vec3 uSheen;
  uniform vec3 uMetal;
  uniform vec3 uSpotCol;
  uniform vec3 uSpill;
  uniform vec3 uWarm;
  uniform float uSpot;     // the follow-spot on the seam 0..1
  uniform float uSpillAmt; // light through the gap
  uniform float uGap;      // half-width of the opening at the seam, frame space
  uniform float uLights;   // the midway coming up behind
  uniform float uGain;
  uniform vec2 uSpotC;     // spot centre, frame space
  ${e?`uniform float uSwags;`:``}

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  void main() {
    vec3 n = normalize(vN);
    if (!gl_FrontFacing) n = -n;
    vec3 V = normalize(-vPos);
    float L = uLambda;
    float s = vFab.x;
    float hy = vFab.y; // height above the hem (panel) / above the swag edge (valance)

    // frame-space position for the spot (the curtain group is the camera's own space)
    vec2 fp = vPos.xy;
    // the follow-spot: a hard-ish ellipse on the seam, a little breathing in its edge
    vec2 dq = (fp - uSpotC) / (uHalf.y * vec2(0.6, 0.56));
    float dl = length(dq);
    float edge = 0.08 + 0.02 * sin(uTime * 1.3);
    float pool = uSpot * (smoothstep(1.0 + edge, 1.0 - edge * 2.5, dl) * 0.9 + 0.1 * exp(-dl * dl * 0.6));
    pool *= 0.94 + 0.06 * vnoise(fp * 9.0 + uTime * 0.6); // dust in the beam
    vec3 Ld = normalize(vec3(-0.55 + (uSpotC.x - fp.x) * 0.2, 0.35, 0.8));
    float diff = max(dot(n, Ld), 0.0);
    diff = pow(diff, 1.4);
    // footlights along the lip: a low warm glow that catches the hem and its fringe
    float foot = uSpot * 0.5 * exp(-max(fp.y + uHalf.y * 0.9, 0.0) / (uHalf.y * 0.22));

    // velvet: the pile reads at grazing angles, crushed in uneven patches
    float crush = vnoise(vec2(s, hy) * vec2(5.0, 2.2) / L) * 0.6 + vnoise(vec2(s, hy) * 22.0 / L) * 0.4;
    float rim = pow(1.0 - max(dot(n, V), 0.0), 2.4);
    float sheen = rim * (0.25 + 0.7 * crush);
    float cavity = pow(0.1 + 0.9 * smoothstep(-0.95, 0.85, vFold), 1.6);

    vec3 base = uVelvet * (0.82 + 0.3 * crush);
    // a faint damask woven into the pile: only shows in the light
    vec2 dm = vec2(s, hy) / (L * 1.3);
    vec2 cell = fract(dm) - 0.5;
    float lattice = smoothstep(0.03, 0.0, abs(abs(cell.x) + abs(cell.y) - 0.42));
    base = mix(base, uMetal * 0.4, lattice * 0.07);

    vec3 col = vec3(0.0);
    vec3 spot = uSpotCol * pool * uGain;
    col += base * (spot * (diff * 1.5 + 0.08) * cavity);
    col += uSheen * sheen * (pool * uGain * 0.7 + uLights * 0.1 + uSpot * 0.08) * cavity;
    // the spot's bounce and the footlights: the folds read faintly beyond the pool
    col += base * uWarm * (foot * 1.2 * (0.4 + diff)) * cavity;
    col += base * (0.035 * uLights + 0.035 * uSpot + 0.006) * cavity;
    ${e?`col += (base * 0.5 + uSheen * sheen) * uSpot * 0.35 * cavity * uGain * smoothstep(uHalf.x * 1.1, 0.0, abs(fp.x));`:``}
    // the midway's warm light coming up behind spills round the leading edges
    ${e?`float lead = 0.0;`:`float lead = exp(-s / (uHalf.y * 0.07)) * uSpillAmt + exp(-s / (uHalf.y * 0.35)) * uLights * 0.25;`}
    col += (uSpill * base * 6.0 + uSpill * 0.25 * rim) * lead;

    // ── trims: a braid along the hem / swag edge, bullion fringe, tassels ──
    float alpha = 1.0;
    ${e?`
    float braidH = uHalf.y * 0.022;
    float fringeL = uHalf.y * 0.075;
    float x = vPos.x; // valance is not scaled sideways
    float halfW = uHalf.x * 1.12;
    float t = fract((x + halfW) / (2.0 * halfW) * uSwags);
    float sw = 2.0 * halfW / uSwags;
    float dc = min(t, 1.0 - t) * sw; // distance to the nearest cusp
    float yb = -hy;                   // depth below the edge
    bool trim = false;
    vec3 tcol = uMetal;
    float tlit = 0.0;
    // a tassel at each cusp
    float ty = hy + uHalf.y * 0.13 * sin(3.14159 * t); // depth below the cusp line
    ty = -ty;
    float tl = uHalf.y * 0.12;
    if (dc < uHalf.y * 0.05 && ty > 0.0 && ty < tl) {
      // cord, a turned head, a skirt of bullion that flares a little
      float u = ty / tl;
      float hw = u < 0.22 ? 0.0035 : u < 0.42 ? 0.004 + 0.016 * sqrt(max(0.0, 1.0 - pow((u - 0.32) / 0.1, 2.0))) : 0.009 + 0.012 * (u - 0.42) / 0.58;
      float rr = dc / (hw * uHalf.y);
      if (rr > 1.0) discard;
      tlit = (u > 0.42 ? 0.6 + 0.4 * sin(dc / (uHalf.y * 0.0022)) : 1.0) * (0.45 + 0.55 * sqrt(1.0 - rr * rr));
      trim = true;
    } else if (hy < 0.0) {
      // bullion fringe below the edge
      float id = floor(x / (uHalf.y * 0.011));
      float len = fringeL * (0.88 + 0.12 * hash(vec2(id, 3.0)));
      float fx = fract(x / (uHalf.y * 0.011));
      if (yb > len || abs(fx - 0.5) > 0.36) discard;
      tlit = 0.55 + 0.45 * sin(fx * 3.14159) ;
      tlit *= 0.7 + 0.3 * sin(yb / (uHalf.y * 0.006) + id);
      trim = true;
    } else if (hy < braidH) {
      tlit = 0.6 + 0.4 * sin((x * 1.0 + hy * 2.0) / (uHalf.y * 0.006));
      trim = true;
    }
    if (trim) {
      float spec = pow(max(dot(reflect(-Ld, n), V), 0.0), 18.0);
      col = tcol * tlit * (spot * (0.9 + 1.4 * spec) + 0.05 * uLights + 0.008);
    }
    `:`
    float braidH = uHalf.y * 0.05;
    float border = uHalf.y * 0.13;
    if (hy < 0.0) {
      // bullion fringe: twisted metal strands, ragged lengths
      float id = floor(s / (uHalf.y * 0.01));
      float fx = fract(s / (uHalf.y * 0.01));
      float len = uHalf.y * 0.115 * (0.86 + 0.14 * hash(vec2(id, uSide)));
      if (-hy > len || abs(fx - 0.5) > 0.38) discard;
      float tw = 0.65 + 0.35 * sin(-hy / (uHalf.y * 0.007) + id * 1.7);
      float spec = pow(max(dot(reflect(-Ld, n), V), 0.0), 14.0);
      col = uMetal * tw * sin(fx * 3.14159) * ((spot + uWarm * foot * 1.5) * (1.0 + 1.6 * spec) + 0.05 * uLights + 0.01);
    } else if (hy < braidH) {
      // a heavy rope braid along the hem
      float r = sin((s * 1.3 + hy * 2.5) / (uHalf.y * 0.012));
      float tw = 0.55 + 0.45 * r;
      float spec = pow(max(dot(reflect(-Ld, n), V), 0.0), 16.0);
      col = uMetal * tw * ((spot + uWarm * foot * 1.5) * (1.0 + 1.8 * spec) * cavity + 0.05 * uLights + 0.01);
    } else if (hy < border) {
      // an embroidered border above the braid: scrolls in metal thread
      float bx = s / (uHalf.y * 0.09);
      float by = (hy - braidH) / (border - braidH);
      float scroll = abs(sin(bx * 3.14159) * 0.36 + 0.5 - by);
      float thread = smoothstep(0.07, 0.02, scroll) + smoothstep(0.05, 0.0, abs(by - 0.92)) ;
      col = mix(col, uMetal * (spot * diff * 1.1 * cavity + 0.02 * uLights), clamp(thread, 0.0, 1.0) * 0.55);
    }
    `}
    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Sa=`
  uniform vec3 uSpill;
  uniform float uSpillAmt;
  uniform float uGap;
  uniform vec2 uHalf;
  varying vec2 vUv;
  void main() {
    float x = (vUv.x * 2.0 - 1.0) * uHalf.x * 1.2;
    float y = (vUv.y * 2.0 - 1.0) * uHalf.y * 1.2;
    float w = uGap + uHalf.y * 0.03;
    float band = exp(-pow(x / w, 2.0) * 3.0) * 0.22;
    // brighter low, where the midway's bulbs are
    float v = band * (0.55 + 0.45 * smoothstep(uHalf.y, -uHalf.y * 0.6, y));
    gl_FragColor = vec4(uSpill * v * uSpillAmt, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Ca=(e,t=1.9)=>1+(t+1)*(e-1)**3+t*(e-1)**2,wa=e=>Math.min(1,Math.max(0,e)),Ta=(e,t,n)=>{let r=wa((n-e)/(t-e));return r*r*(3-2*r)};function Ea(){let e=w(e=>e.camera),t=X.useRef(null),n=X.useRef(null),r=X.useRef(null),a=X.useRef(null),o=Z(()=>{let e={uHalf:{value:new B(1,1)},uLambda:{value:.2},uOpen:{value:0},uHem:{value:0},uSwing:{value:0},uTie:{value:0},uTime:{value:0},uPress:{value:new I},uVelvet:{value:ga(U.curtain)},uSheen:{value:ga(V(U.curtain,U.lightHalo,.45))},uMetal:{value:ga(V(U.metal,U.lightHalo,.35))},uSpotCol:{value:ga(V(U.lightCore,U.fill,.3))},uSpill:{value:ga(V(U.lightHalo,U.signal,.25))},uWarm:{value:ga(U.lightHalo)},uSpot:{value:0},uSpillAmt:{value:0},uGap:{value:0},uLights:{value:0},uGain:{value:3.2},uSpotC:{value:new B},uSwags:{value:5}},t=t=>new z({uniforms:{...e,uSide:{value:t}},vertexShader:ba(va),fragmentShader:xa(!1),side:2}),n=new z({uniforms:{...e,uSide:{value:1}},vertexShader:ba(ya),fragmentShader:xa(!0),side:2}),r=new z({uniforms:{uSpill:e.uSpill,uSpillAmt:e.uSpillAmt,uGap:e.uGap,uHalf:e.uHalf},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:Sa,transparent:!0,blending:2,depthWrite:!1});return{shared:e,left:t(-1),right:t(1),val:n,glow:r,geo:new N(1,1,ma,ha),vgeo:new N(1,1,160,40),qgeo:new N(2,2)}}),s=X.useRef({x:0,v:0});return h(({clock:c,size:l},u)=>{let d=t.current;if(!d)return;let f=i.curtain,p=f<.995;if(d.visible=p,!p){s.current={x:1,v:0};return}d.position.copy(e.position),d.quaternion.copy(e.quaternion);let m=o.shared,h=pa*Math.tan(g.degToRad(e.fov/2)),_=l.width/Math.max(1,l.height),v=h*_;m.uHalf.value.set(v,h),m.uLambda.value=h*.15*g.clamp(_/1.6,.62,1);let y=Math.max(2,Math.round(v*2.24/(h*.62)));m.uSwags.value=_>=1.1&&y%2==0?y+1:y,m.uTime.value=c.elapsedTime;let b=wa(f/.76),x=Math.min(u,1/30),S=s.current;Math.abs(b-S.x)>.6&&(S.x=b),S.v+=(46*(b-S.x)-2*Math.sqrt(46)*.42*S.v)*x,S.x+=S.v*x,m.uOpen.value=b,m.uHem.value=wa(S.x*1.02)*.985+b*.015,m.uSwing.value=g.clamp(-S.v*h*.05,-h*.08,h*.08),m.uTie.value=f<=.66?0:Ca(wa((f-.66)/.16));let C=b*v*1.06*.85;m.uGap.value=C,m.uSpillAmt.value=Ta(0,.05,b)*(1-Ta(.12,.55,b))+.15*i.lights*(1-b),m.uSpot.value=i.seamSpot,m.uLights.value=i.lights,m.uSpotC.value.set(0,h*.1),m.uPress.value.set(i.curtainPress,-h*.24,-h*.12);let w=Ta(.85,1,f);n.current&&n.current.scale.set(1+w*.9,1+w*.12,1),r.current&&(r.current.position.y=w*h*.75),a.current?.scale.set(v*1.44,h*1.44,1)}),Q.jsx(`group`,{ref:t,renderOrder:-1,children:Q.jsxs(`group`,{position:[0,0,-1.1],children:[Q.jsxs(`group`,{ref:n,children:[Q.jsx(`mesh`,{geometry:o.geo,material:o.left,frustumCulled:!1}),Q.jsx(`mesh`,{geometry:o.geo,material:o.right,frustumCulled:!1})]}),Q.jsx(`mesh`,{ref:r,geometry:o.vgeo,material:o.val,frustumCulled:!1}),Q.jsx(`mesh`,{ref:a,geometry:o.qgeo,material:o.glow,position:[0,0,-1.1*.2],frustumCulled:!1})]})})}var eo=`
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,to=`
  uniform float uTime;
  uniform float uOpacity;
  uniform vec3 uColor;
  uniform float uSeed;
  varying vec2 vUv;
  varying vec3 vWorld;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 3; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }
  void main() {
    vec2 p = vWorld.xz * 0.22 + vec2(uTime * 0.035, uTime * 0.012) + uSeed;
    float n = fbm(p + vec2(sin(uTime * 0.05 + p.y), cos(uTime * 0.04 + p.x)) * 0.6);
    float edge = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x) * smoothstep(0.0, 0.3, vUv.y) * smoothstep(1.0, 0.7, vUv.y);
    float a = smoothstep(0.35, 0.85, n) * edge * uOpacity;
    gl_FragColor = vec4(uColor * a, a);
  }
`;function no(){let e=Z(()=>{let e=new N(28,16,1,1);return e.rotateX(-Math.PI/2),{geo:e,layers:[0,1].map(e=>new z({vertexShader:eo,fragmentShader:to,transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:{value:0},uOpacity:{value:0},uSeed:{value:e*7.3},uColor:{value:new A(Y.groundFog[e])}}}))}}),t=X.useMemo(()=>Y.groundFog.map(e=>new A(e)),[]);return h(({clock:n})=>{e.layers.forEach((e,r)=>{J&&e.uniforms.uColor.value.copy(t[r]).lerp(K.world.under,.22*K.world.weight),e.uniforms.uTime.value=n.elapsedTime*(1+r*.3),e.uniforms.uOpacity.value=(.25+.75*i.lights)*(.45+.55*i.flicker)*(r===1?.6:.5)})}),Q.jsx(`group`,{position:[0,0,1],children:e.layers.map((t,n)=>Q.jsx(`mesh`,{geometry:e.geo,material:t,position:[0,1.1+n*.3,0],renderOrder:4},n))})}var ro={aspect:7.3587,letters:[{outer:[[.1778,.4349],[.1778,.3291],[.1783,.3053],[.1799,.2835],[.1826,.2638],[.1864,.2462],[.1912,.2307],[.1971,.2172],[.2041,.2058],[.2121,.1965],[.2212,.1892],[.2314,.184],[.2427,.1809],[.255,.1799],[.2604,.1801],[.2657,.1807],[.2709,.1816],[.276,.183],[.2809,.1848],[.2857,.1869],[.2904,.1894],[.295,.1924],[.2995,.1957],[.3038,.1994],[.3081,.2035],[.3122,.2079],[.3162,.2128],[.32,.218],[.3237,.2236],[.3273,.2296],[.3307,.236],[.334,.2427],[.3371,.2498],[.3402,.2573],[.343,.2652],[.3458,.2734],[.3483,.282],[.3508,.291],[.3531,.3001],[.3554,.3092],[.3575,.3181],[.3596,.327],[.3615,.3358],[.3634,.3444],[.3651,.353],[.3668,.3616],[.3684,.37],[.3698,.3783],[.3712,.3866],[.3725,.3947],[.3737,.403],[.375,.4117],[.3762,.4207],[.3774,.4301],[.3787,.4399],[.3799,.45],[.3811,.4605],[.3824,.4714],[.3836,.4826],[.3848,.4942],[.3861,.5062],[.3873,.5185],[.4032,.5185],[.3994,.4763],[.3968,.4365],[.3954,.3991],[.3953,.364],[.3964,.3313],[.3987,.3011],[.4022,.2731],[.4069,.2476],[.4129,.2245],[.4201,.2037],[.4285,.1853],[.4381,.1693],[.4381,.164],[.255,.164],[.2426,.1642],[.2305,.1648],[.2187,.1657],[.2072,.1671],[.1959,.1688],[.1849,.1709],[.1742,.1734],[.1638,.1762],[.1536,.1795],[.1438,.1831],[.1342,.1871],[.1249,.1915],[.1156,.1871],[.1061,.1831],[.0964,.1795],[.0865,.1762],[.0764,.1734],[.0661,.1709],[.0556,.1688],[.0449,.1671],[.034,.1657],[.0229,.1648],[.0115,.1642],[0,.164],[0,.1693],[.004,.1701],[.0079,.171],[.0116,.172],[.0152,.1732],[.0187,.1745],[.0221,.1759],[.0253,.1775],[.0285,.1792],[.0314,.181],[.0343,.183],[.0371,.1851],[.0397,.1873],[.0422,.1897],[.0446,.1922],[.0468,.1949],[.049,.1978],[.051,.2008],[.0529,.204],[.0547,.2073],[.0564,.2108],[.0579,.2145],[.0594,.2183],[.0607,.2223],[.0619,.2265],[.063,.2307],[.0641,.2348],[.065,.2389],[.0659,.243],[.0667,.247],[.0675,.2509],[.0681,.2548],[.0687,.2587],[.0692,.2625],[.0697,.2662],[.0701,.2699],[.0704,.2735],[.0706,.2772],[.0709,.2811],[.0711,.2852],[.0713,.2894],[.0714,.2937],[.0716,.2983],[.0717,.303],[.0718,.3079],[.0719,.3129],[.0719,.3182],[.0719,.3235],[.072,.3291],[.072,.4349],[.0719,.4405],[.0719,.4458],[.0719,.451],[.0718,.456],[.0717,.4608],[.0716,.4655],[.0714,.4699],[.0713,.4742],[.0711,.4783],[.0709,.4822],[.0706,.4859],[.0704,.4894],[.0701,.4929],[.0697,.4964],[.0692,.5],[.0687,.5036],[.0681,.5073],[.0675,.511],[.0667,.5148],[.0659,.5186],[.065,.5225],[.0641,.5264],[.063,.5304],[.0619,.5344],[.0607,.5384],[.0594,.5422],[.0579,.5459],[.0564,.5494],[.0547,.5527],[.0529,.556],[.051,.559],[.049,.5619],[.0468,.5646],[.0446,.5672],[.0422,.5697],[.0397,.572],[.0371,.5741],[.0343,.5761],[.0314,.578],[.0285,.5798],[.0253,.5814],[.0221,.5829],[.0187,.5843],[.0152,.5856],[.0116,.5867],[.0079,.5878],[.004,.5887],[0,.5894],[0,.5926],[0,.5958],[.004,.5965],[.0079,.5974],[.0116,.5984],[.0152,.5996],[.0187,.6009],[.0221,.6022],[.0253,.6038],[.0285,.6054],[.0314,.6072],[.0343,.6091],[.0371,.6111],[.0397,.6132],[.0422,.6155],[.0446,.6179],[.0468,.6205],[.049,.6233],[.051,.6262],[.0529,.6292],[.0547,.6324],[.0564,.6358],[.0579,.6393],[.0594,.643],[.0607,.6468],[.0619,.6508],[.063,.6548],[.0641,.6588],[.065,.6627],[.0659,.6666],[.0667,.6704],[.0675,.6742],[.0681,.6779],[.0687,.6816],[.0692,.6852],[.0697,.6888],[.0701,.6923],[.0704,.6958],[.0706,.6993],[.0709,.703],[.0711,.7069],[.0713,.711],[.0714,.7153],[.0716,.7197],[.0717,.7243],[.0718,.7292],[.0719,.7342],[.0719,.7393],[.0719,.7447],[.072,.7503],[.072,.7926],[.0719,.7982],[.0719,.8035],[.0719,.8088],[.0718,.8138],[.0717,.8187],[.0716,.8234],[.0714,.828],[.0713,.8323],[.0711,.8365],[.0709,.8406],[.0706,.8444],[.0704,.8481],[.0701,.8518],[.0697,.8555],[.0692,.8592],[.0687,.863],[.0681,.8669],[.0675,.8708],[.0667,.8747],[.0659,.8787],[.065,.8828],[.0641,.8869],[.063,.891],[.0619,.8952],[.0607,.8994],[.0594,.9034],[.0579,.9072],[.0564,.9109],[.0547,.9144],[.0529,.9177],[.051,.9209],[.049,.9239],[.0468,.9268],[.0446,.9295],[.0422,.932],[.0397,.9344],[.0371,.9366],[.0343,.9387],[.0314,.9407],[.0285,.9425],[.0253,.9442],[.0221,.9458],[.0187,.9472],[.0152,.9485],[.0116,.9497],[.0079,.9507],[.004,.9516],[0,.9524],[0,.9577],[.0115,.9575],[.0229,.9569],[.034,.956],[.0449,.9546],[.0556,.9529],[.0661,.9508],[.0764,.9483],[.0865,.9454],[.0964,.9422],[.1061,.9386],[.1156,.9346],[.1249,.9302],[.1343,.9346],[.1441,.9386],[.1544,.9422],[.1651,.9454],[.1762,.9483],[.1878,.9508],[.1999,.9529],[.2123,.9546],[.2253,.956],[.2386,.9569],[.2524,.9575],[.2667,.9577],[.2711,.9577],[.2755,.9576],[.2799,.9575],[.2844,.9574],[.2888,.9572],[.2933,.957],[.2977,.9568],[.3022,.9565],[.3066,.9562],[.3111,.9558],[.3156,.9554],[.3201,.955],[.3245,.9546],[.3287,.9542],[.3326,.9538],[.3364,.9534],[.3399,.9531],[.3433,.9528],[.3464,.9525],[.3493,.9522],[.352,.952],[.3544,.9517],[.3567,.9515],[.3587,.9513],[.3607,.9512],[.3627,.9511],[.3646,.951],[.3667,.951],[.3687,.951],[.3708,.9511],[.3729,.9512],[.375,.9513],[.3771,.9515],[.3792,.9518],[.3814,.9521],[.3836,.9524],[.3858,.9528],[.3879,.9533],[.3899,.9538],[.3918,.9545],[.3937,.9552],[.3955,.9561],[.3972,.957],[.3989,.958],[.4005,.9591],[.402,.9603],[.4034,.9616],[.4048,.963],[.4061,.9644],[.4075,.966],[.4089,.9678],[.4103,.9697],[.4118,.9717],[.4134,.9738],[.4149,.9761],[.4165,.9785],[.4182,.981],[.4198,.9837],[.4215,.9865],[.4233,.9894],[.4286,.9894],[.4274,.9837],[.4262,.9777],[.4248,.9715],[.4233,.9651],[.4216,.9585],[.4198,.9517],[.4179,.9447],[.4159,.9374],[.4137,.93],[.4114,.9223],[.4089,.9144],[.4063,.9063],[.4037,.8982],[.4012,.89],[.3988,.8818],[.3965,.8737],[.3942,.8655],[.3921,.8574],[.39,.8493],[.388,.8412],[.3861,.8331],[.3843,.8251],[.3826,.817],[.381,.809],[.3794,.8008],[.378,.7924],[.3768,.7837],[.3757,.7747],[.3747,.7655],[.3738,.756],[.3731,.7462],[.3725,.7361],[.372,.7258],[.3717,.7152],[.3715,.7043],[.3714,.6931],[.3556,.6931],[.3554,.7137],[.355,.7333],[.3543,.7521],[.3533,.7699],[.3521,.7869],[.3505,.8029],[.3487,.8181],[.3466,.8323],[.3442,.8457],[.3416,.8582],[.3387,.8697],[.3354,.8804],[.3319,.8902],[.328,.8992],[.3237,.9073],[.319,.9145],[.3139,.9209],[.3085,.9265],[.3026,.9311],[.2964,.935],[.2898,.938],[.2828,.9401],[.2755,.9414],[.2677,.9418],[.2606,.9415],[.2538,.9406],[.2473,.939],[.241,.9369],[.2351,.9341],[.2294,.9307],[.2239,.9267],[.2188,.922],[.214,.9168],[.2094,.9109],[.2051,.9045],[.2011,.8974],[.1973,.8898],[.1939,.8821],[.1909,.8741],[.1881,.866],[.1857,.8576],[.1836,.8489],[.1818,.8401],[.1804,.831],[.1792,.8218],[.1784,.8123],[.1779,.8025],[.1778,.7926],[.1778,.7503]],holes:[],island:!1},{outer:[[.6804,.7503],[.6804,.7447],[.6805,.7393],[.6805,.7342],[.6806,.7292],[.6807,.7243],[.6808,.7197],[.681,.7153],[.6811,.711],[.6813,.7069],[.6815,.703],[.6818,.6993],[.682,.6958],[.6823,.6923],[.6827,.6888],[.6831,.6852],[.6837,.6816],[.6843,.6779],[.6849,.6742],[.6857,.6704],[.6865,.6666],[.6874,.6627],[.6883,.6588],[.6894,.6548],[.6905,.6508],[.6917,.6468],[.693,.643],[.6944,.6393],[.696,.6358],[.6977,.6324],[.6995,.6292],[.7014,.6262],[.7034,.6233],[.7056,.6205],[.7078,.6179],[.7102,.6155],[.7127,.6132],[.7153,.6111],[.7181,.6091],[.7209,.6072],[.7239,.6054],[.727,.6038],[.7303,.6022],[.7337,.6009],[.7372,.5996],[.7408,.5984],[.7445,.5974],[.7484,.5965],[.7524,.5958],[.7524,.5926],[.7524,.5894],[.7484,.5887],[.7445,.5878],[.7408,.5867],[.7372,.5856],[.7337,.5843],[.7303,.5829],[.727,.5814],[.7239,.5798],[.7209,.578],[.7181,.5761],[.7153,.5741],[.7127,.572],[.7102,.5697],[.7078,.5672],[.7056,.5646],[.7034,.5619],[.7014,.559],[.6995,.556],[.6977,.5527],[.696,.5494],[.6944,.5459],[.693,.5422],[.6917,.5384],[.6905,.5344],[.6894,.5304],[.6883,.5264],[.6874,.5225],[.6865,.5186],[.6857,.5148],[.6849,.511],[.6843,.5073],[.6837,.5036],[.6831,.5],[.6827,.4964],[.6823,.4929],[.682,.4894],[.6818,.4859],[.6815,.4822],[.6813,.4783],[.6811,.4742],[.681,.4699],[.6808,.4655],[.6807,.4608],[.6806,.456],[.6805,.451],[.6805,.4458],[.6804,.4405],[.6804,.4349],[.6804,.3291],[.681,.3053],[.6826,.2835],[.6853,.2638],[.689,.2462],[.6938,.2307],[.6997,.2172],[.7067,.2058],[.7148,.1965],[.7239,.1892],[.7341,.184],[.7453,.1809],[.7577,.1799],[.7631,.1801],[.7684,.1807],[.7735,.1816],[.7786,.183],[.7835,.1848],[.7884,.1869],[.7931,.1894],[.7976,.1924],[.8021,.1957],[.8065,.1994],[.8107,.2035],[.8148,.2079],[.8188,.2128],[.8226,.218],[.8264,.2236],[.8299,.2296],[.8334,.236],[.8366,.2427],[.8398,.2498],[.8428,.2573],[.8457,.2652],[.8484,.2734],[.851,.282],[.8534,.291],[.8558,.3001],[.858,.3092],[.8602,.3181],[.8622,.327],[.8641,.3358],[.866,.3444],[.8678,.353],[.8694,.3616],[.871,.37],[.8725,.3783],[.8738,.3866],[.8751,.3947],[.8764,.403],[.8776,.4117],[.8788,.4207],[.8801,.4301],[.8813,.4399],[.8825,.45],[.8838,.4605],[.885,.4714],[.8862,.4826],[.8875,.4942],[.8887,.5062],[.8899,.5185],[.9058,.5185],[.902,.4763],[.8994,.4365],[.8981,.3991],[.8979,.364],[.899,.3313],[.9013,.3011],[.9048,.2731],[.9096,.2476],[.9155,.2245],[.9227,.2037],[.9311,.1853],[.9407,.1693],[.9407,.164],[.7577,.164],[.7453,.1642],[.7332,.1648],[.7214,.1657],[.7098,.1671],[.6986,.1688],[.6876,.1709],[.6769,.1734],[.6664,.1762],[.6563,.1795],[.6464,.1831],[.6368,.1871],[.6275,.1915],[.6182,.1871],[.6088,.1831],[.5991,.1795],[.5892,.1762],[.5791,.1734],[.5688,.1709],[.5583,.1688],[.5476,.1671],[.5366,.1657],[.5255,.1648],[.5142,.1642],[.5026,.164],[.5026,.1693],[.5066,.1701],[.5105,.171],[.5143,.172],[.5179,.1732],[.5214,.1745],[.5247,.1759],[.528,.1775],[.5311,.1792],[.5341,.181],[.537,.183],[.5397,.1851],[.5423,.1873],[.5448,.1897],[.5472,.1922],[.5495,.1949],[.5516,.1978],[.5536,.2008],[.5556,.204],[.5573,.2073],[.559,.2108],[.5606,.2145],[.562,.2183],[.5633,.2223],[.5646,.2265],[.5657,.2307],[.5667,.2348],[.5677,.2389],[.5685,.243],[.5694,.247],[.5701,.2509],[.5708,.2548],[.5714,.2587],[.5719,.2625],[.5723,.2662],[.5727,.2699],[.573,.2735],[.5733,.2772],[.5735,.2811],[.5737,.2852],[.5739,.2894],[.5741,.2937],[.5742,.2983],[.5743,.303],[.5744,.3079],[.5745,.3129],[.5746,.3182],[.5746,.3235],[.5746,.3291],[.5746,.4349],[.5746,.4405],[.5746,.4458],[.5745,.451],[.5744,.456],[.5743,.4608],[.5742,.4655],[.5741,.4699],[.5739,.4742],[.5737,.4783],[.5735,.4822],[.5733,.4859],[.573,.4894],[.5727,.4929],[.5723,.4964],[.5719,.5],[.5714,.5036],[.5708,.5073],[.5701,.511],[.5694,.5148],[.5685,.5186],[.5677,.5225],[.5667,.5264],[.5657,.5304],[.5646,.5344],[.5633,.5384],[.562,.5422],[.5606,.5459],[.559,.5494],[.5573,.5527],[.5556,.556],[.5536,.559],[.5516,.5619],[.5495,.5646],[.5472,.5672],[.5448,.5697],[.5423,.572],[.5397,.5741],[.537,.5761],[.5341,.578],[.5311,.5798],[.528,.5814],[.5247,.5829],[.5214,.5843],[.5179,.5856],[.5143,.5867],[.5105,.5878],[.5066,.5887],[.5026,.5894],[.5026,.5926],[.5026,.5958],[.5066,.5965],[.5105,.5974],[.5143,.5984],[.5179,.5996],[.5214,.6009],[.5247,.6022],[.528,.6038],[.5311,.6054],[.5341,.6072],[.537,.6091],[.5397,.6111],[.5423,.6132],[.5448,.6155],[.5472,.6179],[.5495,.6205],[.5516,.6233],[.5536,.6262],[.5556,.6292],[.5573,.6324],[.559,.6358],[.5606,.6393],[.562,.643],[.5633,.6468],[.5646,.6508],[.5657,.6548],[.5667,.6588],[.5677,.6627],[.5685,.6666],[.5694,.6704],[.5701,.6742],[.5708,.6779],[.5714,.6816],[.5719,.6852],[.5723,.6888],[.5727,.6923],[.573,.6958],[.5733,.6993],[.5735,.703],[.5737,.7069],[.5739,.711],[.5741,.7153],[.5742,.7197],[.5743,.7243],[.5744,.7292],[.5745,.7342],[.5746,.7393],[.5746,.7447],[.5746,.7503],[.5746,.7926],[.5746,.7978],[.5746,.8029],[.5745,.8078],[.5744,.8126],[.5743,.8172],[.5742,.8217],[.5741,.826],[.5739,.8302],[.5737,.8343],[.5735,.8382],[.5733,.8419],[.573,.8455],[.5727,.8491],[.5724,.8527],[.5719,.8564],[.5714,.8601],[.5709,.864],[.5702,.8679],[.5695,.8718],[.5688,.8758],[.568,.8799],[.5671,.8841],[.5661,.8883],[.5651,.8926],[.564,.8968],[.5627,.9009],[.5613,.9049],[.5598,.9086],[.5581,.9123],[.5563,.9157],[.5544,.9191],[.5524,.9222],[.5502,.9252],[.5479,.9281],[.5454,.9308],[.5429,.9333],[.5402,.9357],[.5373,.938],[.5344,.9401],[.5313,.942],[.5282,.9438],[.5249,.9455],[.5215,.947],[.5179,.9484],[.5143,.9496],[.5105,.9507],[.5066,.9516],[.5026,.9524],[.5026,.9577],[.5142,.9575],[.5255,.9569],[.5366,.956],[.5476,.9546],[.5583,.9529],[.5688,.9508],[.5791,.9483],[.5892,.9454],[.5991,.9422],[.6088,.9386],[.6182,.9346],[.6275,.9302],[.6368,.9346],[.6463,.9386],[.656,.9422],[.6658,.9454],[.6759,.9483],[.6862,.9508],[.6968,.9529],[.7075,.9546],[.7184,.956],[.7295,.9569],[.7408,.9575],[.7524,.9577],[.7524,.9524],[.7484,.9516],[.7445,.9507],[.7407,.9496],[.7371,.9484],[.7336,.947],[.7302,.9455],[.7269,.9438],[.7237,.942],[.7206,.9401],[.7177,.938],[.7149,.9357],[.7122,.9333],[.7096,.9308],[.7071,.9281],[.7048,.9252],[.7026,.9222],[.7006,.9191],[.6987,.9157],[.6969,.9123],[.6952,.9086],[.6937,.9049],[.6923,.9009],[.6911,.8968],[.6899,.8926],[.6889,.8883],[.688,.8841],[.6871,.8799],[.6862,.8758],[.6855,.8718],[.6848,.8679],[.6842,.864],[.6836,.8601],[.6831,.8564],[.6827,.8527],[.6823,.8491],[.682,.8455],[.6818,.8419],[.6815,.8382],[.6813,.8343],[.6811,.8302],[.681,.826],[.6808,.8217],[.6807,.8172],[.6806,.8126],[.6805,.8078],[.6805,.8029],[.6804,.7978],[.6804,.7926]],holes:[],island:!1},{outer:[[1.4942,.4349],[1.5185,.3291],[1.5197,.3235],[1.521,.3182],[1.5222,.3129],[1.5234,.3079],[1.5246,.303],[1.5258,.2983],[1.527,.2937],[1.5282,.2894],[1.5293,.2852],[1.5305,.2811],[1.5317,.2772],[1.5328,.2735],[1.534,.2699],[1.5353,.2662],[1.5366,.2625],[1.538,.2587],[1.5395,.2549],[1.5411,.2511],[1.5428,.2472],[1.5446,.2432],[1.5464,.2392],[1.5483,.2352],[1.5503,.2311],[1.5524,.227],[1.5545,.2229],[1.5568,.219],[1.5591,.2152],[1.5615,.2116],[1.564,.2081],[1.5665,.2048],[1.5692,.2016],[1.5719,.1985],[1.5747,.1956],[1.5776,.1929],[1.5806,.1903],[1.5836,.1878],[1.5867,.1855],[1.59,.1833],[1.5933,.1813],[1.5967,.1794],[1.6002,.1777],[1.6038,.1761],[1.6075,.1746],[1.6113,.1733],[1.6152,.1721],[1.6192,.171],[1.6233,.1701],[1.6275,.1693],[1.6286,.164],[1.6166,.1642],[1.6049,.1648],[1.5932,.1657],[1.5817,.1671],[1.5703,.1688],[1.559,.1709],[1.5479,.1734],[1.5369,.1762],[1.526,.1795],[1.5153,.1831],[1.5047,.1871],[1.4942,.1915],[1.4861,.1871],[1.4777,.1831],[1.4689,.1795],[1.4598,.1762],[1.4505,.1734],[1.4407,.1709],[1.4307,.1688],[1.4203,.1671],[1.4097,.1657],[1.3986,.1648],[1.3873,.1642],[1.3757,.164],[1.3746,.1693],[1.3784,.1701],[1.3821,.171],[1.3856,.172],[1.3889,.1732],[1.3922,.1745],[1.3952,.1759],[1.3982,.1775],[1.4009,.1792],[1.4036,.181],[1.4061,.183],[1.4084,.1851],[1.4106,.1873],[1.4126,.1897],[1.4145,.1922],[1.4162,.1949],[1.4177,.1978],[1.4191,.2009],[1.4202,.2041],[1.4213,.2075],[1.4221,.2111],[1.4228,.2148],[1.4233,.2187],[1.4236,.2227],[1.4238,.227],[1.4239,.2313],[1.4239,.2355],[1.4238,.2396],[1.4238,.2437],[1.4236,.2478],[1.4234,.2517],[1.4232,.2556],[1.4229,.2594],[1.4225,.2632],[1.4221,.2669],[1.4217,.2705],[1.4212,.2741],[1.4206,.2777],[1.42,.2815],[1.4192,.2854],[1.4185,.2896],[1.4176,.2939],[1.4167,.2984],[1.4157,.3031],[1.4146,.3079],[1.4134,.313],[1.4122,.3182],[1.4109,.3235],[1.4095,.3291],[1.4021,.3587],[1.3989,.3713],[1.3954,.3835],[1.3914,.3954],[1.3871,.4069],[1.3823,.4182],[1.3772,.4291],[1.3718,.4397],[1.3659,.45],[1.3597,.4599],[1.353,.4695],[1.346,.4789],[1.3386,.4878],[1.3309,.4964],[1.3231,.5045],[1.315,.5122],[1.3068,.5193],[1.2983,.526],[1.2897,.5323],[1.2809,.538],[1.2718,.5433],[1.2626,.5481],[1.2532,.5525],[1.2436,.5564],[1.2339,.5598],[1.1841,.3429],[1.182,.3329],[1.1804,.323],[1.1792,.3132],[1.1784,.3035],[1.178,.2939],[1.178,.2844],[1.1785,.275],[1.1794,.2657],[1.1808,.2565],[1.1825,.2475],[1.1847,.2385],[1.1873,.2296],[1.1903,.2211],[1.1938,.2133],[1.1976,.206],[1.2019,.1994],[1.2066,.1934],[1.2116,.1881],[1.2171,.1834],[1.223,.1793],[1.2294,.1759],[1.2361,.173],[1.2432,.1709],[1.2508,.1693],[1.2497,.164],[1.2381,.1642],[1.2267,.1648],[1.2157,.1657],[1.2051,.1671],[1.1947,.1688],[1.1847,.1709],[1.1749,.1734],[1.1655,.1762],[1.1565,.1795],[1.1477,.1831],[1.1393,.1871],[1.1312,.1915],[1.1208,.1871],[1.1102,.1831],[1.0996,.1795],[1.0889,.1762],[1.0781,.1734],[1.0672,.1709],[1.0562,.1688],[1.0451,.1671],[1.034,.1657],[1.0228,.1648],[1.0114,.1642],[1,.164],[1.0011,.1693],[1.0096,.1708],[1.0181,.1729],[1.0265,.1756],[1.0348,.1788],[1.043,.1826],[1.0511,.1869],[1.059,.1918],[1.0669,.1973],[1.0747,.2033],[1.0823,.21],[1.0899,.2171],[1.0974,.2249],[1.1045,.2329],[1.1113,.2411],[1.1176,.2494],[1.1235,.2578],[1.1289,.2664],[1.1339,.275],[1.1384,.2837],[1.1425,.2926],[1.1462,.3016],[1.1494,.3106],[1.1522,.3198],[1.1545,.3291],[1.2095,.5651],[1.2077,.5654],[1.2058,.5657],[1.2037,.566],[1.2015,.5663],[1.1992,.5665],[1.1968,.5667],[1.1943,.5668],[1.1917,.567],[1.1889,.5671],[1.186,.5671],[1.183,.5672],[1.1799,.5672],[1.1734,.5669],[1.1673,.5662],[1.1615,.565],[1.1562,.5633],[1.1513,.561],[1.1467,.5583],[1.1425,.5551],[1.1387,.5514],[1.1354,.5473],[1.1323,.5426],[1.1297,.5374],[1.1275,.5317],[1.1258,.5257],[1.1247,.5194],[1.1242,.5128],[1.1244,.5059],[1.1252,.4988],[1.1266,.4914],[1.1286,.4837],[1.1313,.4758],[1.1346,.4676],[1.1385,.4591],[1.143,.4503],[1.1481,.4413],[1.1471,.4402],[1.1369,.4402],[1.1272,.4408],[1.118,.4422],[1.1092,.4442],[1.1008,.4468],[1.093,.4501],[1.0856,.4541],[1.0787,.4588],[1.0722,.4641],[1.0662,.4701],[1.0606,.4768],[1.0556,.4841],[1.0511,.4918],[1.0473,.4995],[1.0443,.5072],[1.042,.5149],[1.0404,.5226],[1.0396,.5303],[1.0394,.538],[1.04,.5457],[1.0414,.5535],[1.0434,.5612],[1.0462,.569],[1.0497,.5767],[1.0539,.5842],[1.0587,.5909],[1.0641,.5971],[1.0701,.6026],[1.0767,.6074],[1.0839,.6116],[1.0917,.6152],[1.1001,.6181],[1.1091,.6204],[1.1187,.622],[1.1289,.623],[1.1397,.6233],[1.1462,.6232],[1.1528,.6228],[1.1593,.6223],[1.1659,.6215],[1.1725,.6205],[1.1791,.6193],[1.1857,.6179],[1.1924,.6162],[1.199,.6144],[1.2057,.6123],[1.2124,.6099],[1.219,.6074],[1.2794,.8709],[1.2744,.8831],[1.2693,.8943],[1.2642,.9046],[1.259,.9138],[1.2538,.9221],[1.2484,.9294],[1.243,.9357],[1.2375,.941],[1.2319,.9453],[1.2263,.9486],[1.2206,.951],[1.2148,.9524],[1.2148,.9577],[1.2205,.9576],[1.2261,.9575],[1.2314,.9573],[1.2365,.957],[1.2414,.9567],[1.2462,.9562],[1.2507,.9557],[1.255,.9551],[1.2592,.9544],[1.2631,.9536],[1.2668,.9528],[1.2704,.9519],[1.2739,.9508],[1.2776,.9496],[1.2814,.9483],[1.2855,.9469],[1.2897,.9453],[1.294,.9435],[1.2986,.9416],[1.3033,.9396],[1.3082,.9375],[1.3132,.9352],[1.3184,.9327],[1.3238,.9302],[1.3247,.9307],[1.3257,.9313],[1.3268,.932],[1.3279,.9327],[1.329,.9334],[1.3303,.9343],[1.3316,.9351],[1.333,.936],[1.3344,.937],[1.3359,.938],[1.3375,.9391],[1.3392,.9402],[1.3408,.9413],[1.3424,.9424],[1.344,.9435],[1.3456,.9445],[1.3471,.9455],[1.3485,.9464],[1.35,.9473],[1.3514,.9482],[1.3527,.949],[1.3541,.9498],[1.3554,.9506],[1.3566,.9513],[1.3579,.952],[1.3591,.9527],[1.3604,.9533],[1.3618,.9539],[1.3632,.9545],[1.3646,.955],[1.366,.9555],[1.3674,.956],[1.3689,.9565],[1.3704,.9569],[1.372,.9573],[1.3735,.9577],[1.4212,.7503],[1.4224,.7447],[1.4236,.7393],[1.4248,.7342],[1.426,.7292],[1.4272,.7243],[1.4284,.7197],[1.4296,.7153],[1.4308,.711],[1.432,.7069],[1.4331,.703],[1.4343,.6993],[1.4354,.6958],[1.4366,.6923],[1.4379,.6888],[1.4392,.6852],[1.4406,.6816],[1.4421,.6779],[1.4437,.6742],[1.4453,.6704],[1.447,.6666],[1.4487,.6627],[1.4506,.6588],[1.4525,.6548],[1.4545,.6508],[1.4566,.6468],[1.4587,.643],[1.461,.6393],[1.4634,.6358],[1.4658,.6324],[1.4684,.6292],[1.471,.6262],[1.4738,.6233],[1.4766,.6205],[1.4796,.6179],[1.4826,.6155],[1.4857,.6132],[1.4889,.6111],[1.4922,.6091],[1.4956,.6072],[1.4991,.6054],[1.5027,.6038],[1.5063,.6022],[1.5101,.6009],[1.5139,.5996],[1.5179,.5984],[1.5219,.5974],[1.526,.5965],[1.5302,.5958],[1.5302,.5894],[1.5262,.5887],[1.5224,.5878],[1.5188,.5867],[1.5153,.5856],[1.512,.5843],[1.5089,.5829],[1.5059,.5814],[1.5031,.5798],[1.5005,.578],[1.498,.5761],[1.4958,.5741],[1.4937,.572],[1.4917,.5697],[1.4899,.5672],[1.4883,.5646],[1.4868,.5619],[1.4855,.559],[1.4844,.556],[1.4834,.5527],[1.4826,.5494],[1.4819,.5459],[1.4815,.5422],[1.4811,.5384],[1.481,.5344],[1.4809,.5304],[1.4809,.5264],[1.4809,.5225],[1.481,.5186],[1.4812,.5148],[1.4813,.511],[1.4816,.5073],[1.4819,.5036],[1.4822,.5],[1.4826,.4964],[1.4831,.4929],[1.4836,.4894],[1.4842,.4859],[1.4848,.4822],[1.4854,.4783],[1.4862,.4742],[1.487,.4699],[1.4878,.4655],[1.4887,.4608],[1.4897,.456],[1.4907,.451],[1.4918,.4458],[1.493,.4405]],holes:[[[1.3788,.4603],[1.3026,.7926],[1.3025,.7935],[1.3022,.7945],[1.302,.7955],[1.3018,.7966],[1.3015,.7978],[1.3012,.7991],[1.3009,.8004],[1.3005,.8018],[1.3002,.8032],[1.2998,.8047],[1.2994,.8063],[1.2989,.8079],[1.2985,.8096],[1.2981,.8112],[1.2977,.8127],[1.2974,.8141],[1.297,.8155],[1.2967,.8168],[1.2964,.818],[1.2961,.8192],[1.2959,.8203],[1.2956,.8214],[1.2954,.8224],[1.2952,.8233],[1.2423,.5968],[1.2565,.5891],[1.2702,.5807],[1.2834,.5716],[1.2961,.5619],[1.3082,.5515],[1.3198,.5405],[1.331,.5288],[1.3416,.5164],[1.3517,.5034],[1.3612,.4897],[1.3703,.4753]]],island:!1},{outer:[[2.0952,.7926],[2.095,.8021],[2.0943,.8114],[2.0932,.8206],[2.0915,.8296],[2.0895,.8386],[2.0869,.8474],[2.0839,.856],[2.0804,.8646],[2.0765,.8729],[2.0721,.8812],[2.0672,.8894],[2.0619,.8974],[2.0562,.905],[2.0503,.9121],[2.0442,.9187],[2.0379,.9246],[2.0313,.9301],[2.0245,.9349],[2.0174,.9392],[2.0102,.943],[2.0027,.9462],[1.995,.9488],[1.987,.9509],[1.9788,.9524],[1.9788,.9577],[1.9904,.9575],[2.0017,.9569],[2.0128,.956],[2.0238,.9546],[2.0345,.9529],[2.045,.9508],[2.0553,.9483],[2.0654,.9454],[2.0753,.9422],[2.085,.9386],[2.0944,.9346],[2.1037,.9302],[2.113,.9346],[2.1225,.9386],[2.1321,.9422],[2.142,.9454],[2.1521,.9483],[2.1624,.9508],[2.1729,.9529],[2.1837,.9546],[2.1946,.956],[2.2057,.9569],[2.217,.9575],[2.2286,.9577],[2.2286,.9524],[2.2204,.9509],[2.2125,.9488],[2.2049,.9462],[2.1975,.943],[2.1904,.9392],[2.1836,.9349],[2.177,.9301],[2.1707,.9246],[2.1647,.9187],[2.1589,.9121],[2.1534,.905],[2.1481,.8974],[2.1432,.8894],[2.1388,.8812],[2.1347,.8729],[2.1311,.8646],[2.1279,.856],[2.1251,.8474],[2.1228,.8386],[2.1209,.8296],[2.1194,.8206],[2.1183,.8114],[2.1177,.8021],[2.1175,.7926],[2.1175,.7503],[2.1175,.7447],[2.1175,.7393],[2.1176,.7342],[2.1176,.7292],[2.1177,.7243],[2.1179,.7197],[2.118,.7153],[2.1182,.711],[2.1184,.7069],[2.1186,.703],[2.1188,.6993],[2.119,.6958],[2.1193,.6923],[2.1197,.6888],[2.1202,.6852],[2.1207,.6816],[2.1213,.6779],[2.122,.6742],[2.1227,.6704],[2.1235,.6666],[2.1244,.6627],[2.1254,.6588],[2.1264,.6548],[2.1275,.6508],[2.1287,.6468],[2.13,.643],[2.1315,.6393],[2.133,.6358],[2.1347,.6324],[2.1365,.6292],[2.1384,.6262],[2.1404,.6233],[2.1426,.6205],[2.1449,.6179],[2.1472,.6155],[2.1497,.6132],[2.1524,.6111],[2.1551,.6091],[2.158,.6072],[2.161,.6054],[2.1641,.6038],[2.1673,.6022],[2.1707,.6009],[2.1742,.5996],[2.1778,.5984],[2.1816,.5974],[2.1854,.5965],[2.1894,.5958],[2.1894,.5894],[2.1841,.5884],[2.1789,.5871],[2.174,.5855],[2.1693,.5837],[2.1648,.5816],[2.1606,.5792],[2.1565,.5766],[2.1527,.5737],[2.1491,.5705],[2.1458,.567],[2.1426,.5633],[2.1397,.5593],[2.137,.5551],[2.1344,.5509],[2.1321,.5466],[2.1299,.5423],[2.128,.538],[2.1262,.5336],[2.1246,.5292],[2.1232,.5247],[2.122,.5202],[2.121,.5156],[2.1202,.511],[2.1196,.5063],[2.1191,.5016],[2.1186,.4966],[2.1183,.4914],[2.1179,.4859],[2.1177,.4803],[2.1175,.4745],[2.1173,.4684],[2.1172,.4621],[2.1172,.4557],[2.1172,.449],[2.1173,.442],[2.1175,.4349],[2.1196,.3291],[2.12,.3195],[2.1207,.31],[2.1219,.3007],[2.1235,.2915],[2.1254,.2825],[2.1278,.2737],[2.1305,.265],[2.1337,.2564],[2.1372,.248],[2.1412,.2398],[2.1455,.2317],[2.1503,.2238],[2.1553,.2162],[2.1607,.2092],[2.1663,.2027],[2.1721,.1968],[2.1783,.1915],[2.1847,.1866],[2.1913,.1824],[2.1982,.1787],[2.2054,.1755],[2.2129,.1729],[2.2206,.1708],[2.2286,.1693],[2.2286,.164],[2.217,.1642],[2.2057,.1648],[2.1946,.1657],[2.1837,.1671],[2.1729,.1688],[2.1624,.1709],[2.1521,.1734],[2.142,.1762],[2.1321,.1795],[2.1225,.1831],[2.113,.1871],[2.1037,.1915],[2.1004,.1883],[2.0968,.1852],[2.093,.1823],[2.0889,.1795],[2.0845,.177],[2.0799,.1746],[2.075,.1724],[2.0698,.1704],[2.0644,.1685],[2.0587,.1668],[2.0528,.1653],[2.0466,.164],[1.8148,.8233],[1.8148,.3291],[1.815,.3196],[1.8157,.3103],[1.8169,.3011],[1.8185,.2921],[1.8206,.2831],[1.8231,.2743],[1.8262,.2657],[1.8296,.2571],[1.8336,.2487],[1.838,.2405],[1.8428,.2323],[1.8481,.2243],[1.8538,.2167],[1.8597,.2096],[1.8658,.203],[1.8722,.1971],[1.8788,.1916],[1.8856,.1868],[1.8926,.1825],[1.8999,.1787],[1.9074,.1755],[1.9151,.1729],[1.923,.1708],[1.9312,.1693],[1.9312,.164],[1.9197,.1642],[1.9083,.1648],[1.8972,.1657],[1.8863,.1671],[1.8756,.1688],[1.8651,.1709],[1.8548,.1734],[1.8447,.1762],[1.8348,.1795],[1.8251,.1831],[1.8156,.1871],[1.8063,.1915],[1.7971,.1871],[1.7876,.1831],[1.7779,.1795],[1.768,.1762],[1.7579,.1734],[1.7476,.1709],[1.7371,.1688],[1.7264,.1671],[1.7155,.1657],[1.7044,.1648],[1.693,.1642],[1.6815,.164],[1.6815,.1693],[1.6895,.1708],[1.6972,.1729],[1.7046,.1755],[1.7118,.1787],[1.7187,.1824],[1.7254,.1866],[1.7318,.1915],[1.7379,.1968],[1.7438,.2027],[1.7494,.2092],[1.7547,.2162],[1.7598,.2238],[1.7645,.2317],[1.7689,.2398],[1.7728,.248],[1.7764,.2564],[1.7795,.265],[1.7823,.2737],[1.7846,.2825],[1.7866,.2915],[1.7882,.3007],[1.7893,.31],[1.7901,.3195],[1.7905,.3291],[1.7926,.4349],[1.7926,.4403],[1.7925,.4455],[1.7925,.4506],[1.7924,.4556],[1.7923,.4603],[1.7922,.4649],[1.7921,.4694],[1.7919,.4737],[1.7917,.4779],[1.7915,.4819],[1.7913,.4857],[1.791,.4894],[1.7907,.493],[1.7903,.4967],[1.7899,.5004],[1.7894,.5041],[1.7889,.5079],[1.7882,.5116],[1.7875,.5154],[1.7868,.5193],[1.7859,.5231],[1.7851,.527],[1.7841,.531],[1.7831,.5349],[1.7819,.5388],[1.7807,.5426],[1.7793,.5462],[1.7778,.5496],[1.7761,.5529],[1.7743,.5561],[1.7724,.5591],[1.7704,.562],[1.7682,.5647],[1.7659,.5673],[1.7634,.5697],[1.7608,.572],[1.7581,.5741],[1.7553,.5761],[1.7524,.578],[1.7493,.5798],[1.7461,.5814],[1.7429,.5829],[1.7394,.5843],[1.7359,.5856],[1.7323,.5867],[1.7285,.5878],[1.7246,.5887],[1.7206,.5894],[1.7206,.5958],[1.7246,.5965],[1.7285,.5974],[1.7322,.5984],[1.7359,.5996],[1.7394,.6009],[1.7427,.6022],[1.746,.6038],[1.7491,.6054],[1.7521,.6072],[1.755,.6091],[1.7577,.6111],[1.7603,.6132],[1.7628,.6155],[1.7652,.6179],[1.7675,.6205],[1.7696,.6233],[1.7716,.6262],[1.7735,.6292],[1.7753,.6324],[1.777,.6358],[1.7786,.6393],[1.78,.643],[1.7813,.6468],[1.7825,.6508],[1.7836,.6548],[1.7847,.6588],[1.7856,.6627],[1.7865,.6666],[1.7874,.6704],[1.7881,.6742],[1.7888,.6779],[1.7894,.6816],[1.7899,.6852],[1.7903,.6888],[1.7907,.6923],[1.791,.6958],[1.7913,.6993],[1.7915,.703],[1.7917,.7069],[1.7919,.711],[1.7921,.7153],[1.7922,.7197],[1.7923,.7243],[1.7924,.7292],[1.7925,.7342],[1.7925,.7393],[1.7926,.7447],[1.7926,.7503],[1.7926,.7926],[1.7924,.8021],[1.7917,.8114],[1.7907,.8206],[1.7892,.8296],[1.7873,.8386],[1.7849,.8474],[1.7822,.856],[1.779,.8646],[1.7753,.8729],[1.7713,.8812],[1.7668,.8894],[1.7619,.8974],[1.7567,.905],[1.7511,.9121],[1.7454,.9187],[1.7393,.9246],[1.733,.9301],[1.7265,.9349],[1.7196,.9392],[1.7125,.943],[1.7052,.9462],[1.6975,.9488],[1.6896,.9509],[1.6815,.9524],[1.6815,.9577],[1.6844,.9577],[1.6872,.9576],[1.6899,.9576],[1.6924,.9576],[1.6948,.9575],[1.6971,.9574],[1.6992,.9573],[1.7012,.9572],[1.7031,.9571],[1.7049,.9569],[1.7065,.9568],[1.7079,.9566],[1.7079,.9577],[1.719,.9575],[1.7298,.9569],[1.7405,.956],[1.7511,.9546],[1.7615,.9529],[1.7717,.9508],[1.7818,.9483],[1.7917,.9454],[1.8014,.9422],[1.811,.9386],[1.8204,.9346],[1.8296,.9302],[1.8361,.9341],[1.8422,.9377],[1.8479,.941],[1.8533,.944],[1.8582,.9468],[1.8627,.9492],[1.8668,.9514],[1.8705,.9532],[1.8739,.9548],[1.8768,.956],[1.8793,.957],[1.8815,.9577],[2.0952,.3471]],holes:[],island:!1},{outer:[[3.0614,.6423],[3.0603,.6212],[3.0509,.621],[3.0415,.6206],[3.0324,.6199],[3.0233,.6189],[3.0144,.6176],[3.0057,.616],[2.9971,.6141],[2.9886,.612],[2.9803,.6096],[2.9721,.6068],[2.964,.6038],[2.9561,.6005],[2.9484,.597],[2.9409,.5932],[2.9336,.5893],[2.9266,.5851],[2.9199,.5808],[2.9134,.5762],[2.9071,.5714],[2.9011,.5664],[2.8953,.5612],[2.8897,.5558],[2.8844,.5502],[2.8794,.5444],[2.8745,.5385],[2.8697,.5323],[2.8651,.5261],[2.8606,.5197],[2.8562,.5132],[2.852,.5065],[2.8479,.4997],[2.8439,.4927],[2.84,.4856],[2.8362,.4784],[2.8326,.471],[2.8291,.4635],[2.8258,.4559],[2.8227,.4482],[2.8199,.4405],[2.8173,.4327],[2.8149,.4248],[2.8128,.4169],[2.811,.409],[2.8093,.4009],[2.808,.3929],[2.8068,.3847],[2.8059,.3765],[2.8053,.3683],[2.8048,.36],[2.8045,.3517],[2.8043,.3434],[2.8042,.335],[2.8042,.3267],[2.8044,.3184],[2.8046,.31],[2.8051,.3017],[2.8056,.2934],[2.8062,.285],[2.807,.2766],[2.8079,.2683],[2.809,.2599],[2.8103,.2516],[2.8118,.2434],[2.8136,.2353],[2.8155,.2272],[2.8177,.2192],[2.8201,.2112],[2.8228,.2034],[2.8256,.1955],[2.8287,.1878],[2.8319,.1801],[2.8354,.1725],[2.8391,.165],[2.8429,.1576],[2.8468,.1504],[2.8509,.1433],[2.855,.1364],[2.8593,.1296],[2.8636,.123],[2.8681,.1165],[2.8728,.1102],[2.8775,.104],[2.8823,.098],[2.8873,.0921],[2.8924,.0863],[2.8978,.0808],[2.9034,.0755],[2.9092,.0704],[2.9153,.0654],[2.9216,.0607],[2.9281,.0562],[2.9348,.0519],[2.9418,.0477],[2.949,.0438],[2.9564,.04],[2.964,.0365],[2.9718,.0332],[2.9797,.0302],[2.9878,.0275],[2.9959,.025],[3.0041,.0229],[3.0124,.021],[3.0209,.0195],[3.0294,.0182],[3.038,.0172],[3.0468,.0164],[3.0556,.016],[3.0646,.0159],[3.0873,.0167],[3.109,.0191],[3.1296,.0231],[3.1491,.0287],[3.1675,.0359],[3.1849,.0447],[3.2012,.0551],[3.2165,.0671],[3.2306,.0808],[3.2437,.096],[3.2557,.1128],[3.2667,.1312],[3.2746,.1472],[3.2815,.1635],[3.2874,.1801],[3.2922,.1969],[3.296,.2141],[3.2987,.2315],[3.3004,.2492],[3.301,.2671],[3.3006,.2854],[3.2991,.3039],[3.2967,.3227],[3.2931,.3418],[3.2889,.3595],[3.284,.3763],[3.2783,.3921],[3.272,.4071],[3.2649,.4211],[3.2571,.4341],[3.2487,.4463],[3.2395,.4575],[3.2296,.4678],[3.219,.4772],[3.2078,.4856],[3.1958,.4931],[3.1903,.4962],[3.1847,.4989],[3.179,.5015],[3.1732,.5037],[3.1673,.5057],[3.1614,.5074],[3.1553,.5089],[3.1492,.5101],[3.143,.511],[3.1367,.5116],[3.1303,.512],[3.1238,.5122],[3.1149,.5118],[3.1063,.5106],[3.0983,.5087],[3.0907,.5059],[3.0835,.5024],[3.0767,.4981],[3.0704,.4931],[3.0646,.4872],[3.0591,.4806],[3.0541,.4732],[3.0496,.465],[3.0455,.4561],[3.042,.4467],[3.0392,.4374],[3.0371,.428],[3.0357,.4187],[3.0351,.4093],[3.0352,.4],[3.036,.3907],[3.0375,.3813],[3.0397,.372],[3.0427,.3626],[3.0464,.3533],[3.0508,.3439],[3.0558,.335],[3.0615,.3268],[3.0677,.3194],[3.0744,.3128],[3.0818,.3069],[3.0897,.3019],[3.0982,.2976],[3.1072,.2941],[3.1169,.2913],[3.1271,.2894],[3.1379,.2882],[3.1492,.2878],[3.1503,.2857],[3.145,.2779],[3.1392,.2708],[3.1327,.2644],[3.1257,.2587],[3.118,.2536],[3.1098,.2492],[3.1009,.2455],[3.0915,.2424],[3.0814,.2401],[3.0708,.2384],[3.0595,.2374],[3.0476,.237],[3.0355,.2375],[3.024,.2388],[3.013,.241],[3.0025,.2441],[2.9925,.2481],[2.9831,.2529],[2.9742,.2586],[2.9658,.2653],[2.9579,.2728],[2.9506,.2811],[2.9438,.2904],[2.9376,.3005],[2.932,.311],[2.9274,.3214],[2.9237,.3319],[2.9209,.3425],[2.919,.3531],[2.918,.3638],[2.9179,.3744],[2.9188,.3852],[2.9205,.396],[2.9232,.4068],[2.9267,.4177],[2.9312,.4286],[2.9379,.4419],[2.9457,.4542],[2.9545,.4656],[2.9644,.4761],[2.9753,.4856],[2.9873,.4942],[3.0004,.5018],[3.0145,.5085],[3.0296,.5143],[3.0459,.5191],[3.0631,.523],[3.0815,.5259],[3.085,.5263],[3.0886,.5266],[3.0921,.5269],[3.0957,.5271],[3.0993,.5273],[3.1029,.5275],[3.1065,.5277],[3.1102,.5278],[3.1138,.5279],[3.1175,.528],[3.1212,.528],[3.1249,.528],[3.1556,.5287],[3.1847,.5309],[3.2121,.5344],[3.2379,.5393],[3.262,.5457],[3.2844,.5534],[3.3052,.5626],[3.3243,.5732],[3.3417,.5852],[3.3575,.5986],[3.3717,.6134],[3.3841,.6296],[3.3907,.64],[3.3965,.6505],[3.4014,.6609],[3.4054,.6714],[3.4086,.6818],[3.4108,.6923],[3.4123,.7028],[3.4128,.7133],[3.4125,.7239],[3.4113,.7344],[3.4093,.745],[3.4063,.7556],[3.4029,.7632],[3.3992,.7702],[3.3952,.7767],[3.3911,.7825],[3.3867,.7877],[3.382,.7923],[3.3771,.7963],[3.372,.7998],[3.3667,.8026],[3.3611,.8048],[3.3553,.8064],[3.3492,.8074],[3.3429,.8072],[3.337,.8065],[3.3315,.8054],[3.3265,.8038],[3.3219,.8017],[3.3177,.7992],[3.314,.7962],[3.3106,.7928],[3.3077,.789],[3.3053,.7846],[3.3032,.7798],[3.3016,.7746],[3.3004,.7694],[3.2999,.7643],[3.2998,.7593],[3.3003,.7545],[3.3013,.7498],[3.3029,.7452],[3.305,.7408],[3.3077,.7365],[3.3109,.7323],[3.3147,.7283],[3.319,.7244],[3.3238,.7206],[3.3272,.7184],[3.3308,.7164],[3.3345,.7146],[3.3384,.713],[3.3424,.7116],[3.3466,.7103],[3.3509,.7093],[3.3553,.7084],[3.3599,.7077],[3.3647,.7073],[3.3696,.707],[3.3746,.7069],[3.3746,.7037],[3.3744,.7028],[3.3742,.7019],[3.3739,.701],[3.3737,.7],[3.3734,.699],[3.373,.698],[3.3726,.697],[3.3723,.6959],[3.3718,.6949],[3.3714,.6938],[3.3709,.6927],[3.3704,.6915],[3.3698,.6904],[3.3692,.6892],[3.3685,.688],[3.3677,.6867],[3.3669,.6854],[3.366,.6841],[3.365,.6828],[3.364,.6814],[3.3629,.68],[3.3618,.6786],[3.3605,.6771],[3.3593,.6757],[3.3579,.6742],[3.3564,.6728],[3.3548,.6714],[3.353,.67],[3.3512,.6687],[3.3492,.6675],[3.3471,.6662],[3.3449,.6651],[3.3426,.664],[3.3402,.6629],[3.3376,.6618],[3.3349,.6608],[3.3321,.6599],[3.3293,.6591],[3.3263,.6583],[3.3232,.6576],[3.3201,.657],[3.3168,.6565],[3.3134,.656],[3.31,.6557],[3.3064,.6554],[3.3028,.6552],[3.2991,.6551],[3.2952,.655],[3.2854,.6553],[3.2762,.6563],[3.2675,.6578],[3.2593,.66],[3.2516,.6627],[3.2444,.6661],[3.2378,.6701],[3.2317,.6748],[3.2262,.68],[3.2212,.6859],[3.2167,.6924],[3.2127,.6995],[3.2096,.7067],[3.2072,.7138],[3.2056,.7208],[3.2047,.7278],[3.2046,.7347],[3.2053,.7415],[3.2067,.7483],[3.2089,.755],[3.2119,.7616],[3.2156,.7681],[3.2201,.7746],[3.2254,.781],[3.2326,.7882],[3.2406,.7949],[3.2493,.8009],[3.2587,.8062],[3.2688,.811],[3.2796,.8151],[3.2912,.8186],[3.3035,.8214],[3.3165,.8236],[3.3302,.8252],[3.3446,.8261],[3.3598,.8265],[3.3723,.8261],[3.3842,.8249],[3.3958,.8229],[3.4068,.8201],[3.4174,.8165],[3.4275,.8122],[3.4372,.807],[3.4463,.8011],[3.455,.7943],[3.4633,.7868],[3.471,.7784],[3.4783,.7693],[3.485,.7594],[3.4907,.7494],[3.4953,.7394],[3.4989,.7292],[3.5014,.719],[3.5029,.7087],[3.5034,.6984],[3.5028,.6879],[3.5011,.6774],[3.4984,.6669],[3.4947,.6562],[3.4899,.6455],[3.4815,.6304],[3.4712,.6162],[3.4592,.6029],[3.4454,.5905],[3.4298,.5789],[3.4124,.5683],[3.3933,.5585],[3.3724,.5496],[3.3497,.5415],[3.3252,.5344],[3.2989,.5281],[3.2709,.5228],[3.2667,.5221],[3.2624,.5214],[3.2581,.5208],[3.2539,.5202],[3.2496,.5196],[3.2452,.519],[3.2409,.5185],[3.2366,.518],[3.2322,.5176],[3.2278,.5172],[3.2234,.5168],[3.219,.5164],[3.2329,.5124],[3.2464,.5079],[3.2594,.5029],[3.272,.4974],[3.2842,.4913],[3.2959,.4847],[3.3072,.4775],[3.318,.4698],[3.3285,.4616],[3.3385,.4529],[3.348,.4437],[3.3571,.4339],[3.3657,.4237],[3.3736,.4134],[3.3808,.4029],[3.3874,.3923],[3.3932,.3815],[3.3984,.3705],[3.4029,.3594],[3.4068,.348],[3.4099,.3365],[3.4124,.3249],[3.4142,.3131],[3.4153,.3011],[3.4159,.289],[3.416,.277],[3.4156,.2651],[3.4147,.2532],[3.4133,.2414],[3.4115,.2296],[3.4092,.2179],[3.4064,.2063],[3.4031,.1947],[3.3994,.1832],[3.3952,.1717],[3.3905,.1603],[3.3851,.1491],[3.379,.1382],[3.3721,.1276],[3.3644,.1173],[3.3559,.1073],[3.3466,.0976],[3.3365,.0882],[3.3256,.0792],[3.3139,.0704],[3.3014,.062],[3.2881,.0539],[3.2741,.046],[3.2594,.0387],[3.2441,.032],[3.2284,.0259],[3.2121,.0205],[3.1953,.0157],[3.178,.0115],[3.1602,.008],[3.1419,.0051],[3.1231,.0029],[3.1037,.0013],[3.0839,3e-4],[3.0635,0],[3.049,2e-4],[3.0347,7e-4],[3.0206,.0015],[3.0068,.0027],[2.9931,.0042],[2.9798,.0061],[2.9666,.0083],[2.9537,.0108],[2.941,.0137],[2.9285,.0169],[2.9163,.0205],[2.9042,.0243],[2.8925,.0285],[2.8812,.0329],[2.8702,.0375],[2.8596,.0423],[2.8494,.0474],[2.8396,.0526],[2.8301,.0581],[2.821,.0638],[2.8123,.0698],[2.8039,.0759],[2.796,.0823],[2.7884,.0889],[2.7811,.0957],[2.774,.1026],[2.7673,.1098],[2.7607,.1171],[2.7544,.1246],[2.7484,.1323],[2.7426,.1401],[2.7371,.1481],[2.7318,.1563],[2.7268,.1647],[2.722,.1733],[2.7175,.182],[2.7132,.1908],[2.7093,.1997],[2.7057,.2086],[2.7024,.2176],[2.6994,.2266],[2.6967,.2356],[2.6943,.2446],[2.6923,.2537],[2.6906,.2629],[2.6892,.272],[2.6881,.2812],[2.6873,.2905],[2.6868,.2997],[2.6866,.309],[2.6867,.3183],[2.6871,.3276],[2.6878,.3369],[2.6888,.3462],[2.69,.3555],[2.6915,.3648],[2.6934,.3741],[2.6955,.3834],[2.6979,.3928],[2.7005,.4021],[2.7035,.4114],[2.7067,.4206],[2.7101,.4296],[2.7138,.4385],[2.7178,.4473],[2.722,.456],[2.7264,.4645],[2.7311,.4729],[2.736,.4812],[2.7412,.4893],[2.7467,.4974],[2.7524,.5053],[2.7584,.5131],[2.7647,.5206],[2.7713,.5281],[2.7782,.5353],[2.7854,.5424],[2.793,.5493],[2.8009,.5561],[2.8091,.5627],[2.8176,.5691],[2.8264,.5753],[2.8355,.5814],[2.845,.5873],[2.8547,.593],[2.8646,.5983],[2.8747,.6034],[2.885,.6081],[2.8955,.6125],[2.9062,.6167],[2.9171,.6205],[2.9282,.624],[2.9395,.6272],[2.951,.6301],[2.9627,.6326],[2.9746,.6349],[2.9651,.6381],[2.9559,.6416],[2.947,.6454],[2.9384,.6496],[2.9302,.6541],[2.9224,.659],[2.9148,.6642],[2.9076,.6697],[2.9007,.6756],[2.8941,.6818],[2.8879,.6884],[2.882,.6952],[2.8765,.7023],[2.8715,.7095],[2.8669,.7168],[2.8628,.7241],[2.8592,.7315],[2.8561,.739],[2.8534,.7466],[2.8512,.7543],[2.8495,.762],[2.8482,.7698],[2.8474,.7777],[2.8471,.7857],[2.8471,.7937],[2.8475,.8017],[2.8481,.8096],[2.8491,.8175],[2.8503,.8254],[2.8519,.8332],[2.8537,.841],[2.8558,.8487],[2.8582,.8564],[2.8609,.8641],[2.8639,.8718],[2.8672,.8794],[2.8709,.8868],[2.875,.8941],[2.8795,.9012],[2.8845,.908],[2.8899,.9146],[2.8958,.921],[2.9021,.9272],[2.9088,.9332],[2.916,.939],[2.9236,.9445],[2.9317,.9499],[2.9402,.955],[2.9491,.9598],[2.9582,.9642],[2.9676,.9682],[2.9772,.9718],[2.9871,.9749],[2.9972,.9776],[3.0076,.9799],[3.0183,.9818],[3.0292,.9833],[3.0404,.9843],[3.0518,.985],[3.0635,.9852],[3.0683,.9851],[3.0735,.9849],[3.0792,.9846],[3.0853,.9841],[3.0918,.9835],[3.0988,.9828],[3.1062,.9819],[3.1141,.981],[3.1223,.9798],[3.131,.9786],[3.1402,.9772],[3.1497,.9757],[3.1594,.9742],[3.1686,.9728],[3.1776,.9717],[3.1862,.9707],[3.1945,.9699],[3.2024,.9693],[3.21,.9689],[3.2172,.9686],[3.2241,.9685],[3.2307,.9686],[3.237,.9689],[3.2429,.9693],[3.2485,.97],[3.2538,.971],[3.2588,.9724],[3.2636,.9741],[3.2681,.9762],[3.2724,.9786],[3.2763,.9813],[3.28,.9844],[3.2834,.9878],[3.2866,.9915],[3.2895,.9956],[3.2921,1],[3.2974,1],[3.2962,.9943],[3.2949,.9887],[3.2934,.983],[3.2917,.9773],[3.2898,.9716],[3.2877,.9659],[3.2854,.9601],[3.283,.9544],[3.2804,.9486],[3.2776,.9428],[3.2746,.937],[3.2714,.9312],[3.2682,.9255],[3.2649,.9198],[3.2616,.9143],[3.2583,.9089],[3.255,.9036],[3.2517,.8984],[3.2484,.8934],[3.2451,.8884],[3.2418,.8836],[3.2384,.8789],[3.2351,.8743],[3.2317,.8698],[3.2284,.8653],[3.2251,.8605],[3.2217,.8555],[3.2184,.8502],[3.2151,.8447],[3.2118,.8389],[3.2085,.8329],[3.2052,.8266],[3.2019,.82],[3.1986,.8133],[3.1953,.8062],[3.1921,.7989],[3.1889,.7915],[3.1859,.784],[3.183,.7763],[3.1804,.7686],[3.1779,.7608],[3.1755,.7529],[3.1734,.7449],[3.1714,.7369],[3.1695,.7287],[3.1679,.7205],[3.1664,.7121],[3.1651,.7037],[3.1492,.7037],[3.1518,.7246],[3.1539,.7446],[3.1555,.7637],[3.1566,.7818],[3.1573,.7991],[3.1574,.8155],[3.1571,.8309],[3.1563,.8455],[3.155,.8592],[3.1532,.8719],[3.1509,.8838],[3.1481,.8947],[3.1448,.9048],[3.1408,.9139],[3.1361,.9223],[3.1307,.9297],[3.1247,.9362],[3.118,.9419],[3.1106,.9467],[3.1025,.9507],[3.0938,.9537],[3.0844,.9559],[3.0743,.9572],[3.0635,.9577],[3.0564,.9575],[3.0495,.9568],[3.0429,.9557],[3.0366,.9541],[3.0305,.9522],[3.0246,.9497],[3.019,.9469],[3.0136,.9436],[3.0085,.9398],[3.0037,.9356],[2.9991,.931],[2.9947,.9259],[2.9906,.9205],[2.9869,.9149],[2.9834,.9092],[2.9803,.9032],[2.9775,.897],[2.975,.8906],[2.9728,.884],[2.971,.8772],[2.9694,.8703],[2.9682,.8631],[2.9673,.8557],[2.9667,.8481],[2.9663,.8405],[2.9661,.8328],[2.966,.8251],[2.9661,.8175],[2.9664,.8098],[2.9668,.8021],[2.9674,.7944],[2.9681,.7868],[2.9689,.7791],[2.97,.7714],[2.9712,.7638],[2.9725,.7561],[2.974,.7485],[2.9758,.7411],[2.9777,.7339],[2.98,.7268],[2.9824,.7199],[2.9851,.7132],[2.9879,.7067],[2.9911,.7004],[2.9944,.6942],[2.998,.6882],[3.0018,.6824],[3.0058,.6767],[3.01,.6714],[3.0143,.6665],[3.0186,.6621],[3.023,.6581],[3.0276,.6545],[3.0321,.6515],[3.0368,.6488],[3.0416,.6466],[3.0464,.6449],[3.0513,.6436],[3.0563,.6427]],holes:[],island:!1},{outer:[[4.2286,.7926],[4.2283,.8021],[4.2276,.8114],[4.2265,.8206],[4.2249,.8296],[4.2228,.8386],[4.2202,.8474],[4.2172,.856],[4.2138,.8646],[4.2098,.8729],[4.2054,.8812],[4.2006,.8894],[4.1952,.8974],[4.1896,.905],[4.1837,.9121],[4.1775,.9187],[4.1712,.9246],[4.1646,.9301],[4.1578,.9349],[4.1508,.9392],[4.1435,.943],[4.136,.9462],[4.1283,.9488],[4.1203,.9509],[4.1122,.9524],[4.1122,.9577],[4.1237,.9575],[4.135,.9569],[4.1462,.956],[4.1571,.9546],[4.1678,.9529],[4.1783,.9508],[4.1886,.9483],[4.1987,.9454],[4.2086,.9422],[4.2183,.9386],[4.2278,.9346],[4.237,.9302],[4.2463,.9346],[4.2558,.9386],[4.2655,.9422],[4.2754,.9454],[4.2855,.9483],[4.2958,.9508],[4.3063,.9529],[4.317,.9546],[4.3279,.956],[4.339,.9569],[4.3504,.9575],[4.3619,.9577],[4.3619,.9524],[4.3537,.9509],[4.3459,.9488],[4.3382,.9462],[4.3309,.943],[4.3238,.9392],[4.3169,.9349],[4.3104,.9301],[4.3041,.9246],[4.298,.9187],[4.2922,.9121],[4.2867,.905],[4.2815,.8974],[4.2766,.8894],[4.2721,.8812],[4.2681,.8729],[4.2644,.8646],[4.2612,.856],[4.2585,.8474],[4.2561,.8386],[4.2542,.8296],[4.2527,.8206],[4.2516,.8114],[4.251,.8021],[4.2508,.7926],[4.2508,.7503],[4.2508,.7447],[4.2508,.7393],[4.2509,.7342],[4.251,.7292],[4.2511,.7243],[4.2512,.7197],[4.2513,.7153],[4.2515,.711],[4.2517,.7069],[4.2519,.703],[4.2521,.6993],[4.2524,.6958],[4.2527,.6923],[4.2531,.6888],[4.2535,.6852],[4.254,.6816],[4.2546,.6779],[4.2553,.6742],[4.256,.6704],[4.2568,.6666],[4.2577,.6627],[4.2587,.6588],[4.2597,.6548],[4.2608,.6508],[4.2621,.6468],[4.2634,.643],[4.2648,.6393],[4.2664,.6358],[4.268,.6324],[4.2698,.6292],[4.2718,.6262],[4.2738,.6233],[4.2759,.6205],[4.2782,.6179],[4.2806,.6155],[4.2831,.6132],[4.2857,.6111],[4.2884,.6091],[4.2913,.6072],[4.2943,.6054],[4.2974,.6038],[4.3007,.6022],[4.304,.6009],[4.3075,.5996],[4.3111,.5984],[4.3149,.5974],[4.3188,.5965],[4.3228,.5958],[4.3228,.5894],[4.3174,.5884],[4.3123,.5871],[4.3073,.5855],[4.3026,.5837],[4.2982,.5816],[4.2939,.5792],[4.2899,.5766],[4.2861,.5737],[4.2825,.5705],[4.2791,.567],[4.2759,.5633],[4.273,.5593],[4.2703,.5551],[4.2678,.5509],[4.2654,.5466],[4.2633,.5423],[4.2613,.538],[4.2595,.5336],[4.2579,.5292],[4.2566,.5247],[4.2554,.5202],[4.2544,.5156],[4.2535,.511],[4.2529,.5063],[4.2524,.5016],[4.252,.4966],[4.2516,.4914],[4.2513,.4859],[4.251,.4803],[4.2508,.4745],[4.2506,.4684],[4.2506,.4621],[4.2505,.4557],[4.2506,.449],[4.2506,.442],[4.2508,.4349],[4.2529,.3291],[4.2533,.3195],[4.2541,.31],[4.2552,.3007],[4.2568,.2915],[4.2588,.2825],[4.2611,.2737],[4.2639,.265],[4.267,.2564],[4.2706,.248],[4.2745,.2398],[4.2789,.2317],[4.2836,.2238],[4.2887,.2162],[4.294,.2092],[4.2996,.2027],[4.3055,.1968],[4.3116,.1915],[4.318,.1866],[4.3246,.1824],[4.3316,.1787],[4.3388,.1755],[4.3462,.1729],[4.3539,.1708],[4.3619,.1693],[4.3619,.164],[4.3504,.1642],[4.339,.1648],[4.3279,.1657],[4.317,.1671],[4.3063,.1688],[4.2958,.1709],[4.2855,.1734],[4.2754,.1762],[4.2655,.1795],[4.2558,.1831],[4.2463,.1871],[4.237,.1915],[4.2337,.1883],[4.2302,.1852],[4.2263,.1823],[4.2222,.1795],[4.2179,.177],[4.2132,.1746],[4.2083,.1724],[4.2032,.1704],[4.1978,.1685],[4.1921,.1668],[4.1861,.1653],[4.1799,.164],[3.9481,.8233],[3.9481,.3291],[3.9484,.3196],[3.9491,.3103],[3.9502,.3011],[3.9519,.2921],[3.9539,.2831],[3.9565,.2743],[3.9595,.2657],[3.963,.2571],[3.9669,.2487],[3.9713,.2405],[3.9762,.2323],[3.9815,.2243],[3.9872,.2167],[3.993,.2096],[3.9992,.203],[4.0055,.1971],[4.0121,.1916],[4.0189,.1868],[4.026,.1825],[4.0332,.1787],[4.0407,.1755],[4.0484,.1729],[4.0564,.1708],[4.0646,.1693],[4.0646,.164],[4.053,.1642],[4.0417,.1648],[4.0306,.1657],[4.0196,.1671],[4.0089,.1688],[3.9984,.1709],[3.9881,.1734],[3.978,.1762],[3.9681,.1795],[3.9584,.1831],[3.949,.1871],[3.9397,.1915],[3.9304,.1871],[3.9209,.1831],[3.9112,.1795],[3.9014,.1762],[3.8913,.1734],[3.881,.1709],[3.8704,.1688],[3.8597,.1671],[3.8488,.1657],[3.8377,.1648],[3.8264,.1642],[3.8148,.164],[3.8148,.1693],[3.8228,.1708],[3.8305,.1729],[3.838,.1755],[3.8451,.1787],[3.8521,.1824],[3.8587,.1866],[3.8651,.1915],[3.8713,.1968],[3.8771,.2027],[3.8827,.2092],[3.8881,.2162],[3.8931,.2238],[3.8979,.2317],[3.9022,.2398],[3.9062,.248],[3.9097,.2564],[3.9129,.265],[3.9156,.2737],[3.918,.2825],[3.9199,.2915],[3.9215,.3007],[3.9227,.31],[3.9234,.3195],[3.9238,.3291],[3.9259,.4349],[3.9259,.4403],[3.9259,.4455],[3.9258,.4506],[3.9257,.4556],[3.9257,.4603],[3.9255,.4649],[3.9254,.4694],[3.9252,.4737],[3.925,.4779],[3.9248,.4819],[3.9246,.4857],[3.9243,.4894],[3.924,.493],[3.9237,.4967],[3.9232,.5004],[3.9228,.5041],[3.9222,.5079],[3.9216,.5116],[3.9209,.5154],[3.9201,.5193],[3.9193,.5231],[3.9184,.527],[3.9174,.531],[3.9164,.5349],[3.9153,.5388],[3.914,.5426],[3.9126,.5462],[3.9111,.5496],[3.9095,.5529],[3.9077,.5561],[3.9058,.5591],[3.9037,.562],[3.9015,.5647],[3.8992,.5673],[3.8968,.5697],[3.8942,.572],[3.8915,.5741],[3.8887,.5761],[3.8857,.578],[3.8827,.5798],[3.8795,.5814],[3.8762,.5829],[3.8728,.5843],[3.8693,.5856],[3.8656,.5867],[3.8618,.5878],[3.858,.5887],[3.854,.5894],[3.854,.5958],[3.858,.5965],[3.8618,.5974],[3.8656,.5984],[3.8692,.5996],[3.8727,.6009],[3.8761,.6022],[3.8793,.6038],[3.8824,.6054],[3.8854,.6072],[3.8883,.6091],[3.891,.6111],[3.8937,.6132],[3.8961,.6155],[3.8985,.6179],[3.9008,.6205],[3.9029,.6233],[3.905,.6262],[3.9069,.6292],[3.9087,.6324],[3.9103,.6358],[3.9119,.6393],[3.9133,.643],[3.9147,.6468],[3.9159,.6508],[3.917,.6548],[3.918,.6588],[3.919,.6627],[3.9199,.6666],[3.9207,.6704],[3.9214,.6742],[3.9221,.6779],[3.9227,.6816],[3.9232,.6852],[3.9237,.6888],[3.924,.6923],[3.9243,.6958],[3.9246,.6993],[3.9248,.703],[3.925,.7069],[3.9252,.711],[3.9254,.7153],[3.9255,.7197],[3.9257,.7243],[3.9257,.7292],[3.9258,.7342],[3.9259,.7393],[3.9259,.7447],[3.9259,.7503],[3.9259,.7926],[3.9257,.8021],[3.9251,.8114],[3.924,.8206],[3.9225,.8296],[3.9206,.8386],[3.9183,.8474],[3.9155,.856],[3.9123,.8646],[3.9087,.8729],[3.9046,.8812],[3.9001,.8894],[3.8952,.8974],[3.89,.905],[3.8845,.9121],[3.8787,.9187],[3.8727,.9246],[3.8664,.9301],[3.8598,.9349],[3.853,.9392],[3.8459,.943],[3.8385,.9462],[3.8309,.9488],[3.823,.9509],[3.8148,.9524],[3.8148,.9577],[3.8177,.9577],[3.8205,.9576],[3.8232,.9576],[3.8257,.9576],[3.8282,.9575],[3.8304,.9574],[3.8326,.9573],[3.8346,.9572],[3.8364,.9571],[3.8382,.9569],[3.8398,.9568],[3.8413,.9566],[3.8413,.9577],[3.8523,.9575],[3.8632,.9569],[3.8739,.956],[3.8844,.9546],[3.8948,.9529],[3.905,.9508],[3.9151,.9483],[3.925,.9454],[3.9347,.9422],[3.9443,.9386],[3.9537,.9346],[3.963,.9302],[3.9695,.9341],[3.9756,.9377],[3.9813,.941],[3.9866,.944],[3.9915,.9468],[3.996,.9492],[4.0002,.9514],[4.0039,.9532],[4.0072,.9548],[4.0101,.956],[4.0127,.957],[4.0148,.9577],[4.2286,.3471]],holes:[],island:!1},{outer:[[4.6762,.164],[4.6138,.4349],[4.6125,.4403],[4.6113,.4455],[4.6101,.4506],[4.6089,.4556],[4.6077,.4603],[4.6065,.4649],[4.6053,.4694],[4.6041,.4737],[4.6029,.4779],[4.6018,.4819],[4.6006,.4857],[4.5995,.4894],[4.5983,.493],[4.597,.4967],[4.5957,.5004],[4.5942,.5041],[4.5927,.5079],[4.5911,.5116],[4.5895,.5154],[4.5877,.5193],[4.5859,.5231],[4.584,.527],[4.582,.531],[4.5799,.5349],[4.5777,.5388],[4.5755,.5426],[4.5732,.5462],[4.5708,.5496],[4.5683,.5529],[4.5657,.5561],[4.5631,.5591],[4.5604,.562],[4.5576,.5647],[4.5547,.5673],[4.5517,.5697],[4.5487,.572],[4.5455,.5741],[4.5423,.5761],[4.539,.578],[4.5356,.5798],[4.5321,.5814],[4.5284,.5829],[4.5247,.5843],[4.5209,.5856],[4.517,.5867],[4.513,.5878],[4.5089,.5887],[4.5048,.5894],[4.5048,.5958],[4.5119,.5973],[4.5185,.5993],[4.5245,.6019],[4.53,.6051],[4.5349,.6087],[4.5393,.613],[4.5431,.6177],[4.5464,.623],[4.5491,.6289],[4.5513,.6353],[4.5529,.6422],[4.554,.6497],[4.5546,.6575],[4.5549,.6655],[4.5549,.6735],[4.5546,.6816],[4.554,.6898],[4.553,.6981],[4.5518,.7066],[4.5502,.7151],[4.5483,.7237],[4.5461,.7325],[4.5436,.7413],[4.5407,.7503],[4.5312,.7926],[4.5298,.7983],[4.5284,.8038],[4.5271,.8092],[4.5257,.8143],[4.5244,.8192],[4.5231,.8239],[4.5219,.8285],[4.5206,.8328],[4.5194,.8369],[4.5182,.8409],[4.517,.8446],[4.5159,.8481],[4.5147,.8516],[4.5134,.8552],[4.5121,.8588],[4.5106,.8625],[4.5091,.8663],[4.5075,.8701],[4.5059,.874],[4.5041,.878],[4.5023,.8821],[4.5004,.8862],[4.4984,.8904],[4.4963,.8947],[4.4941,.8989],[4.4919,.903],[4.4896,.9069],[4.4872,.9106],[4.4847,.9142],[4.4821,.9176],[4.4795,.9208],[4.4768,.9239],[4.474,.9268],[4.4711,.9295],[4.4681,.932],[4.4651,.9344],[4.4619,.9366],[4.4587,.9387],[4.4554,.9407],[4.452,.9425],[4.4485,.9442],[4.4448,.9458],[4.4411,.9472],[4.4373,.9485],[4.4334,.9497],[4.4294,.9507],[4.4253,.9516],[4.4212,.9524],[4.4212,.9577],[4.4331,.9575],[4.4449,.9569],[4.4565,.956],[4.4681,.9546],[4.4795,.9529],[4.4907,.9508],[4.5019,.9483],[4.5129,.9454],[4.5237,.9422],[4.5345,.9386],[4.5451,.9346],[4.5556,.9302],[4.5637,.9346],[4.5721,.9386],[4.5809,.9422],[4.59,.9454],[4.5995,.9483],[4.6093,.9508],[4.6194,.9529],[4.6299,.9546],[4.6407,.956],[4.6518,.9569],[4.6633,.9575],[4.6751,.9577],[4.6751,.9524],[4.6713,.9516],[4.6677,.9507],[4.6642,.9497],[4.6608,.9485],[4.6576,.9472],[4.6545,.9458],[4.6516,.9442],[4.6488,.9425],[4.6462,.9407],[4.6437,.9387],[4.6413,.9366],[4.6392,.9344],[4.6371,.932],[4.6353,.9295],[4.6336,.9268],[4.632,.9239],[4.6307,.9208],[4.6295,.9176],[4.6285,.9142],[4.6276,.9106],[4.627,.9069],[4.6264,.903],[4.6261,.8989],[4.6259,.8947],[4.6259,.8904],[4.6259,.8862],[4.6259,.882],[4.626,.878],[4.6261,.8739],[4.6263,.87],[4.6266,.8661],[4.6269,.8623],[4.6272,.8585],[4.6276,.8548],[4.6281,.8512],[4.6286,.8476],[4.6291,.844],[4.6298,.8402],[4.6305,.8362],[4.6313,.8321],[4.6321,.8278],[4.6331,.8233],[4.6341,.8186],[4.6352,.8138],[4.6363,.8087],[4.6375,.8035],[4.6388,.7981],[4.6402,.7926],[4.7534,.2952],[4.8656,.7788],[4.8677,.7888],[4.8693,.7987],[4.8706,.8085],[4.8714,.8182],[4.8717,.8278],[4.8717,.8373],[4.8712,.8467],[4.8703,.856],[4.869,.8651],[4.8672,.8742],[4.865,.8832],[4.8624,.8921],[4.8594,.9006],[4.856,.9084],[4.8521,.9157],[4.8479,.9223],[4.8432,.9283],[4.8381,.9336],[4.8326,.9383],[4.8267,.9424],[4.8204,.9458],[4.8136,.9486],[4.8065,.9508],[4.7989,.9524],[4.7989,.9577],[4.8108,.9575],[4.8223,.9569],[4.8334,.956],[4.8442,.9546],[4.8547,.9529],[4.8648,.9508],[4.8746,.9483],[4.8841,.9454],[4.8932,.9422],[4.902,.9386],[4.9104,.9346],[4.9185,.9302],[4.929,.9346],[4.9395,.9386],[4.9501,.9422],[4.9608,.9454],[4.9716,.9483],[4.9825,.9508],[4.9935,.9529],[5.0046,.9546],[5.0157,.956],[5.027,.9569],[5.0383,.9575],[5.0497,.9577],[5.0497,.9524],[5.0411,.9509],[5.0326,.9488],[5.0242,.9461],[5.0159,.9429],[5.0077,.9391],[4.9996,.9348],[4.9916,.9299],[4.9837,.9244],[4.9758,.9184],[4.9681,.9117],[4.9605,.9046],[4.9529,.8968],[4.9456,.8887],[4.9388,.8806],[4.9324,.8723],[4.9265,.8638],[4.921,.8553],[4.916,.8467],[4.9114,.838],[4.9073,.8291],[4.9036,.8201],[4.9004,.8111],[4.8976,.8019],[4.8952,.7926],[4.8857,.7503],[4.8845,.7446],[4.8834,.7391],[4.8823,.7338],[4.8813,.7287],[4.8804,.7238],[4.8795,.7192],[4.8787,.7147],[4.878,.7105],[4.8773,.7065],[4.8767,.7027],[4.8761,.6991],[4.8757,.6958],[4.8752,.6925],[4.8749,.6891],[4.8745,.6856],[4.8743,.6821],[4.874,.6785],[4.8738,.6749],[4.8737,.6711],[4.8735,.6673],[4.8735,.6634],[4.8735,.6595],[4.8735,.6554],[4.8735,.6513],[4.8737,.6473],[4.874,.6434],[4.8745,.6396],[4.8752,.636],[4.876,.6326],[4.877,.6294],[4.8781,.6263],[4.8794,.6233],[4.8809,.6206],[4.8825,.618],[4.8843,.6155],[4.8862,.6132],[4.8884,.6111],[4.8906,.6091],[4.8931,.6072],[4.8957,.6054],[4.8985,.6038],[4.9015,.6022],[4.9046,.6009],[4.9079,.5996],[4.9113,.5984],[4.915,.5974],[4.9188,.5965],[4.9228,.5958],[4.9228,.5894],[4.9186,.5887],[4.9145,.5878],[4.9104,.5867],[4.9065,.5856],[4.9027,.5843],[4.8989,.5829],[4.8953,.5814],[4.8917,.5798],[4.8882,.578],[4.8848,.5761],[4.8815,.5741],[4.8783,.572],[4.8752,.5697],[4.8721,.5672],[4.8692,.5646],[4.8664,.5619],[4.8636,.559],[4.861,.556],[4.8584,.5527],[4.856,.5494],[4.8536,.5459],[4.8513,.5422],[4.8492,.5384],[4.8471,.5344],[4.8451,.5304],[4.8432,.5264],[4.8413,.5225],[4.8396,.5186],[4.8379,.5148],[4.8362,.511],[4.8347,.5073],[4.8332,.5036],[4.8318,.5],[4.8305,.4964],[4.8292,.4929],[4.828,.4894],[4.8269,.4859],[4.8257,.4822],[4.8246,.4783],[4.8234,.4742],[4.8222,.4699],[4.821,.4655],[4.8198,.4608],[4.8186,.456],[4.8174,.451],[4.8162,.4458],[4.815,.4405],[4.8138,.4349],[4.7503,.164]],holes:[],island:!1},{outer:[[5.2921,.4349],[5.2921,.3291],[5.2921,.3235],[5.2921,.3182],[5.2922,.3129],[5.2922,.3079],[5.2923,.303],[5.2925,.2983],[5.2926,.2937],[5.2928,.2894],[5.293,.2852],[5.2932,.2811],[5.2934,.2772],[5.2937,.2735],[5.294,.2699],[5.2943,.2662],[5.2948,.2625],[5.2953,.2587],[5.2959,.2548],[5.2966,.2509],[5.2973,.247],[5.2981,.243],[5.299,.2389],[5.3,.2348],[5.301,.2307],[5.3021,.2265],[5.3033,.2223],[5.3046,.2183],[5.3061,.2145],[5.3076,.2108],[5.3093,.2073],[5.3111,.204],[5.313,.2008],[5.315,.1978],[5.3172,.1949],[5.3195,.1922],[5.3218,.1897],[5.3243,.1873],[5.327,.1851],[5.3297,.183],[5.3326,.181],[5.3356,.1792],[5.3387,.1775],[5.3419,.1759],[5.3453,.1745],[5.3488,.1732],[5.3524,.172],[5.3562,.171],[5.36,.1701],[5.364,.1693],[5.364,.164],[5.3525,.1642],[5.3412,.1648],[5.33,.1657],[5.3191,.1671],[5.3084,.1688],[5.2979,.1709],[5.2876,.1734],[5.2775,.1762],[5.2676,.1795],[5.2579,.1831],[5.2484,.1871],[5.2392,.1915],[5.2299,.1871],[5.2204,.1831],[5.2107,.1795],[5.2008,.1762],[5.1907,.1734],[5.1804,.1709],[5.1699,.1688],[5.1592,.1671],[5.1483,.1657],[5.1372,.1648],[5.1258,.1642],[5.1143,.164],[5.1143,.1693],[5.1183,.1701],[5.1221,.171],[5.1259,.172],[5.1295,.1732],[5.133,.1745],[5.1364,.1759],[5.1396,.1775],[5.1427,.1792],[5.1457,.181],[5.1486,.183],[5.1513,.1851],[5.154,.1873],[5.1565,.1897],[5.1588,.1922],[5.1611,.1949],[5.1633,.1978],[5.1653,.2008],[5.1672,.204],[5.169,.2073],[5.1707,.2108],[5.1722,.2145],[5.1737,.2183],[5.175,.2223],[5.1762,.2265],[5.1773,.2307],[5.1783,.2348],[5.1793,.2389],[5.1802,.243],[5.181,.247],[5.1817,.2509],[5.1824,.2548],[5.183,.2587],[5.1835,.2625],[5.184,.2662],[5.1844,.2699],[5.1847,.2735],[5.1849,.2772],[5.1851,.2811],[5.1854,.2852],[5.1855,.2894],[5.1857,.2937],[5.1858,.2983],[5.186,.303],[5.1861,.3079],[5.1861,.3129],[5.1862,.3182],[5.1862,.3235],[5.1862,.3291],[5.1862,.4349],[5.1862,.4405],[5.1862,.4458],[5.1861,.451],[5.1861,.456],[5.186,.4608],[5.1858,.4655],[5.1857,.4699],[5.1855,.4742],[5.1854,.4783],[5.1851,.4822],[5.1849,.4859],[5.1847,.4894],[5.1844,.4929],[5.184,.4964],[5.1835,.5],[5.183,.5036],[5.1824,.5073],[5.1817,.511],[5.181,.5148],[5.1802,.5186],[5.1793,.5225],[5.1783,.5264],[5.1773,.5304],[5.1762,.5344],[5.175,.5384],[5.1737,.5422],[5.1722,.5459],[5.1707,.5494],[5.169,.5527],[5.1672,.556],[5.1653,.559],[5.1633,.5619],[5.1611,.5646],[5.1588,.5672],[5.1565,.5697],[5.154,.572],[5.1513,.5741],[5.1486,.5761],[5.1457,.578],[5.1427,.5798],[5.1396,.5814],[5.1364,.5829],[5.133,.5843],[5.1295,.5856],[5.1259,.5867],[5.1221,.5878],[5.1183,.5887],[5.1143,.5894],[5.1143,.5926],[5.1143,.5958],[5.1183,.5965],[5.1221,.5974],[5.1259,.5984],[5.1295,.5996],[5.133,.6009],[5.1364,.6022],[5.1396,.6038],[5.1427,.6054],[5.1457,.6072],[5.1486,.6091],[5.1513,.6111],[5.154,.6132],[5.1565,.6155],[5.1588,.6179],[5.1611,.6205],[5.1633,.6233],[5.1653,.6262],[5.1672,.6292],[5.169,.6324],[5.1707,.6358],[5.1722,.6393],[5.1737,.643],[5.175,.6468],[5.1762,.6508],[5.1773,.6548],[5.1783,.6588],[5.1793,.6627],[5.1802,.6666],[5.181,.6704],[5.1817,.6742],[5.1824,.6779],[5.183,.6816],[5.1835,.6852],[5.184,.6888],[5.1844,.6923],[5.1847,.6958],[5.1849,.6993],[5.1851,.703],[5.1854,.7069],[5.1855,.711],[5.1857,.7153],[5.1858,.7197],[5.186,.7243],[5.1861,.7292],[5.1861,.7342],[5.1862,.7393],[5.1862,.7447],[5.1862,.7503],[5.1862,.7926],[5.1862,.7982],[5.1862,.8035],[5.1861,.8088],[5.1861,.8138],[5.186,.8187],[5.1858,.8234],[5.1857,.828],[5.1855,.8323],[5.1854,.8365],[5.1851,.8406],[5.1849,.8444],[5.1847,.8481],[5.1844,.8518],[5.184,.8555],[5.1835,.8592],[5.183,.863],[5.1824,.8669],[5.1817,.8708],[5.181,.8747],[5.1802,.8787],[5.1793,.8828],[5.1783,.8869],[5.1773,.891],[5.1762,.8952],[5.175,.8994],[5.1737,.9034],[5.1722,.9072],[5.1707,.9109],[5.169,.9144],[5.1672,.9177],[5.1653,.9209],[5.1633,.9239],[5.1611,.9268],[5.1588,.9295],[5.1565,.932],[5.154,.9344],[5.1513,.9366],[5.1486,.9387],[5.1457,.9407],[5.1427,.9425],[5.1396,.9442],[5.1364,.9458],[5.133,.9472],[5.1295,.9485],[5.1259,.9497],[5.1221,.9507],[5.1183,.9516],[5.1143,.9524],[5.1143,.9577],[5.1258,.9575],[5.1372,.9569],[5.1483,.956],[5.1592,.9546],[5.1699,.9529],[5.1804,.9508],[5.1907,.9483],[5.2008,.9454],[5.2107,.9422],[5.2204,.9386],[5.2299,.9346],[5.2392,.9302],[5.2484,.9346],[5.2579,.9386],[5.2676,.9422],[5.2775,.9454],[5.2876,.9483],[5.2979,.9508],[5.3084,.9529],[5.3191,.9546],[5.33,.956],[5.3412,.9569],[5.3525,.9575],[5.364,.9577],[5.364,.9524],[5.36,.9516],[5.3562,.9507],[5.3524,.9497],[5.3488,.9485],[5.3453,.9472],[5.3419,.9458],[5.3387,.9442],[5.3356,.9425],[5.3326,.9407],[5.3297,.9387],[5.327,.9366],[5.3243,.9344],[5.3218,.932],[5.3195,.9295],[5.3172,.9268],[5.315,.9239],[5.313,.9209],[5.3111,.9177],[5.3093,.9144],[5.3076,.9109],[5.3061,.9072],[5.3046,.9034],[5.3033,.8994],[5.3021,.8952],[5.301,.891],[5.3,.8869],[5.299,.8828],[5.2981,.8787],[5.2973,.8747],[5.2966,.8708],[5.2959,.8669],[5.2953,.863],[5.2948,.8592],[5.2943,.8555],[5.294,.8518],[5.2937,.8481],[5.2934,.8444],[5.2932,.8406],[5.293,.8365],[5.2928,.8323],[5.2926,.828],[5.2925,.8234],[5.2923,.8187],[5.2922,.8138],[5.2922,.8088],[5.2921,.8035],[5.2921,.7982],[5.2921,.7926],[5.2921,.7503],[5.2921,.7447],[5.2921,.7393],[5.2922,.7342],[5.2922,.7292],[5.2923,.7243],[5.2925,.7197],[5.2926,.7153],[5.2928,.711],[5.293,.7069],[5.2932,.703],[5.2934,.6993],[5.2937,.6958],[5.294,.6923],[5.2943,.6888],[5.2948,.6852],[5.2953,.6816],[5.2959,.6779],[5.2966,.6742],[5.2973,.6704],[5.2981,.6666],[5.299,.6627],[5.3,.6588],[5.301,.6548],[5.3021,.6508],[5.3033,.6468],[5.3046,.643],[5.3061,.6393],[5.3076,.6358],[5.3093,.6324],[5.3111,.6292],[5.313,.6262],[5.315,.6233],[5.3172,.6205],[5.3195,.6179],[5.3218,.6155],[5.3243,.6132],[5.327,.6111],[5.3297,.6091],[5.3326,.6072],[5.3356,.6054],[5.3387,.6038],[5.3419,.6022],[5.3453,.6009],[5.3488,.5996],[5.3524,.5984],[5.3562,.5974],[5.36,.5965],[5.364,.5958],[5.364,.5926],[5.364,.5894],[5.36,.5887],[5.3562,.5878],[5.3524,.5867],[5.3488,.5856],[5.3453,.5843],[5.3419,.5829],[5.3387,.5814],[5.3356,.5798],[5.3326,.578],[5.3297,.5761],[5.327,.5741],[5.3243,.572],[5.3218,.5697],[5.3195,.5672],[5.3172,.5646],[5.315,.5619],[5.313,.559],[5.3111,.556],[5.3093,.5527],[5.3076,.5494],[5.3061,.5459],[5.3046,.5422],[5.3033,.5384],[5.3021,.5344],[5.301,.5304],[5.3,.5264],[5.299,.5225],[5.2981,.5186],[5.2973,.5148],[5.2966,.511],[5.2959,.5073],[5.2953,.5036],[5.2948,.5],[5.2943,.4964],[5.294,.4929],[5.2937,.4894],[5.2934,.4859],[5.2932,.4822],[5.293,.4783],[5.2928,.4742],[5.2926,.4699],[5.2925,.4655],[5.2923,.4608],[5.2922,.456],[5.2922,.451],[5.2921,.4458],[5.2921,.4405]],holes:[],island:!1},{outer:[[5.7429,.3185],[5.7426,.3304],[5.742,.342],[5.741,.3533],[5.7395,.3643],[5.7376,.3751],[5.7353,.3856],[5.7326,.3958],[5.7295,.4058],[5.7259,.4154],[5.7219,.4249],[5.7175,.434],[5.7127,.4429],[5.7076,.4513],[5.7024,.4593],[5.697,.4669],[5.6915,.4739],[5.6859,.4804],[5.6802,.4865],[5.6743,.4921],[5.6683,.4972],[5.6621,.5018],[5.6558,.5059],[5.6494,.5095],[5.6429,.5127],[5.6363,.5154],[5.6299,.5176],[5.6236,.5193],[5.6174,.5205],[5.6113,.5213],[5.6054,.5216],[5.5996,.5214],[5.5939,.5207],[5.5884,.5195],[5.583,.5179],[5.5777,.5158],[5.5725,.5132],[5.5704,.5153],[5.5683,.5175],[5.5703,.5206],[5.572,.5237],[5.5735,.5267],[5.5748,.5296],[5.5759,.5325],[5.5767,.5353],[5.5773,.5381],[5.5777,.5407],[5.5778,.5434],[5.5777,.5459],[5.5773,.5484],[5.5767,.5508],[5.5759,.5533],[5.575,.5559],[5.5738,.5587],[5.5725,.5617],[5.571,.5648],[5.5693,.5681],[5.5675,.5716],[5.5654,.5752],[5.5632,.5791],[5.5608,.5831],[5.5583,.5872],[5.5556,.5915],[5.5527,.5959],[5.5499,.6003],[5.547,.6047],[5.5441,.609],[5.5412,.6133],[5.5382,.6176],[5.5353,.6219],[5.5323,.6261],[5.5293,.6303],[5.5262,.6345],[5.5232,.6387],[5.5201,.6429],[5.517,.6471],[5.5141,.6516],[5.5111,.6563],[5.5082,.6612],[5.5054,.6663],[5.5026,.6717],[5.4999,.6773],[5.4973,.6831],[5.4947,.6891],[5.4922,.6953],[5.4897,.7018],[5.4873,.7085],[5.485,.7153],[5.4829,.7221],[5.4811,.7289],[5.4794,.7358],[5.4779,.7427],[5.4766,.7496],[5.4755,.7565],[5.4746,.7635],[5.4739,.7705],[5.4734,.7775],[5.4731,.7845],[5.473,.7915],[5.4731,.7958],[5.4733,.8],[5.4735,.8043],[5.474,.8085],[5.4745,.8128],[5.4751,.8171],[5.4759,.8213],[5.4768,.8256],[5.4778,.8299],[5.4789,.8342],[5.4801,.8385],[5.4815,.8429],[5.483,.8472],[5.4846,.8515],[5.4864,.8559],[5.4883,.8603],[5.4904,.8647],[5.4926,.8692],[5.495,.8736],[5.4975,.8781],[5.5001,.8826],[5.5029,.8872],[5.5059,.8917],[5.509,.8963],[5.5123,.9008],[5.5159,.9052],[5.5198,.9094],[5.524,.9135],[5.5285,.9174],[5.5333,.9212],[5.5384,.9248],[5.5438,.9283],[5.5495,.9316],[5.5554,.9348],[5.5617,.9378],[5.5683,.9407],[5.5751,.9434],[5.5821,.9459],[5.5894,.9481],[5.5968,.9501],[5.6045,.9519],[5.6124,.9534],[5.6206,.9547],[5.6289,.9558],[5.6375,.9566],[5.6463,.9572],[5.6553,.9576],[5.6646,.9577],[5.6683,.9576],[5.6722,.9576],[5.6763,.9575],[5.6804,.9573],[5.6847,.9571],[5.6892,.9569],[5.6937,.9566],[5.6984,.9563],[5.7032,.9559],[5.7082,.9555],[5.7133,.955],[5.7185,.9545],[5.7237,.954],[5.7286,.9535],[5.7333,.9531],[5.7377,.9527],[5.7419,.9523],[5.7459,.952],[5.7496,.9517],[5.7531,.9514],[5.7563,.9512],[5.7593,.951],[5.762,.9509],[5.7646,.9508],[5.7669,.9508],[5.7694,.9509],[5.7719,.9511],[5.7744,.9515],[5.7769,.952],[5.7795,.9526],[5.7821,.9534],[5.7848,.9543],[5.7875,.9554],[5.7902,.9565],[5.793,.9578],[5.7958,.9593],[5.7986,.9608],[5.8013,.9626],[5.8039,.9645],[5.8065,.9666],[5.809,.9689],[5.8114,.9713],[5.8137,.9739],[5.816,.9767],[5.8182,.9796],[5.8203,.9827],[5.8224,.986],[5.8243,.9894],[5.8296,.9894],[5.8282,.9827],[5.8265,.9754],[5.8245,.9674],[5.8222,.9587],[5.8196,.9493],[5.8167,.9393],[5.8134,.9286],[5.8099,.9172],[5.806,.9052],[5.8019,.8925],[5.7974,.8791],[5.7926,.8651],[5.7878,.8507],[5.7832,.8363],[5.7789,.822],[5.7748,.8076],[5.771,.7933],[5.7675,.779],[5.7641,.7646],[5.7611,.7503],[5.7583,.736],[5.7557,.7217],[5.7534,.7074],[5.7513,.6931],[5.7354,.6931],[5.7378,.7123],[5.7396,.7308],[5.7409,.7486],[5.7416,.7657],[5.7417,.782],[5.7413,.7976],[5.7403,.8125],[5.7387,.8267],[5.7366,.8401],[5.734,.8529],[5.7308,.8649],[5.727,.8762],[5.7227,.8867],[5.7181,.8962],[5.7131,.9049],[5.7077,.9126],[5.7019,.9195],[5.6958,.9254],[5.6892,.9304],[5.6823,.9345],[5.675,.9377],[5.6673,.94],[5.6592,.9413],[5.6508,.9418],[5.649,.9418],[5.6473,.9417],[5.6455,.9415],[5.6437,.9413],[5.642,.9411],[5.6402,.9407],[5.6384,.9404],[5.6367,.9399],[5.6349,.9394],[5.6332,.9389],[5.6314,.9382],[5.6296,.9376],[5.6279,.9368],[5.626,.936],[5.6242,.935],[5.6223,.934],[5.6204,.9328],[5.6185,.9316],[5.6166,.9303],[5.6146,.9289],[5.6126,.9273],[5.6105,.9257],[5.6085,.924],[5.6063,.9222],[5.6043,.9203],[5.6023,.9181],[5.6003,.9158],[5.5985,.9133],[5.5967,.9106],[5.595,.9077],[5.5933,.9046],[5.5918,.9013],[5.5903,.8978],[5.5889,.8942],[5.5875,.8903],[5.5862,.8862],[5.5851,.882],[5.584,.8777],[5.583,.8732],[5.5821,.8685],[5.5814,.8638],[5.5807,.8589],[5.5801,.8538],[5.5797,.8486],[5.5793,.8433],[5.579,.8378],[5.5789,.8322],[5.5788,.8265],[5.5792,.8114],[5.5804,.7968],[5.5824,.7827],[5.5852,.7692],[5.5888,.7562],[5.5933,.7437],[5.5985,.7317],[5.6045,.7202],[5.6113,.7092],[5.6189,.6987],[5.6273,.6888],[5.6365,.6794],[5.6461,.6708],[5.6555,.6633],[5.6647,.657],[5.6738,.6519],[5.6828,.6478],[5.6917,.645],[5.7004,.6433],[5.7089,.6427],[5.7174,.6433],[5.7256,.645],[5.7338,.6478],[5.7418,.6519],[5.7439,.6487],[5.746,.6466],[5.7437,.6444],[5.7415,.6422],[5.7396,.6398],[5.738,.6374],[5.7365,.6349],[5.7353,.6323],[5.7343,.6296],[5.7336,.6268],[5.733,.6239],[5.7327,.621],[5.7327,.6179],[5.7328,.6148],[5.7331,.6117],[5.7336,.6086],[5.7342,.6056],[5.7349,.6026],[5.7357,.5998],[5.7366,.597],[5.7377,.5942],[5.7389,.5915],[5.7402,.5889],[5.7417,.5864],[5.7433,.5839],[5.745,.5815],[5.7468,.579],[5.7487,.5764],[5.7507,.5737],[5.7528,.5708],[5.755,.5678],[5.7573,.5647],[5.7597,.5614],[5.7621,.558],[5.7647,.5544],[5.7674,.5507],[5.7702,.5468],[5.773,.5429],[5.7759,.5388],[5.7788,.5348],[5.7816,.5308],[5.7845,.5267],[5.7873,.5228],[5.7901,.5188],[5.7928,.5148],[5.7956,.5109],[5.7983,.5069],[5.801,.503],[5.8037,.4991],[5.8063,.4952],[5.809,.4913],[5.8115,.4871],[5.814,.4828],[5.8165,.4782],[5.8188,.4735],[5.8212,.4687],[5.8234,.4636],[5.8256,.4583],[5.8278,.4529],[5.8299,.4473],[5.8319,.4414],[5.8339,.4354],[5.8357,.4293],[5.8374,.4232],[5.839,.417],[5.8403,.4107],[5.8415,.4044],[5.8426,.398],[5.8435,.3916],[5.8442,.3851],[5.8448,.3786],[5.8452,.372],[5.8454,.3654],[5.8455,.3587],[5.8451,.3452],[5.844,.332],[5.8421,.3191],[5.8394,.3066],[5.8359,.2945],[5.8317,.2828],[5.8268,.2714],[5.821,.2604],[5.8146,.2498],[5.8073,.2395],[5.7993,.2296],[5.7905,.2201],[5.781,.2111],[5.771,.203],[5.7604,.1956],[5.7492,.1889],[5.7375,.1831],[5.7251,.178],[5.7122,.1738],[5.6988,.1703],[5.6847,.1675],[5.6701,.1656],[5.6549,.1644],[5.6392,.164],[5.6364,.164],[5.6333,.1641],[5.6301,.1643],[5.6265,.1644],[5.6227,.1647],[5.6187,.1649],[5.6143,.1653],[5.6098,.1657],[5.6049,.1661],[5.5998,.1666],[5.5945,.1671],[5.5889,.1677],[5.5832,.1683],[5.5777,.1689],[5.5724,.1694],[5.5673,.1699],[5.5623,.1704],[5.5574,.1708],[5.5527,.1711],[5.5482,.1715],[5.5438,.1718],[5.5397,.1721],[5.5356,.1723],[5.5317,.1725],[5.5279,.1726],[5.524,.1725],[5.5199,.1724],[5.5158,.172],[5.5116,.1715],[5.5073,.1709],[5.5029,.1701],[5.4984,.1692],[5.4938,.1681],[5.4891,.1669],[5.4843,.1655],[5.4794,.164],[5.4745,.1623],[5.4697,.1605],[5.465,.1585],[5.4604,.1563],[5.456,.1539],[5.4516,.1513],[5.4473,.1486],[5.4432,.1457],[5.4391,.1426],[5.4351,.1393],[5.4313,.1359],[5.4275,.1323],[5.4222,.1323],[5.4268,.1417],[5.4312,.1521],[5.4355,.1634],[5.4397,.1756],[5.4439,.1887],[5.4479,.2028],[5.4518,.2177],[5.4556,.2336],[5.4593,.2504],[5.4629,.2682],[5.4664,.2868],[5.4698,.3063],[5.4731,.3262],[5.476,.3456],[5.4786,.3646],[5.481,.3833],[5.4831,.4016],[5.4849,.4194],[5.4865,.4369],[5.4877,.454],[5.4887,.4707],[5.4894,.4871],[5.4898,.503],[5.4899,.5185],[5.5058,.5185],[5.5057,.5068],[5.5056,.4955],[5.5056,.4844],[5.5056,.4736],[5.5057,.4631],[5.5058,.4529],[5.506,.443],[5.5063,.4334],[5.5066,.4241],[5.507,.415],[5.5074,.4063],[5.5079,.3979],[5.5085,.3896],[5.5092,.3812],[5.5101,.3727],[5.511,.3641],[5.5121,.3555],[5.5132,.3468],[5.5145,.3381],[5.5159,.3292],[5.5175,.3203],[5.5191,.3113],[5.5209,.3023],[5.5228,.2931],[5.5248,.2841],[5.5271,.2755],[5.5296,.2672],[5.5324,.2593],[5.5354,.2518],[5.5386,.2446],[5.5421,.2377],[5.5458,.2313],[5.5497,.2252],[5.5539,.2194],[5.5583,.214],[5.563,.209],[5.5678,.2043],[5.573,.2001],[5.5783,.1963],[5.5839,.1928],[5.5897,.1898],[5.5958,.1872],[5.6021,.1849],[5.6086,.1831],[5.6153,.1817],[5.6223,.1807],[5.6296,.1801],[5.637,.1799],[5.6393,.1799],[5.6417,.18],[5.644,.1802],[5.6464,.1804],[5.6488,.1807],[5.6512,.1811],[5.6536,.1815],[5.6561,.182],[5.6586,.1826],[5.6611,.1832],[5.6636,.1839],[5.6661,.1847],[5.6687,.1855],[5.6713,.1865],[5.674,.1875],[5.6767,.1887],[5.6795,.19],[5.6823,.1914],[5.6851,.1929],[5.688,.1945],[5.6909,.1963],[5.6939,.1981],[5.6969,.2001],[5.7,.2021],[5.703,.2044],[5.706,.2068],[5.7089,.2096],[5.7116,.2125],[5.7143,.2157],[5.7169,.2192],[5.7194,.2229],[5.7219,.2268],[5.7242,.231],[5.7265,.2354],[5.7286,.2401],[5.7307,.245],[5.7326,.2501],[5.7344,.2554],[5.736,.2609],[5.7374,.2665],[5.7387,.2724],[5.7398,.2784],[5.7407,.2847],[5.7415,.2911],[5.7421,.2977],[5.7425,.3044],[5.7428,.3114]],holes:[],island:!1},{outer:[[6.0815,.4349],[6.0815,.3291],[6.0815,.3235],[6.0815,.3182],[6.0816,.3129],[6.0817,.3079],[6.0818,.303],[6.0819,.2983],[6.082,.2937],[6.0822,.2894],[6.0824,.2852],[6.0826,.2811],[6.0828,.2772],[6.0831,.2735],[6.0834,.2699],[6.0837,.2662],[6.0842,.2625],[6.0847,.2587],[6.0853,.2548],[6.086,.2509],[6.0867,.247],[6.0875,.243],[6.0884,.2389],[6.0894,.2348],[6.0904,.2307],[6.0915,.2265],[6.0927,.2223],[6.0941,.2183],[6.0955,.2145],[6.0971,.2108],[6.0987,.2073],[6.1005,.204],[6.1024,.2008],[6.1045,.1978],[6.1066,.1949],[6.1089,.1922],[6.1113,.1897],[6.1138,.1873],[6.1164,.1851],[6.1191,.183],[6.122,.181],[6.125,.1792],[6.1281,.1775],[6.1313,.1759],[6.1347,.1745],[6.1382,.1732],[6.1418,.172],[6.1456,.171],[6.1494,.1701],[6.1534,.1693],[6.1534,.164],[6.1419,.1642],[6.1306,.1648],[6.1194,.1657],[6.1085,.1671],[6.0978,.1688],[6.0873,.1709],[6.077,.1734],[6.0669,.1762],[6.057,.1795],[6.0473,.1831],[6.0378,.1871],[6.0286,.1915],[6.0193,.1871],[6.0098,.1831],[6.0001,.1795],[5.9902,.1762],[5.9801,.1734],[5.9698,.1709],[5.9593,.1688],[5.9486,.1671],[5.9377,.1657],[5.9266,.1648],[5.9152,.1642],[5.9037,.164],[5.9037,.1693],[5.9077,.1701],[5.9116,.171],[5.9153,.172],[5.9189,.1732],[5.9224,.1745],[5.9258,.1759],[5.929,.1775],[5.9322,.1792],[5.9352,.181],[5.938,.183],[5.9408,.1851],[5.9434,.1873],[5.9459,.1897],[5.9483,.1922],[5.9505,.1949],[5.9527,.1978],[5.9547,.2008],[5.9566,.204],[5.9584,.2073],[5.9601,.2108],[5.9616,.2145],[5.9631,.2183],[5.9644,.2223],[5.9656,.2265],[5.9667,.2307],[5.9678,.2348],[5.9687,.2389],[5.9696,.243],[5.9704,.247],[5.9712,.2509],[5.9718,.2548],[5.9724,.2587],[5.9729,.2625],[5.9734,.2662],[5.9738,.2699],[5.9741,.2735],[5.9743,.2772],[5.9746,.2811],[5.9748,.2852],[5.975,.2894],[5.9751,.2937],[5.9753,.2983],[5.9754,.303],[5.9755,.3079],[5.9756,.3129],[5.9756,.3182],[5.9757,.3235],[5.9757,.3291],[5.9757,.4349],[5.9757,.4405],[5.9756,.4458],[5.9756,.451],[5.9755,.456],[5.9754,.4608],[5.9753,.4655],[5.9751,.4699],[5.975,.4742],[5.9748,.4783],[5.9746,.4822],[5.9743,.4859],[5.9741,.4894],[5.9738,.4929],[5.9734,.4964],[5.9729,.5],[5.9724,.5036],[5.9718,.5073],[5.9712,.511],[5.9704,.5148],[5.9696,.5186],[5.9687,.5225],[5.9678,.5264],[5.9667,.5304],[5.9656,.5344],[5.9644,.5384],[5.9631,.5422],[5.9616,.5459],[5.9601,.5494],[5.9584,.5527],[5.9566,.556],[5.9547,.559],[5.9527,.5619],[5.9505,.5646],[5.9483,.5672],[5.9459,.5697],[5.9434,.572],[5.9408,.5741],[5.938,.5761],[5.9352,.578],[5.9322,.5798],[5.929,.5814],[5.9258,.5829],[5.9224,.5843],[5.9189,.5856],[5.9153,.5867],[5.9116,.5878],[5.9077,.5887],[5.9037,.5894],[5.9037,.5926],[5.9037,.5958],[5.9077,.5965],[5.9116,.5974],[5.9153,.5984],[5.9189,.5996],[5.9224,.6009],[5.9258,.6022],[5.929,.6038],[5.9322,.6054],[5.9352,.6072],[5.938,.6091],[5.9408,.6111],[5.9434,.6132],[5.9459,.6155],[5.9483,.6179],[5.9505,.6205],[5.9527,.6233],[5.9547,.6262],[5.9566,.6292],[5.9584,.6324],[5.9601,.6358],[5.9616,.6393],[5.9631,.643],[5.9644,.6468],[5.9656,.6508],[5.9667,.6548],[5.9678,.6588],[5.9687,.6627],[5.9696,.6666],[5.9704,.6704],[5.9712,.6742],[5.9718,.6779],[5.9724,.6816],[5.9729,.6852],[5.9734,.6888],[5.9738,.6923],[5.9741,.6958],[5.9743,.6993],[5.9746,.703],[5.9748,.7069],[5.975,.711],[5.9751,.7153],[5.9753,.7197],[5.9754,.7243],[5.9755,.7292],[5.9756,.7342],[5.9756,.7393],[5.9757,.7447],[5.9757,.7503],[5.9757,.7926],[5.9757,.7982],[5.9756,.8035],[5.9756,.8088],[5.9755,.8138],[5.9754,.8187],[5.9753,.8234],[5.9751,.828],[5.975,.8323],[5.9748,.8365],[5.9746,.8406],[5.9743,.8444],[5.9741,.8481],[5.9738,.8518],[5.9734,.8555],[5.9729,.8592],[5.9724,.863],[5.9718,.8669],[5.9712,.8708],[5.9704,.8747],[5.9696,.8787],[5.9687,.8828],[5.9678,.8869],[5.9667,.891],[5.9656,.8952],[5.9644,.8994],[5.9631,.9034],[5.9616,.9072],[5.9601,.9109],[5.9584,.9144],[5.9566,.9177],[5.9547,.9209],[5.9527,.9239],[5.9505,.9268],[5.9483,.9295],[5.9459,.932],[5.9434,.9344],[5.9408,.9366],[5.938,.9387],[5.9352,.9407],[5.9322,.9425],[5.929,.9442],[5.9258,.9458],[5.9224,.9472],[5.9189,.9485],[5.9153,.9497],[5.9116,.9507],[5.9077,.9516],[5.9037,.9524],[5.9037,.9577],[5.9152,.9575],[5.9266,.9569],[5.9377,.956],[5.9486,.9546],[5.9593,.9529],[5.9698,.9508],[5.9801,.9483],[5.9902,.9454],[6.0001,.9422],[6.0098,.9386],[6.0193,.9346],[6.0286,.9302],[6.0378,.9346],[6.0473,.9386],[6.057,.9422],[6.0669,.9454],[6.077,.9483],[6.0873,.9508],[6.0978,.9529],[6.1085,.9546],[6.1194,.956],[6.1306,.9569],[6.1419,.9575],[6.1534,.9577],[6.1534,.9524],[6.1494,.9516],[6.1456,.9507],[6.1418,.9497],[6.1382,.9485],[6.1347,.9472],[6.1313,.9458],[6.1281,.9442],[6.125,.9425],[6.122,.9407],[6.1191,.9387],[6.1164,.9366],[6.1138,.9344],[6.1113,.932],[6.1089,.9295],[6.1066,.9268],[6.1045,.9239],[6.1024,.9209],[6.1005,.9177],[6.0987,.9144],[6.0971,.9109],[6.0955,.9072],[6.0941,.9034],[6.0927,.8994],[6.0915,.8952],[6.0904,.891],[6.0894,.8869],[6.0884,.8828],[6.0875,.8787],[6.0867,.8747],[6.086,.8708],[6.0853,.8669],[6.0847,.863],[6.0842,.8592],[6.0837,.8555],[6.0834,.8518],[6.0831,.8481],[6.0828,.8444],[6.0826,.8406],[6.0824,.8365],[6.0822,.8323],[6.082,.828],[6.0819,.8234],[6.0818,.8187],[6.0817,.8138],[6.0816,.8088],[6.0815,.8035],[6.0815,.7982],[6.0815,.7926],[6.0815,.7503],[6.0815,.7447],[6.0815,.7393],[6.0816,.7342],[6.0817,.7292],[6.0818,.7243],[6.0819,.7197],[6.082,.7153],[6.0822,.711],[6.0824,.7069],[6.0826,.703],[6.0828,.6993],[6.0831,.6958],[6.0834,.6923],[6.0837,.6888],[6.0842,.6852],[6.0847,.6816],[6.0853,.6779],[6.086,.6742],[6.0867,.6704],[6.0875,.6666],[6.0884,.6627],[6.0894,.6588],[6.0904,.6548],[6.0915,.6508],[6.0927,.6468],[6.0941,.643],[6.0955,.6393],[6.0971,.6358],[6.0987,.6324],[6.1005,.6292],[6.1024,.6262],[6.1045,.6233],[6.1066,.6205],[6.1089,.6179],[6.1113,.6155],[6.1138,.6132],[6.1164,.6111],[6.1191,.6091],[6.122,.6072],[6.125,.6054],[6.1281,.6038],[6.1313,.6022],[6.1347,.6009],[6.1382,.5996],[6.1418,.5984],[6.1456,.5974],[6.1494,.5965],[6.1534,.5958],[6.1534,.5926],[6.1534,.5894],[6.1494,.5887],[6.1456,.5878],[6.1418,.5867],[6.1382,.5856],[6.1347,.5843],[6.1313,.5829],[6.1281,.5814],[6.125,.5798],[6.122,.578],[6.1191,.5761],[6.1164,.5741],[6.1138,.572],[6.1113,.5697],[6.1089,.5672],[6.1066,.5646],[6.1045,.5619],[6.1024,.559],[6.1005,.556],[6.0987,.5527],[6.0971,.5494],[6.0955,.5459],[6.0941,.5422],[6.0927,.5384],[6.0915,.5344],[6.0904,.5304],[6.0894,.5264],[6.0884,.5225],[6.0875,.5186],[6.0867,.5148],[6.086,.511],[6.0853,.5073],[6.0847,.5036],[6.0842,.5],[6.0837,.4964],[6.0834,.4929],[6.0831,.4894],[6.0828,.4859],[6.0826,.4822],[6.0824,.4783],[6.0822,.4742],[6.082,.4699],[6.0819,.4655],[6.0818,.4608],[6.0817,.456],[6.0816,.451],[6.0815,.4458],[6.0815,.4405]],holes:[],island:!1},{outer:[[6.6868,.7503],[6.6868,.7447],[6.6868,.7393],[6.6869,.7342],[6.6869,.7292],[6.687,.7243],[6.6872,.7197],[6.6873,.7153],[6.6875,.711],[6.6877,.7069],[6.6879,.703],[6.6881,.6993],[6.6884,.6958],[6.6887,.6923],[6.689,.6888],[6.6895,.6852],[6.69,.6816],[6.6906,.6779],[6.6913,.6742],[6.692,.6704],[6.6928,.6666],[6.6937,.6627],[6.6947,.6588],[6.6957,.6548],[6.6968,.6508],[6.698,.6468],[6.6994,.643],[6.7008,.6393],[6.7024,.6358],[6.704,.6324],[6.7058,.6292],[6.7077,.6262],[6.7098,.6233],[6.7119,.6205],[6.7142,.6179],[6.7165,.6155],[6.719,.6132],[6.7217,.6111],[6.7244,.6091],[6.7273,.6072],[6.7303,.6054],[6.7334,.6038],[6.7366,.6022],[6.74,.6009],[6.7435,.5996],[6.7471,.5984],[6.7509,.5974],[6.7547,.5965],[6.7587,.5958],[6.7587,.5926],[6.7587,.5894],[6.7547,.5887],[6.7509,.5878],[6.7471,.5867],[6.7435,.5856],[6.74,.5843],[6.7366,.5829],[6.7334,.5814],[6.7303,.5798],[6.7273,.578],[6.7244,.5761],[6.7217,.5741],[6.719,.572],[6.7165,.5697],[6.7142,.5672],[6.7119,.5646],[6.7098,.5619],[6.7077,.559],[6.7058,.556],[6.704,.5527],[6.7024,.5494],[6.7008,.5459],[6.6994,.5422],[6.698,.5384],[6.6968,.5344],[6.6957,.5304],[6.6947,.5264],[6.6937,.5225],[6.6928,.5186],[6.692,.5148],[6.6913,.511],[6.6906,.5073],[6.69,.5036],[6.6895,.5],[6.689,.4964],[6.6887,.4929],[6.6884,.4894],[6.6881,.4859],[6.6879,.4822],[6.6877,.4783],[6.6875,.4742],[6.6873,.4699],[6.6872,.4655],[6.687,.4608],[6.6869,.456],[6.6869,.451],[6.6868,.4458],[6.6868,.4405],[6.6868,.4349],[6.6868,.3714],[6.6865,.3541],[6.6856,.3375],[6.684,.3215],[6.6819,.3061],[6.6791,.2914],[6.6758,.2774],[6.6718,.264],[6.6673,.2513],[6.6621,.2392],[6.6563,.2278],[6.6499,.217],[6.6429,.2069],[6.6351,.1975],[6.6263,.1889],[6.6166,.1812],[6.6059,.1743],[6.5942,.1681],[6.5816,.1628],[6.568,.1583],[6.5535,.1547],[6.538,.1518],[6.5215,.1498],[6.5041,.1486],[6.4857,.1481],[6.4673,.1486],[6.4499,.1498],[6.4334,.1518],[6.4179,.1547],[6.4034,.1583],[6.3898,.1628],[6.3772,.1681],[6.3655,.1743],[6.3549,.1812],[6.3451,.1889],[6.3364,.1975],[6.3286,.2069],[6.3216,.217],[6.3152,.2278],[6.3094,.2392],[6.3042,.2513],[6.2996,.264],[6.2956,.2774],[6.2923,.2914],[6.2895,.3061],[6.2874,.3215],[6.2859,.3375],[6.285,.3541],[6.2847,.3714],[6.2847,.4349],[6.2846,.4405],[6.2846,.4458],[6.2846,.451],[6.2845,.456],[6.2844,.4608],[6.2843,.4655],[6.2841,.4699],[6.284,.4742],[6.2838,.4783],[6.2836,.4822],[6.2833,.4859],[6.2831,.4894],[6.2828,.4929],[6.2824,.4964],[6.2819,.5],[6.2814,.5036],[6.2808,.5073],[6.2802,.511],[6.2794,.5148],[6.2786,.5186],[6.2777,.5225],[6.2767,.5264],[6.2757,.5304],[6.2746,.5344],[6.2734,.5384],[6.2721,.5422],[6.2706,.5459],[6.2691,.5494],[6.2674,.5527],[6.2656,.556],[6.2637,.559],[6.2617,.5619],[6.2595,.5646],[6.2573,.5672],[6.2549,.5697],[6.2524,.572],[6.2498,.5741],[6.247,.5761],[6.2441,.578],[6.2412,.5798],[6.238,.5814],[6.2348,.5829],[6.2314,.5843],[6.2279,.5856],[6.2243,.5867],[6.2206,.5878],[6.2167,.5887],[6.2127,.5894],[6.2127,.5926],[6.2127,.5958],[6.2167,.5965],[6.2206,.5974],[6.2243,.5984],[6.2279,.5996],[6.2314,.6009],[6.2348,.6022],[6.238,.6038],[6.2412,.6054],[6.2441,.6072],[6.247,.6091],[6.2498,.6111],[6.2524,.6132],[6.2549,.6155],[6.2573,.6179],[6.2595,.6205],[6.2617,.6233],[6.2637,.6262],[6.2656,.6292],[6.2674,.6324],[6.2691,.6358],[6.2706,.6393],[6.2721,.643],[6.2734,.6468],[6.2746,.6508],[6.2757,.6548],[6.2767,.6588],[6.2777,.6627],[6.2786,.6666],[6.2794,.6704],[6.2802,.6742],[6.2808,.6779],[6.2814,.6816],[6.2819,.6852],[6.2824,.6888],[6.2828,.6923],[6.2831,.6958],[6.2833,.6993],[6.2836,.703],[6.2838,.7069],[6.284,.711],[6.2841,.7153],[6.2843,.7197],[6.2844,.7243],[6.2845,.7292],[6.2846,.7342],[6.2846,.7393],[6.2846,.7447],[6.2847,.7503],[6.2847,.7574],[6.2849,.7645],[6.2852,.7715],[6.2857,.7784],[6.2862,.7852],[6.2869,.7919],[6.2877,.7985],[6.2887,.8051],[6.2897,.8115],[6.2909,.8178],[6.2922,.824],[6.2937,.8302],[6.2952,.8362],[6.297,.8423],[6.2989,.8482],[6.301,.8542],[6.3033,.8601],[6.3057,.866],[6.3083,.8719],[6.3111,.8777],[6.314,.8834],[6.3171,.8892],[6.3204,.8949],[6.3238,.9005],[6.3275,.9061],[6.3314,.9114],[6.3356,.9166],[6.3402,.9215],[6.3449,.9263],[6.35,.9308],[6.3553,.9352],[6.361,.9393],[6.3669,.9433],[6.373,.947],[6.3795,.9506],[6.3862,.954],[6.3932,.9571],[6.4005,.96],[6.4079,.9625],[6.4156,.9648],[6.4236,.9669],[6.4317,.9687],[6.4402,.9701],[6.4488,.9714],[6.4577,.9723],[6.4668,.973],[6.4761,.9734],[6.4857,.9735],[6.4953,.9734],[6.5046,.973],[6.5138,.9723],[6.5226,.9714],[6.5313,.9701],[6.5397,.9687],[6.5479,.9669],[6.5558,.9648],[6.5635,.9625],[6.571,.96],[6.5782,.9571],[6.5852,.954],[6.5919,.9506],[6.5984,.947],[6.6046,.9433],[6.6105,.9393],[6.6161,.9352],[6.6214,.9308],[6.6265,.9263],[6.6313,.9215],[6.6358,.9166],[6.64,.9114],[6.644,.9061],[6.6476,.9005],[6.6511,.8949],[6.6543,.8892],[6.6574,.8834],[6.6604,.8777],[6.6631,.8719],[6.6657,.866],[6.6682,.8601],[6.6704,.8542],[6.6725,.8482],[6.6744,.8423],[6.6762,.8362],[6.6778,.8302],[6.6792,.824],[6.6805,.8178],[6.6817,.8115],[6.6828,.8051],[6.6837,.7985],[6.6845,.7919],[6.6852,.7852],[6.6858,.7784],[6.6862,.7715],[6.6865,.7645],[6.6867,.7574]],holes:[[[6.5799,.381],[6.5799,.7407],[6.5798,.7512],[6.5796,.7614],[6.5793,.7714],[6.5788,.7811],[6.5782,.7906],[6.5775,.7999],[6.5767,.8089],[6.5757,.8176],[6.5745,.8262],[6.5733,.8344],[6.5719,.8425],[6.5704,.8503],[6.5687,.8578],[6.567,.8649],[6.5652,.8718],[6.5634,.8782],[6.5614,.8844],[6.5594,.8902],[6.5573,.8957],[6.5551,.9008],[6.5528,.9056],[6.5505,.9101],[6.548,.9142],[6.5455,.918],[6.543,.9215],[6.5404,.9249],[6.5379,.928],[6.5354,.931],[6.5329,.9339],[6.5304,.9365],[6.528,.939],[6.5255,.9413],[6.5231,.9434],[6.5207,.9453],[6.5183,.9471],[6.5159,.9487],[6.5135,.9501],[6.5111,.9514],[6.5086,.9526],[6.5062,.9537],[6.5037,.9546],[6.5012,.9554],[6.4987,.9561],[6.4961,.9567],[6.4936,.9571],[6.491,.9574],[6.4883,.9576],[6.4857,.9577],[6.4831,.9576],[6.4805,.9574],[6.4778,.9571],[6.4752,.9567],[6.4727,.9561],[6.4701,.9554],[6.4676,.9546],[6.465,.9537],[6.4625,.9526],[6.46,.9514],[6.4575,.9501],[6.455,.9487],[6.4526,.9471],[6.4501,.9453],[6.4476,.9434],[6.4451,.9413],[6.4426,.939],[6.4401,.9365],[6.4376,.9339],[6.435,.931],[6.4325,.928],[6.43,.9249],[6.4274,.9215],[6.4249,.918],[6.4224,.9142],[6.4199,.9101],[6.4176,.9057],[6.4153,.9009],[6.4131,.8958],[6.411,.8903],[6.4089,.8846],[6.407,.8785],[6.4051,.8721],[6.4033,.8653],[6.4016,.8582],[6.4,.8508],[6.3985,.8431],[6.3971,.8351],[6.3958,.8269],[6.3947,.8183],[6.3937,.8096],[6.3929,.8005],[6.3921,.7912],[6.3915,.7817],[6.3911,.7718],[6.3907,.7617],[6.3905,.7514],[6.3905,.7407],[6.3905,.381],[6.3905,.3703],[6.3907,.36],[6.3911,.3499],[6.3915,.34],[6.3921,.3305],[6.3929,.3212],[6.3937,.3121],[6.3947,.3034],[6.3958,.2948],[6.3971,.2866],[6.3985,.2786],[6.4,.2709],[6.4016,.2635],[6.4033,.2564],[6.4051,.2496],[6.407,.2432],[6.4089,.2371],[6.411,.2313],[6.4131,.2259],[6.4153,.2208],[6.4176,.216],[6.4199,.2116],[6.4224,.2075],[6.4249,.2037],[6.4274,.2002],[6.43,.1968],[6.4325,.1937],[6.435,.1907],[6.4376,.1878],[6.4401,.1852],[6.4426,.1827],[6.4451,.1804],[6.4476,.1783],[6.4501,.1764],[6.4526,.1746],[6.455,.173],[6.4575,.1716],[6.46,.1703],[6.4625,.1691],[6.465,.168],[6.4676,.1671],[6.4701,.1663],[6.4727,.1656],[6.4752,.165],[6.4778,.1646],[6.4805,.1643],[6.4831,.1641],[6.4857,.164],[6.4883,.1641],[6.491,.1643],[6.4936,.1646],[6.4961,.165],[6.4987,.1656],[6.5012,.1663],[6.5037,.1671],[6.5062,.168],[6.5086,.1691],[6.5111,.1703],[6.5135,.1716],[6.5159,.173],[6.5183,.1746],[6.5207,.1764],[6.5231,.1783],[6.5255,.1804],[6.528,.1827],[6.5304,.1852],[6.5329,.1878],[6.5354,.1907],[6.5379,.1937],[6.5404,.1968],[6.543,.2002],[6.5455,.2037],[6.548,.2075],[6.5505,.2116],[6.5528,.216],[6.5551,.2208],[6.5573,.2259],[6.5594,.2313],[6.5614,.2371],[6.5634,.2432],[6.5652,.2496],[6.567,.2564],[6.5687,.2635],[6.5704,.2709],[6.5719,.2786],[6.5733,.2866],[6.5745,.2948],[6.5757,.3034],[6.5767,.3121],[6.5775,.3212],[6.5782,.3305],[6.5788,.34],[6.5793,.3499],[6.5796,.36],[6.5798,.3703]]],island:!1},{outer:[[7.2254,.7926],[7.2252,.8021],[7.2245,.8114],[7.2233,.8206],[7.2217,.8296],[7.2196,.8386],[7.2171,.8474],[7.2141,.856],[7.2106,.8646],[7.2066,.8729],[7.2022,.8812],[7.1974,.8894],[7.1921,.8974],[7.1864,.905],[7.1805,.9121],[7.1744,.9187],[7.168,.9246],[7.1614,.9301],[7.1546,.9349],[7.1476,.9392],[7.1403,.943],[7.1328,.9462],[7.1251,.9488],[7.1172,.9509],[7.109,.9524],[7.109,.9577],[7.1205,.9575],[7.1319,.9569],[7.143,.956],[7.1539,.9546],[7.1646,.9529],[7.1751,.9508],[7.1854,.9483],[7.1955,.9454],[7.2054,.9422],[7.2151,.9386],[7.2246,.9346],[7.2339,.9302],[7.2431,.9346],[7.2526,.9386],[7.2623,.9422],[7.2722,.9454],[7.2823,.9483],[7.2926,.9508],[7.3031,.9529],[7.3138,.9546],[7.3247,.956],[7.3359,.9569],[7.3472,.9575],[7.3587,.9577],[7.3587,.9524],[7.3506,.9509],[7.3427,.9488],[7.3351,.9462],[7.3277,.943],[7.3206,.9392],[7.3138,.9349],[7.3072,.9301],[7.3009,.9246],[7.2948,.9187],[7.2891,.9121],[7.2836,.905],[7.2783,.8974],[7.2734,.8894],[7.2689,.8812],[7.2649,.8729],[7.2613,.8646],[7.2581,.856],[7.2553,.8474],[7.2529,.8386],[7.251,.8296],[7.2495,.8206],[7.2485,.8114],[7.2478,.8021],[7.2476,.7926],[7.2476,.7503],[7.2476,.7447],[7.2477,.7393],[7.2477,.7342],[7.2478,.7292],[7.2479,.7243],[7.248,.7197],[7.2482,.7153],[7.2483,.711],[7.2485,.7069],[7.2487,.703],[7.249,.6993],[7.2492,.6958],[7.2495,.6923],[7.2499,.6888],[7.2503,.6852],[7.2509,.6816],[7.2514,.6779],[7.2521,.6742],[7.2529,.6704],[7.2537,.6666],[7.2546,.6627],[7.2555,.6588],[7.2566,.6548],[7.2577,.6508],[7.2589,.6468],[7.2602,.643],[7.2616,.6393],[7.2632,.6358],[7.2649,.6324],[7.2667,.6292],[7.2686,.6262],[7.2706,.6233],[7.2728,.6205],[7.275,.6179],[7.2774,.6155],[7.2799,.6132],[7.2825,.6111],[7.2853,.6091],[7.2881,.6072],[7.2911,.6054],[7.2942,.6038],[7.2975,.6022],[7.3009,.6009],[7.3044,.5996],[7.308,.5984],[7.3117,.5974],[7.3156,.5965],[7.3196,.5958],[7.3196,.5894],[7.3142,.5884],[7.3091,.5871],[7.3042,.5855],[7.2995,.5837],[7.295,.5816],[7.2907,.5792],[7.2867,.5766],[7.2829,.5737],[7.2793,.5705],[7.2759,.567],[7.2728,.5633],[7.2698,.5593],[7.2671,.5551],[7.2646,.5509],[7.2622,.5466],[7.2601,.5423],[7.2581,.538],[7.2563,.5336],[7.2548,.5292],[7.2534,.5247],[7.2522,.5202],[7.2512,.5156],[7.2504,.511],[7.2497,.5063],[7.2492,.5016],[7.2488,.4966],[7.2484,.4914],[7.2481,.4859],[7.2478,.4803],[7.2476,.4745],[7.2475,.4684],[7.2474,.4621],[7.2474,.4557],[7.2474,.449],[7.2475,.442],[7.2476,.4349],[7.2497,.3291],[7.2501,.3195],[7.2509,.31],[7.2521,.3007],[7.2536,.2915],[7.2556,.2825],[7.2579,.2737],[7.2607,.265],[7.2638,.2564],[7.2674,.248],[7.2713,.2398],[7.2757,.2317],[7.2804,.2238],[7.2855,.2162],[7.2908,.2092],[7.2964,.2027],[7.3023,.1968],[7.3084,.1915],[7.3148,.1866],[7.3215,.1824],[7.3284,.1787],[7.3356,.1755],[7.343,.1729],[7.3507,.1708],[7.3587,.1693],[7.3587,.164],[7.3472,.1642],[7.3359,.1648],[7.3247,.1657],[7.3138,.1671],[7.3031,.1688],[7.2926,.1709],[7.2823,.1734],[7.2722,.1762],[7.2623,.1795],[7.2526,.1831],[7.2431,.1871],[7.2339,.1915],[7.2306,.1883],[7.227,.1852],[7.2231,.1823],[7.219,.1795],[7.2147,.177],[7.2101,.1746],[7.2052,.1724],[7.2,.1704],[7.1946,.1685],[7.1889,.1668],[7.1829,.1653],[7.1767,.164],[6.945,.8233],[6.945,.3291],[6.9452,.3196],[6.9459,.3103],[6.9471,.3011],[6.9487,.2921],[6.9508,.2831],[6.9533,.2743],[6.9563,.2657],[6.9598,.2571],[6.9637,.2487],[6.9681,.2405],[6.973,.2323],[6.9783,.2243],[6.984,.2167],[6.9899,.2096],[6.996,.203],[7.0024,.1971],[7.0089,.1916],[7.0157,.1868],[7.0228,.1825],[7.03,.1787],[7.0375,.1755],[7.0453,.1729],[7.0532,.1708],[7.0614,.1693],[7.0614,.164],[7.0498,.1642],[7.0385,.1648],[7.0274,.1657],[7.0165,.1671],[7.0057,.1688],[6.9952,.1709],[6.9849,.1734],[6.9748,.1762],[6.9649,.1795],[6.9553,.1831],[6.9458,.1871],[6.9365,.1915],[6.9272,.1871],[6.9178,.1831],[6.9081,.1795],[6.8982,.1762],[6.8881,.1734],[6.8778,.1709],[6.8673,.1688],[6.8566,.1671],[6.8456,.1657],[6.8345,.1648],[6.8232,.1642],[6.8116,.164],[6.8116,.1693],[6.8196,.1708],[6.8273,.1729],[6.8348,.1755],[6.842,.1787],[6.8489,.1824],[6.8556,.1866],[6.8619,.1915],[6.8681,.1968],[6.8739,.2027],[6.8795,.2092],[6.8849,.2162],[6.8899,.2238],[6.8947,.2317],[6.899,.2398],[6.903,.248],[6.9065,.2564],[6.9097,.265],[6.9124,.2737],[6.9148,.2825],[6.9168,.2915],[6.9183,.3007],[6.9195,.31],[6.9203,.3195],[6.9206,.3291],[6.9228,.4349],[6.9227,.4403],[6.9227,.4455],[6.9227,.4506],[6.9226,.4556],[6.9225,.4603],[6.9224,.4649],[6.9222,.4694],[6.922,.4737],[6.9219,.4779],[6.9216,.4819],[6.9214,.4857],[6.9212,.4894],[6.9209,.493],[6.9205,.4967],[6.9201,.5004],[6.9196,.5041],[6.919,.5079],[6.9184,.5116],[6.9177,.5154],[6.9169,.5193],[6.9161,.5231],[6.9152,.527],[6.9143,.531],[6.9132,.5349],[6.9121,.5388],[6.9108,.5426],[6.9095,.5462],[6.9079,.5496],[6.9063,.5529],[6.9045,.5561],[6.9026,.5591],[6.9005,.562],[6.8983,.5647],[6.896,.5673],[6.8936,.5697],[6.891,.572],[6.8883,.5741],[6.8855,.5761],[6.8825,.578],[6.8795,.5798],[6.8763,.5814],[6.873,.5829],[6.8696,.5843],[6.8661,.5856],[6.8624,.5867],[6.8587,.5878],[6.8548,.5887],[6.8508,.5894],[6.8508,.5958],[6.8548,.5965],[6.8587,.5974],[6.8624,.5984],[6.866,.5996],[6.8695,.6009],[6.8729,.6022],[6.8761,.6038],[6.8792,.6054],[6.8822,.6072],[6.8851,.6091],[6.8879,.6111],[6.8905,.6132],[6.893,.6155],[6.8954,.6179],[6.8976,.6205],[6.8998,.6233],[6.9018,.6262],[6.9037,.6292],[6.9055,.6324],[6.9072,.6358],[6.9087,.6393],[6.9102,.643],[6.9115,.6468],[6.9127,.6508],[6.9138,.6548],[6.9148,.6588],[6.9158,.6627],[6.9167,.6666],[6.9175,.6704],[6.9183,.6742],[6.9189,.6779],[6.9195,.6816],[6.92,.6852],[6.9205,.6888],[6.9209,.6923],[6.9212,.6958],[6.9214,.6993],[6.9216,.703],[6.9219,.7069],[6.922,.711],[6.9222,.7153],[6.9224,.7197],[6.9225,.7243],[6.9226,.7292],[6.9227,.7342],[6.9227,.7393],[6.9227,.7447],[6.9228,.7503],[6.9228,.7926],[6.9225,.8021],[6.9219,.8114],[6.9208,.8206],[6.9193,.8296],[6.9174,.8386],[6.9151,.8474],[6.9123,.856],[6.9091,.8646],[6.9055,.8729],[6.9014,.8812],[6.897,.8894],[6.8921,.8974],[6.8868,.905],[6.8813,.9121],[6.8755,.9187],[6.8695,.9246],[6.8632,.9301],[6.8566,.9349],[6.8498,.9392],[6.8427,.943],[6.8353,.9462],[6.8277,.9488],[6.8198,.9509],[6.8116,.9524],[6.8116,.9577],[6.8146,.9577],[6.8174,.9576],[6.82,.9576],[6.8226,.9576],[6.825,.9575],[6.8272,.9574],[6.8294,.9573],[6.8314,.9572],[6.8333,.9571],[6.835,.9569],[6.8366,.9568],[6.8381,.9566],[6.8381,.9577],[6.8491,.9575],[6.86,.9569],[6.8707,.956],[6.8812,.9546],[6.8916,.9529],[6.9019,.9508],[6.9119,.9483],[6.9218,.9454],[6.9315,.9422],[6.9411,.9386],[6.9505,.9346],[6.9598,.9302],[6.9663,.9341],[6.9724,.9377],[6.9781,.941],[6.9834,.944],[6.9883,.9468],[6.9929,.9492],[6.997,.9514],[7.0007,.9532],[7.004,.9548],[7.007,.956],[7.0095,.957],[7.0116,.9577],[7.2254,.3471]],holes:[],island:!1},{outer:[[.2942,.7503],[.2942,.4349],[.2783,.4349],[.2777,.4577],[.276,.4786],[.2731,.4978],[.2691,.5151],[.264,.5307],[.2577,.5444],[.2502,.5564],[.2416,.5666],[.2319,.575],[.221,.5816],[.209,.5864],[.1958,.5894],[.1958,.5926],[.1958,.5958],[.209,.5988],[.221,.6036],[.2319,.6102],[.2416,.6186],[.2502,.6288],[.2577,.6407],[.264,.6545],[.2691,.6701],[.2731,.6874],[.276,.7066],[.2777,.7275],[.2783,.7503]],holes:[],island:!0},{outer:[[6.4857,.4772],[6.4815,.4772],[6.481,.4935],[6.4795,.5086],[6.477,.5224],[6.4735,.5349],[6.469,.5461],[6.4635,.5561],[6.457,.5648],[6.4495,.5723],[6.441,.5784],[6.4315,.5834],[6.421,.587],[6.4095,.5894],[6.4095,.5926],[6.4095,.5958],[6.421,.5982],[6.4315,.6018],[6.441,.6067],[6.4495,.6129],[6.457,.6204],[6.4635,.6291],[6.469,.6391],[6.4735,.6503],[6.477,.6628],[6.4795,.6766],[6.481,.6916],[6.4815,.7079],[6.4889,.7079],[6.4894,.6916],[6.4909,.6766],[6.4934,.6628],[6.4969,.6503],[6.5014,.6391],[6.5069,.6291],[6.5134,.6204],[6.5209,.6129],[6.5294,.6067],[6.5389,.6018],[6.5494,.5982],[6.5608,.5958],[6.5608,.5894],[6.5494,.587],[6.5389,.5834],[6.5294,.5784],[6.5209,.5723],[6.5134,.5648],[6.5069,.5561],[6.5014,.5461],[6.4969,.5349],[6.4934,.5224],[6.4909,.5086],[6.4894,.4935],[6.4889,.4772]],holes:[],island:!0}]};function io({geometry:e,material:t,items:n,castShadow:r=!1}){let i=X.useRef(null),a=X.useMemo(()=>new D,[]);return X.useLayoutEffect(()=>{let e=i.current;e&&(n.forEach((t,n)=>{t.p instanceof I?a.position.copy(t.p):a.position.set(...t.p),a.rotation.set(...t.r??[0,0,0]);let r=t.s??1;typeof r==`number`?a.scale.setScalar(r):a.scale.set(...r),a.updateMatrix(),e.setMatrixAt(n,a.matrix)}),e.instanceMatrix.needsUpdate=!0,e.computeBoundingSphere())},[n,a]),Q.jsx(`instancedMesh`,{ref:i,args:[e,t,n.length],castShadow:r})}var ao=J?H(U.surface,.9):`#3a2a1c`,oo=`
  float wHash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float wNoise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(wHash(i), wHash(i + vec3(1, 0, 0)), f.x), mix(wHash(i + vec3(0, 1, 0)), wHash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(wHash(i + vec3(0, 0, 1)), wHash(i + vec3(1, 0, 1)), f.x), mix(wHash(i + vec3(0, 1, 1)), wHash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }
  float wFbm(vec3 p) { return 0.5 * wNoise(p) + 0.3 * wNoise(p * 2.13 + 1.7) + 0.2 * wNoise(p * 4.41 + 3.1); }
`,so=0;function co(e,t={}){let{scale:n=2.5,mottle:r=.3,rough:i=.25,chips:a=0,under:o=ao,seed:s=so++*7.31}=t,c=e.onBeforeCompile,l=new A(o);e.onBeforeCompile=(t,o)=>{c?.call(e,t,o),t.vertexShader=`varying vec3 vWear;
${t.vertexShader}`.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      {
        vec4 wp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        vWear = (modelMatrix * wp).xyz;
      }`),t.fragmentShader=`varying vec3 vWear;
${oo}
${t.fragmentShader}`.replace(`#include <color_fragment>`,`#include <color_fragment>
        {
          vec3 q = vWear / ${n.toFixed(3)} + vec3(${s.toFixed(2)});
          float n = wFbm(q);
          float fine = wNoise(q * 9.0);
          diffuseColor.rgb *= mix(1.0 - ${r.toFixed(3)}, 1.0 + ${(r*.4).toFixed(3)}, n) * (0.94 + 0.12 * fine);
          ${a>0?`float chip = smoothstep(${(1-a).toFixed(3)}, ${(1-a+.04).toFixed(3)}, wNoise(q * 4.0 + 11.0) * 0.6 + fine * 0.4);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(${l.r.toFixed(3)}, ${l.g.toFixed(3)}, ${l.b.toFixed(3)}) * (0.7 + 0.5 * fine), chip);`:``}
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        {
          float rn = wFbm(vWear / ${(n*.6).toFixed(3)} + vec3(${(s+5).toFixed(2)}));
          roughnessFactor = clamp(roughnessFactor + (rn - 0.5) * ${(i*2).toFixed(3)}, 0.06, 1.0);
        }`)};let u=e.customProgramCacheKey?.bind(e);return e.customProgramCacheKey=()=>`${u?u():``}|wear-${n}-${r}-${i}-${a}`,e}var lo={w:1342,h:1803},uo={x:100,y:1095,w:572,h:145};V(U.text,U.lightCore,.45),H(U.bg,.55);function fo(e,t){e.beginPath(),t===`diamond`?(e.moveTo(0,-.5),e.quadraticCurveTo(.12,-.2,.36,0),e.quadraticCurveTo(.12,.2,0,.5),e.quadraticCurveTo(-.12,.2,-.36,0),e.quadraticCurveTo(-.12,-.2,0,-.5)):t===`heart`?(e.moveTo(0,.46),e.bezierCurveTo(-.62,.02,-.5,-.5,-.2,-.46),e.bezierCurveTo(-.08,-.45,0,-.34,0,-.26),e.bezierCurveTo(0,-.34,.08,-.45,.2,-.46),e.bezierCurveTo(.5,-.5,.62,.02,0,.46)):t===`spade`?(e.moveTo(0,-.5),e.bezierCurveTo(-.14,-.26,-.48,-.1,-.44,.14),e.bezierCurveTo(-.41,.33,-.16,.34,-.05,.2),e.quadraticCurveTo(-.08,.38,-.2,.5),e.lineTo(.2,.5),e.quadraticCurveTo(.08,.38,.05,.2),e.bezierCurveTo(.16,.34,.41,.33,.44,.14),e.bezierCurveTo(.48,-.1,.14,-.26,0,-.5)):(e.arc(0,-.25,.22,0,Math.PI*2),e.moveTo(-.17,.08),e.arc(-.24,.08,.22,0,Math.PI*2),e.moveTo(.46,.08),e.arc(.24,.08,.22,0,Math.PI*2),e.moveTo(.13,.02),e.arc(0,.02,.13,0,Math.PI*2),e.moveTo(.08,0),e.quadraticCurveTo(.06,.34,.2,.5),e.lineTo(-.2,.5),e.quadraticCurveTo(-.06,.34,-.08,0),e.closePath())}function po(){let e=document.createElement(`canvas`);e.width=256,e.height=320;let t=e.getContext(`2d`);t.filter=`blur(18px)`,t.fillStyle=W(U.lightCore,1),t.beginPath(),t.roundRect(52,56,152,208,18),t.fill();let n=new vt(e);return n.colorSpace=L,n}function mo(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`),r=function(e){let t=e;return()=>(t=t*16807%0x7fffffff)/0x7fffffff}(e*7919+11);for(let e=0;e<18;e++){let e=r()*Math.PI*2,t=r()*32,i=64+Math.cos(e)*t,a=64+Math.sin(e)*t*.7,o=14+r()*26,s=n.createRadialGradient(i,a,0,i,a,o);s.addColorStop(0,W(U.lightCore,.14+r()*.12)),s.addColorStop(1,W(U.lightCore,0)),n.fillStyle=s,n.fillRect(0,0,128,128)}let i=new vt(t);return i.colorSpace=L,i}function ho(e,t){let{w:n,h:r}=lo,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`,{willReadFrequently:!1}),o=function(e){let t=new vt(e);return t.colorSpace=L,t.anisotropy=16,t.generateMipmaps=!0,t.minFilter=_t,t}(i);a.fillStyle=t,a.fillRect(0,0,n,r);let s=new Image;return s.decoding=`async`,s.src=e,s.decode().then(()=>{a.clearRect(0,0,n,r),a.drawImage(s,0,0,n,r);let[e,i,c,l]=a.getImageData(n>>1,8,1,1).data;a.globalCompositeOperation=`destination-over`,a.fillStyle=l>200?`rgb(${e} ${i} ${c})`:t,a.fillRect(0,0,n,r),a.globalCompositeOperation=`source-over`,o.needsUpdate=!0}).catch(()=>void 0),o}function go(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}var _o=(e,t=e)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,{c:n,x:n.getContext(`2d`)}},vo=(e,t=!0,n)=>{let r=new vt(e);return t&&(r.colorSpace=L),r.anisotropy=en(16),n&&(r.wrapS=r.wrapT=o,r.repeat.set(...n)),r};function yo(e,t,n,r,i){let a=e.createImageData(t,t),o=new Uint8Array(a.data.buffer),s=tn(n[0]);for(let e=0;e<o.length;e+=4)o[e]=s[0],o[e+1]=s[1],o[e+2]=s[2],o[e+3]=255;let c=tn(n[1]),l=tn(n[2]);for(let e=0;e<r;e++){let[e,n,r]=i()<.55?c:l,a=(.25+i()*.5)*256|0,s=1+i()*3.2,u=Math.floor(i()*t),d=Math.floor(i()*t),f=Math.min(t,u+Math.max(1,Math.round(s))),p=Math.min(t,d+Math.max(1,Math.round(s*(.4+i()))));for(let i=d;i<p;i++)for(let s=(i*t+u)*4,c=(i*t+f)*4;s<c;s+=4)o[s]+=(e-o[s])*a>>8,o[s+1]+=(n-o[s+1])*a>>8,o[s+2]+=(r-o[s+2])*a>>8}e.putImageData(a,0,0)}function bo(e,t,n,r,i){let a=2048,{c:o,x:s}=_o(a),c=go(1927),l=a/2/e,u=V(U.metal,U.canvasB,.3);yo(s,a,[H(u,.42),H(u,.72),H(U.surface,.8)],16e4,c),s.translate(a/2,a/2);for(let t=.6;t<e;t+=.09+c()*.05){s.strokeStyle=c()<.5?W(U.bg,.32):W(H(u,.8),.2),s.lineWidth=1.5+c()*3,s.beginPath();let e=c()*Math.PI*2;s.arc(0,0,t*l,e,e+Math.PI*(.4+c()*1.4)),s.stroke()}s.setLineDash([22,9,40,14,8,20]),s.strokeStyle=W(U.canvasB,.42),s.lineWidth=9,s.beginPath(),s.arc(0,0,(e-.45)*l,0,Math.PI*2),s.stroke(),s.setLineDash([]),s.strokeStyle=W(U.bg,.42),s.lineWidth=.55*l,s.lineCap=`round`,s.beginPath(),s.moveTo(-e*.86*l,e*.28*l),s.bezierCurveTo(-3*l,2.6*l,1.5*l,4.8*l,5.5*l,e*.7*l),s.stroke();for(let t=0;t<9;t++){let t=(c()-.5)*e*1.6,n=(c()-.5)*e*1.6,r=c()*Math.PI*2;for(let i=0;i<18&&(r+=(c()-.5)*.5,t+=Math.cos(r)*.42,n+=Math.sin(r)*.42,!(Math.hypot(t,n)>e-.3));i++){let e=i%2?1:-1;s.save(),s.translate((t+Math.cos(r+Math.PI/2)*.1*e)*l,(n+Math.sin(r+Math.PI/2)*.1*e)*l),s.rotate(r),s.fillStyle=W(U.bg,.5),s.beginPath(),s.ellipse(0,0,.14*l,.055*l,0,0,Math.PI*2),s.fill(),s.restore()}}for(let e of n)s.save(),s.translate(Math.sin(e.angle)*t*l,Math.cos(e.angle)*t*l),s.rotate(-e.angle),s.strokeStyle=W(H(U.canvasB,.95),.5),s.lineWidth=6,s.setLineDash([30,6,12,10]),s.beginPath(),s.arc(0,0,2.05*l,0,Math.PI*2),s.stroke(),s.setLineDash([]),s.fillStyle=W(H(U.canvasB,.95),.55),s.translate(0,2.55*l),s.scale(.36*l,.36*l),fo(s,e.suit),s.fill(),s.restore();for(let t=0;t<260;t++){let n=c()*Math.PI*2,r=Math.sqrt(c())*(e-.3),i=Math.cos(n)*r*l,a=Math.sin(n)*r*l;t<200?(s.fillStyle=c()<.8?W(U.canvasB,.8):W(U.metal,.8),s.beginPath(),s.arc(i,a,.025*l*(.7+c()),0,Math.PI*2),s.fill()):(s.save(),s.translate(i,a),s.rotate(c()*Math.PI),s.fillStyle=c()<.7?W(U.hot,.85):W(U.canvasB,.8),s.fillRect(-.1*l,-.045*l,.2*l*(.5+c()*.5),.09*l),s.restore())}let d=2*e/i;return s.setTransform(1,0,0,1,0,0),s.globalCompositeOperation=`multiply`,s.drawImage(r,(1-d)/2*r.width,(1-d)/2*r.height,d*r.width,d*r.height,0,0,a,a),s.globalCompositeOperation=`source-over`,vo(o)}function xo(e=32){let t=4096,{c:n,x:r}=_o(t,128),i=go(66),a=t/e;for(let t=0;t<e;t++)r.fillStyle=t%2?U.canvasA:H(U.canvasB,.9),r.fillRect(t*a,0,a+1,128),r.fillStyle=`rgba(0,0,0,.35)`,r.fillRect(t*a,0,2,128),r.font=`bold 53.76px Georgia, serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=t%2?W(U.canvasB,.7):W(H(U.canvasA,.8),.7),r.fillText(t===13?`NO RETURN`:String(t+1),t*a+a/2,66.56);for(let e=0;e<700;e++){r.fillStyle=i()<.7?W(V(U.surface,U.metal,.25),.9):W(U.bg,.8);let e=2+i()*9;r.beginPath(),r.ellipse(i()*t,i()<.6?i()<.5?i()*14:128-i()*14:i()*128,e,e*(.3+i()*.6),i()*3,0,Math.PI*2),r.fill()}let o=(e,t)=>{r.fillStyle=W(U.bg,.55),r.beginPath(),r.arc(e+.8,t+1,3.6,0,Math.PI*2),r.fill(),r.fillStyle=H(U.metal,.9),r.beginPath(),r.arc(e,t,2.8,0,Math.PI*2),r.fill(),r.fillStyle=W(H(U.metal,1.6),.9),r.beginPath(),r.arc(e-.8,t-.8,1.1,0,Math.PI*2),r.fill()};for(let t=0;t<e;t++){for(let e=1;e<8;e++)o(t*a+e/8*a,9),o(t*a+e/8*a,118);o(t*a+7,42.24),o(t*a+7,89.6)}let s=r.createLinearGradient(0,0,0,128);return s.addColorStop(.55,W(U.bg,0)),s.addColorStop(1,W(U.bg,.7)),r.fillStyle=s,r.fillRect(0,0,t,128),vo(n)}function So(){let e=1024,{c:t,x:n}=_o(e,64);for(let t=0;t<24;t++)n.fillStyle=t%2?U.canvasA:H(U.canvasB,.9),n.fillRect(t*e/24,0,43.666666666666664,64);let r=go(3);for(let t=0;t<160;t++)n.fillStyle=W(U.surface,.85),n.fillRect(r()*e,r()*64,2+r()*7,1+r()*4);return vo(t)}var Co=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,{c:n,x:n.getContext(`2d`)}},wo=e=>{let t=new vt(e);return t.colorSpace=L,t.wrapS=o,t.anisotropy=en(8),t};function To(e,t,n,r){let i=t/r;for(let t=0;t<r;t++)e.fillStyle=t%2?Y.stripes[0]:Y.stripes[1],e.fillRect(t*i,0,i+1,n),e.fillStyle=`rgba(0,0,0,.55)`,e.fillRect(t*i-1.5,0,3,n)}function Eo(e,t,n,r,i,a){let o=t/r;for(let t=0;t<a;t++){let t=Math.floor(i()*r)*o+(i()<.5?2:o-2),a=i()*n*.8,s=n*(.08+i()*.4),c=e.createLinearGradient(0,a,0,a+s);c.addColorStop(0,W(U.surface,.5)),c.addColorStop(1,W(U.surface,0)),e.fillStyle=c,e.beginPath(),e.moveTo(t,a),e.bezierCurveTo(t+(i()-.5)*30,a+s*.4,t+(i()-.5)*50,a+s*.8,t+(i()-.5)*20,a+s),e.lineTo(t+6+i()*22,a+s),e.lineTo(t+8,a),e.fill()}for(let r=0;r<a/3;r++){let r=i()*t,a=i()*n,o=20+i()*90;e.strokeStyle=W(H(U.surface,1.2),.45),e.lineWidth=2+i()*3,e.beginPath(),e.ellipse(r,a,o,o*(.4+i()*.5),0,0,Math.PI*2),e.stroke(),e.fillStyle=W(H(U.surface,1.2),.14),e.fill()}}function es(e,t,n){e.globalCompositeOperation=`multiply`,e.fillStyle=H(U.fill,.72),e.fillRect(0,0,t,n),e.globalCompositeOperation=`source-over`}function ts(e,t,n,r,i){for(let a=0;a<i;a++){let i=40+r()*90,a=30+r()*70,o=r()*t,s=r()*n*.85;e.save(),e.translate(o,s),e.rotate((r()-.5)*.4),e.fillStyle=r()<.5?H(V(U.canvasB,U.surface,.5),.55):H(V(U.canvasA,U.surface,.5),.7),e.fillRect(-i/2,-a/2,i,a),e.setLineDash([4,4]),e.strokeStyle=W(U.canvasB,.5),e.lineWidth=1.5,e.strokeRect(-i/2+4,-a/2+4,i-8,a-8),e.restore()}e.setLineDash([])}function ns(e,t,n,r,i,a){let o=[];for(let e=0;e<14;e++){let s=e/14*Math.PI*2,c=.55+a()*.45;o.push([t+Math.cos(s)*r*c,n+Math.sin(s)*i*c*(e%2?.7:1)])}let s=()=>{e.beginPath(),e.moveTo(...o[0]);for(let t of o.slice(1))e.lineTo(...t);e.closePath()};e.save(),e.lineJoin=`round`,e.strokeStyle=W(U.bg,.9),e.lineWidth=9,s(),e.stroke();let c=e.createRadialGradient(t,n,0,t,n,Math.max(r,i));c.addColorStop(0,V(U.fill,`#ffffff`,.4)),c.addColorStop(.35,H(U.fill,.75)),c.addColorStop(1,V(U.bg,U.fill,.18)),e.fillStyle=c,s(),e.fill(),e.restore()}function rs(e){let t=4096,n=1024,{c:r,x:i}=Co(t,n),a=go(404);To(i,t,n,e),ts(i,t,n,a,26),Eo(i,t,n,e,a,240),es(i,t,n);let o=i.createLinearGradient(0,0,0,n);o.addColorStop(0,W(U.bg,.99)),o.addColorStop(.3,W(U.bg,.88)),o.addColorStop(.7,W(U.bg,.55)),o.addColorStop(1,W(U.bg,.3)),i.fillStyle=o,i.fillRect(0,0,t,n);for(let e=0;e<7;e++)ns(i,(e+a()*.6)/7*t,n*(.25+a()*.45),26+a()*50,18+a()*40,a);return wo(r)}function is(e){let t=4096,{c:n,x:r}=Co(t,512),i=go(77);To(r,t,512,e),ts(r,t,512,i,18),Eo(r,t,512,e,i,160),es(r,t,512);let a=r.createLinearGradient(0,0,0,512);return a.addColorStop(0,W(U.bg,.35)),a.addColorStop(.5,W(U.bg,.55)),a.addColorStop(1,W(U.bg,.95)),r.fillStyle=a,r.fillRect(0,0,t,512),wo(n)}function as(){let{c:e,x:t}=Co(512,768),n=go(311),r=204.8;for(let e=0;e<3;e++)t.fillStyle=e%2?U.canvasB:U.canvasA,t.fillRect(e*r,0,205.8,768),t.fillStyle=`rgba(0,0,0,.5)`,t.fillRect(e*r-2,0,4,768);ts(t,512,768,n,3),Eo(t,512,768,3,n,26);for(let e=0;e<18;e++){let e=n()*512,r=t.createLinearGradient(e-10,0,e+10,0);r.addColorStop(0,W(U.bg,0)),r.addColorStop(.5,W(U.bg,.18+n()*.2)),r.addColorStop(1,W(U.bg,0)),t.fillStyle=r,t.fillRect(e-10,0,20,768)}t.fillStyle=W(U.bg,.7),t.fillRect(0,746,512,22);let i=t.createLinearGradient(0,552.96,0,768);i.addColorStop(0,W(U.surface,0)),i.addColorStop(1,W(U.surface,.85)),t.fillStyle=i,t.fillRect(0,552.96,512,768*.28),t.fillStyle=W(U.bg,.55),t.fillRect(498,0,14,768),es(t,512,768);let a=wo(e);return a.wrapS=y,a}function os(){let{c:e,x:t}=Co(512,128);for(let e=0;e<2;e++){let n=e*256;t.save(),t.beginPath(),t.moveTo(n,0),t.lineTo(n+256,0),t.lineTo(n+256,64),t.quadraticCurveTo(n+128,160,n,64),t.closePath(),t.clip(),t.fillStyle=e?U.canvasB:U.canvasA,t.fillRect(n,0,256,128),t.lineWidth=10,t.strokeStyle=W(U.bg,.6),t.beginPath(),t.moveTo(n+256,64),t.quadraticCurveTo(n+128,160,n,64),t.stroke();let r=t.createLinearGradient(0,0,0,128);r.addColorStop(0,W(U.bg,.55)),r.addColorStop(1,W(U.bg,.05)),t.fillStyle=r,t.fillRect(n,0,256,128),es(t,512,128),t.restore()}return wo(e)}function ss(e){let{c:t,x:n}=Co(512,128),r=go(e.length*13+e.charCodeAt(0));n.fillStyle=H(U.canvasB,.9),n.fillRect(0,0,512,128);for(let e=0;e<40;e++)n.fillStyle=W(U.surface,.25),n.fillRect(0,r()*128,512,1+r()*2);n.font=`bold 74px "Pirata One", Georgia, serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=U.canvasA,n.fillText(e,256,68),n.strokeStyle=W(U.bg,.8),n.lineWidth=3,n.beginPath(),n.moveTo(r()*200,0),n.lineTo(150+r()*80,60),n.lineTo(120+r()*120,128),n.stroke();let i=n.createRadialGradient(256,64,40,256,64,300);i.addColorStop(0,`rgba(0,0,0,0)`),i.addColorStop(1,W(U.bg,.6)),n.fillStyle=i,n.fillRect(0,0,512,128);let a=new vt(t);return a.colorSpace=L,a.anisotropy=en(8),a}var cs=`
  float pzHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float pzNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(pzHash(i), pzHash(i + vec2(1.0, 0.0)), f.x), mix(pzHash(i + vec2(0.0, 1.0)), pzHash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  vec2 puddle(vec2 p) {
    // two cart ruts wander down the avenue; water collects in them first
    float wander = sin(p.y * 0.07) * 0.8 + sin(p.y * 0.19 + 1.3) * 0.35;
    float r1 = (p.x - 2.3 - wander) / 0.7;
    float r2 = (p.x + 2.1 - wander) / 0.7;
    float rut = max(exp(-r1 * r1), exp(-r2 * r2));
    float n = pzNoise(p * 0.16) * 0.62 + pzNoise(p * 0.55 + 7.0) * 0.26 + pzNoise(p * 2.3 + 3.0) * 0.12;
    float field = n + rut * 0.3;
    // the crown of the road and the far verges drain
    field -= smoothstep(9.0, 20.0, abs(p.x)) * 0.3;
    // and the road is dry where you stand at the gate: no dark pools filling the foreground
    field -= smoothstep(138.0, 158.0, p.y) * 0.14;
    // after the rain on the plaza: small pools in the hollows, damp stone round them, most of it drained
    float water = smoothstep(0.685, 0.70, field);
    float damp = smoothstep(0.56, 0.685, field) * (1.0 - water);
    return vec2(water, damp);
  }
`,ls={t0:-99},us=()=>performance.now()/1e3;function ds(e,t,n,r){let i=t-ls.t0;if(i<0||i>2.4)return 0;let a=n-i*55;if(a<r-6)return 0;let o=(e-a)/3.6,s=o>0?.22*Math.exp(-o*.35):0;return(Math.exp(-o*o)+s)*(1-i/2.4)}var fs=g.lerp;function ps(e,t=1,n=!1){let r=new A(e);return n&&r.multiplyScalar(1/Math.max(r.r,r.g,r.b,1e-4)),r.multiplyScalar(t),`vec3(${r.r.toFixed(4)}, ${r.g.toFixed(4)}, ${r.b.toFixed(4)})`}var ms=V(U.surface,U.metal,.12),hs=.05,gs=6.2,_s=26,vs=32,ys=205,bs=`
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
`,xs=`
  varying vec3 vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,Ss=`
  uniform float uTime;
  uniform float uLight;
  uniform float uGround;
  uniform sampler2D uS0;
  uniform sampler2D uS1;
  uniform sampler2D uS2;
  uniform sampler2D uS3;
  uniform vec4 uC;
  uniform vec4 uScale;
  uniform float uRoof;
  uniform float uSquash;
  uniform float uRim;
  varying vec3 vW;
  ${bs}
  float sil(sampler2D s, float a, float c, float h, float k, float y0) {
    // the silhouette, thrown huge on the wall: k metres tall, centred at angle c (h squashes it: a figure turning)
    vec2 uv = vec2((a - c) * ${80 .toFixed(1)} / (k * 0.75 * max(h, 0.05)) + 0.5, (vW.y - y0) / k);
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 0.0;
    // soft: the light is a big lamp, not a point
    return textureLod(s, uv, 2.5).a * smoothstep(0.0, 0.08, uv.y);
  }
  void main() {
    float a = atan(vW.x, vW.z);
    float g = fract(a / 6.28318 * ${vs.toFixed(1)});
    float stripe = step(0.5, g);
    // seams, weave, water stains and grime: no flat fill anywhere
    float seam = smoothstep(0.012, 0.0, abs(g - 0.5)) + smoothstep(0.012, 0.0, min(g, 1.0 - g));
    float weave = 0.92 + 0.08 * vnoise(vec2(a * 900.0, vW.y * 12.0));
    float stain = smoothstep(0.35, 0.8, vnoise(vec2(a * 30.0, vW.y * 0.35)) * vnoise(vec2(a * 9.0 + 3.0, vW.y * 0.12)));
    vec3 red = ${ps(U.canvasA)};
    vec3 bone = ${ps(U.canvasB,.85)};
    vec3 cloth = mix(red, bone, stripe) * weave * (1.0 - 0.45 * stain) * (1.0 - 0.6 * seam);

    // light from inside: strongest low on the wall, round the door, fading up the roof
    float h = vW.y - uGround;
    float glow;
    if (uRoof > 0.5) {
      float t = clamp((vW.y - ${_s.toFixed(1)}) / ${40 .toFixed(1)}, 0.0, 1.0);
      // the roof holds the light of the whole house: a lantern, brightest low, a seam of light at each gore
      glow = 0.5 * pow(1.0 - t, 1.5) + 0.06;
    } else {
      // the lamp inside hangs low behind the door: a hot pool round it, falling off up the wall and round the tent
      glow = 1.0 * smoothstep(-1.0, 2.0, h) * (1.0 - 0.45 * smoothstep(2.0, 13.0, h));
    }
    // and falls away round the tent, but the whole big top glows like a lantern
    glow *= 0.14 + 0.86 * exp(-abs(a) * 1.7);
    // the inner light breathes, as a lamp on a rope swings
    glow *= 0.85 + 0.15 * sin(uTime * 0.7) * sin(uTime * 0.31 + 1.0);

    // the performers rehearsing, thrown huge on the canvas by a light inside
    float s = 0.0;
    if (uRoof < 0.5) {
      s = max(s, sil(uS0, a, uC.x, uSquash, uScale.x, uGround - 1.0));
      s = max(s, sil(uS1, a, uC.y, 1.0, uScale.y, uGround - 0.6));
      s = max(s, sil(uS2, a, uC.z, 1.0, uScale.z, uGround - 1.2));
      s = max(s, sil(uS3, a, uC.w, 1.0, uScale.w, uGround - 0.8));
    }
    vec3 lamp = ${ps(U.lightHalo,1,!0)};
    // thin bone canvas lets more of the lamp through than the dyed gores
    float thin = mix(1.0, 1.35, stripe);
    vec3 col = cloth * thin * (0.004 + glow * uLight * (1.0 - 0.95 * smoothstep(0.15, 0.7, s))) * 1.9 * mix(vec3(1.0), lamp, 0.55);
    // light leaking through the seams, brightest low on the wall
    col += lamp * seam * glow * uLight * 0.35 * (uRoof > 0.5 ? 0.5 : 1.0);
    // a whisper of moon on the outside of the roof, and a cold rim along its top that draws the silhouette
    col += ${ps(U.fill,.08,!0)} * (uRoof > 0.5 ? 0.5 : 0.1) * (0.6 + 0.4 * stripe);
    if (uRoof > 0.5) {
      float t2 = clamp((vW.y - ${_s.toFixed(1)}) / ${40 .toFixed(1)}, 0.0, 1.0);
      col += ${ps(U.fill,.05,!0)} * smoothstep(0.55, 1.0, t2) * (0.7 + 0.3 * weave);
    }
    // the moon behind the tent, off to the left, rims its outline: the edges that turn away from you go cold
    vec3 n = normalize(vec3(vW.x, uRoof > 0.5 ? ${60 .toFixed(1)} : 0.0, vW.z));
    vec3 V = normalize(cameraPosition - vW);
    float rim = pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 7.0);
    float moonSide = 0.35 + 0.65 * smoothstep(0.3, -0.6, n.x);
    col += ${ps(U.fill,.5,!0)} * rim * moonSide * uRim * (0.75 + 0.25 * weave);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #ifdef USE_FOG
      // the fog lies low: it veils the wall, but the roof rises out of it, dark against the sky
      #ifdef FOG_EXP2
        float fogF = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
      #else
        float fogF = smoothstep(fogNear, fogFar, vFogDepth);
      #endif
      gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogF * (uRoof > 0.5 ? 0.35 : 0.85));
    #endif
  }
`,Cs=Math.sin(hs)*80.35,ws=.4;function Ts(){let e=new N(1,1,28,24),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e)+.5,r=t.getY(e)+.5,i=g.smoothstep(r,ws,1),a=r>ws?.13+.62*i**.75:.13+.09*((ws-r)/ws),o=a*Cs,s=Cs+.05-n*o,c=1-a,l=Math.sin(n*(7+c*10)*Math.PI)*(.05+.2*c)*(.4+.6*n),u=.12+.35*Math.exp(-(((r-ws)/.22)**2))*(.5+.5*n);t.setXYZ(e,s,r*gs,u+l)}return e.computeVertexNormals(),e}function Es(e,t,n,r){let i=r?hs:0,a=new x(e,e,n-t,192,1,!0,i,Math.PI*2-2*i);return a.translate(0,(t+n)/2,0),a}function ec(e){let t=[];for(let n=0;n<=24;n++){let r=n/24;t.push(new B(e*(1-r)+2.5*r,_s+40*r**1.7))}let n=new it(t,192),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=Math.atan2(r.getX(e),r.getZ(e)),n=r.getY(e),i=(n-_s)/40;r.setY(e,n-Math.abs(Math.sin(t*8))*3.4*Math.sin(Math.PI*Math.min(1,i*1.02)))}return n.computeVertexNormals(),n}var tc=[`/assets/cast/ringmaster-ghost.webp`,`/assets/cast/clown-ghost.webp`,`/assets/cast/jester-ghost.webp`,`/assets/cast/magician-ghost.webp`],nc=()=>tc.map(St);function rc(){let e=p(pn,nc()),t=Z(()=>{let t={uTime:{value:0},uLight:{value:0},uGround:{value:G},uS0:{value:e[0]},uS1:{value:e[1]},uS2:{value:e[2]},uS3:{value:e[3]},uC:{value:new gt(-.34,-.14,.14,.33)},uScale:{value:new gt(15,13,14,16)},uRoof:{value:0},uSquash:{value:1},uRim:{value:.3},...mt.clone(s.fog)},n=new z({vertexShader:xs.replace(`void main() {`,`#include <fog_pars_vertex>
void main() {`).replace(`gl_Position = projectionMatrix * viewMatrix * w;`,`vec4 mvPosition = viewMatrix * w;
gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>`),fragmentShader:Ss.replace(`varying vec3 vW;`,`varying vec3 vW;
#include <fog_pars_fragment>`),uniforms:t,fog:!0,side:0}),r=n.clone();r.uniforms={...t,uRoof:{value:1}};let i=80.35,a=Es(i,G-.6,G+gs,!0),o=Es(i,G+gs,_s,!1),c=ec(i),l=Ts(),u=as(),d=wr(new C({map:u,roughness:.95,emissive:U.lightHalo,emissiveMap:u,emissiveIntensity:.05,side:2}),.05,.9),f=new he(.2,.05,6,14),p=new C({color:H(U.canvasB,.5),roughness:.9}),m=os();m.repeat.set(vs/2,1);let h=new x(80.85,81.14999999999999,2.4,192,1,!0);h.translate(0,25,0);let g=new R({map:m,alphaTest:.5,side:2,color:new A(U.lightHalo).multiplyScalar(.9)}),_=new x(.3,.45,12,6);_.translate(0,67,0);let v=new N(4.6,2.4,10,4);v.translate(2.3,0,0);let y=wr(new R({color:H(U.canvasA,.5),side:2}),.35,.9),b=new R({color:H(U.metal,.45)}),S=new N(14,52).rotateX(-Math.PI/2),w=new z({vertexShader:`varying vec2 vUv; varying vec2 vXZ; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vXZ = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform float uK; varying vec2 vUv; varying vec2 vXZ;
        ${bs}
        void main(){
          // a fan of light from the door, widening and fading away from it
          float d = 1.0 - vUv.y;
          float w = abs(vUv.x - 0.5) / (0.05 + d * 0.22);
          float fan = smoothstep(1.0, 0.0, w) * (exp(-d * 4.0) * 0.8 + exp(-d * 1.2) * 0.35);
          // wet patches carry it further and brighter; dry dirt only a dull warmth
          float wet = smoothstep(0.42, 0.75, vnoise(vXZ * 0.22) * 0.65 + vnoise(vXZ * 1.1 + 3.0) * 0.35);
          float a = fan * (0.3 + 1.2 * wet) * uK;
          gl_FragColor = vec4(${ps(U.lightHalo,1,!0)} * a, 1.0);
        }`,uniforms:{uK:{value:0}},transparent:!0,depthWrite:!1,blending:2,fog:!1}),T=new N(8.5,gs);T.translate(0,gs/2,0);let E=new R({color:new A(U.lightHalo).multiplyScalar(.9),transparent:!0,opacity:.35,blending:2,depthWrite:!1}),D=new N(1,1);return D.translate(0,.5,0),{uniforms:t,wallMat:n,roofMat:r,lower:a,upper:o,roof:c,leaf:l,flapMat:d,tie:f,tieMat:p,valance:h,valMat:g,kingTip:_,flag:v,flagMat:y,poleMat:b,spill:S,spillMat:w,door:T,doorMat:E,fig:D,figMat:new R({map:e[0],color:`#000000`,transparent:!0,alphaTest:.35,opacity:0,depthWrite:!1,fog:!1})}}),n=X.useMemo(()=>Tt(),[]),r=X.useRef(null),a=X.useRef(null),o=X.useRef(null),c=e[0].image?e[0].image.width/e[0].image.height:.5;return h(({clock:e,camera:s})=>{let c=n?0:e.elapsedTime,l=t.uniforms;o.current&&(o.current.intensity=90*hn(s));let u=g.smoothstep(K.beat.outro,.6,.92);r.current&&(r.current.rotation.y=.5+Math.sin(c*.23)*.25),l.uTime.value=c;let d=(.2+.8*i.lights)*(.4+.6*i.flicker);l.uLight.value=d*(1-.72*u),l.uRim.value=.3+.5*u,t.roofMat.uniforms.uTime.value=c,t.roofMat.uniforms.uLight.value=l.uLight.value;let f=l.uC.value;f.set(-.34+Math.sin(c*.11)*.05,-.14+Math.sin(c*.17+1)*.07,.14+Math.sin(c*.13+2)*.06,.33+Math.sin(c*.09+3)*.05);let p=l.uScale.value;p.set(15+Math.sin(c*.3)*1.5,13+Math.sin(c*.41+1)*2,14+Math.sin(c*.37+2)*1.2,16+Math.sin(c*.23)*1.8);let m=K.beat.outro;if(m>.45){let e=g.smoothstep(m,.45,.7);f.x=g.lerp(f.x,-.075,e),p.x=g.lerp(p.x,13,e),f.y=f.z=f.w=9;let t=g.smoothstep(m,.78,.98);l.uSquash.value=Math.abs(Math.cos(t*Math.PI))}else l.uSquash.value=1;t.roofMat.uniforms.uSquash.value=l.uSquash.value,t.spillMat.uniforms.uK.value=(.3+.35*u)*d,t.doorMat.opacity=(.35+.4*u)*d;let h=a.current;if(h){let e=g.smoothstep(m,.66,.84);h.visible=e>.002,t.figMat.opacity=e}}),Q.jsxs(`group`,{name:`tent-exterior`,children:[Q.jsx(`mesh`,{geometry:t.lower,material:t.wallMat}),Q.jsx(`mesh`,{geometry:t.upper,material:t.wallMat}),Q.jsx(`mesh`,{geometry:t.roof,material:t.roofMat}),Q.jsx(`mesh`,{geometry:t.door,material:t.doorMat,position:[0,G,79.75],renderOrder:3}),[-1,1].map(e=>Q.jsxs(`group`,{scale:[e,1,1],position:[0,G,80.35],children:[Q.jsx(`mesh`,{geometry:t.leaf,material:t.flapMat}),Q.jsx(`mesh`,{geometry:t.tie,material:t.tieMat,position:[Cs*.86,ws*gs,.5],rotation:[Math.PI/2,0,.3]})]},e)),Q.jsx(`mesh`,{geometry:t.valance,material:t.valMat}),Q.jsx(`mesh`,{geometry:t.kingTip,material:t.poleMat}),Q.jsx(`mesh`,{ref:r,geometry:t.flag,material:t.flagMat,position:[0,71.8,0]}),Q.jsx(`mesh`,{geometry:t.spill,material:t.spillMat,position:[0,G+.04,106.35],renderOrder:2,userData:tl}),Q.jsx(`mesh`,{ref:a,geometry:t.fig,material:t.figMat,position:[.25,G-.05,80.1],scale:[2.7*c,2.7,1],renderOrder:4,visible:!1}),Q.jsx(`pointLight`,{ref:o,layers:wn,position:[0,G+3.4,78.85],color:U.lightHalo,intensity:90,distance:22,decay:2})]})}function ic(){let e=1024,t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`),r=document.createElement(`canvas`);r.width=r.height=e;let i=r.getContext(`2d`),a=go(91),s=document.createElement(`canvas`);s.width=s.height=e;let c=s.getContext(`2d`),l=(t,n,r,i,o,l,u)=>{c.clearRect(0,0,e,e);for(let t=0;t<n;t++){let t=a()*e,n=a()*e,s=r+(i-r)*a()*a(),u=.55+.45*a(),d=a()*Math.PI;c.fillStyle=o[Math.floor(a()*o.length)],c.globalAlpha=l*(.35+.65*a());for(let r of[-1024,0,e])for(let a of[-1024,0,e]){let o=t+r,l=n+a;o<-i||o>e+i||l<-i||l>e+i||(c.beginPath(),c.ellipse(o,l,s,s*u,d,0,Math.PI*2),c.fill())}}c.globalAlpha=1,t.filter=u?`blur(${u}px)`:`none`;for(let n of u?[-1024,0,e]:[0])for(let r of u?[-1024,0,e]:[0])t.drawImage(s,n,r);t.filter=`none`};n.fillStyle=V(U.bg,U.surface,.6),n.fillRect(0,0,e,e);let u=H(U.surface,1.25),d=H(U.surface,1.5),f=U.bg;l(n,220,18,60,[u,f,f],.28,10),l(n,3200,1.6,6,[u,f],.42,1.2),l(n,1400,.7,2.4,[d,f,u],.6,0),n.filter=`blur(3px)`;for(let t=0;t<6;t++){n.strokeStyle=W(U.bg,.35),n.lineWidth=6+a()*10,n.beginPath();let t=a()*e;n.moveTo(t,0),n.bezierCurveTo(t+(a()-.5)*120,e*.3,t+(a()-.5)*120,e*.7,t+(a()-.5)*80,e),n.stroke()}n.filter=`none`,i.fillStyle=`#e0e0e0`,i.fillRect(0,0,e,e),l(i,200,18,60,[`#ffffff`,`#a8a8a8`],.3,10),l(i,3e3,1.6,6,[`#ffffff`,`#b4b4b4`],.45,1.2),l(i,1200,.7,2.4,[`#8c8c8c`],.6,0);let p=document.createElement(`canvas`);p.width=p.height=16;let m=p.getContext(`2d`);m.drawImage(t,0,0,16,16);let h=m.getImageData(0,0,16,16).data,g=0,_=e=>(e/255)**2.2;for(let e=0;e<h.length;e+=4)g+=(_(h[e])+_(h[e+1])+_(h[e+2]))/3;let v=Math.max(g/(h.length/4),1e-4),y=new vt(t);y.colorSpace=L;let b=new vt(r);for(let e of[y,b])e.wrapS=e.wrapT=o,e.repeat.set(6,10),e.anisotropy=en(8);return{map:y,rough:b,mean:v}}var ac=`
  uniform float uGround;
  varying vec3 vCol;
  varying vec2 vQ;
  varying vec2 vUv;
  varying float vDist;
  void main() {
    vec3 P = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    vec3 C = cameraPosition;
    float hc = max(C.y - uGround, 0.05);
    float hp = max(P.y - uGround, 0.05);
    vec3 Q = C + (vec3(P.x, uGround - hp, P.z) - C) * (hc / (hc + hp));
    vec2 dir = Q.xz - C.xz;
    float dist = length(dir);
    dir /= max(dist, 1e-3);
    vec2 side = vec2(-dir.y, dir.x);
    float w = 0.07 + dist * 0.006;
    float len = w * (12.0 + dist * 0.3);
    vec2 xz = Q.xz + side * position.x * w * 2.0 + dir * position.y * len * 2.0;
    vQ = xz;
    vUv = position.xy * 2.0;
    vDist = dist;
    #ifdef USE_INSTANCING_COLOR
      vCol = instanceColor;
    #else
      vCol = vec3(1.0);
    #endif
    gl_Position = projectionMatrix * viewMatrix * vec4(xz.x, uGround + 0.05, xz.y, 1.0);
  }
`,oc={value:new B(8,22)},sc=`
  uniform float uK;
  uniform float uWater;
  uniform vec2 uFade;
  varying vec3 vCol;
  varying vec2 vQ;
  varying vec2 vUv;
  varying float vDist;
  ${cs}
  void main() {
    float r2 = dot(vUv, vUv);
    float a = exp(-r2 * 3.2) * (1.0 - smoothstep(0.7, 1.0, r2));
    // only the water holds it: bright and whole in a puddle, a smear on the damp rim, nothing on dry mud
    vec2 pz = puddle(vQ);
    a *= (0.02 + uWater * pz.x + 0.2 * pz.y) * (0.8 + 0.2 * sin(vUv.y * 9.0 + vQ.x * 3.0));
    a *= exp(-vDist * 0.012) * smoothstep(uFade.x, uFade.y, vDist);
    gl_FragColor = vec4(vCol * a * uK, 1.0);
  }
`,cc=7.2,lc=Array.from({length:8},(e,t)=>89+t*13),uc=6.6;function dc(e,t,n,r){return Array.from({length:r+1},(i,a)=>{let o=a/r,s=e.clone().lerp(t,o);return s.y-=n*4*o*(1-o),s})}var fc=[355,184,-411];function pc(e){let t=e.onBeforeCompile,n=new I(...fc).sub(new I(0,G+2,168)).normalize();e.onBeforeCompile=(r,i)=>{t?.call(e,r,i),r.fragmentShader=`${cs}
vec2 gPz;
${r.fragmentShader}`.replace(`#include <alphamap_fragment>`,`#include <alphamap_fragment>
        gPz = puddle(vWear.xz);
        diffuseColor.rgb *= mix(1.0, 0.5, gPz.y) * mix(1.0, 0.12, gPz.x);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.45, gPz.y);
        roughnessFactor = mix(roughnessFactor, 0.035, gPz.x);`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
        #if defined(USE_ENVMAP) && defined(RE_IndirectSpecular)
          // the studio HDRI has no business in a puddle at midnight: the water holds our own sky instead
          radiance *= 1.0 - 0.94 * gPz.x;
        #endif`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        {
          // the sky in the water: the horizon's faint fair-glow at grazing angles, cold night overhead, the moon
          vec3 V = normalize(vWear - cameraPosition);
          vec3 R = vec3(V.x, -V.y, V.z);
          float graze = pow(1.0 - clamp(R.y, 0.0, 1.0), 5.0);
          vec3 sky = mix(${ps(U.bg,1.6)}, ${ps(V(U.fill,U.lightHalo,.35),.05,!0)}, graze);
          float glint = pow(max(dot(R, vec3(${n.x.toFixed(4)}, ${n.y.toFixed(4)}, ${n.z.toFixed(4)})), 0.0), 900.0);
          // ripples breaking the glint
          float rip = 0.7 + 0.3 * sin(vWear.x * 7.0 + vWear.z * 5.0);
          totalEmissiveRadiance += gPz.x * (sky + ${ps(V(U.fill,U.lightCore,.5),1.4,!0)} * glint * rip);
        }`)};let r=e.customProgramCacheKey?.bind(e);return e.customProgramCacheKey=()=>`${r?r():``}|wet`,e}var mc=typeof location<`u`&&new URLSearchParams(location.search).get(`ground`)===`std`,hc=`
  varying vec3 vWear;
  varying vec2 vUv;
  varying vec3 vLocal;
  #include <fog_pars_vertex>
  void main() {
    vUv = uv * vec2(6.0, 10.0);
    vLocal = position;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWear = w.xyz;
    vec4 mvPosition = viewMatrix * w;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;function gc(){let e=new I(...fc).sub(new I(0,G+2,168)).normalize();return`
  uniform sampler2D uMap;
  uniform sampler2D uRough;
  uniform vec3 uBase;
  uniform vec3 uDirt;
  #ifdef PLAZA
    uniform sampler2D uPzA;
    uniform sampler2D uPzN;
    uniform sampler2D uPzO;
    uniform sampler2D uPaA;
    uniform sampler2D uPaN;
    uniform sampler2D uPaO;
    uniform sampler2D uMdA;
    uniform sampler2D uMdN;
    uniform sampler2D uMdO;
    uniform vec4 uMed[2];
    uniform float uGain;
  #endif
  uniform vec3 uAmb;
  uniform vec3 uDirC[2];
  uniform vec3 uDirD[2];
  uniform vec3 uPtP[2];
  uniform vec3 uPtC[2];
  uniform float uPtR[2];
  uniform float uInvMean;
  varying vec3 vWear;
  varying vec2 vUv;
  varying vec3 vLocal;
  #ifdef MIRROR
    uniform sampler2D uRefl;
    uniform mat4 uReflM;
  #endif
  #include <common>
  #include <fog_pars_fragment>
  float wHash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float wNoise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(wHash(i), wHash(i + vec3(1, 0, 0)), f.x), mix(wHash(i + vec3(0, 1, 0)), wHash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(wHash(i + vec3(0, 0, 1)), wHash(i + vec3(1, 0, 1)), f.x), mix(wHash(i + vec3(0, 1, 1)), wHash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }
  ${cs}
  // GGX highlight: D * V, Schlick F with water's F0
  vec3 ggx(vec3 N, vec3 L, vec3 V, float rough) {
    vec3 H = normalize(L + V);
    float nh = max(dot(N, H), 0.0);
    float nl = max(dot(N, L), 0.0);
    float nv = max(dot(N, V), 1e-3);
    float a2 = pow4(max(rough, 0.03));
    float d = a2 / (PI * pow2(nh * nh * (a2 - 1.0) + 1.0));
    float k = a2 * 0.5;
    float vis = 0.25 / ((nl * (1.0 - k) + k) * (nv * (1.0 - k) + k));
    float f = 0.02 + 0.98 * pow(1.0 - max(dot(V, H), 0.0), 5.0);
    return vec3(d * vis * f * nl);
  }
  #ifdef PLAZA
    #define FEST_SPEC(N, L, V, r) ggx(N, L, V, r)
    ${Cc}
  #endif
  void main() {
    vec3 q = vWear / 1.6;
    float n = 0.5 * wNoise(q) + 0.3 * wNoise(q * 2.13 + 1.7) + 0.2 * wNoise(q * 4.41 + 3.1);
    float fine = wNoise(q * 9.0);
    float ao = 1.0;
    float metal = 0.0;
    vec3 Np = vec3(0.0, 1.0, 0.0);
    vec3 tex = texture2D(uMap, vUv).rgb;
    float h = dot(tex, vec3(0.3333)) * uInvMean;
    float roughT = texture2D(uRough, vUv).g;
    vec3 V = normalize(cameraPosition - vWear);
    float camD = length(cameraPosition - vWear);
    #ifdef DETAIL
      // a second, finer pass of the same dirt: grit in front of the lens instead of a magnified texture
      vec2 dUv = vUv * 3.71 + vec2(0.31, 0.67);
      vec3 det = texture2D(uMap, dUv).rgb;
      float hd = dot(det, vec3(0.3333)) * uInvMean;
      float near = smoothstep(70.0, 12.0, camD);
      tex *= mix(1.0, clamp(hd, 0.4, 1.8), 0.5 * near);
      h = mix(h, h * 0.5 + hd * 0.5, near);
      roughT = mix(roughT, roughT * 0.6 + texture2D(uRough, dUv).g * 0.4, near);
    #endif
    #if defined(PLAZA)
      // the Victorian plaza (asset-src/ground-plaza, made in Blender): charcoal slabs, the walk's darker
      // courses laid across it, and the brass-inlaid medallions, each with its own texture set, picked by
      // where the pixel lies. Sampled with explicit gradients so the mip levels hold across the seams.
      vec2 xz = vWear.xz;
      vec2 gxz = dFdx(xz);
      vec2 gyz = dFdy(xz);
      float sc = 6.0;
      vec2 puv = vec2(xz.x, -xz.y) / 6.0;
      int tset = 0;
      if (abs(xz.x) < 6.0) {
        tset = 1;
        sc = 4.0;
        puv = vec2(xz.x + 6.0, -xz.y) / 4.0;
      }
      for (int i = 0; i < 2; i++) {
        vec2 o = xz - uMed[i].xy;
        if (length(o) < uMed[i].z) {
          tset = 2;
          sc = uMed[i].w;
          puv = vec2(o.x, -o.y) / sc + 0.5;
        }
      }
      vec2 gx = vec2(gxz.x, -gxz.y) / sc;
      vec2 gy = vec2(gyz.x, -gyz.y) / sc;
      vec3 tA, tN, tO;
      if (tset == 0) {
        tA = textureGrad(uPzA, puv, gx, gy).rgb;
        tN = textureGrad(uPzN, puv, gx, gy).rgb;
        tO = textureGrad(uPzO, puv, gx, gy).rgb;
      } else if (tset == 1) {
        tA = textureGrad(uPaA, puv, gx, gy).rgb;
        tN = textureGrad(uPaN, puv, gx, gy).rgb;
        tO = textureGrad(uPaO, puv, gx, gy).rgb;
      } else {
        tA = textureGrad(uMdA, puv, gx, gy).rgb;
        tN = textureGrad(uMdN, puv, gx, gy).rgb;
        tO = textureGrad(uMdO, puv, gx, gy).rgb;
      }
      // a slow mottle over the tiles so the repeat does not show down the long walk
      vec3 alb = tA * uGain * mix(0.86, 1.14, n);
      roughT = tO.g;
      ao = tO.r;
      metal = tO.b;
      vec3 tn = tN * 2.0 - 1.0;
      // tangent along +x, bitangent along -z (the maps' v runs from the gate to the tent)
      Np = normalize(vec3(tn.x, tn.z, -tn.y));
    #elif defined(DIRT)
      // the road from the Blender layout: dry, sandy, packed brown dirt. The grain map is used as relief only
      // (its own colour is the old near-black mud); paler on the crown of the road, darker trodden earth
      // towards the verges and under the stalls
      vec3 alb = uDirt * clamp(h, 0.45, 1.7) * mix(0.55, 1.2, n) * (0.9 + 0.2 * fine);
      alb *= mix(1.0, 0.5, smoothstep(24.0, 52.0, abs(vWear.x)));
    #else
      vec3 alb = tex * uBase * mix(0.4, 1.24, n) * (0.94 + 0.12 * fine);
    #endif
    vec2 pz = puddle(vWear.xz);
    #if defined(PLAZA)
      // rain on stone: darker where it is damp, darker still under standing water
      alb *= mix(1.0, 0.68, pz.y) * mix(1.0, 0.42, pz.x);
    #elif defined(DIRT)
      // on dry dirt the water is muddy: dark wet earth that holds the lights, not black holes in the road
      alb *= mix(1.0, 0.6, pz.y) * mix(1.0, 0.38, pz.x);
    #else
      alb *= mix(1.0, 0.5, pz.y) * mix(1.0, 0.12, pz.x);
    #endif
    float rough = clamp(roughT + (fine - 0.5) * 0.2, 0.06, 1.0);
    rough = mix(rough, 0.45, pz.y);
    rough = mix(rough, 0.035, pz.x);
    vec3 N = vec3(0.0, 1.0, 0.0);
    #ifdef DETAIL
      // the mud's relief from its own height (screen-space derivatives, as three's bump map does): lamp
      // highlights break up over clods and grit instead of lying on the dirt as one flat sheet. Water stays flat.
      {
        vec3 dpx = dFdx(vWear);
        vec3 dpy = dFdy(vWear);
        float bump = 0.011 * (1.0 - pz.x) * smoothstep(55.0, 14.0, camD);
        vec2 dh = vec2(dFdx(h), dFdy(h)) * bump;
        vec3 r1 = cross(dpy, N);
        vec3 r2 = cross(N, dpx);
        float fdet = dot(dpx, r1);
        vec3 grad = sign(fdet) * (dh.x * r1 + dh.y * r2);
        N = normalize(abs(fdet) * N - grad);
      }
    #endif
    #ifdef PLAZA
      N = normalize(mix(Np, vec3(0.0, 1.0, 0.0), pz.x));
      // damp stone is a little glossier everywhere it is not standing water
      rough = mix(rough, rough * 0.55, pz.y);
    #endif
    vec3 E = uAmb * (1.0 - 0.6 * pz.x);
    vec3 S = vec3(0.0);
    for (int i = 0; i < 2; i++) {
      vec3 L = uDirD[i];
      E += uDirC[i] * max(dot(N, L), 0.0);
      S += uDirC[i] * ggx(N, L, V, rough);
    }
    for (int i = 0; i < 2; i++) {
      vec3 L = uPtP[i] - vWear;
      float d = length(L);
      L /= d;
      vec3 c = uPtC[i] * (1.0 / max(d * d, 0.01)) * pow2(saturate(1.0 - pow4(d / uPtR[i])));
      E += c * max(dot(N, L), 0.0);
      S += c * ggx(N, L, V, rough);
    }
    #ifdef PLAZA
      // the festoons overhead: a warm wash on the stone, glints along the wet, and the brass lit up by them
      {
        vec3 fE = vec3(0.0);
        vec3 fS = vec3(0.0);
        festoon(vWear, N, V, rough, fE, fS);
        E += fE * mix(0.3, 1.0, metal);
        S += fS * mix(0.16 * smoothstep(8.0, 24.0, camD), 1.0, metal);
      }
      // the brass is metal: no diffuse, its highlights tinted by itself
      S *= mix(vec3(1.0), alb * 7.0, metal);
      // aged brass keeps a dull, diffuse sheen of patina: it should read as metal in the stone, not vanish
      vec3 col = E * alb * (1.0 - 0.45 * metal) * ao * RECIPROCAL_PI + S;
    #else
      vec3 col = E * alb * RECIPROCAL_PI + S;
    #endif
    // the sky in the water: the horizon's faint fair-glow at grazing angles, cold night overhead, the moon
    vec3 R = vec3(-V.x, V.y, -V.z);
    float graze = pow(1.0 - clamp(R.y, 0.0, 1.0), 5.0);
    vec3 sky = mix(${ps(U.bg,1.6)}, ${ps(V(U.fill,U.lightHalo,.35),.05,!0)}, graze);
    float glint = pow(max(dot(R, vec3(${e.x.toFixed(4)}, ${e.y.toFixed(4)}, ${e.z.toFixed(4)})), 0.0), 900.0);
    float rip = 0.7 + 0.3 * sin(vWear.x * 7.0 + vWear.z * 5.0);
    #ifdef MIRROR
      // the real scene in the water (high tier): the tent, the sign, the bulbs and the wheel, mirrored, with a
      // faint ripple; Fresnel makes it stronger towards the horizon. The damp rim holds a dim, broken trace of it.
      vec4 rc = uReflM * vec4(vLocal, 1.0);
      vec2 ripUv = vec2(wNoise(vec3(vWear.xz * 2.3, 0.0)), wNoise(vec3(vWear.xz * 2.3, 5.0))) - 0.5;
      vec3 refl = texture2D(uRefl, rc.xy / rc.w + ripUv * 0.009).rgb;
      float F = 0.02 + 0.98 * pow(1.0 - max(V.y, 0.0), 5.0);
      // the pools at the camera's feet are seen steeply, and real water shows almost nothing that way: no upside-down
      // banner at the bottom of the frame. The far pools, seen at a glance, hold the whole midway.
      refl *= mix(0.09, 1.0, smoothstep(13.0, 34.0, camD));
      // dark water: the lit things (bulbs, neon, the sign) carry, the dim canvas and wood sink into it
      col += pz.x * (refl * (0.06 + 0.7 * F) * ${ps(V(U.fill,U.lightCore,.2),1,!0)} + sky * 0.4);
      col += pz.y * refl * 0.06 * (0.5 + fine);
      #ifdef PLAZA
        col += metal * refl * alb * 0.5;
      #endif
    #else
      col += pz.x * (sky + ${ps(V(U.fill,U.lightCore,.5),1.4,!0)} * glint * rip);
    #endif
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`}var _c=[[`uPz`,`plaza`,!0],[`uPa`,`path`,!0],[`uMd`,`medallion`,!1]],vc=[[`A`,`albedo`],[`N`,`normal`],[`O`,`orm`]],yc=!mc,bc=()=>{let e=Et()?`_1k`:``;return _c.flatMap(([,t])=>vc.map(([,n])=>`/assets/ground/${t}_${n}${e}.webp`))};function xc(e){let t={};return _c.forEach(([n,,r],i)=>vc.forEach(([a,s],c)=>{let l=e[i*vc.length+c];l.colorSpace=s===`albedo`?L:``,l.wrapS=l.wrapT=r?o:y,l.anisotropy=en(8),l.needsUpdate=!0,t[`${n}${a}`]=l})),t}var Sc=[new gt(0,140,5.9,12),new gt(0,101,3.25,39/5.9)],Cc=`
  uniform vec3 uFestC;
  uniform float uFestH;
  void festoon(vec3 P, vec3 N, vec3 V, float r, inout vec3 E, inout vec3 S) {
    float hc = max(cameraPosition.y - P.y, 0.3);
    float hl = uFestH - P.y;
    float low = 1.0 - smoothstep(3.5, 9.0, hc);
    float rs = mix(r, max(r, 0.62), low);
    float ks = 3.0 * (1.0 - 0.7 * low);
    for (int k = 0; k < 2; k++) {
      float lx = k == 0 ? -${cc.toFixed(1)} : ${cc.toFixed(1)};
      vec3 Ld = vec3(lx - P.x, hl, 0.0);
      float dd = length(Ld);
      E += uFestC * max(dot(N, Ld / dd), 0.0) / max(dd, 1.0);
      float zl = clamp(P.z + (P.z - cameraPosition.z) * hl / hc, ${(lc[0]-4).toFixed(1)}, ${(lc[lc.length-1]+4).toFixed(1)});
      vec3 Ls = vec3(lx, uFestH, zl) - P;
      float ds = length(Ls);
      S += uFestC * FEST_SPEC(N, Ls / ds, V, rs) * ks / max(ds, 1.0);
    }
  }
`,wc=new A(1,.66,.36).multiplyScalar(2.4),Tc={mat:null};function Ec(e,t,n){let r={};t.detail,t.mirror&&(r.MIRROR=``),r.PLAZA=``;let i=new z({vertexShader:hc,fragmentShader:gc(),defines:r,uniforms:mt.merge([s.fog,{uMap:{value:null},uRough:{value:null},uRefl:{value:null},uReflM:{value:new m},uInvMean:{value:1/e.mean},uBase:{value:new A(H(U.metal,.5))},uDirt:{value:new A(`#8a6440`)},uAmb:{value:new A(.17,.15,.25)},uDirC:{value:[new A(0,0,0),new A(0,0,0)]},uDirD:{value:[new I(0,1,0),new I(0,1,0)]},uPtP:{value:[new I,new I]},uPtC:{value:[new A(0,0,0),new A(0,0,0)]},uPtR:{value:[1,1]}}]),fog:!0});i.uniforms.uMap.value=e.map,i.uniforms.uRough.value=e.rough;for(let[e,t]of Object.entries(n??{}))i.uniforms[e]={value:t};return i.uniforms.uMed={value:Sc},i.uniforms.uGain={value:2.2},i.uniforms.uFestC={value:wc},i.uniforms.uFestH={value:G+uc-.8},Tc.mat=i,i}function el(e){let t=X.useRef(null),n=X.useMemo(()=>new I,[]),r=X.useMemo(()=>new I,[]);h(({scene:i,camera:a})=>{if(!e||!xn(a))return;if(!t.current){let e=[],r=[];if(i.updateMatrixWorld(),i.traverse(t=>{t.isDirectionalLight&&e.push(t),t.isPointLight&&t.getWorldPosition(n).z>74&&r.push(t)}),!e.length&&!r.length)return;t.current={dirs:e.slice(0,2),pts:r.slice(0,2)}}let o=e.uniforms,{dirs:s,pts:c}=t.current;for(let e=0;e<2;e++){let t=s[e];t&&t.visible?(o.uDirC.value[e].copy(t.color).multiplyScalar(t.intensity),o.uDirD.value[e].copy(t.getWorldPosition(n)).sub(t.target.getWorldPosition(r)).normalize()):o.uDirC.value[e].setRGB(0,0,0);let i=c[e];i&&i.visible?(o.uPtC.value[e].copy(i.color).multiplyScalar(i.intensity),o.uPtP.value[e].copy(i.getWorldPosition(n)),o.uPtR.value[e]=i.distance||1e4):o.uPtC.value[e].setRGB(0,0,0)}})}var tl={noMirror:!0};function nl(e){X.useLayoutEffect(()=>{if(!e)return;let t=e.onBeforeRender,n=new B,r=null;return e.onBeforeRender=function(i,a,o,s,c,l){i.getDrawingBufferSize(n);let u=Math.max(256,Math.round(n.x*.5)),d=Math.max(144,Math.round(n.y*.5)),f=e.getRenderTarget();if((f.width!==u||f.height!==d)&&f.setSize(u,d),e.getReflectionCamera(o).layers.mask=o.layers.mask,!r){let e=[];a.traverse(t=>{t.userData.noMirror&&e.push(t)}),r=e}let p=r.map(e=>e.visible);for(let e of r)e.visible=!1;t.call(this,i,a,o,s,c,l),r.forEach((e,t)=>e.visible=p[t])},()=>{e.onBeforeRender=t}},[e])}function rl({detail:e=!0,mirror:t=!1}){let n=p(pn,yc?bc():[]),r=Z(()=>{let r=yc?{map:null,rough:null,mean:1}:ic(),i=new N(110,ys-80+20),a=mc?pc(co(new C({map:r.map,roughnessMap:r.rough,roughness:1,metalness:0,color:H(U.metal,.5),envMapIntensity:.25}),{scale:1.6,mottle:.6,rough:.1})):Ec(r,{detail:e,mirror:t},yc?xc(n):void 0),o=null;if(t&&a instanceof z){o=new dt(i,{textureWidth:512,textureHeight:512,multisample:0,clipBias:.002});let e=o.material;a.uniforms.uReflM.value=e.uniforms.textureMatrix.value,a.uniforms.uRefl.value=o.getRenderTarget().texture,e.dispose(),o.material=a}let c=[];for(let e=0;e<lc.length-1;e++){let t=lc[e],n=lc[e+1],r=G+uc-.2;c.push(dc(new I(-7.2,r,t),new I(cc,r,n),1.3,30)),c.push(dc(new I(cc,r-.3,t),new I(-7.2,r-.3,n),1.6,30));for(let e of[-1,1])c.push(dc(new I(e*cc,r,t),new I(e*cc,r,n),.9,22))}let u=dc(new I(-5.5,G+6.6,163.8),new I(6.5,G+4.3,160.8),1,16),d=c.length;c.push(u);let f=O(c.map(e=>new pe(new l(e),e.length*2,.018,4,!1))),p=new N(1,1),m=new z({vertexShader:ac,fragmentShader:sc,uniforms:{uGround:{value:G},uK:{value:.017},uWater:{value:t?.25:.8},uFade:oc},transparent:!0,depthWrite:!1,blending:2,fog:!1}),h=c.flatMap((e,t)=>e.slice(1,-1).map((e,n)=>({p:e,s:t,i:n}))),g=O(lc.flatMap(e=>[-1,1].map(t=>{let n=new x(.11,.15,7.199999999999999,8);return n.translate(t*cc,G+uc/2-.3,e),n}))),_=new se(.055,12,9),v=new z({vertexShader:`
      varying vec3 vN;
      varying vec3 vC;
      #include <fog_pars_vertex>
      void main() {
        vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * mat3(instanceMatrix) * normal);
        #ifdef USE_INSTANCING_COLOR
          vC = instanceColor;
        #else
          vC = vec3(1.0);
        #endif
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      varying vec3 vN;
      varying vec3 vC;
      #include <common>
      #include <fog_pars_fragment>
      void main() {
        vec3 n = normalize(vN);
        float facing = clamp(n.z, 0.0, 1.0);
        float lum = max(vC.r, max(vC.g, vC.b));
        // the filament's glow, hottest in the middle; the glass round it tinted by the light it carries
        vec3 col = vC * (0.28 + 0.95 * pow(facing, 2.2));
        col += vC * pow(facing, 14.0) * 0.9;
        // the glass itself: a thin bright edge, and the highlight of the lamps across the way
        float rim = pow(1.0 - facing, 3.0);
        float spec = smoothstep(0.9, 0.97, dot(n, normalize(vec3(-0.45, 0.55, 0.7))));
        vec3 glass = vec3(0.55, 0.5, 0.46) * (rim * 0.35 + spec * 0.55) * (0.35 + 0.65 * clamp(1.0 - lum, 0.0, 1.0));
        gl_FragColor = vec4(col + glass + vec3(0.012, 0.01, 0.009), 1.0);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,uniforms:mt.clone(s.fog),fog:!0,toneMapped:!1}),y=new C({color:U.bg,roughness:.7}),b=co(new C({color:ms,roughness:.85}),{scale:.6,mottle:.4,chips:.1,under:H(U.metal,.6)});return{tex:r,ground:i,groundMat:a,reflector:o,wire:f,wireMat:y,bulbs:h,nearIdx:d,poleGeo:g,poleMat:b,bulbGeo:_,bulbMat:v,reflGeo:p,reflMat:m}}),a=X.useRef(null),o=X.useRef(null);el(r.groundMat instanceof z?r.groundMat:null),nl(r.reflector),X.useLayoutEffect(()=>{let e=a.current;if(!e)return;let t=new D;r.bulbs.forEach((n,i)=>{t.position.copy(n.p),t.position.y-=.07,t.scale.setScalar(n.s===r.nearIdx?1.25:1),t.updateMatrix(),e.setMatrixAt(i,t.matrix),e.setColorAt(i,new A(0,0,0))}),e.instanceMatrix.needsUpdate=!0,e.computeBoundingSphere();let n=o.current;n&&(n.instanceMatrix=e.instanceMatrix,n.instanceColor=e.instanceColor)},[r]);let c=X.useMemo(()=>new A,[]),u=X.useMemo(()=>new A(U.lightCore),[]),d=X.useMemo(()=>U.halos.map(e=>new A(U.lightCore).lerp(new A(e),.45)),[]),f=X.useRef(-1);h(({clock:e})=>{let t=e.elapsedTime;if(oc.value.set(fs(8,26,ir.blend),fs(22,50,ir.blend)),t-f.current<1/30)return;f.current=t;let n=a.current;if(!n?.instanceColor)return;let o=K.beat.outro,s=(.15+.85*i.lights)*(.35+.65*i.flicker)*(1-o*.3),l=us(),p=l-ls.t0<2.6;r.bulbs.forEach((e,i)=>{let a=ta(i*7+e.s*131,t,.16);if(p&&(a=Math.max(a,0)+4.5*ds(e.p.z,l,170,80)),e.s===5&&(a=.25+3.5*Math.max(0,Math.sin(e.i*.45-t*6))**18),o>.45){let n=e.s*7919%13/13;if(n<.22)a*=.55+.1*Math.sin(t*3+e.s);else{let r=.5+(e.p.z-80)/(ys-80)*.25+n*.15+i*37%11*.002;o>r?a=0:o>r-.07&&(a*=Math.sin(t*41+i)>.2?1.4:.05)}}a=Math.max(a*s*(e.s===r.nearIdx?1.05:4.2),.02),n.setColorAt(i,c.copy(d[e.s%d.length]??u).multiplyScalar(a))}),n.instanceColor.needsUpdate=!0});let m=(80+ys)/2+4;return Q.jsxs(`group`,{children:[r.reflector?Q.jsx(`primitive`,{object:r.reflector,position:[0,G,m],rotation:[-Math.PI/2,0,0],receiveShadow:!0}):Q.jsx(`mesh`,{geometry:r.ground,material:r.groundMat,position:[0,G,m],rotation:[-Math.PI/2,0,0],receiveShadow:!0}),Q.jsx(`mesh`,{geometry:r.wire,material:r.wireMat}),Q.jsx(`mesh`,{geometry:r.poleGeo,material:r.poleMat}),Q.jsx(`instancedMesh`,{ref:a,args:[r.bulbGeo,r.bulbMat,r.bulbs.length],frustumCulled:!1}),Q.jsx(`instancedMesh`,{ref:o,args:[r.reflGeo,r.reflMat,r.bulbs.length],frustumCulled:!1,renderOrder:1,userData:tl}),Q.jsx(`pointLight`,{layers:wn,position:[0,G+uc+3,lc[4]],color:U.lightHalo,intensity:260,distance:44,decay:2})]})}(lc[4]+lc[5])/2,(lc[4]+lc[5])/2,(lc[3]+lc[4])/2,(lc[3]+lc[4])/2,(lc[1]+lc[2])/2,(lc[1]+lc[2])/2;var il=`
  varying vec2 vUv;
  ${bs}
  void main() {
    vec2 p = vUv - 0.5;
    float d = length(p);
    // a low moon behind thin cloud: a hot disc, its mottling, and a wide cold halo
    float disc = smoothstep(0.095, 0.085, d);
    float mott = 0.85 + 0.15 * vnoise(p * 40.0);
    float halo = exp(-d * 9.0) * 0.35 + exp(-d * 22.0) * 0.4;
    vec3 col = ${ps(V(U.fill,U.lightCore,.5),1,!0)} * disc * mott * 1.25 + ${ps(U.fill,.55,!0)} * halo;
    float a = clamp(disc + halo, 0.0, 1.0);
    gl_FragColor = vec4(col, a);
  }
`,al=`
  varying vec3 vW;
  ${bs}
  void main() {
    vec3 d = normalize(vW - cameraPosition);
    // the fairground's own glow low on the horizon, cold night above, and thin cloud catching the moon
    float h = d.y;
    vec3 col = mix(${ps(V(U.fill,U.lightHalo,.35),.03,!0)}, ${ps(U.bg,1)}, smoothstep(-0.02, 0.45, h));
    float cloud = smoothstep(0.45, 0.8, vnoise(vec2(atan(d.x, d.z) * 6.0, h * 14.0)) * 0.7 + vnoise(vec2(atan(d.x, d.z) * 17.0, h * 40.0)) * 0.3);
    col += ${ps(U.fill,.012,!0)} * cloud * smoothstep(0.02, 0.2, h) * smoothstep(0.7, 0.2, h);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function ol(){let e=X.useRef(null),t=X.useRef(null);h(({camera:n})=>{e.current?.position.copy(n.position),t.current&&(t.current.intensity=.16*hn(n))});let n=Z(()=>{let e=new se(560,32,16),t=new z({vertexShader:`varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:al,side:1,depthWrite:!1,depthTest:!1,fog:!1}),n=new z({vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:il,transparent:!0,depthWrite:!1,blending:2,fog:!1}),r=new N(220,220),i=go(7),a=new Float32Array(1800);for(let e=0;e<600;e++){let t=i()*Math.PI*2,n=.15+i()*1.2;a.set([Math.sin(t)*Math.cos(n)*600,Math.sin(n)*600,Math.cos(t)*Math.cos(n)*600],e*3)}let o=new S;return o.setAttribute(`position`,new b(a,3)),{moon:n,plane:r,stars:o,starMat:new ot({color:U.fill,size:1.4,sizeAttenuation:!1,transparent:!0,opacity:.55,fog:!1}),skyGeo:e,skyMat:t}});return Q.jsxs(`group`,{children:[Q.jsx(`mesh`,{ref:e,geometry:n.skyGeo,material:n.skyMat,renderOrder:-10,frustumCulled:!1}),Q.jsx(`mesh`,{geometry:n.plane,material:n.moon,position:fc,rotation:[0,-.55,0],scale:.85,renderOrder:-1}),Q.jsx(`points`,{geometry:n.stars,material:n.starMat}),Q.jsx(`directionalLight`,{ref:t,layers:wn,position:fc,color:U.fill,intensity:.16})]})}var sl=`
  uniform float uTime;
  uniform float uK;
  varying vec2 vUv;
  varying vec3 vW;
  ${bs}
  void main() {
    vec2 p = vW.xz * 0.06 + vec2(uTime * 0.03, -uTime * 0.02);
    float n = vnoise(p) * 0.6 + vnoise(p * 2.3 + 4.0) * 0.4;
    float edge = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x) * smoothstep(0.0, 0.15, vUv.y) * smoothstep(1.0, 0.85, vUv.y);
    float a = smoothstep(0.35, 0.85, n) * edge * uK;
    gl_FragColor = vec4(${ps(U.fill,.62,!0)} * a, a);
  }
`;function cl({layers:e}){let t=Z(()=>({geo:new N(70,130).rotateX(-Math.PI/2),mat:new z({vertexShader:`varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:sl,uniforms:{uTime:{value:0},uK:{value:.1}},transparent:!0,depthWrite:!1,blending:2,fog:!1})}));return h(({clock:e})=>{t.mat.uniforms.uTime.value=e.elapsedTime,t.mat.uniforms.uK.value=.09*(.4+.6*i.lights)*(1+1.3*K.beat.outro)}),Q.jsx(`group`,{position:[0,G,(80+ys)/2+6],children:Array.from({length:e},(e,n)=>Q.jsx(`mesh`,{geometry:t.geo,material:t.mat,position:[0,.35+n*.55,0],renderOrder:6},n))})}var ll=1.62,ul=.3,dl=ro.aspect*ll;function fl(e,t=0,n=0){let r=([e,r])=>new B(e*ll-dl/2-t,r*ll-n),i=new ct(e.outer.map(r));return i.holes=e.holes.map(e=>new M(e.map(r))),i}function pl(){let e=ro.letters.filter((e,t)=>t!==4).map(e=>fl(e)),t=ro.letters[4],n=(Math.min(...t.outer.map(e=>e[0]))+Math.max(...t.outer.map(e=>e[0])))/2,r=new B(n*ll-dl/2,ll);return{steady:e,loose:fl(t,r.x,r.y),amp:t,pivot:r}}function ml(e){let t=e.attributes.normal;for(let e=0;e<t.count;e++)Math.hypot(t.getX(e),t.getY(e),t.getZ(e))>1e-4||t.setXYZ(e,0,0,1);t.needsUpdate=!0}function hl(e){let t=new E(e,{depth:ul,bevelEnabled:!0,bevelThickness:.03,bevelSize:.016,bevelSegments:2});return ml(t),t.translate(0,0,-.15),t}function gl(e){let t=new S;for(let n of Object.keys(e[0].attributes)){let r=e[0].attributes[n].itemSize,i=new Float32Array(e.reduce((e,t)=>e+t.attributes[n].array.length,0)),a=0;for(let t of e)i.set(t.attributes[n].array,a),a+=t.attributes[n].array.length;t.setAttribute(n,new b(i,r))}let n=0;for(let r of e){for(let e of r.groups)t.addGroup(n+e.start,e.count,e.materialIndex);n+=r.attributes.position.count}return e.forEach(e=>e.dispose()),t}var _l=null,vl=e=>typeof requestIdleCallback==`function`?requestIdleCallback(e,{timeout:1e3}):setTimeout(e,16);function yl(){let e=_l??{shapes:pl(),steady:[],loose:null};for(_l=null;e.steady.length<e.shapes.steady.length;)e.steady.push(hl(e.shapes.steady[e.steady.length]));return{...e.shapes,steadyGeo:gl(e.steady),looseGeo:e.loose??hl(e.shapes.loose)}}(function(){if(_l||typeof window>`u`)return;let e=_l={shapes:pl(),steady:[],loose:null},t=()=>{if(_l===e){if(e.steady.length<e.shapes.steady.length)e.steady.push(hl(e.shapes.steady[e.steady.length]));else if(!e.loose)e.loose=hl(e.shapes.loose);else return;vl(t)}};vl(t)})();var bl=J?.95:.62,xl=J?new I(0,0,0):new I(0,5.95,2.35),Sl=ll+.42,Cl={pos:new I(0,G+gs-5.2,83.2),scale:1.75},wl={pos:new I(0,G+7.4,141),width:12.6},Tl=wl.width/dl,El=wl.pos.clone().sub(Cl.pos).divideScalar(Cl.scale),eu=dl/2+.85,tu=Sl+2.1,nu=(G-wl.pos.y)/Tl,ru=J?(()=>{let e=new A(V(U.lightCore,U.lightHalo,.5));return e.multiplyScalar(1.4/Math.max(e.r,e.g,e.b,1e-4))})():new A().setRGB(1.7,.9,.4),iu=new A(`#ffe2a0`).multiplyScalar(3),au=new A(`#ff9a2a`).multiplyScalar(1.4),ou=`#ff9a1e`,su=.9;function cu(e,t,n,r,i,a,o){let s=document.createElement(`canvas`);s.width=Math.ceil((n-t)*64),s.height=Math.ceil((i-r)*64);let c=s.getContext(`2d`),l=new Path2D;for(let n of e)for(let e of[n.outer,...n.holes])e.forEach(([e,n],r)=>{let s=(e*ll-dl/2-a-t)*64,c=(i-(n*ll-o))*64;r?l.lineTo(s,c):l.moveTo(s,c)}),l.closePath();let u=s.width+200;c.translate(-u,0),c.shadowOffsetX=u,c.shadowColor=ou;for(let[e,t]of[[44.8,.9],[14.08,1]])c.shadowBlur=e,c.globalAlpha=t,c.fill(l,`evenodd`);let d=new vt(s);return d.colorSpace=L,d}function lu(e){let t=Math.max(4,Math.round(e.getLength()/bl));return e.getSpacedPoints(t).slice(0,-1).map(e=>new I(e.x,e.y,ul/2+.05))}function uu({shadows:e}){let t=Z(()=>{let{steady:e,loose:t,amp:n,pivot:r,steadyGeo:i,looseGeo:a}=yl(),o=xi(256,91);o.repeat.set(2,2);let s=J?new R({color:iu.clone(),toneMapped:!1}):new C({color:Y.titleFace[0],roughness:.95,metalness:0,envMapIntensity:0,bumpMap:o,bumpScale:.4,emissive:Y.titleFace[1],emissiveIntensity:Y.titleFace[2]}),c=J?new R({color:au.clone(),toneMapped:!1}):new C({color:`#42060c`,roughness:.45,metalness:.35}),l=(e,t,n)=>{let r=e.flatMap(e=>e.outer.map(e=>e[0]*ll-dl/2-t)),i=e.flatMap(e=>e.outer.map(e=>e[1]*ll-n)),[a,o,s,c]=[Math.min(...r)-su,Math.max(...r)+su,Math.min(...i)-su,Math.max(...i)+su],l=cu(e,a,o,s,c,t,n);return{geo:new N(o-a,c-s).translate((a+o)/2,(s+c)/2,-ul/2-.04),mat:new R({map:l,color:new A(1.9,1.9,1.9),transparent:!0,blending:2,depthWrite:!1,toneMapped:!1,fog:!1}),map:l}},u=J?l(ro.letters.filter((e,t)=>t!==4),0,0):null,d=J?l([n],r.x,r.y):null,f=new C({color:J?V(U.surface,U.metal,.15):`#17110f`,roughness:.55,metalness:.8}),p=new se(.034,10,8),m=new R({color:`#ffffff`,toneMapped:!1}),h=new _(dl+.8,.12,.12),g=new he(.07,.018,6,12),v=ro.letters.flatMap((e,t)=>{if(t===4||e.island)return[];let n=e.outer.map(e=>e[0]*ll-dl/2),r=Math.min(...n),i=Math.max(...n);return[r+(i-r)*.2,r+(i-r)*.8].map(t=>{let n=e.outer.filter(e=>Math.abs(e[0]*ll-dl/2-t)<.14),r=(n.length?Math.max(...n.map(e=>e[1])):1)*ll,i=new x(.016,.016,Sl-r+.1,6);return i.translate(t,(Sl+r-.1)/2,0),i})}),y=O(v);v.forEach(e=>e.dispose());let b=new x(.016,.016,Sl-ll+.14,6),S=new R({color:`#000000`,toneMapped:!1,fog:!1}),w=new x(.14,.18,tu-nu+.4,10);w.translate(0,(tu+nu+.4)/2,0);let T=new x(.1,.1,eu*2+.6,8).rotateZ(Math.PI/2),E=new C({color:V(U.surface,U.metal,.12),roughness:.85});return{steadyGeo:i,looseGeo:a,pivot:r,steadyPts:e.flatMap(lu),loosePts:lu(t),grime:o,face:s,side:c,iron:f,bulbGeo:p,bulbMat:m,truss:h,link:g,rodGeo:y,looseRod:b,neonSteady:null,neonLoose:null,haloSteady:u,haloLoose:d,neonMat:S,post:w,bar:T,wood:E}}),n=X.useRef(null),r=X.useRef(null),a=X.useRef(null),o=X.useRef(null),s=X.useMemo(()=>new A,[]),c=X.useMemo(()=>new m,[]);X.useLayoutEffect(()=>{let e=(e,t)=>{e&&(t.forEach((t,n)=>e.setMatrixAt(n,c.makeTranslation(t.x,t.y,t.z))),e.instanceMatrix.needsUpdate=!0)};e(n.current,t.steadyPts),e(r.current,t.loosePts)},[t,c]),h(({clock:e})=>{let c=e.elapsedTime,l=a.current;if(!l)return;let u=i.signDrop;l.position.set(xl.x,xl.y+(1-u)*7.5,xl.z),l.rotation.z=Math.sin(c*.55)*.008+(1-u)*Math.sin(c*3)*.03,o.current&&(o.current.rotation.z=-.13+Math.sin(c*.9)*.05);let d=g.clamp((u-.6)/.4,0,1)**2*(.1+.9*i.flicker),f=(e,t,n,r)=>{if(e){for(let i=0;i<t;i++){let t=ta(i+n,c,.1)*(.75+.35*Math.sin(i*.4-c*2.2));r&&(t*=ea(9,c)),t*=d,e.setColorAt(i,s.copy(ru).multiplyScalar(t))}e.instanceColor&&(e.instanceColor.needsUpdate=!0)}};if(f(n.current,t.steadyPts.length,500,!1),f(r.current,t.loosePts.length,900,!0),J){let e=d*(.9+.1*ea(3,c));t.face.color.copy(iu).multiplyScalar(.08+.92*e),t.side.color.copy(au).multiplyScalar(.1+.9*e),t.haloSteady&&(t.haloSteady.mat.opacity=e),t.haloLoose&&(t.haloLoose.mat.opacity=e*(.85+.15*ea(9,c)))}});let l=J?tu-Sl:11.6-(xl.y+Sl),u=Array.from({length:Math.ceil(l/.11)},(e,t)=>t),d=Q.jsxs(`group`,{ref:a,position:[xl.x,xl.y+7.5,xl.z],children:[Q.jsx(`mesh`,{geometry:t.truss,material:t.iron,position:[0,Sl,0],castShadow:e}),Q.jsx(io,{geometry:t.link,material:t.iron,items:[-dl/2-.2,dl/2+.2].flatMap(e=>u.map(t=>({p:[e,Sl+.1+t*.11,0],r:[0,t%2?Math.PI/2:0,Math.PI/2]})))}),Q.jsx(`mesh`,{geometry:t.rodGeo,material:t.iron}),Q.jsx(`mesh`,{geometry:t.steadyGeo,material:[t.face,t.side]}),t.haloSteady&&Q.jsx(`mesh`,{geometry:t.haloSteady.geo,material:t.haloSteady.mat,renderOrder:2}),!J&&Q.jsx(`instancedMesh`,{ref:n,args:[t.bulbGeo,t.bulbMat,t.steadyPts.length],frustumCulled:!1}),Q.jsx(`mesh`,{geometry:t.looseRod,material:t.iron,position:[t.pivot.x,(Sl+ll)/2,0]}),Q.jsxs(`group`,{ref:o,position:[t.pivot.x,t.pivot.y,0],children:[Q.jsx(`mesh`,{geometry:t.looseGeo,material:[t.face,t.side]}),t.haloLoose&&Q.jsx(`mesh`,{geometry:t.haloLoose.geo,material:t.haloLoose.mat,renderOrder:2}),!J&&Q.jsx(`instancedMesh`,{ref:r,args:[t.bulbGeo,t.bulbMat,t.loosePts.length],frustumCulled:!1}),t.neonLoose&&Q.jsx(`mesh`,{geometry:t.neonLoose,material:t.neonMat})]}),t.neonSteady&&Q.jsx(`mesh`,{geometry:t.neonSteady,material:t.neonMat})]});return J?Q.jsxs(`group`,{position:El,scale:Tl/Cl.scale,children:[[-1,1].map(e=>Q.jsx(`mesh`,{geometry:t.post,material:t.wood,position:[e*eu,0,-.1]},e)),Q.jsx(`mesh`,{geometry:t.bar,material:t.iron,position:[0,tu+.05,0]}),d]}):d}var du={head:[387,268],eyes:[[154.3,84.6],[237.7,74.2]],nose:[183.5,83.4,18],tongue:{box:[154,146,80,91]}};J&&(H(U.curtain,.85),tn(H(U.curtain,.25)).join(`,`),tn(H(U.curtain,1.2)).join(`,`),H(U.curtain,.3),U.interact,H(U.signal,.8),U.interact,H(U.surface,.9),U.bg,U.metal,H(U.metal,.3),H(U.curtain,.75),H(U.surface,.8)),J?new A(V(U.lightCore,U.lightHalo,.5)).multiplyScalar(2.4/Math.max(.01,...new A(V(U.lightCore,U.lightHalo,.5)).toArray())):new A(2.4,2,.55),new I(-2.75,1,1.25),2.75/du.head[0];var fu={crop:[535,827],post:[257.5,59],parts:{board:{bbox:[17,18,516,321],outer:[[279.5,18],[294,17.6],[307,20.8],[328.4,29],[353,41.2],[373,46.4],[389,46.9],[395.5,40],[402.9,34],[409,33.8],[413.1,36],[417,42.6],[418.9,49],[421,50.5],[423.7,48],[425.3,42],[428.8,36],[448,22.9],[454,22.6],[461,24.8],[467.4,31],[473,45.4],[475,46],[484,44.5],[491,45.8],[495,47.8],[503,53.8],[506.4,65],[506.2,70],[502.3,78],[495.7,82],[490.1,87],[492.4,93],[492.4,99],[484.8,113],[478.8,131],[476.6,146],[476.5,156],[475.5,162],[477.8,182],[480.8,189],[486,194.7],[488.2,199],[488.6,211],[489.8,214],[495,218.9],[499,216.9],[502,216.5],[509.9,219],[513,223.6],[515.9,233],[515.7,235],[512,241.3],[504.5,248],[502.4,251],[502,255],[504.4,262],[501.4,270],[491,279.2],[455,303.2],[446,306.4],[440,306.2],[433.8,303],[431.8,299],[430.4,291],[429,288.8],[427,288.7],[424,290.3],[412,298.1],[406,299],[402,298.2],[398.9,296],[397.7,293],[398.7,288],[396,285.7],[390,286.8],[346,302.2],[324,307.6],[320,309.4],[292,314.8],[288,316.6],[286,320.5],[284,321.5],[230,321.5],[225,320],[219,320.5],[195,318.4],[180,316.4],[165,313.2],[115,300],[93,308.2],[81,308.3],[61,318.9],[54,319.1],[47,316.4],[42.9,312],[40.6,304],[41.2,291],[39,289.6],[31,289.2],[22.5,284],[17.8,277],[16.6,273],[16.6,267],[18.8,262],[22,258.8],[29,255.8],[39,254.2],[43.2,252],[43.3,250],[38.9,243],[38.8,236],[43,228.2],[54,223.2],[58.2,218],[63.4,194],[64.4,170],[61.4,153],[60,149.8],[58,148.5],[50,152],[45,150.4],[39.6,140],[41,132],[40.4,130],[38,128.6],[28,127.1],[24,124.4],[20.9,120],[17.3,112],[17.2,107],[18.6,101],[21.6,96],[28,90.8],[34,87.8],[45,88],[47,87.4],[48.4,85],[48.8,77],[50.9,72],[56,66.6],[59,64.8],[72,62.2],[81,57.8],[84,57.6],[86.5,59],[89.1,62],[91.8,68],[94,69.6],[101.4,67],[109,63],[113,62.6],[117.2,64],[119.6,69],[122,70],[127,68.3],[142,60.2],[150,54.8],[191.5,32],[206,25.8],[222,21.6],[231,20.5],[236,21.9],[241.9,27],[245,27.7],[252,23.7],[261,20.1],[267,22.6],[274,18.4]],holes:[],bulbs:[[302.5,51.4,`y`],[277.5,56.1,`y`],[246,54.1,`y`],[238.4,62.1,`y`],[217.6,61.4,`y`],[327.6,62,`y`],[253.3,63.6,`y`],[182.8,67.3,`y`],[280.4,72.5,`y`],[355.4,74.9,`y`],[209.5,76.1,`y`],[248.2,82,`y`],[385.3,83.7,`y`],[150.6,85.3,`y`],[417.8,88,`y`],[119.8,102.4,`y`],[460.4,112.7,`y`],[86,112.5,`y`],[419.6,118.7,`y`],[43.7,132.7,`y`],[48.3,141.9,`y`],[86.9,142.7,`y`],[415.9,157.7,`y`],[88,173.5,`y`],[418.9,201.3,`y`],[85.9,202.2,`y`],[461.7,214.9,`y`],[82.8,230.1,`y`],[462.3,246,`y`],[405,253.9,`y`],[368.7,263,`y`],[84.7,264.7,`y`],[125.4,271,`y`],[335.2,274.6,`y`],[166.9,281.4,`y`],[64.8,281.6,`y`],[297.8,284.8,`y`],[207.9,286.9,`y`],[252.4,287,`y`],[57.2,299.2,`y`],[91.7,300.8,`y`],[314.4,56.6,`r`],[199.1,60.6,`r`],[290.7,60.9,`r`],[340.8,70.6,`r`],[167.1,73.7,`r`],[265.1,78.1,`r`],[370.6,80.1,`r`],[228.5,81.3,`r`],[401.1,86.8,`r`],[136.9,93.7,`r`],[423.5,100.9,`r`],[102.7,108.6,`r`],[84.5,128.5,`r`],[418.1,137.6,`r`],[87.1,159,`r`],[417.2,179.5,`r`],[87.1,187.4,`r`],[84.8,214.3,`r`],[420.6,221.6,`r`],[425.3,242,`r`],[78.2,244.6,`r`],[387.1,257.6,`r`],[105.4,267.3,`r`],[352.4,270.5,`r`],[148.6,275.9,`r`],[318.2,280.4,`r`],[187.5,284.9,`r`],[230.4,287.2,`r`],[277,286.9,`r`]]},about:{bbox:[42,342,450,483],outer:[[164.5,342],[168,341.5],[173,342.5],[205,343.5],[211,345.4],[220,345.7],[221.3,347],[222.6,352],[226,353.5],[288,353.5],[291.4,352],[292.7,348],[294,346.8],[309,348.5],[367,349.5],[375,350.5],[385,348.9],[401,351.5],[434,351.5],[440,352.5],[448,352.3],[450.4,355],[450.5,375],[449.5,381],[449.5,400],[448.5,405],[447.5,448],[446,463],[439,468.2],[422,477.7],[415,481.2],[410,482.4],[403,482.4],[394,480.5],[364,479.5],[359,478.5],[313,476.5],[308,475.5],[295,475.5],[290,474.5],[288,474.9],[286,476.9],[285,482.5],[282,483.5],[230,483.5],[228,482.5],[227.6,481],[229.4,476],[228.4,473],[227,471.9],[221,470.6],[126.6,465],[46,415.2],[41.9,410],[41.9,404],[46,398.6],[63,386.3],[154,348.2]],holes:[],bulbs:[[136.7,368.2,`y`],[162.2,368.9,`y`],[237.6,370.1,`y`],[186.9,370.1,`y`],[212.1,370.7,`y`],[265.6,371.7,`y`],[316.5,373,`y`],[292.3,372.6,`y`],[344.5,374,`y`],[371,374.4,`y`],[398.9,376,`y`],[112.1,379.2,`y`],[123.5,386,`y`],[412.1,389.2,`y`],[110.2,391.5,`y`],[86.4,391.2,`y`],[60.6,401.7,`y`],[84.6,404.4,`y`],[110.2,405.1,`y`],[72.2,409.1,`y`],[121.9,411.5,`y`],[60.2,414.8,`y`],[411.5,417.9,`y`],[72.4,421.6,`y`],[96.5,423.1,`y`],[108.4,430.6,`y`],[94.6,435.8,`y`],[119.8,436.8,`y`],[409.7,445.7,`y`],[118.8,449,`y`],[143,457.5,`y`],[167.6,459.6,`y`],[193.4,460.4,`y`],[221,461.4,`y`],[246.1,463,`y`],[272,464.5,`y`],[296.9,466.5,`y`],[324.9,468.5,`y`],[351.8,470.2,`y`],[379.6,472.2,`y`],[408.3,472.6,`y`],[244.2,481.8,`y`],[149.9,368.6,`r`],[174.1,369.4,`r`],[199.8,369.5,`r`],[224.1,371.1,`r`],[277,372.6,`r`],[304.2,372.4,`r`],[124.1,373.7,`r`],[250.6,371.8,`r`],[330.7,373.8,`r`],[357.2,374,`r`],[384.8,375.3,`r`],[411.4,377,`r`],[98.1,385.2,`r`],[73.6,396.4,`r`],[98.5,397.9,`r`],[123,398.4,`r`],[412.1,403.4,`r`],[49.4,407.6,`r`],[96.5,409.8,`r`],[84.4,416.4,`r`],[109.1,417.9,`r`],[121.3,424.5,`r`],[83,428,`r`],[410.6,431.7,`r`],[108,442.3,`r`],[130.5,456.5,`r`],[179.9,459.9,`r`],[409.4,459,`r`],[155.6,458.6,`r`],[205.8,460.8,`r`],[232.8,462.8,`r`],[259.8,464.4,`r`],[284.3,466.9,`r`],[312.2,468,`r`],[338.5,469.2,`r`],[365.8,470.8,`r`],[393.7,472.2,`r`]]},theme:{bbox:[101,491,487,625],outer:[[348.5,491],[359,490.6],[365,491.8],[370,494.2],[378,495.5],[386,494.7],[398,495.8],[412,495.5],[417,496.5],[428,496.5],[433,497.5],[446,497.5],[451,498.5],[474,499.6],[482,501.9],[486.2,509],[487.5,516],[486.1,523],[482.4,528],[476,534.2],[468,539.1],[455,543.2],[434,545.6],[430.7,548],[431.4,559],[429.1,564],[425.3,569],[425.8,573],[428.4,580],[428.1,587],[425,591.4],[416,598.9],[414.8,609],[403,617.2],[390,623.2],[383,624.5],[372,624.5],[364,623.4],[356,621.2],[342,614.8],[339,614.5],[333,615.5],[309,615.5],[304,616.5],[288,616.6],[286,617.6],[283.5,621],[282,621.5],[232,621.5],[226,618.7],[222,619.5],[178,620.5],[173,621.5],[161,621.6],[148,623.5],[132,623.5],[127,624.5],[106,624],[104.5,610],[103.5,582],[102.5,577],[101.5,543],[100.5,537],[100.6,533],[101.9,529],[105,525.9],[146,509.6],[224,503.5],[230,501.5],[288,501.5],[290.1,501],[294,497.7],[299,496.6],[340,493.8]],holes:[],bulbs:[[244.4,502.4,`y`]]},pronite:{bbox:[56,641,500,778],outer:[[137.5,641],[219,640.5],[221,641.4],[224,645.1],[228,645.5],[288,645.5],[290.1,645],[293.3,642],[296,641.5],[420,641.5],[429,642.5],[463,642.5],[468,641.5],[476,641.5],[481,642.5],[494,642.9],[498.4,646],[500.4,651],[499.8,653],[497,655.4],[423.8,710],[422.2,712],[422.7,715],[426,717.1],[427.6,721],[430,723.4],[450,738.4],[454,740.6],[473,755.5],[474.4,758],[474.4,762],[473.2,764],[470,765.7],[441,777.2],[429,778.3],[425,776.9],[385,775.5],[380,774.5],[366,774.5],[361,773.5],[328,772.5],[323,771.5],[288,770],[285.6,771],[284,775],[282,775.5],[233,775.5],[230,774.5],[229.1,769],[226,766.6],[195,765.5],[190,764.5],[176,764.5],[171,763.5],[156,763.5],[133,761.5],[120,761.5],[111,760.1],[56.6,707],[55.7,705],[56.8,702],[65,693.5],[114,650.6],[118,648.4],[123,641.7],[127,641.3],[132,642.5]],holes:[],bulbs:[]}}},pu=5/(fu.crop[1]-fu.parts.board.bbox[1]),mu=fu.crop[0]*pu,hu=fu.crop[1]*pu,gu=fu.post[0]*pu,_u=fu.post[1]/2*pu,vu=hu-fu.parts.about.bbox[1]*pu+.22,yu=new I(4.7,1,1.05),bu=-.2,xu=[{id:`about`,depth:.3,side:J?H(U.signal,.5):`#1d5a60`,z:.3,ticket:`about`},{id:`theme`,depth:.16,side:J?U.surface:`#242426`,z:.26,ticket:`theme`},{id:`pronite`,depth:.16,side:J?U.surface:`#242426`,z:.26,ticket:`pronite`}],Su=(e,t)=>{let n=new A(e);return n.multiplyScalar(t/Math.max(n.r,n.g,n.b,1e-4))},Cu=J?[Su(V(U.lightCore,U.lightHalo,.45),2.6),Su(U.interact,2.5)]:[new A().setRGB(2.6,1.75,.6),new A().setRGB(2.5,.28,.2)],wu=e=>e*pu-gu,Tu=e=>hu-e*pu;function Eu(e,t){let n=fu.parts[e],r=([e,t])=>new B(wu(e),Tu(t)),i=new ct(n.outer.map(r));i.holes=n.holes.map(e=>new M(e.map(r)));let a=new E(i,{depth:t,bevelEnabled:!0,bevelThickness:.02,bevelSize:.012,bevelSegments:2}),o=a.attributes.position,s=a.attributes.uv;for(let e=0;e<o.count;e++)s.setXY(e,(o.getX(e)+gu)/mu,o.getY(e)/hu);return a}function ed(e,t){let{width:n,height:r}=e.canvas;e.clearRect(0,0,n,r),e.drawImage(t,0,0,n,r),n/fu.crop[0]}function td(e){let t=document.getElementById(`top`);t&&(e?t.setAttribute(`data-cursor`,`hover`):t.removeAttribute(`data-cursor`),t.style.cursor=e?`pointer`:``)}function nd({image:e,shadows:n}){let r=Z(()=>{let t=document.createElement(`canvas`);t.width=e?.naturalWidth||1070,t.height=e?.naturalHeight||1654;let n=t.getContext(`2d`);e&&ed(n,e);let r=new vt(t);r.colorSpace=L,r.anisotropy=en(8);let i=xu.map(e=>{let t=new C({map:r,bumpMap:r,bumpScale:.8,roughness:.5,metalness:.12,emissive:`#ffffff`,emissiveMap:r,emissiveIntensity:.3}),n=new C({color:e.side,roughness:.45,metalness:.5});return{...e,geo:Eu(e.id,e.depth),mat:t,side:n}}),a=vu,o=new x(_u,_u*1.08,a,24);o.translate(0,a/2,0);let s=new se(_u*1.9,20,14);return s.translate(0,a+_u*1.2,0),{canvas:t,ctx:n,map:r,parts:i,post:o,finial:s,brass:J?new C({color:U.metal,metalness:.75,roughness:.38,emissive:H(U.metal,.2),emissiveIntensity:.5}):new C({color:`#c88a2c`,metalness:.75,roughness:.38,emissive:`#3a2004`,emissiveIntensity:.5}),foot:new x(.5,.62,.16,24),collar:new he(_u*1.15,.026,8,24),iron:new C({color:J?V(U.surface,U.metal,.15):`#17110f`,roughness:.55,metalness:.8}),bulbGeo:new se(5.2*pu,10,8),bulbMat:new R({color:`#ffffff`,toneMapped:!1})}});X.useEffect(()=>{if(!e)return;let t=sr().big,n=window.setInterval(()=>{sr().big!==t&&(t=sr().big,ed(r.ctx,e),r.map.needsUpdate=!0)},6e4);return()=>window.clearInterval(n)},[e,r]);let a=X.useRef([]),o=X.useRef([]),s=X.useRef(xu.map(()=>0)),c=X.useRef(-1),l=X.useMemo(()=>new na(7,15,1.4,9),[]),u=X.useMemo(()=>new A,[]),d=X.useMemo(()=>new m,[]);X.useLayoutEffect(()=>{xu.forEach((e,t)=>{let n=o.current[t];n&&(fu.parts[e.id].bulbs.forEach((t,r)=>{n.setMatrixAt(r,d.makeTranslation(wu(t[0]),Tu(t[1]),e.depth+.03))}),n.instanceMatrix.needsUpdate=!0)})},[d]),h(({clock:e},t)=>{let n=e.elapsedTime,d=l.phase(n,i.interactive),f=g.clamp(i.lights,0,1)*(.08+.92*i.flicker);r.parts.forEach((e,r)=>{let l=a.current[r];if(!l)return;s.current[r]=g.damp(s.current[r],+(c.current===r),7,t);let p=s.current[r],m=(Ei(n*.3+r*4.1)-.5)*.09,h=e.ticket===`about`&&d>=0?Math.sin(d*Math.PI*4)*(1-d)*.22:0,_=e.id===`theme`?i.cursorX*.2:0;l.rotation.y=m+h+_-p*.32,l.position.y=p*.035,e.mat.emissiveIntensity=(.24+.26*i.lights+p*.5)*(.25+.75*i.flicker);let v=o.current[r];if(!v)return;let y=fu.parts[e.id].bulbs,b=3.2+p*9;for(let e=0;e<y.length;e++){let t=y[e][2]===`y`,r=.5+.5*Math.sin(e*.9-n*b),i=f*(.3+.85*r*r)*(e%23==7?ea(e,n):1)*(1+p*.4);v.setColorAt(e,u.copy(Cu[+!t]).multiplyScalar(i))}v.instanceColor&&(v.instanceColor.needsUpdate=!0)})});let f=(e,n)=>n?{onPointerOver:t=>{t.stopPropagation(),i.interactive&&(c.current=e,td(!0))},onPointerOut:()=>{c.current=-1,td(!1)},onClick:e=>{e.delta>8||!i.interactive||i.show>.015||(e.stopPropagation(),t.getState().openTicket(n))}}:{};return Q.jsxs(`group`,{position:yu,rotation:[0,bu,0],children:[Q.jsx(`mesh`,{geometry:r.post,material:r.brass,castShadow:n}),Q.jsx(`mesh`,{geometry:r.finial,material:r.brass}),Q.jsx(`mesh`,{geometry:r.foot,material:r.iron,position:[0,.08,0],castShadow:n,receiveShadow:!0}),r.parts.map((e,t)=>{let n=fu.parts[e.id].bulbs;return Q.jsxs(`group`,{ref:e=>void(a.current[t]=e),children:[Q.jsx(`mesh`,{geometry:e.geo,material:[e.mat,e.side],position:[0,0,e.z-e.depth],...f(t,e.ticket)}),n.length>0&&Q.jsx(`group`,{position:[0,0,e.z-e.depth],children:Q.jsx(`instancedMesh`,{ref:e=>void(o.current[t]=e),args:[r.bulbGeo,r.bulbMat,n.length],frustumCulled:!1})}),Q.jsx(`mesh`,{geometry:r.collar,material:r.brass,position:[0,Tu((fu.parts[e.id].bbox[1]+fu.parts[e.id].bbox[3])/2),0],rotation:[Math.PI/2,0,0]})]},e.id)})]})}var rd=`
  float cleanF(highp float x) { return ((floatBitsToUint(x) >> 23u) & 0xffu) == 0xffu ? 0.0 : x; }
  vec3 cleanRgb(vec3 c) { return clamp(vec3(cleanF(c.r), cleanF(c.g), cleanF(c.b)), 0.0, 1024.0); }
  vec4 cleanRgba(vec4 c) { return vec4(cleanRgb(c.rgb), clamp(cleanF(c.a), 0.0, 1.0)); }
`,id=`uniform lowp sampler2D inputBuffer;
#endif
`,ad=/texture2D\(\s*inputBuffer\s*,/g,od=new WeakSet;function sd(e){if(od.has(e))return!0;let t=e.fragmentShader;return!t.includes(id)||!ad.test(t)?!1:(ad.lastIndex=0,e.fragmentShader=t.replace(ad,`cleanInput(`).replace(id,`${id}${rd}
vec4 cleanInput(vec2 uv) { return cleanRgba(texture2D(inputBuffer, uv)); }
`),e.needsUpdate=!0,od.add(e),!0)}function cd(e){e&&sd(e.luminancePass.fullscreenMaterial)}var ld=`
  ${rd}
  uniform float amount;
  uniform vec2 split;
  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
    // every tap cleaned of NaN/Inf (see Sanitize.ts): a bad pixel stays one dark dot, never a cross of five
    vec3 c = inputColor.rgb;
    // the colour channels only part during a blackout stutter
    if (split != vec2(0.0)) {
      c.r = texture2D(inputBuffer, uv + split).r;
      c.b = texture2D(inputBuffer, uv - split).b;
    }
    c = cleanRgb(c);
    vec3 n = cleanRgb(texture2D(inputBuffer, uv + vec2(0.0, texelSize.y)).rgb);
    vec3 s = cleanRgb(texture2D(inputBuffer, uv - vec2(0.0, texelSize.y)).rgb);
    vec3 e = cleanRgb(texture2D(inputBuffer, uv + vec2(texelSize.x, 0.0)).rgb);
    vec3 w = cleanRgb(texture2D(inputBuffer, uv - vec2(texelSize.x, 0.0)).rgb);
    vec3 lo = min(c, min(n, min(s, min(e, w))));
    vec3 hi = max(c, max(n, max(s, max(e, w))));
    // the headroom left before clipping sets the strength, so bulbs and bloom never ring
    vec3 k = sqrt(clamp(min(lo, 1.0 - hi) / max(hi, 1e-4), 0.0, 1.0)) * -amount * 0.2;
    outputColor = vec4(max((c + (n + s + e + w) * k) / (1.0 + 4.0 * k), 0.0), inputColor.a);
  }
`,ud=ce(class extends nt{constructor({amount:e=.6,split:t=new B}={}){super(`SharpenEffect`,ld,{attributes:Ce.CONVOLUTION,uniforms:new Map([[`amount`,new re(e)],[`split`,new re(t)]])})}}),dd=`
  uniform float black;
  uniform float contrast;
  uniform vec3 shadowTint;
  uniform float halation;
  uniform vec3 haloTint;
  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
    vec3 c = max(inputColor.rgb - black, 0.0) / (1.0 - black);
    vec3 p = pow(c, vec3(1.0 / 2.2));
    vec3 s = p * p * (3.0 - 2.0 * p);
    p = mix(p, s, contrast);
    c = pow(max(p, 0.0), vec3(2.2));
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(c, c * shadowTint, (1.0 - smoothstep(0.0, 0.06, l)) * 0.6);
    // halation: a lightHalo bloom under the brightest points, sampled in a small ring
    if (halation > 0.0) {
      vec3 h = vec3(0.0);
      for (int i = 0; i < 8; i++) {
        float a = float(i) * 0.785;
        vec2 o = vec2(cos(a), sin(a)) * texelSize * 6.0;
        vec3 t = texture2D(inputBuffer, uv + o).rgb;
        h += max(t - 0.82, 0.0);
      }
      c += haloTint * dot(h, vec3(0.33)) * halation;
    }
    outputColor = vec4(c, inputColor.a);
  }
`;function fd(){let e=new A(U.lightHalo),t=Math.max(e.r,e.g,e.b)||1;return new I(e.r/t,e.g/t,e.b/t)}var pd=ce(class extends nt{constructor({black:e=.012,contrast:t=.35,shadowTint:n=new A(.78,.82,1.15),halation:r=.18}={}){super(`GradeEffect`,dd,{blendFunction:de.NORMAL,uniforms:new Map([[`black`,new re(e)],[`contrast`,new re(t)],[`shadowTint`,new re(new I(n.r,n.g,n.b))],[`halation`,new re(r)],[`haloTint`,new re(fd())]])})}}),md=(e,t=1)=>{let n=new A(e),r=Math.max(n.r,n.g,n.b,1e-4)/t;return`vec3(${(n.r/r).toFixed(4)}, ${(n.g/r).toFixed(4)}, ${(n.b/r).toFixed(4)})`},hd=md(U.fill),gd=md(V(U.fill,U.interact,.38)),_d=md(V(U.fill,U.lightCore,.5)),vd=md(V(U.poison,U.lightCore,.25)),yd=`
  float gHash(float n) { return fract(sin(n) * 43758.5453); }
  // 0..1: whether this spectator is here right now. Most are, most of the time; each fades out on its
  // own slow clock, and the fade itself is not smooth but a stutter, like a bad bulb.
  float gPresence(float s, float t) {
    float n = sin(t * (0.11 + 0.09 * gHash(s + 11.0)) + s * 3.1) * 0.6
            + sin(t * (0.27 + 0.2 * gHash(s + 12.0)) + s * 1.7) * 0.4;
    float p = smoothstep(-0.62, 0.05, n);
    float edge = clamp(p * (1.0 - p) * 4.0, 0.0, 1.0);
    float chatter = step(0.42, gHash(floor(t * 17.0) + s * 0.37));
    return mix(p, p * chatter, edge);
  }
  // the head's yaw, given the visitor in the figure's own frame: the near ones turn to follow you,
  // further than a living neck would; the rest keep to the ring, a few glancing about
  float gYaw(float s, vec3 cam, float t) {
    float watch = smoothstep(19.0, 6.0, length(cam.xz)) * step(0.12, gHash(s + 5.0));
    float toward = clamp(atan(-cam.x, -cam.z), -2.2, 2.2);
    float idle = sin(t * (0.09 + 0.12 * gHash(s)) + s * 7.0) * 0.55 * step(0.55, gHash(s + 2.0));
    // a tremor while they hold you in view
    float tremor = sin(t * 23.0 + s * 5.0) * 0.012 * watch;
    return mix(idle, toward, watch) + tremor;
  }
  vec3 gTurn(vec3 p, float neck, float yaw) {
    float c = cos(yaw), sn = sin(yaw);
    vec3 d = p - vec3(0.0, neck, 0.0);
    return vec3(0.0, neck, 0.0) + vec3(d.x * c + d.z * sn, d.y, -d.x * sn + d.z * c);
  }
`,bd=2.7,xd=J&&!0,Sd=J&&!1,Cd=(e,t=1)=>{let n=new A(e),r=Math.max(n.r,n.g,n.b,1e-4)/t;return`vec3(${(n.r/r).toFixed(4)}, ${(n.g/r).toFixed(4)}, ${(n.b/r).toFixed(4)})`},wd=J?Cd(U.lightHalo):`vec3(1.0, 0.42, 0.16)`,Td=J?Cd(V(U.lightHalo,U.fill,.5),.07):`vec3(0.07, 0.035, 0.025)`,Ed=.82,ef=34;function tf(e){let t=[],n=[],r=[],i=[],a=0;for(let o=75;o>18;o-=e){if(Math.abs(o-54)<3.2)continue;let e=on(o),s=o*7.31%1,c=bd/o,l=.9/o,u=[[c,Ed-l],[Ed+l,1.6],[-1.6,-.82-l],[-.82+l,-c]];for(let[c,l]of u){let u=Math.max(2,Math.ceil((l-c)*o/2.4));for(let d=0;d<=u;d++){let f=c+(l-c)*d/u,p=Math.sin(f)*o,m=Math.cos(f)*o;t.push(p,e-.5,m,p,e-.5+2.1,m);let h=f*o/ef*(Math.round(o)%2?1:-1)+s;n.push(h,0,h,1),r.push(o,o),d<u&&i.push(a,a+2,a+1,a+1,a+2,a+3),a+=2}}}let o=new S;return o.setAttribute(`position`,new ue(t,3)),o.setAttribute(`uv`,new ue(n,2)),o.setAttribute(`aRow`,new ue(r,1)),o.setIndex(i),o}var nf=`
  attribute float aRow;
  varying vec2 vUv;
  varying float vRow;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vRow = aRow;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,rf=`
  uniform sampler2D uMap;
  uniform float uLight;
  uniform float uTime;
  uniform float uApplause;
  uniform vec3 uCam;
  varying vec2 vUv;
  varying float vRow;
  varying vec3 vWorld;
  float hash(float n) { return fract(sin(n) * 43758.5453); }
  void main() {
    // who is here: each figure carries its own value, so each one moves on its own clock
    float id = texture2D(uMap, vUv).r * 255.0 + vRow * 7.0;
    float t = uTime;
    float breathe = sin(t * (0.7 + hash(id) * 0.8) + id) * 0.006;
    // now and then someone shifts in their seat
    float shift = pow(max(0.0, sin(t * (0.09 + hash(id + 1.0) * 0.1) + id * 3.0)), 24.0) * 0.05;
    // the ones near the aisle turn to watch the visitor go past
    float watch = smoothstep(11.0, 3.0, distance(vWorld.xz, uCam.xz)) * sign(vWorld.x - uCam.x);
    float sway = sin(t * (0.18 + hash(id + 2.0) * 0.2) + id * 5.0) * 0.0012;
    // the house rises a little when the card lands
    float lift = uApplause * (0.02 + 0.03 * hash(id + 4.0)) * (0.6 + 0.4 * sin(t * 9.0 + id));
    vec2 uv = vUv;
    uv.y -= breathe + shift + lift;
    uv.x -= (sway - watch * 0.0016) * uv.y * 2.0;
    vec4 s = texture2D(uMap, uv);
    if (s.a < 0.12) discard;

    float r = length(vWorld.xz);
    float reach = pow(clamp(1.25 - r / 62.0, 0.04, 1.0), 2.0);
    float beam = 0.6 + 0.4 * sin(atan(vWorld.x, vWorld.z) * 3.0 + t * 0.2);
    vec3 warm = ${wd};
    vec3 col = vec3(0.014, 0.008, 0.01) * (0.6 + 0.8 * hash(id + 3.0));
  #ifdef FEST
    // fest night: everyone in colour, lit warm by the bulbs overhead and brighter towards the ring
    float k = hash(id + 9.0);
    vec3 cloth = k < 0.2 ? vec3(0.06, 0.05, 0.06) : k < 0.32 ? vec3(0.12, 0.18, 0.34) : k < 0.44 ? vec3(0.6, 0.1, 0.12)
      : k < 0.55 ? vec3(0.7, 0.5, 0.12) : k < 0.66 ? vec3(0.66, 0.62, 0.56) : k < 0.76 ? vec3(0.1, 0.38, 0.34)
      : k < 0.88 ? vec3(0.58, 0.14, 0.42) : vec3(0.8, 0.36, 0.1);
    col = mix(cloth, vec3(0.62, 0.42, 0.33), s.b * s.b * 0.6) * (0.1 + 0.3 * s.g * s.g + 0.3 * reach * beam) * (0.6 + 0.4 * uLight);
    col = mix(col, vec3(dot(col, vec3(0.3, 0.55, 0.15))), 0.2) * 0.92;
  #endif
    // faces catch a little of the ring's glow, so the dark reads as people rather than shapes
    col += ${Td} * s.b * reach * uLight;
    col += warm * s.g * s.g * reach * beam * uLight * 0.32;
    // a camera flash, somewhere in the dark
    float flash = step(0.9993, hash(floor(t * 4.0) + id * 0.73)) * smoothstep(0.0, 0.05, fract(t * 4.0)) * (1.0 - fract(t * 4.0));
    col += vec3(1.4, 1.35, 1.25) * flash * (0.35 + s.b * 0.65) * uLight;
    // the nearest rows are backs of heads in shadow, not lit cut-outs
  #ifdef FEST
    col *= mix(0.5, 1.0, smoothstep(5.0, 18.0, distance(vWorld, uCam)));
  #else
    col *= mix(0.22, 1.0, smoothstep(5.0, 18.0, distance(vWorld, uCam)));
  #endif
    gl_FragColor = vec4(col, s.a);
    #include <colorspace_fragment>
  }
`,af=`
  uniform sampler2D uMap;
  uniform sampler2D uEyes;
  uniform float uLight;
  uniform float uTime;
  uniform float uApplause;
  uniform float uCut;
  uniform float uDark;
  uniform vec3 uCam;
  varying vec2 vUv;
  varying float vRow;
  varying vec3 vWorld;
  void main() {
    // who is here. The sheet is filtered, so where two figures meet the value blends: everything that
    // varies per figure is a smooth function of it, so the blend reads as a soft seam rather than grain
    float id = texture2D(uMap, vUv).b * 255.0 + vRow * 7.0;
    float t = uTime;
    // they drift and sway rather than breathe
    float drift = sin(t * (0.75 + 0.25 * sin(id * 1.9)) + id) * 0.012;
    float sway = sin(t * (0.28 + 0.1 * sin(id * 2.3)) + id * 5.0) * 0.003;
    float lift = uApplause * (0.035 + 0.015 * sin(id * 2.9)) * (0.6 + 0.4 * sin(t * 9.0 + id));
    vec2 uv = vUv;
    uv.y -= drift + lift;
    uv.x -= sway * uv.y * 2.0;
    vec4 s = texture2D(uMap, uv);
    if (s.a < 0.12) discard;
    float pres = smoothstep(-0.62, 0.05, sin(t * (0.15 + 0.05 * sin(id * 1.3)) + id * 3.1) * 0.6 + sin(t * (0.37 + 0.1 * sin(id * 2.1)) + id * 1.7) * 0.4);
    vec3 tint = mix(${hd}, ${gd}, 0.4 + 0.4 * sin(id * 2.7));
    float strength = 0.65 + 0.35 * sin(id * 3.3);
    float r = length(vWorld.xz);
    float d = distance(vWorld, uCam);
    // the far rows dissolve into the haze; the nearest fade before they fill the frame
    float haze = smoothstep(48.0, 28.0, r);
    float near = smoothstep(2.0, 9.0, d);
    // the lap and the legs are not quite there
    float legs = smoothstep(0.05, 0.5, vUv.y);
    float body = (0.05 + 0.6 * s.g + 0.1 * s.r) * legs * strength;
    vec3 col = tint * body * pres * haze * near * (0.5 + 0.5 * uLight) * (1.0 - uCut) * s.a;
    // eyes: dim glints, a few burning pairs; in the cuts and the dark only the eyes are left
    float hot = smoothstep(0.8, 0.9, sin(id * 4.1 + 1.0));
    float blink = step(sin(t * (0.36 + 0.15 * sin(id * 1.1)) + id * 9.0), 0.985);
    float lit = pres * (0.05 + 1.6 * hot) * (1.0 - uCut) + uCut * (0.6 + 1.6 * hot) + uDark * (0.15 + 0.9 * hot);
    float eye = texture2D(uEyes, uv).r;
    col += mix(${_d}, ${vd}, hot) * eye * lit * blink * smoothstep(52.0, 30.0, r) * smoothstep(1.5, 4.0, d) * 3.0;
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;function of(e){let t=1024,n=document.createElement(`canvas`);n.width=t,n.height=128;let r=n.getContext(`2d`,{willReadFrequently:!0});r.drawImage(e,0,0,t,128);let i=r.getImageData(0,0,t,128).data,a=new Uint8Array(t*128),s=document.createElement(`canvas`);s.width=t*2,s.height=256;let c=s.getContext(`2d`);c.fillStyle=`#000`,c.fillRect(0,0,s.width,s.height);let l=[];for(let e=0;e<t*128;e++){if(a[e]||i[e*4]<128)continue;let n=t,r=0,o=128,s=0,u=0;for(l.push(e),a[e]=1;l.length;){let e=l.pop(),c=e%t,d=e/t|0;u++,c<n&&(n=c),c>r&&(r=c),d<o&&(o=d),d>s&&(s=d);for(let n of[e-1,e+1,e-t,e+t])n<0||n>=t*128||a[n]||i[n*4]<128||n===e-1&&c===0||n===e+1&&c===1023||(a[n]=1,l.push(n))}let d=r-n+1,f=s-o+1;if(u<30||f<d*.8)continue;let p=n+r+1,m=(o+f*.46)*2,h=d*.42;for(let e of[-1,1]){let t=c.createRadialGradient(p+e*h*.5,m,0,p+e*h*.5,m,2.6);t.addColorStop(0,`#fff`),t.addColorStop(1,`rgba(255,255,255,0)`),c.fillStyle=t,c.fillRect(p+e*h*.5-3,m-3,6,6)}}let u=new vt(s);return u.wrapS=o,u.colorSpace=``,u}function sf({step:e}){let t=p(we,`/assets/stage/crowd.webp`),n=w(e=>e.camera),r=Z(()=>{t.wrapS=o,t.anisotropy=en(8),t.colorSpace=``;let n=tf(e),r=Sd?of(t.image):null;return{geo:n,mat:new z({vertexShader:nf,fragmentShader:Sd?af:rf,defines:xd?{FEST:``}:{},transparent:!0,side:2,...Sd?{blending:2}:{},uniforms:{uMap:{value:t},uEyes:{value:r},uLight:{value:0},uTime:{value:0},uApplause:{value:0},uCut:{value:0},uDark:{value:0},uCam:{value:new I}}}),eyes:r}});return h(({clock:e})=>{let t=K.beat,a=r.mat.uniforms;a.uTime.value=e.elapsedTime,a.uLight.value=i.lights*(.4+.6*i.flicker)*(1-t.outro*.8),a.uApplause.value=Math.sin(Math.PI*Math.min(1,t.hold*2.2))*+(t.leave<1),a.uCut.value=K.cut,a.uDark.value=Math.max(1-i.flicker,t.outro*.8),a.uCam.value.copy(n.position)}),Q.jsx(`mesh`,{geometry:r.geo,material:r.mat,frustumCulled:!1,renderOrder:1})}var cf=e=>{let t=Math.sin(e)*43758.5453;return t-Math.floor(t)};function lf(e){let t=e.clone();t.deleteAttribute(`normal`);let n=d(t,.001);return t.dispose(),n.computeVertexNormals(),n.computeBoundingSphere(),n}function uf(e){let t=e.getAttribute(`position`),n=e.getAttribute(`color`),r=new I(1/0,1/0,1/0),i=new I(-1/0,-1/0,-1/0),a=new I;for(let e=0;e<t.count;e++)n.getX(e)<.5||n.getY(e)<.5||(a.fromBufferAttribute(t,e),r.min(a),i.max(a));return Number.isFinite(r.x)?[Math.max(.03,(i.x-r.x)*.2),r.y+(i.y-r.y)*.56,r.z-.004]:[.045,1.33,-.13]}var df=`
  attribute float aSeed;
  attribute vec4 color;
  uniform float uTime;
  uniform float uNeck;
  uniform float uApplause;
  uniform vec3 uCam;
  varying vec3 vN;
  varying vec3 vWorld;
  varying float vHead;
  varying float vSkin;
  varying float vSeed;
  varying float vY;
  varying float vPresence;
  #include <fog_pars_vertex>
  ${yd}
  void main() {
    vec3 p = position;
    vec3 n = normal;
    float s = aSeed * 100.0;
    mat3 basis = mat3(instanceMatrix);
    if (color.r > 0.0) {
      vec3 cam = transpose(basis) * (uCam - instanceMatrix[3].xyz);
      float yaw = gYaw(s, cam, uTime) * color.r;
      p = gTurn(p, uNeck, yaw);
      n = gTurn(n + vec3(0.0, uNeck, 0.0), uNeck, yaw) - vec3(0.0, uNeck, 0.0);
    }
    float body = smoothstep(0.45, 0.9, position.y);
    // they drift, rather than breathe
    p.x += sin(uTime * 0.6 + s + position.y * 2.0) * 0.012 * body;
    p.y += sin(uTime * (0.5 + gHash(s + 1.0) * 0.5) + s) * 0.02 * body;
    p.y += uApplause * (0.02 + 0.04 * gHash(s + 4.0)) * (0.5 + 0.5 * sin(uTime * 9.0 + s)) * body;
    vec4 world = modelMatrix * instanceMatrix * vec4(p, 1.0);
    vWorld = world.xyz;
    vN = normalize(mat3(modelMatrix) * basis * n);
    vHead = color.r;
    vSkin = color.g;
    vSeed = s;
    vY = position.y;
    vPresence = gPresence(s, uTime);
    vec4 mvPosition = viewMatrix * world;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,ff=`
  uniform float uTime;
  uniform float uLight;
  uniform float uCut;
  uniform float uFar;
  uniform float uGain;
  uniform vec3 uCam;
  varying vec3 vN;
  varying vec3 vWorld;
  varying float vHead;
  varying float vSkin;
  varying float vSeed;
  varying float vY;
  varying float vPresence;
  #include <common>
  #include <fog_pars_fragment>
  float h1(float n) { return fract(sin(n) * 43758.5453); }
  void main() {
    vec3 N = normalize(vN);
    vec3 V = normalize(uCam - vWorld);
    float ndv = abs(dot(N, V));
    // a soft silhouette: bright at the edges, a faint glow through the body, the head glowing most
    float rim = pow(1.0 - ndv, 1.8);
    float glow = 0.04 + 0.07 * vSkin * vHead;
    // hats and bonnets are the dimmest part of them
    float hat = step(0.9, vHead) * (1.0 - vSkin);
    rim *= 1.0 - 0.45 * hat;
    // from the lap down they are not quite there
    float legs = smoothstep(0.35, 1.05, vY);
    // some are barely there at all
    float strength = 0.3 + 0.7 * h1(vSeed + 31.0) * h1(vSeed + 37.0) + 0.25 * step(0.85, h1(vSeed + 41.0));
    // ectoplasm: slow patches climbing through them, so parts of a figure come and go
    vec3 q = vWorld * vec3(5.0, 3.2, 5.0) + vec3(vSeed, -uTime * 0.9, vSeed * 0.7);
    float n = sin(q.x + sin(q.y * 1.3)) * sin(q.y + sin(q.z * 1.7)) * sin(q.z * 1.1 + q.x * 0.6);
    float wisp = 0.45 + 0.55 * smoothstep(-0.45, 0.5, n);
    vec3 tint = mix(${hd}, ${gd}, h1(vSeed + 21.0) * 0.8);
    float d = distance(vWorld, uCam);
    // the far rows dissolve into the haze; the ones you brush past in the aisle fade before they fill the frame
    float haze = smoothstep(uFar, uFar * 0.62, length(vWorld.xz));
    float near = smoothstep(1.4, 4.5, d);
    // a little more across the ring, where they are only a few pixels tall
    float k = vPresence * haze * near * (1.0 - uCut) * (0.5 + 0.5 * uLight) * uGain * mix(1.0, 1.6, smoothstep(10.0, 30.0, d));
    vec3 col = tint * (rim * 0.6 + glow) * legs * wisp * strength * k;
  #ifdef USE_FOG
    // additive: fog takes light away rather than adding the fog colour
    #ifdef FOG_EXP2
      float fogF = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
    #else
      float fogF = smoothstep(fogNear, fogFar, vFogDepth);
    #endif
    col *= 1.0 - fogF * 0.85;
  #endif
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,pf=`
  attribute float aSeed;
  attribute vec4 aEye;
  attribute float aHot;
  attribute float aSide;
  uniform float uTime;
  uniform float uCut;
  uniform float uDark;
  uniform float uFar;
  uniform float uPx;
  uniform vec3 uCam;
  varying vec2 vUv;
  varying float vLevel;
  varying float vHot;
  ${yd}
  void main() {
    float s = aSeed * 100.0;
    mat3 basis = mat3(instanceMatrix);
    vec3 cam = transpose(basis) * (uCam - instanceMatrix[3].xyz);
    float yaw = gYaw(s, cam, uTime);
    vec3 e = gTurn(vec3(aSide * aEye.x, aEye.y, aEye.z), aEye.w, yaw);
    vec3 fwd = vec3(-sin(yaw), 0.0, -cos(yaw));
    vec4 world = modelMatrix * instanceMatrix * vec4(e, 1.0);
    vec3 toCam = uCam - world.xyz;
    float dist = length(toCam);
    // only from in front: no eyes glowing through the back of a head
    float facing = smoothstep(0.1, 0.45, dot(normalize(mat3(modelMatrix) * basis * fwd), toCam / dist));
    float pres = gPresence(s, uTime);
    float blink = step(sin(uTime * (0.21 + 0.3 * gHash(s + 3.0)) + s * 9.0), 0.985);
    // dim glints, a few burning pairs; in the dark and in the cuts every pair lights, body or no body
    float lit = pres * (0.035 + 1.7 * aHot) * (1.0 - uCut) + uCut * (0.55 + 1.6 * aHot) + uDark * (0.12 + 0.9 * aHot);
    float haze = smoothstep(uFar * 1.05, uFar * 0.6, length(world.xz));
    float near = smoothstep(1.2, 3.0, dist);
    // never smaller than about a pixel and a half, with the light spread over the larger glint
    float size = max(0.03, dist * uPx * 1.6);
    vLevel = lit * blink * facing * haze * near * (0.03 / size) * (0.03 / size);
    vHot = aHot;
    vUv = position.xy;
    vec4 mv = viewMatrix * world;
    mv.xy += position.xy * size;
    gl_Position = projectionMatrix * mv;
    if (vLevel < 0.002) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  }
`,mf=`
  varying vec2 vUv;
  varying float vLevel;
  varying float vHot;
  void main() {
    float d = dot(vUv, vUv);
    float a = exp(-d * 5.0) - 0.0067;
    if (a <= 0.0) discard;
    vec3 c = mix(${_d}, ${vd}, vHot);
    gl_FragColor = vec4(c * a * vLevel * 3.0, 1.0);
    #include <colorspace_fragment>
  }
`;function hf({geometry:e,material:t,seats:n}){let r=X.useRef(null);return X.useLayoutEffect(()=>{let e=r.current;if(!e)return;let t=new Float32Array(n.length);n.forEach((n,r)=>{e.setMatrixAt(r,n.m),t[r]=n.seed}),e.geometry.setAttribute(`aSeed`,new ae(t,1)),e.instanceMatrix.needsUpdate=!0,e.computeBoundingSphere(),e.boundingSphere.radius+=1.5},[n]),Q.jsx(`instancedMesh`,{ref:r,args:[e,t,n.length],renderOrder:4})}function gf({geometry:e,material:t,seats:n}){let r=X.useRef(null);return X.useLayoutEffect(()=>{let e=r.current;e&&(n.forEach((t,n)=>e.setMatrixAt(n,t.m)),e.instanceMatrix.needsUpdate=!0)},[n]),Q.jsx(`instancedMesh`,{ref:r,args:[e,t,n.length],frustumCulled:!1,renderOrder:5})}function _f(e,t){let n=new tt,r=[],i=[],a=[];for(let e of[-1,1]){let t=r.length/3;r.push(-1,-1,0,1,-1,0,1,1,0,-1,1,0),i.push(e,e,e,e),a.push(t,t+1,t+2,t,t+2,t+3)}n.setAttribute(`position`,new ue(r,3)),n.setAttribute(`aSide`,new ue(i,1)),n.setIndex(a);let o=new Float32Array(e.length),s=new Float32Array(e.length*4),c=new Float32Array(e.length);return e.forEach((e,n)=>{let r=t[e.variant];o[n]=e.seed,s.set([r.eye[0],r.eye[1],r.eye[2],r.neck],n*4),c[n]=cf(e.seed*61)<(e.r<30?.13:.06)?.6+.4*cf(e.seed*67):0}),n.setAttribute(`aSeed`,new ae(o,1)),n.setAttribute(`aEye`,new ae(s,4)),n.setAttribute(`aHot`,new ae(c,1)),n}function vf({seats:e,figures:t,far:n,sectors:r}){let a=w(e=>e.camera),o=w(e=>e.size),c=Z(()=>{let e={uTime:{value:0},uLight:{value:0},uCut:{value:0},uDark:{value:0},uApplause:{value:0},uFar:{value:n},uGain:{value:1},uPx:{value:.001},uCam:{value:new I}};return{shared:e,bodies:t.map(t=>new z({vertexShader:df,fragmentShader:ff,fog:!0,transparent:!0,depthWrite:!1,blending:2,uniforms:{...mt.clone(s.fog),...e,uNeck:{value:t.neck}}})),eyes:new z({vertexShader:pf,fragmentShader:mf,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,uniforms:e})}}),l=X.useMemo(()=>{let n=[];for(let i=0;i<r;i++)t.forEach((t,r)=>{let a=e.filter(e=>e.sector===i&&e.variant===r);a.length&&n.push({key:`g${r}-${i}`,geometry:t.geometry.clone(),material:c.bodies[r],seats:a})});return n},[e,t,r,c]);X.useEffect(()=>()=>l.forEach(e=>e.geometry.dispose()),[l]);let u=X.useMemo(()=>_f(e,t),[e,t]);return X.useEffect(()=>()=>u.dispose(),[u]),h(({clock:e})=>{let t=K.beat,n=c.shared;n.uTime.value=e.elapsedTime,n.uLight.value=i.lights*(.4+.6*i.flicker)*(1-t.outro*.6),n.uCut.value=K.cut,n.uDark.value=Math.max(1-i.flicker,t.outro*.8),n.uApplause.value=Math.sin(Math.PI*Math.min(1,t.hold*2.2))*+(t.leave<1),n.uCam.value.copy(a.position);let r=a;n.uPx.value=g.degToRad(r.fov??40)/Math.max(1,o.height)}),Q.jsxs(`group`,{children:[l.map(e=>Q.jsx(hf,{geometry:e.geometry,material:e.material,seats:e.seats},e.key)),e.length>0&&Q.jsx(gf,{geometry:u,material:c.eyes,seats:e})]})}var yf=`/models/audience.glb`,bf=J&&!0,xf=(e,t=1)=>{let n=new A(e);return`vec3(${(n.r*t).toFixed(4)}, ${(n.g*t).toFixed(4)}, ${(n.b*t).toFixed(4)})`},Sf=[H(U.bg,1),H(U.curtain,.35),H(U.signal,.25),H(U.metal,.3),H(U.surface,.9),H(U.fill,.18),H(V(U.curtain,U.surface,.5),.5)].map(e=>xf(e));F.preload(yf),nn(()=>F.clear(yf));var Cf=[{name:`gent_top`,neck:1.14,weight:bf?.12:1},{name:`gent_bowler`,neck:1.14,weight:bf?.2:1},{name:`lady_bonnet`,neck:1.1,weight:bf?.1:1},{name:`lady_bun`,neck:1.1,weight:.9},{name:`child_cap`,neck:.86,weight:bf?.9:.35},{name:`gent_bare`,neck:1.14,weight:bf?1.6:.8}],wf=2.7,Tf=.82,Ef=.68,ep=16.4,tp=2,np=36,rp=1.34,ip=6,ap=2.45,op=34,sp=J?ap:1.6,cp=e=>{let t=Math.sin(e)*43758.5453;return t-Math.floor(t)};function lp(e){let t=[],n=new P,r=new I(0,1,0),i=0;for(let a=0;;a++){let o=ep+a*tp;if(o+tp>77)break;let s=o+1.3;if(Math.abs(s-54)<3.2)continue;let c=on(o+tp),l=wf/s,u=.9/s,d=[[l,Tf-u],[Tf+u,1.6],[-1.6,-.82-u],[-.82+u,-l]];J&&s<op&&d.push([1.6+u,ap],[-2.45,-1.6-u]);for(let[a,o]of d){let l=Math.floor((o-a)*s/Ef);for(let u=0;u<l;u++){let d=cp(++i*12.9898+s*78.233),f=a+(u+.5)*(o-a)/l+(cp(d*91)-.5)*.08/s;if(s>np&&Math.abs(f)>rp)continue;let p=.95+.1*cp(d*31);n.setFromAxisAngle(r,f+(cp(d*17)-.5)*.22);let h=new m().compose(new I(Math.sin(f)*s,c,Math.cos(f)*s),n,new I(p,p,p)),g=cp(d*7)*Cf.reduce((e,t)=>e+t.weight,0),_=0;for(;g>Cf[_].weight;)g-=Cf[_++].weight;let v=Math.min(5,Math.max(0,Math.floor((f+sp)/(2*sp)*ip)));t.push({m:h,seed:d,variant:_,near:s<e,empty:cp(d*53)<.06,sector:v,r:s})}}}return t}function up(e,t){let n=e.getObjectByName(t);if(!n)throw Error(`audience.glb has no ${t}`);let r=n.geometry.clone();for(let e of[`position`,`normal`]){let t=r.getAttribute(e),n=new Float32Array(t.count*3);for(let e=0;e<t.count;e++)for(let r=0;r<3;r++)n[e*3+r]=t.getComponent(e,r);r.setAttribute(e,new b(n,3))}return n.updateWorldMatrix(!0,!1),r.applyMatrix4(n.matrixWorld),r.computeBoundingSphere(),r}var dp=`
  attribute float aSeed;
  attribute vec4 color;
  uniform float uTime;
  uniform float uApplause;
  uniform float uNeck;
  uniform vec3 uCam;
  varying vec3 vN;
  varying vec3 vWorld;
  varying vec3 vMask;
  varying float vSeed;
  #include <fog_pars_vertex>
  float hash(float n) { return fract(sin(n) * 43758.5453); }
  void main() {
    vec3 p = position;
    vec3 n = normal;
    float s = aSeed * 100.0;
    mat3 basis = mat3(instanceMatrix);
    // only the head turns, so only head vertices pay for working out where to look
    if (color.r > 0.0) {
      // the visitor, in this figure's own frame (instances only turn and scale)
      vec3 cam = transpose(basis) * (uCam - instanceMatrix[3].xyz);
      float watch = smoothstep(15.0, 4.0, length(cam.xz));
      float toward = clamp(atan(-cam.x, -cam.z), -1.15, 1.15);
      // most keep their eyes on the ring; a few look about; the nearest follow you as you pass
      float idle = sin(uTime * (0.09 + 0.12 * hash(s)) + s * 7.0) * 0.5 * step(0.62, hash(s + 2.0));
      float yaw = mix(idle, toward, watch) * color.r;
      float c = cos(yaw), sn = sin(yaw);
      vec3 pivot = vec3(0.0, uNeck, 0.0);
      vec3 d = p - pivot;
      p = pivot + vec3(d.x * c + d.z * sn, d.y, -d.x * sn + d.z * c);
      n = vec3(n.x * c + n.z * sn, n.y, -n.x * sn + n.z * c);
    }
    float body = smoothstep(0.45, 0.9, position.y);
    p.y += sin(uTime * (0.7 + hash(s + 1.0) * 0.8) + s) * 0.006 * body;
    // the house rises a little when a card lands
    p.y += uApplause * (0.02 + 0.04 * hash(s + 4.0)) * (0.5 + 0.5 * sin(uTime * 9.0 + s)) * body;
    vec4 world = modelMatrix * instanceMatrix * vec4(p, 1.0);
    vWorld = world.xyz;
    vN = normalize(mat3(modelMatrix) * basis * n);
    vMask = color.rgb;
    vSeed = s;
    vec4 mvPosition = viewMatrix * world;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,fp=`
  uniform float uLight;
  uniform float uTime;
  uniform float uBench;
  uniform vec3 uCam;
  varying vec3 vN;
  varying vec3 vWorld;
  varying vec3 vMask;
  varying float vSeed;
  #include <common>
  #include <fog_pars_fragment>
  float h1(float n) { return fract(sin(n) * 43758.5453); }
  vec3 cloth(float s) {
    float k = h1(s + 9.0);
  #ifdef FEST
    // a student crowd in the dark, as in the key art: black, charcoal, denim, olive, grey hoodies, a few maroon
    // and sand tees, the odd white shirt catching the light. Muted, so the ring keeps the colour
    if (k < 0.22) return vec3(0.03, 0.03, 0.035);
    if (k < 0.36) return vec3(0.075, 0.075, 0.08);
    if (k < 0.5) return vec3(0.05, 0.075, 0.15);
    if (k < 0.6) return vec3(0.1, 0.11, 0.06);
    if (k < 0.72) return vec3(0.2, 0.2, 0.21);
    if (k < 0.81) return vec3(0.22, 0.04, 0.05);
    if (k < 0.89) return vec3(0.33, 0.26, 0.18);
    if (k < 0.95) return vec3(0.26, 0.17, 0.05);
    return vec3(0.5, 0.48, 0.45);
  #endif
  #ifdef SILHOUETTE
    if (k < 0.3) return ${Sf[0]};
    if (k < 0.45) return ${Sf[1]};
    if (k < 0.57) return ${Sf[2]};
    if (k < 0.66) return ${Sf[3]};
    if (k < 0.8) return ${Sf[4]};
    if (k < 0.9) return ${Sf[5]};
    return ${Sf[6]};
  #endif
    // Sunday best gone dark: black coats, wine, bottle green, mustard, slate, navy, umber
    if (k < 0.3) return vec3(0.03, 0.026, 0.03);
    if (k < 0.45) return vec3(0.14, 0.022, 0.03);
    if (k < 0.57) return vec3(0.025, 0.07, 0.045);
    if (k < 0.66) return vec3(0.18, 0.11, 0.03);
    if (k < 0.8) return vec3(0.07, 0.07, 0.075);
    if (k < 0.9) return vec3(0.022, 0.03, 0.09);
    return vec3(0.1, 0.055, 0.03);
  }
  void main() {
    vec3 N = normalize(vN);
    float r = length(vWorld.xz);
    vec3 L = normalize(vec3(0.0, 9.0, 0.0) - vWorld);
    float wrap = max(dot(N, L) * 0.6 + 0.4, 0.0);
    float reach = pow(clamp(1.25 - r / 62.0, 0.04, 1.0), 2.0);
    float beam = 0.6 + 0.4 * sin(atan(vWorld.x, vWorld.z) * 3.0 + uTime * 0.2);
    float hat = step(0.9, vMask.r) * (1.0 - vMask.g);
    // skin: a range of browns, one per person
    vec3 skin = vec3(0.6, 0.4, 0.29) * (0.55 + 0.5 * h1(vSeed + 3.0));
    vec3 alb = uBench > 0.5 ? vec3(0.05, 0.028, 0.018) : mix(cloth(vSeed) * (1.0 - hat * 0.55), skin, vMask.g);
    float ao = mix(0.28, 1.0, vMask.b);
    vec3 warm = vec3(1.0, 0.5, 0.22);
    vec3 col = alb * (0.06 + warm * wrap * wrap * reach * beam * uLight * 1.6) * ao;
    // the truss lamps overhead put a line of light on shoulders and hat crowns
    float top = max(N.y, 0.0);
    col += alb * vec3(1.0, 0.62, 0.32) * top * top * top * 0.5 * uLight * ao;
  #ifdef SILHOUETTE
    // the dark look: an audience of silhouettes; only the nearer rows catch the moon on their edges
    vec3 V = normalize(uCam - vWorld);
    float rim = pow(1.0 - max(dot(N, V), 0.0), 5.0);
    col = alb * (0.03 + wrap * reach * uLight * 0.25) * ao
      + ${xf(U.fill)} * rim * reach * 0.26 * ao * (1.0 - uBench * 0.8)
      + ${xf(U.fill)} * top * top * top * top * reach * 0.05 * ao * uLight;
  #endif
  #ifdef FEST
    // fest night, lit like the key art: the ring is the light. Faces and fronts turned to it glow warm, every
    // silhouette's edge on the ring's side catches a line of orange, the red canopy sky lies on shoulders and hair,
    // and a cold teal fill holds the shadows. The house itself stays dark and muted under the ring's colour.
    vec3 V2 = normalize(uCam - vWorld);
    vec3 toRing = normalize(vec3(0.0, 4.7, 0.0) - vWorld);
    float face = max(dot(N, toRing), 0.0);
    float edge = pow(1.0 - max(dot(N, V2), 0.0), 2.4) * smoothstep(-0.25, 0.55, dot(N, toRing));
    float ang = atan(vWorld.x, vWorld.z);
    vec3 ring = mix(vec3(1.0, 0.46, 0.2), vec3(1.0, 0.68, 0.32), 0.5 + 0.5 * sin(ang * 2.0 + uTime * 0.35));
    float lit = 0.55 + 0.45 * uLight;
    col = alb * (vec3(0.5, 0.11, 0.08) * top * 0.55 + vec3(0.05, 0.2, 0.19) * (1.0 - top) * 0.32
        + ring * face * face * (0.22 + 0.78 * reach) * beam * 1.25) * ao * lit
      + ring * edge * (0.12 + 0.42 * reach) * ao * (1.0 - uBench * 0.8) * lit;
    // the far rows sink into the warm haze of the tent, so the house has depth instead of reading as a wall
    float far = smoothstep(22.0, 78.0, distance(vWorld, uCam));
    col = mix(col, vec3(0.085, 0.03, 0.032) * lit, far * 0.55);
    col = mix(col, vec3(dot(col, vec3(0.3, 0.55, 0.15))), 0.15);
    float phone = step(0.985, h1(vSeed * 13.1 + floor(uTime * 0.25 + vSeed * 7.0))) * vMask.g * (1.0 - uBench);
    col += vec3(0.55, 0.7, 1.0) * phone * 0.6;
  #endif
    // a camera flash, somewhere in the dark
    float f = fract(uTime * 4.0);
    float flash = step(0.9993, h1(floor(uTime * 4.0) + vSeed * 0.73)) * smoothstep(0.0, 0.05, f) * (1.0 - f);
    col += vec3(1.4, 1.35, 1.25) * flash * (0.25 + vMask.g * 0.75) * uLight * (1.0 - uBench);
    // the nearest are backs of heads in shadow, never lit faces filling the frame
  #ifdef FEST
    col *= mix(0.55, 1.0, smoothstep(3.0, 14.0, distance(vWorld, uCam)));
  #else
    col *= mix(0.32, 1.0, smoothstep(3.0, 14.0, distance(vWorld, uCam)));
  #endif
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function pp(e,t,n){return new z({vertexShader:dp,fragmentShader:fp,fog:!0,defines:bf?{FEST:``}:J?{SILHOUETTE:``}:{},uniforms:{...mt.clone(s.fog),...n,uNeck:{value:e},uBench:{value:+!!t}}})}function mp({geometry:e,material:t,seats:n}){let r=X.useRef(null);return X.useLayoutEffect(()=>{let e=r.current;if(!e)return;let t=new Float32Array(n.length);n.forEach((n,r)=>{e.setMatrixAt(r,n.m),t[r]=n.seed}),e.geometry.setAttribute(`aSeed`,new ae(t,1)),e.instanceMatrix.needsUpdate=!0,e.computeBoundingSphere(),e.boundingSphere.radius+=1.5},[n]),n.length?Q.jsx(`instancedMesh`,{ref:r,args:[e,t,n.length],renderOrder:1}):null}function hp({near:e,closeCull:t=!1}){let{scene:n}=F(yf),r=w(e=>e.camera),a=Z(()=>{let e={uTime:{value:0},uLight:{value:0},uApplause:{value:0},uCam:{value:new I}};return{shared:e,figures:Cf.map(t=>({full:up(n,t.name),lod:up(n,`${t.name}_lod`),mat:pp(t.neck,!1,e)})),bench:{geo:up(n,`bench`),mat:pp(0,!0,e)}}}),o=X.useMemo(()=>lp(e),[e]),s=e>=40,c=s?46:38,l=Z(()=>a.figures.map((e,t)=>({geometry:lf(e.full),neck:Cf[t].neck,eye:uf(e.full)}))),u=X.useMemo(()=>{if(!J||bf)return[];let e=e=>(e<24?.4:e<32?.26:.15)*(s?1:.7);return o.filter(t=>!t.empty&&t.r<c&&cp(t.seed*29)<e(t.r))},[o,c,s]),d=X.useMemo(()=>{let e=[];for(let t=0;t<ip;t++){let n=o.filter(e=>e.sector===t);e.push({key:`bench${t}`,geometry:a.bench.geo.clone(),material:a.bench.mat,seats:n}),(!J||bf)&&a.figures.forEach((r,i)=>{for(let a of[!0,!1]){let o=n.filter(e=>!e.empty&&e.variant===i&&e.near===a);o.length&&e.push({key:`${Cf[i].name}${a?``:`_lod`}${t}`,geometry:(a?r.full:r.lod).clone(),material:r.mat,seats:o})}})}return e},[o,a]);X.useEffect(()=>()=>d.forEach(e=>e.geometry.dispose()),[d]);let f=X.useRef(null);return h(({clock:e})=>{let n=K.beat;f.current&&(f.current.visible=!(t&&n.close>.985));let o=a.shared;o.uTime.value=e.elapsedTime,o.uLight.value=i.lights*(.4+.6*i.flicker)*(1-n.outro*.8),o.uApplause.value=Math.sin(Math.PI*Math.min(1,n.hold*2.2))*+(n.leave<1),o.uCam.value.copy(r.position)}),Q.jsxs(`group`,{ref:f,children:[d.map(e=>Q.jsx(mp,{geometry:e.geometry,material:e.material,seats:e.seats},e.key)),J&&Q.jsx(vf,{seats:u,figures:l,far:c,sectors:ip}),J&&Q.jsx(gp,{seats:o}),J&&Q.jsx(vp,{geometry:a.figures[0].full})]})}function gp({seats:e}){let t=Z(()=>({geo:new N(.2,.28).rotateX(-Math.PI/2),mat:new C({color:V(U.text,U.metal,.4),roughness:.95})})),n=X.useMemo(()=>e.filter(e=>cp(e.seed*51)<.05).slice(0,260),[e]),r=X.useRef(null);return X.useLayoutEffect(()=>{let e=r.current;if(!e)return;let t=new D,i=new I;n.forEach((n,r)=>{i.setFromMatrixPosition(n.m),t.position.set(i.x,i.y+.46,i.z),t.rotation.set(0,cp(n.seed*7)*6.28,0),t.updateMatrix(),e.setMatrixAt(r,t.matrix)}),e.instanceMatrix.needsUpdate=!0,e.computeBoundingSphere()},[n]),Q.jsx(`instancedMesh`,{ref:r,args:[t.geo,t.mat,n.length]})}var _p=new A(U.poison).multiplyScalar(1.5/Math.max(.01,...new A(U.poison).toArray()));function vp({geometry:e}){let t=Z(()=>({body:new R({color:U.bg}),eye:new R({color:`#ffffff`,toneMapped:!1}),eyeGeo:new se(.022,8,6)})),n=X.useRef(null),r=X.useRef({act:-2});return h(({clock:e})=>{let a=n.current;if(!a)return;let o=K.beat,s=o.arrive<.99?-1:o.act;if(s!==r.current.act&&(K.cut>.6||r.current.act===-2||o.arrive<1)){r.current.act=s;let e=s<0?.62:-.46+Math.PI+[.2,-.32,.45,-.12][s],t=s<0?24.3:20.3+s*2;a.position.set(Math.sin(e)*t,on(t+.7),Math.cos(e)*t),a.rotation.y=e}let c=e.elapsedTime,l=Math.sin(c*.37)>.995?0:1,u=(.5+1.8*(1-i.flicker)+2.2*K.cut+1.5*o.outro)*l;t.eye.color.copy(_p).multiplyScalar(u)}),Q.jsxs(`group`,{ref:n,children:[Q.jsx(`mesh`,{geometry:e,material:t.body}),[-1,1].map(e=>Q.jsx(`mesh`,{geometry:t.eyeGeo,material:t.eye,position:[e*.045,1.33,-.13]},e))]})}function yp(e,t){let n=new A(e);return n.multiplyScalar(t/Math.max(n.r,n.g,n.b,1e-4))}var bp=e=>`vec3(${e.r.toFixed(4)}, ${e.g.toFixed(4)}, ${e.b.toFixed(4)})`,xp=J?{sheer:[bp(yp(U.fill,.9)),bp(yp(V(U.fill,U.signal,.4),.95))],floor:V(U.bg,U.surface,.7),swag:U.curtain,pole:V(U.surface,U.metal,.15),rope:H(U.metal,.4),burlap:H(V(U.metal,U.canvasB,.3),.4),gold:U.metal,iron:V(U.bg,U.metal,.1),bannerTint:`#8a8a8a`,bannerA:H(U.canvasA,.35),bannerB:U.surface,strand:yp(V(U.lightCore,U.halos[0],.55),1.4),marquee:yp(V(U.lightCore,U.lightHalo,.4),1.7)}:{sheer:[`vec3(0.42, 0.52, 0.9)`,`vec3(0.62, 0.5, 0.95)`],floor:`#1c0c0e`,swag:`#6a0c14`,pole:`#31170f`,rope:`#3a3026`,burlap:`#4a3a28`,gold:`#c79a52`,iron:`#17110f`,bannerTint:`#8d857a`,bannerA:`#3a0508`,bannerB:`#120a10`,strand:new A().setRGB(1.4,.85,.36),marquee:new A().setRGB(1.7,1.05,.45)},Sp={color:{value:new A(U.fill)},k:{value:0},dir:{value:new I(0,1,0)}},Cp=new I(18,60,-40).normalize();function wp(e,t=2.6,n=1){return J&&(e.onBeforeCompile=e=>{e.uniforms.uRim=Sp.color,e.uniforms.uRimK=Sp.k,e.uniforms.uRimDir=Sp.dir,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uRim;
uniform float uRimK;
uniform vec3 uRimDir;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        float rimF = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), ${t.toFixed(2)});
        totalEmissiveRadiance += uRim * uRimK * ${n.toFixed(2)} * rimF * (0.3 + 0.7 * saturate(dot(normal, uRimDir) * 0.5 + 0.5));`)},e.customProgramCacheKey=()=>`rim${t}${n}`),e}var Tp=26,Ep=32,em=2.1,tm=J?[60,48]:[46,33],nm=[`THIS WAY`,`NO REFUNDS`],rm=[[-29,31],[29,31],[-29,-27],[29,-27]],im=58;function am(){let e=[],t=(t,n)=>e.push(new pe(new l(t),t.length*2,n,4,!1));rm.forEach(([e,n],r)=>{let i=new I(e,im,n),a=Math.atan2(e,n);for(let e=-2;e<=2;e++){let n=a+e*.32;t(um(i,new I(Math.sin(n)*79,Tp,Math.cos(n)*79),2.5+r*.4,16),.06)}for(let e of[-.5,.5]){let n=a+Math.PI+e;t(um(i,new I(Math.sin(n)*15.5,27.8,Math.cos(n)*15.5),3.4,16),.05)}});for(let[e,,n,r]of om)t([new I(e,44,n),new I(e,44-r,n)],.035);let n=O(e);return e.forEach(e=>e.dispose()),n}var om=[[-22,0,14,21],[-19,0,17,24],[24,0,-9,19],[20,0,22,26],[-25,0,-16,22]];function sm(){let e=om.flatMap(([e,,t,n])=>[0,1].map(r=>{let i=new se(.42,10,8);return i.scale(.85,1.25,.75),i.translate(e+r*.25,44-n-.5-r*.7,t),i})),t=O(e);return e.forEach(e=>e.dispose()),t}function cm(){let e=[];for(let t=0;t<=24;t++){let n=t/24,r=80*(1-n)+2.5*n;e.push(new B(r,Tp+40*n**1.7))}let t=new it(e,192),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=Math.atan2(n.getX(e),n.getZ(e)),r=n.getY(e),i=(r-Tp)/40;n.setY(e,r-Math.abs(Math.sin(t*8))*3.4*Math.sin(Math.PI*Math.min(1,i*1.02)))}return t.computeVertexNormals(),t}function lm(e,t,n,r){let i=new N(1,1,r*14,18),a=i.attributes.position,o=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){let s=a.getX(i)+.5,c=a.getY(i)+.5,l=Math.PI+(s-.5)*t,u=Math.sin(s*31)*.5+Math.sin(s*87+c*2)*.3,d=s*r*Math.PI*2+u*1.4+(1-c)*Math.sin(s*19)*1.6,f=Math.sin(d),p=e+Math.sign(f)*Math.abs(f)**.7*((.45+.75*(1-c))*(.8+.4*Math.sin(s*13+1)))+.22*Math.sin(d*2.3+1);a.setXYZ(i,Math.sin(l)*p,c*n,Math.cos(l)*p);let m=g.clamp(.42+.62*(f*.5+.5),0,1);o[i*3]=o[i*3+1]=o[i*3+2]=m}return i.setAttribute(`color`,new b(o,3)),i.computeVertexNormals(),i}function um(e,t,n,r){return Array.from({length:r+1},(i,a)=>{let o=a/r,s=e.clone().lerp(t,o);return s.y-=n*4*o*(1-o),s})}var dm=Array.from({length:16},(e,t)=>{let n=(t+.5)/16*Math.PI*2;return[new I(Math.sin(n)*15.5,25,Math.cos(n)*15.5),new I(Math.sin(n)*72,27,Math.cos(n)*72),6]}),fm=[`/assets/stage/velvet-diffuse.webp`,`/assets/stage/velvet-nor_gl.webp`,`/assets/stage/velvet-rough.webp`];function pm({bannerLeft:e,bannerRight:t,rich:n=!0,banners:r=!0}){let a=p(pn,fm),s=Z(()=>{let r=is(Ep),i=rs(Ep),s=new R({map:r,side:1,color:`#000000`,fog:!1}),u=new R({map:i,side:1,color:`#000000`,fog:!1}),d=on(80)+gs,f=new x(80,80,d,128,1,!0,J?hs:0,Math.PI*2-(J?2*hs:0));f.translate(0,d/2-Tp/2,0);let p=new x(80,80,Tp-d,128,1,!0);p.translate(0,(Tp+d)/2-Tp/2,0);let m=O([f,p]),h=cm(),g=[new B(0,0),new B(16.4,0)];for(let e=16.4;e<81;e+=2)g.push(new B(e,on(e+2))),g.push(new B(e+2,on(e+2)));let _=new it(g,96),v=new c({color:xp.floor,side:2}),y=lm(34,Math.PI*.3,17,12);a[0].colorSpace=L;for(let e of a)e.wrapS=e.wrapT=o,e.repeat.set(30,8),e.anisotropy=en(8);let b=wr(n?new be({map:a[0],normalMap:a[1],roughnessMap:a[2],color:Y.drape[0],roughness:1,sheen:1,sheenColor:new A(Y.drape[1]),sheenRoughness:.5,vertexColors:!0,side:2}):new c({map:a[0],color:new A(Y.drape[0]).lerp(new A(Y.drape[1]),.15),vertexColors:!0,side:2}),.35,.6),S=new he(3.2,.55,10,36,Math.PI),w=new C({color:xp.swag,roughness:.8}),T=new x(.75,1.05,60,20),E=wp(new C({color:xp.pole,roughness:.6}),2.2,1.2),D=new x(1.14,1.14,.5,20),k=am(),j=wp(new C({color:xp.rope,roughness:.92}),1.4,1.1),M=sm(),ee=wp(new C({color:xp.burlap,roughness:1}),2.4,.8),P=new he(.5,.12,8,20),te=new N(2.6,.65),ne=nm.map(e=>{let t=ss(e);return new C({map:t,emissiveMap:t,emissive:`#ffffff`,emissiveIntensity:.12,roughness:.8,side:2})}),re=new C({color:xp.gold,roughness:.34,metalness:1}),ie=new he(15.5,.22,8,96),ae=new x(.07,.07,3.2,6),F=wp(new C({color:xp.iron,roughness:.5,metalness:.8}),1.8,1),oe=new x(.3,.42,1,12),ce=new he(11.5,.16,12,160),le=new he(13.6,.2,12,160),ue=new R({color:new A(.62,.38,.17),toneMapped:!1}),de=new x(.02,.02,1,5),fe=O(dm.map(([e,t,n])=>new pe(new l(um(e,t,n,18)),28,.03,4,!1))),me=new se(.1,8,6),ge=new R({color:`#ffffff`,toneMapped:!1}),_e=new N(9,16),ve=new R({map:e,color:e?xp.bannerTint:xp.bannerA,side:2}),ye=new R({map:t,color:t?xp.bannerTint:xp.bannerB,side:2}),xe=new N(12,38,24,16),Se=new z({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0},uGain:{value:0}},vertexShader:`
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        p.z += sin(uv.y * 6.0 + uTime * 0.5 + uv.x * 9.0) * 0.7 * (1.0 - uv.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform float uGain;
      varying vec2 vUv;
      void main() {
        float f = 0.5 + 0.5 * sin(vUv.x * 64.0 + sin(vUv.y * 5.0) * 2.4);
        f = pow(f, 3.0) + 0.3 * pow(0.5 + 0.5 * sin(vUv.x * 23.0 - vUv.y * 4.0), 2.0);
        float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x) * smoothstep(0.0, 0.08, vUv.y);
        vec3 c = mix(${xp.sheer[0]}, ${xp.sheer[1]}, vUv.y);
        gl_FragColor = vec4(c * f * edge * uGain, f * edge * uGain);
      }
    `}),Ce=Math.hypot(64,on(80)),we=new N(em*2,Ce),Te=new C({color:Y.carpet,roughness:.9}),Ee=J?new C({color:V(U.surface,U.metal,.12),roughness:.8}):re,et=new N(.14,Ce),tt=new se(.05,8,6),nt=new l(Array.from({length:33},(e,t)=>{let n=t/32*Math.PI;return new I(Math.cos(n)*3.9,Math.sin(n)*6.3,0)}));return{wallMap:r,roofMap:i,roofMat:u,rigging:k,ropeMat:j,sandbag:M,burlap:ee,pulley:P,signGeo:te,signs:ne,shell:s,wall:m,roof:h,floor:_,floorMat:v,drapes:y,drapeMat:b,swag:S,swagMat:w,pole:T,poleMat:E,band:D,gold:re,truss:ie,strut:ae,iron:F,can:oe,halo:ce,haloOuter:le,haloMat:ue,wire:de,wires:fe,bulbGeo:me,bulbMat:ge,bannerGeo:_e,bannerA:ve,bannerB:ye,sheerGeo:xe,sheer:Se,carpet:we,carpetMat:Te,edge:et,lampBulb:tt,archTube:new pe(nt,64,.09,8,!1),ropeBar:new x(.05,.05,2.4,8),rope:new x(.03,.03,26,5),archCurve:nt,archMat:Ee}}),u=X.useMemo(()=>Array.from({length:20},(e,t)=>{let n=t/20*Math.PI*2;return{p:[Math.sin(n)*15.5,24.4,Math.cos(n)*15.5],r:[.24*Math.cos(n),0,-.24*Math.sin(n)]}}),[]),d=X.useMemo(()=>Array.from({length:48},(e,t)=>{let n=t/48*Math.PI*2;return{p:[Math.sin(n)*15.5,26.4,Math.cos(n)*15.5],r:[0,0,t%2?.35:-.35]}}),[]),f=X.useMemo(()=>{let e=dm.flatMap(([e,t,n])=>um(e,t,n,44).slice(1,-1)),t=[];for(let e of tm){let n=on(e);for(let r=1;r<26;r++){let i=s.archCurve.getPoint(r/26);t.push({p:new I(i.x,n+i.y+.28,e+.2),z:e})}}return{strand:e,lit:t}},[s]),m=X.useMemo(()=>{let e=[];for(let t=17;t<74;t+=2)for(let n of[-1,1])e.push({p:new I(n*2.25,on(t)+.14,t),z:t});return e},[]),_=X.useMemo(()=>[...f.lit,...m],[f,m]),v=X.useRef(null),y=X.useRef(null),b=X.useRef(null),S=X.useRef(null),w=X.useRef(null),T=X.useRef(-1);X.useLayoutEffect(()=>{let e=new D,t=(t,n)=>{t&&(n.forEach((n,r)=>{e.position.copy(n),e.updateMatrix(),t.setMatrixAt(r,e.matrix),t.setColorAt(r,new A(0,0,0))}),t.instanceMatrix.needsUpdate=!0,t.computeBoundingSphere())};t(v.current,f.strand),t(y.current,_.map(e=>e.p))},[f,_]);let E=X.useMemo(()=>new A,[]);h(({clock:e,camera:t})=>{let n=e.elapsedTime,r=K.beat,a=i.lights*(.3+.7*i.flicker)*(1-r.outro*.85)*(1-(J?.85:.55)*K.cut);if(Sp.k.value=.55*(.55+.45*i.lights)*(1-.75*K.cut)*(1-.5*r.outro),Sp.dir.value.copy(Cp).transformDirection(t.matrixWorldInverse),s.sheer.uniforms.uTime.value=n,s.sheer.uniforms.uGain.value=.13*a,s.shell.color.setScalar((J?.62:.4)*a),s.roofMat.color.setScalar(.3+.45*a),s.haloMat.color.setRGB(.62*a,.38*a,.17*a),b.current&&(b.current.rotation.y=K.angle*.35),S.current&&(S.current.rotation.z=Math.sin(n*.7)*.1),w.current&&(w.current.rotation.z=Math.sin(n*.62+1.4)*.12),n-T.current<.05)return;T.current=n;let o=v.current;if(o?.instanceColor){for(let e=0;e<f.strand.length;e++){let t=a*(.75+.25*Math.sin(n*1.1+e*2.4));e%17==3||e%29==11?t=0:e%41==7&&(t*=Math.sin(n*31+e)*Math.sin(n*4.3)>.3?1:.04),o.setColorAt(e,E.copy(xp.strand).multiplyScalar(t))}o.instanceColor.needsUpdate=!0}let c=y.current;if(c?.instanceColor){let e=76-(r.aisle*1.25+.22)*58;for(let t=0;t<_.length;t++){let r=g.smoothstep(_[t].z-e,-3,3),i=.62+.38*Math.sin(n*3+t*.7),o=a*(.3+.7*r)*i;t%13==5?o=0:t===18&&(o*=Math.sin(n*29)*Math.sin(n*3.1)>.25?1:.05),c.setColorAt(t,E.copy(xp.marquee).multiplyScalar(o))}c.instanceColor.needsUpdate=!0}});let k=Math.atan(.2),j=on(80)/2+.08;return Q.jsxs(`group`,{name:`tent-interior`,children:[Q.jsx(`mesh`,{geometry:s.wall,material:s.shell,position:[0,Tp/2,0]}),Q.jsx(`mesh`,{geometry:s.roof,material:s.roofMat}),Q.jsx(`mesh`,{geometry:s.rigging,material:s.ropeMat}),Q.jsx(`mesh`,{geometry:s.sandbag,material:s.burlap}),rm.map(([e,t])=>Q.jsx(`mesh`,{geometry:s.pulley,material:s.iron,position:[e,46,t],rotation:[0,Math.atan2(e,t),0]},`p${e}${t}`)),Q.jsx(`mesh`,{geometry:s.floor,material:s.floorMat,receiveShadow:!0}),Q.jsxs(`group`,{position:[0,j,48],rotation:[-Math.PI/2-k,0,0],children:[Q.jsx(`mesh`,{geometry:s.carpet,material:s.carpetMat,receiveShadow:!0}),[-1,1].map(e=>Q.jsx(`mesh`,{geometry:s.edge,material:s.gold,position:[e*em,0,.01]},e))]}),tm.map((e,t)=>Q.jsxs(`group`,{position:[0,on(e)+.1,e],children:[Q.jsx(`mesh`,{geometry:s.archTube,material:s.archMat}),Q.jsx(`group`,{position:[t?3.05:-3.05,2.7,.12],rotation:[0,t?-.25:.25,t?-.09:.07],scale:.8,children:Q.jsx(`mesh`,{geometry:s.signGeo,material:s.signs[t]})})]},e)),Q.jsx(`mesh`,{geometry:s.drapes,material:s.drapeMat}),Q.jsx(`mesh`,{geometry:s.swag,material:s.swagMat,position:[0,17.2,-33],rotation:[0,0,Math.PI]}),r&&[-1,1].flatMap(e=>[0,1].map(t=>Q.jsx(`mesh`,{geometry:s.sheerGeo,material:s.sheer,position:[e*(22+t*5),19,-5-t*7],rotation:[0,e*(-.75+t*.2),0],renderOrder:3},`${e}${t}`))),rm.map(([e,t])=>Q.jsxs(`group`,{position:[e,0,t],children:[Q.jsx(`mesh`,{geometry:s.pole,material:s.poleMat,position:[0,30,0]}),[10,20,30,40,50].map(e=>Q.jsx(`mesh`,{geometry:s.band,material:s.iron,position:[0,e,0]},e))]},`${e}${t}`)),Q.jsx(`mesh`,{geometry:s.truss,material:s.iron,position:[0,25,0],rotation:[Math.PI/2,0,0]}),Q.jsx(`mesh`,{geometry:s.truss,material:s.iron,position:[0,27.8,0],rotation:[Math.PI/2,0,0]}),Q.jsx(io,{geometry:s.strut,material:s.iron,items:d}),Q.jsx(io,{geometry:s.can,material:s.iron,items:u}),Q.jsxs(`group`,{ref:b,visible:!J,children:[Q.jsx(`mesh`,{geometry:s.halo,material:s.haloMat,position:[0,18.5,0],rotation:[Math.PI/2,0,0]}),Q.jsx(`mesh`,{geometry:s.haloOuter,material:s.haloMat,position:[0,21,0],rotation:[Math.PI/2,0,0]}),[0,1,2,3,4,5].map(e=>{let t=e/6*Math.PI*2;return Q.jsx(`mesh`,{geometry:s.wire,material:s.iron,position:[Math.sin(t)*11.5,22,Math.cos(t)*11.5],scale:[1,7,1]},e)})]}),Q.jsx(`mesh`,{geometry:s.wires,material:s.iron}),Q.jsx(`instancedMesh`,{ref:v,args:[s.bulbGeo,s.bulbMat,f.strand.length],frustumCulled:!1}),Q.jsx(`instancedMesh`,{ref:y,args:[s.lampBulb,s.bulbMat,_.length],frustumCulled:!1}),[0,1,2,3,4,5,6,7].map(e=>{let t=(e/8-.5+.0625)*3.4+0;return!r||Math.abs(t)<.3?null:Q.jsx(`mesh`,{geometry:s.bannerGeo,material:e%2?s.bannerA:s.bannerB,position:[Math.sin(t)*58,33,Math.cos(t)*58],rotation:[0,t+Math.PI,0]},e)}),[[-13,2],[14,-4]].map(([e,t],n)=>Q.jsxs(`group`,{ref:n?w:S,position:[e,44,t],children:[[-1,1].map(e=>Q.jsx(`mesh`,{geometry:s.rope,material:s.iron,position:[e*1.1,-13,0]},e)),Q.jsx(`mesh`,{geometry:s.ropeBar,material:s.gold,position:[0,-26,0],rotation:[0,0,Math.PI/2]})]},n))]})}var{lerp:mm,damp:hm,smoothstep:gm,degToRad:_m}=g,vm=J?[-.6,G-1,147]:[.5,on(54)-1,54-yu.z];J?G-1:on(54)-1;function ym(){let e=X.useRef(-1);return h((t,n)=>{let r=i.show;e.current=e.current<0||Tt()?r:hm(e.current,r,9,Math.min(n,.05)),Math.abs(e.current-r)<1e-5&&(e.current=r),ln(e.current,K.beat)},-3),null}var bm=1.95,xm={flap:0},Sm=9e3,Cm=40,wm=new I(3,G+2.4,136),Tm=new I(-.5,G+11,80),Em=new I(1,G+3.4,124),eh=new I(-.6,G+11.5,80),th={yaw:-.305,r:25,h:6.2,aimY:1.9,fov:36},nh={r:21.5,h:7.6,aimY:1.6,fov:68};function rh(){let e=w(e=>e.camera),t=w(e=>e.size),n=X.useMemo(()=>({pos:new I,aim:new I,a:new I,b:new I,mark:rn(),focusPos:new I(yu.x+vm[0]*1-1.2,yu.y+vm[1]+3,yu.z+vm[2]+7.4),focusAim:new I(yu.x+vm[0],yu.y+vm[1]+2.4,yu.z+vm[2])}),[]),a=X.useRef(0),o=X.useRef(0);return h(({clock:s},c)=>{let l=Math.min(c,.05),u=K.beat,d=t.width/t.height,f=d<1,p=Math.max(1,1.45/d),m=s.elapsedTime,h=dn(u.aisle*.5+q(u.aisle)*.5),g=dn(i.camIntro),_=1;if(J){let e=mm(168,Cm,1-(1-dn(u.aisle))**1.7);_=1-gm(e,68,84);let t=Math.exp(-(((e-80)/3)**2))*.5,r=gm(e,Cm,76),i=(1-r)*3.2;n.pos.set(Math.sin(h*4.2)*.4*(1-h)+(1-r)*2.4,Math.min(on(e),G)+2.2-t+i+Math.sin(h*22)*.04,e+(1-g)*3),n.a.set(0,G+5.2+(1-g)*3,66),n.aim.set(0,cn+2.4,0).lerp(n.a,1-_)}else{let e=mm(66,30,q(h));n.pos.set(Math.sin(h*5.2)*.34*(1-h),on(e)+2.3+Math.sin(h*14)*.05,e+(1-g)*2.6),n.aim.set(0,mm(mm(7.4,12.4,1-g),3.6,h),0)}let v=(J?th.yaw:0)+Math.sin((u.turn+.6)*Math.PI*.5)*.3+(u.turn+.6)*.04;if(J){let e=f?1:Math.min(p,1.3),t=f?nh:th;n.a.set(Math.sin(v)*t.r*e,cn+t.h*e+Math.cos(u.turn*Math.PI)*.5,Math.cos(v)*t.r*e),n.b.set(0,cn+t.aimY,0)}else{let e=21.5*Math.min(p,1.5);n.a.set(Math.sin(v)*e*1.36,6.2+Math.cos(u.turn*Math.PI)*.8,Math.cos(v)*e*1.36),n.b.set(0,cn+.2,0)}let y=q(u.arrive);if(n.pos.lerp(n.a,y),n.aim.lerp(n.b,y),u.close>0){let e=n.mark;if(f&&J)n.a.set(e.x+.2,e.y+2.7,e.z+12.8),n.b.set(e.x+.2,e.y+.75,e.z-1);else if(f)n.a.set(e.x+.5,e.y+2.6,e.z+8.2),n.b.set(e.x+.5,e.y+.4,e.z-1);else if(J){let t=bm*Math.min(1,d/1.78);n.a.set(e.x-.95+t,e.y+2.1,e.z+11.6),n.b.set(e.x+1.3+t,e.y+2.15,e.z-.4)}else n.a.set(e.x-.95,e.y+1.25,e.z+7.3),n.b.set(e.x+1.42,e.y+1.62,e.z-.4);let t=u.act>0?.42:(u.windup*.25+u.throw*.5+u.hold*.25)*.42;n.a.z-=t,J&&!Tt()&&(n.a.x+=Math.sin(m*.22)*.6*u.close,n.a.y+=Math.sin(m*.17+1)*.15*u.close);let r=Math.sin(u.close*Math.PI)*1.4;n.pos.lerp(n.a,u.close),n.pos.x-=r*.6,n.pos.y+=r*.25,n.aim.lerp(n.b,u.close)}if(u.outro>0&&J){let e=u.outro,t=n.a.set(0,on(62)+2.3,62),r=n.b.copy(f?Em:wm),i=new I;e<.5?i.lerpVectors(n.pos,t,q(e*2)):i.lerpVectors(t,r,q(e*2-1)),n.pos.copy(i),n.aim.lerp(n.a.set(0,G+3.2,24),q(Math.min(1,e*1.6))),n.aim.lerp(f?eh:Tm,q((e-.55)/.4))}else if(u.outro>0){let e=q(u.outro),t=.6+e*1.3;n.a.set(Math.sin(t)*9,44,Math.cos(t)*9),n.b.set(0,cn,0),n.pos.lerp(n.a,e),n.aim.lerp(n.b,e)}i.interactive&&performance.now()-r.t>Sm&&(i.lookTarget=hm(i.lookTarget,0,.5,l),i.pitchTarget=hm(i.pitchTarget,0,.5,l));let b=+!!i.interactive;a.current=hm(a.current,b*ih(i.lookTarget+i.cursorX*.08),3.6,l),o.current=hm(o.current,b*ih(i.pitchTarget+i.cursorY*.08),3.6,l),i.look=a.current,i.pitch=o.current;let x=mm(1,.32,u.close)*(1-u.outro),S=n.pos.distanceTo(n.aim);J&&!Tt()?(n.pos.x+=(Ei(m*.21)-.5)*.09+Math.sin(m*.31)*.02,n.pos.y+=(Ei(m*.17+7)-.5)*.06):(n.pos.x+=Math.sin(m*.31)*.03,n.pos.y+=Math.sin(m*.43)*.025),n.a.subVectors(n.aim,n.pos).applyAxisAngle(D.DEFAULT_UP,-a.current*_m(15)*x),n.aim.copy(n.pos).add(n.a),n.aim.y+=o.current*Math.tan(_m(8))*S*-x,n.pos.x+=a.current*1.1*x,n.pos.y-=o.current*.5*x,i.focus>0&&(n.pos.lerp(n.focusPos,i.focus),n.aim.lerp(n.focusAim,i.focus));let C=J?mm(50,38,_):38,w=J?f?nh.fov:th.fov*Math.min(p,1.35):36*Math.min(p,1.35),T=mm(mm(C*Math.min(p,1.35),w,y),f?40:30,u.close);Math.abs(e.fov-T)>.01&&(e.fov=T,e.updateProjectionMatrix()),e.position.copy(n.pos),e.lookAt(n.aim),xm.flap=J?Math.exp(-(((n.pos.z-80+2)/10)**2)):0,J&&(e.layers.set(0),n.pos.z<114&&e.layers.enable(1),n.pos.z>68&&e.layers.enable(2)),J&&!Tt()&&e.rotateZ((Ei(m*.11+3)-.5)*.012),e.updateMatrixWorld()},-2),null}var ih=e=>Math.max(-1,Math.min(1,e)),ah=`
  varying vec3 vNormalW;
  varying vec3 vPosW;
  varying float vAlong;
  void main() {
    vAlong = uv.y;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vPosW = w.xyz;
    vNormalW = normalize(transpose(inverse(mat3(modelMatrix))) * normal); // the cones are scaled along their length: normals need the inverse transpose
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,oh=`
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uTime;
  varying vec3 vNormalW;
  varying vec3 vPosW;
  varying float vAlong;
  ${Er}
  void main() {
    vec3 v = normalize(cameraPosition - vPosW);
    float facing = abs(dot(normalize(vNormalW), v));
    float a = pow(facing, 2.6) * mix(0.1, 1.0, pow(vAlong, 1.2)) * uIntensity * dust(vPosW, uTime);
    // restyled, the light adds straight on (alpha 1): through SRC_ALPHA the old look squared it away
    gl_FragColor = ${J?`vec4(uColor * a, 1.0)`:`vec4(uColor * a, a)`};
  }
`,sh=[0,1.26,2.51,3.77,5.03].map((e,t)=>({a:e,color:Y.beams[t]})).slice(0,J?3:5),ch=15.5,lh=24.4;function uh(){let e=Z(()=>{let e=new x(.3,2.6,1,48,1,!0);return e.translate(0,-.5,0),{geo:e,mats:sh.map(({color:e})=>new z({vertexShader:ah,fragmentShader:oh,uniforms:{uColor:{value:new A(e)},uIntensity:{value:0},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:2,side:2}))}}),t=X.useRef([]),n=X.useMemo(()=>({from:new I,to:new I,roam:new I,dir:new I,down:new I(0,-1,0)}),[]);return h(({clock:r})=>{let a=r.elapsedTime,o=K.beat,s=gm(o.aisle,.15,.9);sh.forEach(({a:r},c)=>{let l=t.current[c];if(!l)return;n.from.set(Math.sin(r)*ch,lh,Math.cos(r)*ch),n.roam.set(Math.sin(r+a*.17+c)*30,2+on(30),Math.cos(r*1.3+a*.13)*30+8);let u=r+K.angle*.5;n.to.set(Math.sin(u)*6.4,cn,Math.cos(u)*6.4).lerp(n.roam,1-s),o.close>0&&c<2&&n.to.lerp(rn(n.dir),o.close),n.dir.subVectors(n.to,n.from);let d=n.dir.length();l.position.copy(n.from),l.quaternion.setFromUnitVectors(n.down,n.dir.normalize()),l.scale.set(1,d,1),e.mats[c].uniforms.uTime.value=a,e.mats[c].uniforms.uIntensity.value=(1-.9*K.cut)*(J?.06-.03*o.close:.075)*i.lights*(.4+.6*i.flicker)*(1-o.outro*.7)*(o.close>0&&c>=2?1-.55*o.close:1)})}),Q.jsx(Q.Fragment,{children:sh.map((n,r)=>Q.jsx(`mesh`,{ref:e=>void(t.current[r]=e),geometry:e.geo,material:e.mats[r],renderOrder:5,frustumCulled:!1},r))})}function dh(){let e=Z(()=>({geo:new N(4,4),mat:new R({color:`#000000`,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,fog:!1})})),t=X.useRef(null);return h(({camera:n})=>{let r=t.current;if(!r)return;let i=Math.min(1,xm.flap*1.25);r.visible=i>.01,r.visible&&(e.mat.opacity=i,r.position.copy(n.position),r.quaternion.copy(n.quaternion),r.translateZ(-.4))},-1),Q.jsx(`mesh`,{ref:t,geometry:e.geo,material:e.mat,renderOrder:999,frustumCulled:!1,visible:!1})}function fh(){let e=X.useRef({next:-1,start:-10}),t=X.useMemo(()=>Tt(),[]);return n=>{let r=e.current;if(!i.interactive||t||K.beat.throw>0||K.beat.hold>0)return 1;r.next<0&&(r.next=n+9+Math.random()*6),n>r.next&&(r.start=n,r.next=n+14+Math.random()*12,a(`blackout`));let o=n-r.start;return o<.25?.3:o<.5?.8:o<.72?.35:1}}var ph=Y.keyTint,mh=Y.rim;function hh({shadows:e}){let t=X.useRef(null),n=X.useRef(null),r=X.useRef(null),a=X.useRef(null),o=X.useRef(null),s=X.useRef(null),c=X.useRef(null),l=X.useRef(null),u=X.useRef(null),d=X.useRef(null),f=Z(()=>{let e=new x(.12,1,1,40,1,!0);return e.translate(0,-.5,0),{geo:e,mat:new z({vertexShader:ah,fragmentShader:oh,uniforms:{uColor:{value:new A(U.lightCore)},uIntensity:{value:0},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:2,side:2}),down:new I(0,-1,0),dir:new I,from:new I}}),p=X.useRef(1),m=fh(),_=X.useMemo(()=>({key:new D,seam:new D,w0:new D,w1:new D,mark:rn(),rim:new A,tint:new A,want:new A}),[]);return X.useEffect(()=>{_.key.position.set(0,cn,0),_.seam.position.set(0,12.4,59),_.w0.position.set(-5,cn,2),_.w1.position.set(5,cn,2),t.current&&(t.current.target=_.key),s.current&&(s.current.target=_.seam),n.current&&(n.current.target=_.w0),r.current&&(r.current.target=_.w1)},[_]),h(({clock:e},h)=>{let v=e.elapsedTime,y=K.beat,b=m(v);p.current=b<p.current?b:hm(p.current,b,12,h),i.flicker=p.current;let x=p.current,S=1-y.outro*.8,C=Math.abs(y.turn-Math.round(y.turn)),w=J&&y.act>=1&&y.outro===0?.3*gm(C,.05,.35):0;K.cut=hm(K.cut,w,w>K.cut?12:5,h);let T=i.lights*x*S*(1-.86*K.cut),E=gm(y.aisle,0,1);if(t.current){t.current.intensity=(1500+2400*y.close)*T,_.key.position.lerpVectors(_.key.position.set(0,cn+1,0),_.mark,y.close),_.key.position.y+=y.close*1.2,t.current.angle=J?mm(.22,.12,y.close):mm(.46,.17,y.close),t.current.penumbra=J?.16:.65;let e=d.current;if(e&&J){t.current.getWorldPosition(f.from),f.dir.subVectors(_.key.position,f.from);let n=f.dir.length(),r=Math.tan(t.current.angle)*n*.92;e.position.copy(f.from),e.quaternion.setFromUnitVectors(f.down,f.dir.normalize()),e.scale.set(r,n,r),f.mat.uniforms.uTime.value=v,f.mat.uniforms.uIntensity.value=.035*T*(1-.5*y.close)}_.want.set(ph[y.act]),_.tint.lerp(_.want,.08),t.current.color.copy(_.tint)}n.current&&(_.rim.set(mh[y.act]),n.current.color.lerp(_.rim,.06),n.current.intensity=(1100+1800*y.close)*T*(.5+.5*E)*mm(1,Y.washClose,y.close),_.w0.position.lerpVectors(_.w0.position.set(-5,cn,2),_.mark,y.close)),r.current&&(r.current.intensity=(900-300*y.close)*T*(.5+.5*E)*mm(1,Y.washClose,y.close)),a.current&&(a.current.intensity=14*T*Y.under[1]),o.current&&(o.current.intensity=.28*T*Y.house[1]),J&&(c.current?.color.copy(K.world.ambient),a.current?.color.copy(K.world.under)),a.current&&J&&(a.current.intensity*=1+3*K.world.weight),u.current&&(u.current.intensity=Y.ringFill[1]*(.4+.6*i.lights)*S);let D=J?g.smoothstep(y.aisle,.3,.55)*(1-.35*y.close):0;c.current&&(c.current.intensity=(.05+.2*i.lights)*(.5+.5*x)*S*Y.hemi[2]*(1+4*D)),o.current&&(o.current.intensity*=1+2.5*D),l.current&&(l.current.intensity=Y.moon[1]*(.35+.65*i.lights)*S),s.current&&(s.current.intensity=220*i.seamSpot)}),Q.jsxs(Q.Fragment,{children:[Q.jsx(`primitive`,{object:_.key}),Q.jsx(`primitive`,{object:_.seam}),Q.jsx(`primitive`,{object:_.w0}),Q.jsx(`primitive`,{object:_.w1}),Q.jsx(`hemisphereLight`,{ref:c,args:[Y.hemi[0],Y.hemi[1],.3]}),Y.moon[1]>0&&Q.jsx(`directionalLight`,{ref:l,position:[18,60,-40],color:Y.moon[0]}),Y.ringFill[1]>0&&Q.jsx(`spotLight`,{ref:u,position:[6,34,-18],angle:.5,penumbra:.9,decay:2,color:Y.ringFill[0]}),Y.house[1]>.2&&Q.jsx(`pointLight`,{ref:o,position:[0,36,30],color:Y.house[0],decay:0}),Q.jsx(`spotLight`,{ref:t,position:[-4,24,18],angle:.46,penumbra:.65,decay:2,castShadow:e,"shadow-mapSize":[2048,2048],"shadow-bias":-4e-4,"shadow-normalBias":.05,"shadow-camera-near":8,"shadow-camera-far":46}),Q.jsx(`spotLight`,{ref:n,position:[-14,19,-12],angle:.42,penumbra:.8,decay:2,color:J?Y.rim[0]:`#ff7a30`}),Q.jsx(`spotLight`,{ref:r,position:[16,21,2],angle:.5,penumbra:.8,decay:2,color:Y.washR}),Q.jsx(`pointLight`,{ref:a,position:[0,cn+3.6,0],color:Y.under[0],distance:22,decay:2}),Q.jsx(`spotLight`,{ref:s,layers:wn,position:[0,20,65],angle:.3,penumbra:.5,decay:2,color:J?U.lightCore:`#f2e8d8`}),Q.jsx(uh,{}),J&&Q.jsx(`mesh`,{ref:d,geometry:f.geo,material:f.mat,renderOrder:5,frustumCulled:!1}),J&&Q.jsx(dh,{})]})}var gh=`
  attribute float aSeed;
  uniform float uTime;
  uniform float uScale;
  void main() {
    vec3 p = position;
    p.y += mod(uTime * (0.08 + aSeed * 0.2) + aSeed * 30.0, 30.0) - 15.0;
    p.x += sin(uTime * 0.2 + aSeed * 31.0) * 1.1;
    p.z += cos(uTime * 0.17 + aSeed * 17.0) * 1.1;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (0.04 + aSeed * 0.07) * uScale / max(-mv.z, 0.5);
  }
`,_h=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform vec3 uTint;
  void main() {
    float a = texture2D(uMap, gl_PointCoord).a * uOpacity;
    gl_FragColor = vec4(uTint * a, a);
  }
`;function vh({count:e}){let t=w(e=>e.viewport.dpr),n=w(e=>e.size.height),r=Z(()=>{let t=new S,n=new Float32Array(e*3),r=new Float32Array(e);for(let t=0;t<e;t++){let e=t%3==0,i=Math.random()*Math.PI*2,a=Math.sqrt(Math.random())*26;n[t*3]=e?(Math.random()-.5)*16:Math.sin(i)*a,n[t*3+1]=12+Math.random()*10,n[t*3+2]=e?18+Math.random()*46:Math.cos(i)*a,r[t]=Math.random()}t.setAttribute(`position`,new b(n,3)),t.setAttribute(`aSeed`,new b(r,1));let i=Si();return{geo:t,mat:new z({vertexShader:gh,fragmentShader:_h,transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:{value:0},uScale:{value:1},uMap:{value:i},uOpacity:{value:0},uTint:{value:new I(...Y.motes)}}}),map:i}});return h(({clock:e})=>{r.mat.uniforms.uTime.value=e.elapsedTime,r.mat.uniforms.uScale.value=t*n,r.mat.uniforms.uOpacity.value=i.dust*.5}),Q.jsx(`points`,{geometry:r.geo,material:r.mat,frustumCulled:!1,renderOrder:6})}var yh=`/models/plaza-inlays.glb`;F.preload(yh),nn(()=>F.clear(yh));var bh=`
  varying vec3 vW;
  varying vec3 vN;
  varying vec2 vUv;
  #include <fog_pars_vertex>
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vec4 mvPosition = viewMatrix * w;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,xh=`
  uniform sampler2D uA;
  uniform sampler2D uO;
  uniform vec3 uAmb;
  uniform vec3 uDirC[2];
  uniform vec3 uDirD[2];
  uniform vec3 uPtP[2];
  uniform vec3 uPtC[2];
  uniform float uPtR[2];
  uniform float uGain;
  varying vec3 vW;
  varying vec3 vN;
  varying vec2 vUv;
  #include <common>
  #include <fog_pars_fragment>
  vec3 spec(vec3 N, vec3 L, vec3 V, float a) {
    vec3 H = normalize(L + V);
    float nh = max(dot(N, H), 0.0);
    float a2 = a * a;
    float d = nh * nh * (a2 - 1.0) + 1.0;
    return vec3(a2 / (PI * d * d)) * max(dot(N, L), 0.0) * 0.25;
  }
  #define FEST_SPEC(N, L, V, r) spec(N, L, V, r)
  ${Cc}
  void main() {
    vec3 alb = texture2D(uA, vUv).rgb;
    vec3 orm = texture2D(uO, vUv).rgb;
    float rough = clamp(orm.g, 0.3, 1.0);
    float a = rough * rough;
    vec3 V = normalize(cameraPosition - vW);
    vec3 N = normalize(vN);
    N = dot(N, V) < 0.0 ? -N : N;
    // patina in the grooves stays dull: a little diffuse where the metal map says it is not bare brass
    vec3 E = uAmb;
    vec3 S = vec3(0.0);
    for (int i = 0; i < 2; i++) {
      E += uDirC[i] * max(dot(N, uDirD[i]), 0.0);
      S += uDirC[i] * spec(N, uDirD[i], V, a);
    }
    for (int i = 0; i < 2; i++) {
      vec3 L = uPtP[i] - vW;
      float d = length(L);
      L /= d;
      vec3 c = uPtC[i] * (1.0 / max(d * d, 0.01)) * pow2(saturate(1.0 - pow4(d / uPtR[i])));
      E += c * max(dot(N, L), 0.0);
      S += c * spec(N, L, V, a);
    }
    festoon(vW, N, V, a, E, S);
    float metal = orm.b;
    vec3 col = E * alb * uGain * (1.0 - 0.4 * metal) * orm.r * RECIPROCAL_PI + S * alb * 7.0 * metal;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,Sh=[`/assets/ground/brass_albedo.webp`,`/assets/ground/brass_orm.webp`];function Ch([e,t]){let n=n=>{let r=n===`albedo`?e:t;return r.colorSpace=n===`albedo`?L:``,r.wrapS=r.wrapT=o,r.anisotropy=en(4),r.needsUpdate=!0,r},r=Tc.mat?.uniforms,i={uAmb:{value:new A(.17,.15,.25)},uDirC:{value:[new A(0,0,0),new A(0,0,0)]},uDirD:{value:[new I(0,1,0),new I(0,1,0)]},uPtP:{value:[new I,new I]},uPtC:{value:[new A(0,0,0),new A(0,0,0)]},uPtR:{value:[1,1]}},a=r?{uAmb:r.uAmb,uDirC:r.uDirC,uDirD:r.uDirD,uPtP:r.uPtP,uPtC:r.uPtC,uPtR:r.uPtR}:i;return new z({vertexShader:bh,fragmentShader:xh,uniforms:{...mt.clone(s.fog),...a,uA:{value:n(`albedo`)},uO:{value:n(`orm`)},uGain:{value:8},uFestC:Tc.mat?.uniforms.uFestC??{value:wc},uFestH:Tc.mat?.uniforms.uFestH??{value:G+5.8}},fog:!0,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})}function wh(){let{scene:e}=F(yh),t=p(pn,Sh),n=X.useMemo(()=>Ch(t),[t]);return X.useLayoutEffect(()=>{e.traverse(e=>{let t=e;t.isMesh&&(t.material=n,t.receiveShadow=!1,t.castShadow=!1),e.layers.set(mn.outside)})},[e,n]),X.useLayoutEffect(()=>()=>n.dispose(),[n]),Q.jsx(`primitive`,{object:e,position:[0,G,0]})}var Th=.7,Eh=Th*lo.w/lo.h,eg=.004,tg=.006,ng=.075,rg=2,ig=22,ag=22,og=3,sg=.4,cg=.22,lg=.55,ug=.42,dg=g.lerp,fg=(e,t=1)=>{let n=new A(e),r=Math.max(n.r,n.g,n.b,1e-4);return[n.r/r*t,n.g/r*t,n.b/r*t]},pg=([e,t,n])=>`vec3(${e.toFixed(3)}, ${t.toFixed(3)}, ${n.toFixed(3)})`,mg=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},hg=(e,t=1.3)=>{let n=dn(e)-1;return 1+(t+1)*n*n*n+t*n*n},gg=e=>1-(1-dn(e))**3,_g=e=>e<=0?0:hg(q(dn((e-.08)/.8)),.5),vg=e=>tg*(1-(2*e/Eh)**2),yg=84/lo.w*Eh,bg=20,xg=6,Sg=12;function Cg(){let[e,t,n]=[Eh/2,Th/2,yg],r=[],i=(e,t,n,i,a)=>{for(let o=0;o<a;o++)r.push(new B(dg(e,n,o/a),dg(t,i,o/a)))},a=(e,t,i)=>{for(let a=0;a<Sg;a++){let o=i+a/Sg*(Math.PI/2);r.push(new B(e+n*Math.cos(o),t+n*Math.sin(o)))}};return i(-e+n,-t,e-n,-t,bg),a(e-n,-t+n,-Math.PI/2),i(e,-t+n,e,t-n,xg),a(e-n,t-n,0),i(e-n,t,-e+n,t,bg),a(-e+n,t-n,Math.PI/2),i(-e,t-n,-e,-t+n,xg),a(-e+n,-t+n,Math.PI),r}function wg(e){let[t,n,r]=[Eh/2,Th/2,yg],i=[],a=[],o=[],s=new Map,c=(t,n)=>{let r=`${t.toFixed(6)},${n.toFixed(6)}`,o=s.get(r);return o===void 0&&(o=i.length/3,s.set(r,o),i.push(t,n,e*vg(t)),a.push(t/Eh+.5,n/Th+.5)),o},l=(e,t,n,r)=>{let[i,a,s,l]=[c(e,t),c(n,t),c(n,r),c(e,r)];o.push(i,a,s,i,s,l)},u=Array.from({length:19},(e,n)=>dg(-t+r,t-r,n/18)),d=[-t,...u,t],f=Array.from({length:7},(e,t)=>dg(-n+r,n-r,t/xg));for(let e=0;e<d.length-1;e++)for(let t=0;t<f.length-1;t++)l(d[e],f[t],d[e+1],f[t+1]);for(let e=0;e<u.length-1;e++)l(u[e],-n,u[e+1],-n+r),l(u[e],n-r,u[e+1],n);let p=(e,t,n)=>{let i=c(e,t);for(let a=0;a<Sg;a++){let s=i=>{let a=n+i/Sg*(Math.PI/2);return i===0||i===Sg?c(e+r*Math.round(Math.cos(a)),t+r*Math.round(Math.sin(a))):c(e+r*Math.cos(a),t+r*Math.sin(a))};o.push(i,s(a),s(a+1))}};p(t-r,-n+r,-Math.PI/2),p(t-r,n-r,0),p(-t+r,n-r,Math.PI/2),p(-t+r,-n+r,Math.PI);let m=new S;return m.setAttribute(`position`,new ue(i,3)),m.setAttribute(`uv`,new ue(a,2)),m.setIndex(o),m.computeVertexNormals(),m}var Tg=e=>(e.blending=5,e.blendEquation=100,e.blendSrc=204,e.blendDst=201,e.blendSrcAlpha=200,e.blendDstAlpha=201,e),Eg=(e,t,n,r,i,a)=>a.set(e*r*i*n,t*r*n,-n);function e_(e,t){let n=t<.9,r;r=n?Math.max(Th/(2*e*.52),Eh/(2*e*t*.84)):Math.max(Th/(2*e*.9),Eh/(2*e*t*.62));let i=Eh/(2*r*e*t),a=Th/(2*r*e);return{x:n?-.06:Math.min(.1,.82-i),y:n?-1+.07+a:-.06,d:r,hh:a}}var t_=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,n_=`
uniform float uPos;
uniform float uAmt;
varying vec2 vUv;
void main() {
  float x = (vUv.x + (1.0 - vUv.y) * 0.5) / 1.5;
  float band = exp(-pow((x - uPos) / 0.07, 2.0));
  gl_FragColor = vec4(${pg(fg(V(U.lightCore,U.fill,.25),1))} * band * uAmt, 1.0);
}`,r_=`
uniform float uScale;
attribute float aSize;
attribute vec3 aColor;
varying vec3 vColor;
void main() {
  vColor = aColor;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize > 0.0 ? max(1.5, aSize * uScale / -mv.z) : 0.0;
}`,i_=`
varying vec3 vColor;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = pow(max(0.0, 1.0 - d), 2.2);
  gl_FragColor = vec4(vColor, a);
}`,a_=e=>{e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`texture2D( map, vMapUv )`,`texture2D( map, vMapUv, -0.6 )`).replace(`texture2D( emissiveMap, vEmissiveMapUv )`,`texture2D( emissiveMap, vEmissiveMapUv, -0.6 )`)},e.customProgramCacheKey=()=>`card-crisp`},o_=()=>({pos:new I,yaw:Math.PI,tilt:0,roll:0,scale:1}),s_=new te,c_=new P,l_=new I(0,1,0),u_=(e,t)=>(c_.setFromAxisAngle(l_,e.yaw),s_.set(e.tilt,0,e.roll,`XYZ`),t.setFromEuler(s_).premultiply(c_)),d_={rec:!1,frames:[],now:{t:0,h:0,face:-1,box:[0,0,0,0]}};function f_({fine:e}){let t=w(e=>e.camera),n=w(e=>e.size),r=w(e=>e.gl),o=X.useMemo(()=>Tt(),[]),s=Z(()=>{let e=wg(1),t=wg(-1),n=new E(new ct(Cg()),{depth:eg,bevelEnabled:!1,curveSegments:6});n.translate(0,0,-.002);{let e=n.attributes.position;for(let t=0;t<e.count;t++)e.setZ(t,e.getZ(t)+vg(e.getX(t)))}let r=ar.map(e=>ho(St(e.face),`#e9d8ae`)),i=ho(St(rr),`#5a0b0b`),a=po(),o=new C({map:r[0],emissiveMap:r[0],emissive:U.lightCore,emissiveIntensity:.11,roughness:.85,metalness:0,fog:!1,toneMapped:!1}),s=new C({map:i,emissiveMap:i,emissive:U.lightCore,emissiveIntensity:.1,roughness:.5,metalness:0,fog:!1,toneMapped:!1});a_(o),a_(s);let c=new R({visible:!1}),l=new C({color:U.metal,emissive:H(U.metal,.5),emissiveIntensity:.35,roughness:.32,metalness:0,fog:!1,toneMapped:!1}),u=new R({map:a,color:H(U.bg,.5),transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1}),d=new N(Eh*1.5,Th*1.4),f=Tg(new R({color:V(U.hot,U.lightCore,.3),transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1})),p=new N(uo.w/lo.w*Eh,uo.h/lo.h*Th),m=Tg(new z({uniforms:{uPos:{value:-1},uAmt:{value:0}},vertexShader:t_,fragmentShader:n_,transparent:!0,depthWrite:!1})),h=new S;h.setAttribute(`position`,new b(new Float32Array(138),3)),h.setAttribute(`color`,new b(new Float32Array(138),3));let g=[];for(let e=0;e<ig;e++){let t=e*2;g.push(t,t+1,t+2,t+1,t+3,t+2)}h.setIndex(g);let _=Tg(new R({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,fog:!1,toneMapped:!1})),v=new S;return v.setAttribute(`position`,new b(new Float32Array(66),3)),v.setAttribute(`aColor`,new b(new Float32Array(66),3)),v.setAttribute(`aSize`,new b(new Float32Array(ag),1)),{front:e,backGeo:t,edge:n,fronts:r,backMap:i,shadowMap:a,face:o,back:s,hidden:c,rim:l,shadow:u,shadowGeo:d,hot:f,hotGeo:p,sheen:m,streakGeo:h,streakMat:_,sparkGeo:v,sparkMat:Tg(new z({uniforms:{uScale:{value:1}},vertexShader:r_,fragmentShader:i_,transparent:!0,depthWrite:!1})),puffGeo:new N(1,1),puffMats:Array.from({length:og},(e,t)=>new R({map:mo(t+3),transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1}))}}),c=X.useRef(null),l=X.useRef(null),u=X.useRef(null),d=X.useRef(null),f=X.useRef(null),p=X.useRef([]),m=X.useRef(null),_=X.useRef(null),v=X.useRef(null),y=X.useRef({act:-1,throw:0,hold:0,swap:0});X.useEffect(()=>{for(let e of s.fronts)r.initTexture(e)},[r,s]),X.useEffect(()=>{},[]);let x=X.useMemo(()=>({pose:o_(),tmp:o_(),q:new P,qr:new P,camQ:new P,cocked:new I,rest:new I,a:new I,b:new I,corner:new I,normal:new I,path:Array.from({length:23},()=>new I),from:{x:0,y:0,d:1},to:{x:0,y:0,d:1},hand:1,tan:1,aspect:1,act:new A}),[]),T=(e,t,n)=>{let r=dn(e/un),i=q((e-un)/(1-un));n.pos.copy(x.cocked),n.scale=x.hand*hg(r,1.8),n.yaw=Math.PI+.3*i,n.tilt=.1+.32*i,n.roll=(1-gg(r))*1.6+.35*i+(o?0:Math.sin(t*1.3)*.03*(1-i))},D=(e,t)=>{let{from:n,to:r,tan:i,aspect:a}=x,o=1-(1-e)**2.6,s=1/dg(1/n.d,1/r.d,o),c=Math.sin(Math.PI*o);Eg(dg(n.x,r.x,o),dg(n.y,r.y,o)+.07*c,s,i,a,t.pos);let l=q(e/.15),u=1-(1-e)**3.2;t.yaw=Math.PI+.3*(1-l)+.06*Math.sin(e*9)*(1-e),t.tilt=dg(.42,.3*(1-o)**1.4,l),t.roll=.35*(1-u)-rg*Math.PI*2*u,t.scale=dg(x.hand,1,q(e/.5))};h(({clock:h})=>{let b=K.beat,S=c.current,C=h.elapsedTime,{pose:w,q:E,camQ:O,rest:k,a:A,tmp:j}=x,M=y.current,N=b.act>0,ee=N?_g(b.swap):1,P=N&&ee<.5?b.act-1:b.act;P!==M.act&&(M.act=P,s.face.map=s.fronts[P],s.face.emissiveMap=s.fronts[P]);let te=(b.windup>0||b.throw>0||b.hold>0)&&b.leave<1;if(S.visible=te,d.current&&(d.current.visible=!1),f.current&&(f.current.visible=!1),l.current&&(l.current.visible=te),p.current.forEach(e=>e&&(e.visible=!1)),i.cta&&(i.cta.style.visibility=`hidden`),!te){M.throw=0,M.hold=0,d_.now={t:performance.now(),h:0,face:-1,box:[0,0,0,0]},d_.rec&&d_.frames.push(d_.now);return}M.throw<.02&&b.throw>=.02&&a(`curtain`),M.hold<.06&&b.hold>=.06&&!N&&a(`bulb`),N&&_g(M.swap)<.5&&ee>=.5&&a(`bulb`),M.throw=b.throw,M.hold=b.hold,M.swap=b.swap,t.updateMatrixWorld(),O.copy(t.quaternion),x.tan=Math.tan(g.degToRad(t.fov/2)),x.aspect=n.width/n.height;let{tan:ne,aspect:re}=x,ie=e_(ne,re);Eg(ie.x,ie.y,ie.d,ne,re,k),x.cocked.copy(K.grip).applyMatrix4(t.matrixWorldInverse),x.cocked.z=Math.min(x.cocked.z,-ie.d*1.2),x.from.d=-x.cocked.z,x.from.x=x.cocked.x/(ne*re*x.from.d),x.from.y=x.cocked.y/(ne*x.from.d),x.to.x=ie.x,x.to.y=ie.y,x.to.d=ie.d,x.hand=Math.min(.8,ng*2*ne*x.from.d/Th);let ae=b.throw,F=b.hold,I=0;if(N){let e=b.swap;w.pos.copy(k);let t=Math.sin(Math.PI*dn(e/.9));w.pos.y+=t*ie.hh*.06*ie.d*ne,w.yaw=Math.PI*2*ee,w.tilt=.06*t,w.roll=-.05*t,w.scale=1+.05*t}else if(ae<=0)T(b.windup,C,w);else if(F<=0)D(ae,w),I=q(ae/.06)*(1-q((ae-.55)/.35));else{w.pos.copy(k);let e=dn(F/sg),t=dn(F/fn);w.yaw=Math.PI*(1-hg(e,1.15)),w.tilt=.05*Math.sin(Math.PI*t)*(1-t*.5),w.roll=.03*Math.sin(Math.PI*2*t)*(1-t),w.scale=1+.035*Math.sin(Math.PI*dn(F/(fn*.9)))*(1-.4*t)}let oe=q((F-fn*.7)/(1-fn*.7))*+!o*(N?1-Math.sin(Math.PI*dn(b.swap/.9)):1),se=(o?1:oe)*(b.leave>0?1-q(b.leave/.3):1);F>0&&(w.pos.x+=Math.sin(C*.7)*.002*oe,w.pos.y+=Math.sin(C*.9+1)*.003*oe,w.yaw+=(-.08+(o?0:i.cursorX*.08+Math.sin(C*.5)*.012))*se,w.tilt+=(.015-(o?0:i.cursorY*.06-Math.sin(C*.6)*.008))*se,w.roll+=(.025+(o?0:Math.sin(C*.4)*.005))*se);let ce=0;if(b.leave>0){let e=dn(b.leave/.75);ce=e,w.yaw+=q(e/.45)*Math.PI*.5,w.roll-=e*e*.7,w.pos.x+=e*e*ie.d*1.6,w.pos.y+=e*e*ie.d*.18}S.position.copy(w.pos).applyMatrix4(t.matrixWorld),S.quaternion.copy(O).multiply(u_(w,E)),S.scale.setScalar(w.scale),S.updateWorldMatrix(!1,!1);let le=w.scale;x.act.set(U.acts[b.act]?.key??U.signal),m.current&&(A.set(-.95,1.05,1.35).multiplyScalar(le).add(w.pos).applyMatrix4(t.matrixWorld),m.current.position.copy(A),m.current.intensity=12.5*le*le),_.current&&(A.set(.5,.3,-.95).multiplyScalar(le).add(w.pos).applyMatrix4(t.matrixWorld),_.current.position.copy(A),_.current.color.copy(x.act),_.current.intensity=1.3),v.current&&(v.current.intensity=.5);let L=l.current;if(L){let e=w.pos.length(),n=(e+.09*le)/e;A.copy(w.pos).multiplyScalar(n),A.x+=.018*le*n,A.y-=.03*le*n,L.position.copy(A).applyMatrix4(t.matrixWorld),L.quaternion.copy(O).multiply(x.qr.setFromEuler(s_.set(0,0,w.roll,`XYZ`)));let r=Math.max(.12,Math.abs(Math.cos(w.yaw)));L.scale.set(le*n*r,le*n,1),s.shadow.opacity=(ae>0?dg(.2,.55,q(ae)):.12*dn(b.windup/un))*(1-ce)}let ue=dn(N?(b.swap-.62)/.36:(F-cg)/lg);s.sheen.uniforms.uPos.value=dg(-.2,1.2,ue),s.sheen.uniforms.uAmt.value=ue>0&&ue<1?.28*Math.sin(Math.PI*ue):0,u.current&&(u.current.visible=s.sheen.uniforms.uAmt.value>.001),s.hot.opacity=g.damp(s.hot.opacity,i.ctaHot?.22:0,10,1/60);let de=e=>e.applyMatrix4(t.matrixWorld);if(e){let e=b.windup,t=ae>0?1:dn(e/(un*1.25)),i=Th*x.hand;p.current.forEach((e,n)=>{!e||t<=0||t>=1||(e.visible=!0,A.copy(x.cocked),A.x+=(mg(n+7)-.5)*i*.5,A.y+=(mg(n+8)-.3)*i*.4+t*i*.25,e.position.copy(de(A)),e.quaternion.copy(O),e.rotateZ(n*2.1+t*.6),e.scale.setScalar(i*(.7+1.1*gg(t))*(.8+.3*mg(n+9))),s.puffMats[n].color.copy(x.act),s.puffMats[n].opacity=.75*Math.sin(Math.PI*t**.6))});let a=s.sparkGeo.attributes.position,o=s.sparkGeo.attributes.aColor,c=s.sparkGeo.attributes.aSize,l=fg(U.lightHalo,1.4),u=!1;for(let t=0;t<ag;t++){let n=(e-mg(t)*.08)/.5;if(n<=0||n>=1||ae>0){c.setX(t,0);continue}let r=mg(t+1)*Math.PI*2,s=i*(.35+.6*mg(t+3))*gg(n);A.copy(x.cocked),A.x+=Math.cos(r)*s,A.y+=Math.sin(r)*s*.8-i*.4*n*n,A.z+=(mg(t+2)-.5)*s*.5,de(A),a.setXYZ(t,A.x,A.y,A.z);let d=(1-n)**1.5;c.setX(t,i*.07*d+.004),o.setXYZ(t,l[0]*d,l[1]*d,l[2]*d),u=!0}a.needsUpdate=!0,o.needsUpdate=!0,c.needsUpdate=!0,s.sparkMat.uniforms.uScale.value=n.height*r.getPixelRatio()/(2*ne),f.current&&(f.current.visible=u);let m=d.current;if(m&&I>.02){let{path:e}=x;for(let t=0;t<=ig;t++)D(Math.max(0,ae-t/ig*.16),j),e[t].copy(j.pos);let t=s.streakGeo.attributes.position,n=s.streakGeo.attributes.color,r=fg(U.acts[b.act]?.key??U.signal,1),i=x.b;for(let a=0;a<=ig;a++){let o=a/ig,s=e[a],c=e[Math.min(ig,a+1)],l=e[Math.max(0,a-1)],u=l.x/-l.z-c.x/-c.z,d=l.y/-l.z-c.y/-c.z,f=Math.hypot(u,d)||1;u/=f,d/=f;let p=.0022*(1-o)*-s.z;i.set(s.x-d*p,s.y+u*p,s.z),de(i),t.setXYZ(a*2,i.x,i.y,i.z),i.set(s.x+d*p,s.y-u*p,s.z),de(i),t.setXYZ(a*2+1,i.x,i.y,i.z);let m=(1-o)**1.4*I*.9;n.setXYZ(a*2,r[0]*m,r[1]*m,r[2]*m),n.setXYZ(a*2+1,r[0]*m,r[1]*m,r[2]*m)}t.needsUpdate=!0,n.needsUpdate=!0,m.visible=!0}}let fe=(e,r,i)=>{let a=(e/lo.w-.5)*Eh;return x.corner.set(a,(.5-r/lo.h)*Th,eg/2+vg(a)).applyMatrix4(S.matrixWorld).project(t),i[0]=(x.corner.x+1)/2*n.width,i[1]=(1-x.corner.y)/2*n.height,i},pe=[0,0],me=[0,0],he=i.cta;if(he&&ar[b.act].cta&&F>ug&&b.leave<.2&&(!N||b.swap>.85)){fe(uo.x,uo.y,pe),fe(uo.x+uo.w,uo.y+uo.h,me);let e=Math.max(44,Math.abs(me[0]-pe[0])),t=Math.max(44,Math.abs(me[1]-pe[1])),n=(pe[0]+me[0])/2-e/2,r=(pe[1]+me[1])/2-t/2;he.style.visibility=`visible`,he.style.transform=`translate(${n.toFixed(1)}px,${r.toFixed(1)}px)`,he.style.width=`${e.toFixed(1)}px`,he.style.height=`${t.toFixed(1)}px`;let i=ar[b.act].cta;he.getAttribute(`href`)!==i.href&&(he.setAttribute(`href`,i.href),he.setAttribute(`aria-label`,i.label))}});let O=((uo.x+uo.w/2)/lo.w-.5)*Eh,k=(.5-(uo.y+uo.h/2)/lo.h)*Th;return Q.jsxs(Q.Fragment,{children:[Q.jsx(`hemisphereLight`,{ref:v,args:[V(U.fill,U.lightCore,.6),U.surface,.5]}),Q.jsx(`pointLight`,{ref:m,color:V(U.lightCore,U.fill,.35),decay:2,distance:0}),Q.jsx(`pointLight`,{ref:_,decay:0,distance:0}),Q.jsx(`mesh`,{ref:l,geometry:s.shadowGeo,material:s.shadow,visible:!1,renderOrder:-1}),Q.jsxs(`group`,{ref:c,visible:!1,children:[Q.jsx(`mesh`,{geometry:s.front,material:s.face,position:[0,0,.0024000000000000002]}),Q.jsx(`mesh`,{geometry:s.backGeo,material:s.back,position:[0,0,-.002-4e-4],rotation:[0,Math.PI,0]}),Q.jsx(`mesh`,{geometry:s.edge,material:[s.hidden,s.rim]}),Q.jsx(`mesh`,{ref:u,geometry:s.front,material:s.sheen,position:[0,0,.0029],renderOrder:2,visible:!1}),Q.jsx(`mesh`,{geometry:s.hotGeo,material:s.hot,position:[O,k,eg/2+vg(0)+.0012],renderOrder:3})]}),Array.from({length:og},(e,t)=>Q.jsx(`mesh`,{ref:e=>void(p.current[t]=e),geometry:s.puffGeo,material:s.puffMats[t],visible:!1,renderOrder:1},t)),Q.jsx(`mesh`,{ref:d,geometry:s.streakGeo,material:s.streakMat,frustumCulled:!1,visible:!1,renderOrder:1}),Q.jsx(`points`,{ref:f,geometry:s.sparkGeo,material:s.sparkMat,frustumCulled:!1,visible:!1,renderOrder:4})]})}function p_(e,t,n,r=0){e.aoMap=t,t.channel=r;let i=e.onBeforeCompile;return e.onBeforeCompile=(t,r)=>{i.call(e,t,r),t.uniforms.uAoAlbedo={value:n},t.fragmentShader=`uniform float uAoAlbedo;
${t.fragmentShader}`.replace(`#include <map_fragment>`,`#include <map_fragment>
      diffuseColor.rgb *= mix(1.0, texture2D(aoMap, vAoMapUv).r, uAoAlbedo);`)},e.customProgramCacheKey=()=>`albedoAo${n}`,e.needsUpdate=!0,e}function m_(e,t){return e.colorSpace=L,e.flipY=t,e.anisotropy=en(8),e.needsUpdate=!0,e}function h_(e,t=31){let n=e.getAttribute(`position`),r=new Float32Array(n.count*2);for(let e=0;e<n.count;e++)r[e*2]=n.getX(e)/t+.5,r[e*2+1]=-n.getZ(e)/t+.5;return e.setAttribute(`uv1`,new b(r,2)),e}var g_=`/models/props.glb`;F.preload(g_),nn(()=>F.clear(g_));var __=typeof window<`u`&&Tt(),v_=H(U.bg,1.6);function y_(e,t=1){let n=new A(e).multiplyScalar(t);return`vec3(${n.r.toFixed(4)}, ${n.g.toFixed(4)}, ${n.b.toFixed(4)})`}function b_(){return X.useEffect(()=>{if(__)return;let e=()=>{let e=us();e-ls.t0>.9&&(ls.t0=e)},t=t=>Math.abs(t.deltaY)>4&&e(),n=t=>[`ArrowDown`,`PageDown`,` `,`ArrowUp`,`PageUp`].includes(t.key)&&e(),r=0,i=e=>r=e.touches[0]?.clientY??0,a=t=>Math.abs((t.touches[0]?.clientY??0)-r)>24&&e();window.addEventListener(`wheel`,t,{passive:!0}),window.addEventListener(`keydown`,n),window.addEventListener(`touchstart`,i,{passive:!0}),window.addEventListener(`touchmove`,a,{passive:!0});let o=cr.subscribe((t,n)=>t.scene!==n.scene&&e()),s=window.setTimeout(e,1800);return()=>{window.removeEventListener(`wheel`,t),window.removeEventListener(`keydown`,n),window.removeEventListener(`touchstart`,i),window.removeEventListener(`touchmove`,a),o(),window.clearTimeout(s)}},[]),null}function x_(){let e=Z(()=>{let e=new ct;e.moveTo(-900,840),e.lineTo(900,840),e.lineTo(900,-960),e.lineTo(-900,-960),e.closePath();let t=54.5,n=80.2,r=Math.sqrt(n*n-5476),i=new M;i.moveTo(-54.5,-229),i.lineTo(t,-229),i.lineTo(t,-74),i.lineTo(r,-74);let a=Math.atan2(-74,r),o=Math.atan2(-74,-r);for(let e=1;e<64;e++){let t=a+(o+Math.PI*2-a)%(Math.PI*2)*(e/64);i.lineTo(Math.cos(t)*n,Math.sin(t)*n)}return i.lineTo(-r,-74),i.lineTo(-54.5,-74),i.closePath(),e.holes.push(i),{geo:new ve(e,1).rotateX(-Math.PI/2),mat:new z({vertexShader:`varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
        varying vec3 vW;
        ${cs}
        void main() {
          // flat and cheap: it is all far away and nearly black; a slow swell so it is not a dead plane
          float n = 0.5 + 0.25 * sin(vW.x * 0.031 + sin(vW.z * 0.023) * 2.0) + 0.25 * sin(vW.z * 0.047 + vW.x * 0.011);
          vec3 col = ${y_(V(U.bg,U.surface,.5),.55)} * (0.7 + 0.6 * n);
          float d = length(vW.xz - cameraPosition.xz);
          col = mix(col, ${y_(V(U.fill,U.lightHalo,.35),.012)}, smoothstep(120.0, 560.0, d));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,fog:!1})}});return Q.jsx(`mesh`,{geometry:e.geo,material:e.mat,position:[0,G-.04,0]})}var S_=[[-5.4,146],[5.6,138],[-5.4,130],[5.6,122],[-5.4,114],[5.6,106],[-5.4,98],[5.6,90]],C_=4.45;function w_(){let e=[],t=(t,n)=>e.push(t.translate(0,n,0));t(new x(.2,.28,.5,8),.25),t(new x(.13,.2,.35,8),.65),t(new x(.06,.09,3.3,8),2.4),t(new x(.11,.11,.1,8),4.08),t(new _(.62,.04,.04),3.62),t(new _(.42,.04,.42),4.15);for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.push(new _(.03,.56,.03).translate(t*.18,C_,n*.18));return t(new v(.33,.3,4).rotateY(Math.PI/4),4.88),t(new se(.05,6,4),5.06),O(e.map(e=>e.toNonIndexed()))}function T_({quality:e}){let t=e!==`low`,n=Z(()=>{let e=w_();return{posts:O(S_.map(([t,n],r)=>{let i=e.clone();return i.rotateZ(r*37%7*.008-.024),i.rotateY(r*.7),i.translate(t,G,n)})),postMat:co(new C({color:v_,roughness:.6,metalness:.5}),{scale:.4,mottle:.5,chips:.18,under:`#4a2a18`}),glassGeo:new _(.33,.5,.33),glassMat:new R({color:`#ffffff`,toneMapped:!1}),poolGeo:new N(9,9).rotateX(-Math.PI/2),poolMat:new z({vertexShader:`
        varying vec2 vUv; varying vec3 vW; varying vec3 vC;
        void main(){
          vUv = uv; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xyz;
          #ifdef USE_INSTANCING_COLOR
            vC = instanceColor;
          #else
            vC = vec3(1.0);
          #endif
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        varying vec2 vUv; varying vec3 vW; varying vec3 vC;
        void main(){
          float r = length(vUv - 0.5) * 2.0;
          float a = exp(-r * r * 4.0) * (1.0 - smoothstep(0.8, 1.0, r));
          gl_FragColor = vec4(vC * a * 0.025, 1.0);
        }`,transparent:!0,depthWrite:!1,blending:2,fog:!1}),reflGeo:new N(1,1),reflMat:new z({vertexShader:ac,fragmentShader:sc,uniforms:{uGround:{value:G},uK:{value:.05},uWater:{value:.8},uFade:oc},transparent:!0,depthWrite:!1,blending:2,fog:!1})}}),r=X.useRef(null),a=X.useRef(null),o=X.useRef(null);X.useLayoutEffect(()=>{let e=new D;S_.forEach(([t,n],i)=>{e.position.set(t,G+C_,n),e.updateMatrix(),r.current?.setMatrixAt(i,e.matrix),o.current?.setMatrixAt(i,e.matrix),r.current?.setColorAt(i,new A(0,0,0)),e.position.set(t,G+.03,n),e.updateMatrix(),a.current?.setMatrixAt(i,e.matrix),a.current?.setColorAt(i,new A(0,0,0))});for(let e of[r.current,a.current,o.current])e&&(e.instanceMatrix.needsUpdate=!0);o.current&&r.current&&(o.current.instanceColor=r.current.instanceColor)},[n]);let s=X.useMemo(()=>new A,[]),c=X.useMemo(()=>new A(U.lightCore).lerp(new A(U.lightHalo),.55),[]),l=X.useRef(-1);return h(({clock:e,camera:t})=>{if(!xn(t))return;let n=e.elapsedTime;if(n-l.current<1/30)return;l.current=n;let o=r.current,u=a.current;if(!o?.instanceColor)return;let d=us(),f=(.2+.8*i.lights)*(.4+.6*i.flicker);S_.forEach(([,e],t)=>{let r=t===5?.04:t===2?Math.sin(n*23)>.6||Math.sin(n*1.7)>0?1:.15:.85+.15*ta(t*13+5,n,0);r+=2.2*ds(e,d,170,80),r*=f,o.setColorAt(t,s.copy(c).multiplyScalar(r*3.2)),u?.setColorAt(t,s.copy(c).multiplyScalar(r))}),o.instanceColor.needsUpdate=!0,u?.instanceColor&&(u.instanceColor.needsUpdate=!0)}),Q.jsxs(`group`,{children:[Q.jsx(`mesh`,{geometry:n.posts,material:n.postMat}),Q.jsx(`instancedMesh`,{ref:r,args:[n.glassGeo,n.glassMat,S_.length]}),t&&Q.jsx(`instancedMesh`,{ref:a,args:[n.poolGeo,n.poolMat,S_.length],renderOrder:1,userData:tl}),t&&Q.jsx(`instancedMesh`,{ref:o,args:[n.reflGeo,n.reflMat,S_.length],frustumCulled:!1,renderOrder:1,userData:tl})]})}var E_={x:86,z:20,hub:34,r:29,yaw:-.42,cabins:16,spokes:16},e1=1.9;function t1(){let{r:e}=E_,t=[],n=(e,t,n,r,i,a,o=4)=>{let s=Math.hypot(n-e,r-t),c=new x(a,a,s,o);return c.rotateZ(Math.atan2(r-t,n-e)-Math.PI/2),c.translate((e+n)/2,(t+r)/2,i)};for(let r of[-1.9,e1]){t.push(new he(e,.5,6,128).translate(0,0,r)),t.push(new he(e*.86,.26,5,112).translate(0,0,r)),t.push(new he(e*.42,.22,5,64).translate(0,0,r)),t.push(new he(2.6,.6,6,24).translate(0,0,r));let i=E_.spokes;for(let a=0;a<i;a++){let o=a/i*Math.PI*2,s=(a+1)/i*Math.PI*2;t.push(n(Math.cos(o)*2.6,Math.sin(o)*2.6,Math.cos(o)*e,Math.sin(o)*e,r,.2)),t.push(n(Math.cos(o)*2.6,Math.sin(o)*2.6,Math.cos(s)*e*.42,Math.sin(s)*e*.42,r,.12)),t.push(n(Math.cos(o)*e*.86,Math.sin(o)*e*.86,Math.cos(s)*e,Math.sin(s)*e,r,.11)),t.push(n(Math.cos(s)*e*.86,Math.sin(s)*e*.86,Math.cos(o)*e,Math.sin(o)*e,r,.11))}}t.push(new x(.9,.9,6.199999999999999,12).rotateX(Math.PI/2));for(let n=0;n<E_.cabins;n++){let r=n/E_.cabins*Math.PI*2;t.push(new x(.16,.16,4.2,4).rotateX(Math.PI/2).translate(Math.cos(r)*e,Math.sin(r)*e,0))}return O(t.map(e=>e.index?e.toNonIndexed():e).map(e=>(e.deleteAttribute(`uv`),e)))}function n1(){let{hub:e}=E_,t=[],n=(e,n,r,i,a,o)=>{let s=new I(e,0,n),c=new I(r,i,a),l=s.distanceTo(c),u=new x(o*.7,o,l,6);u.translate(0,l/2,0),u.applyMatrix4(new m().lookAt(new I,c.clone().sub(s),new I(0,0,1)).multiply(new m().makeRotationX(Math.PI/2))),u.translate(s.x,s.y,s.z),t.push(u)};for(let r of[-3.4,3.4]){n(-14,r*2.2,0,e,r,.7),n(14,r*2.2,0,e,r,.7);let i=14,a=0;for(let n of[.25,.5,.72]){let o=14*(1-n);t.push(new _(o*2,.35,.35).translate(0,e*n,r*(2.2-1.2*n)));for(let o of[-1,1]){let s=o*i,c=e*a,l=e*n,u=Math.hypot(0-s,l-c);t.push(new x(.12,.12,u,4).rotateZ(Math.atan2(l-c,0-s)-Math.PI/2).translate((s+0)/2,(c+l)/2,r*(2.2-1.2*(n+a)/2)))}i=o,a=n}}return O(t.map(e=>e.index?e.toNonIndexed():e).map(e=>(e.deleteAttribute(`uv`),e)))}function r1(){let e=[],t=[],n=(e,t,n,r,i,a)=>new _(e,t,n).translate(r,i,a);e.push(n(12.76,1.25,9.76,0,.625,0));let r=(t,r,i,a)=>{let o=r/t;for(let s=0;s<t;s++){let t=-r/2+o*(s+.5),c=.12+(s%3==0?.05:0);e.push(i===`x`?n(o-.05,1.25,c,t,.625,a):n(c,1.25,o-.05,a,.625,t))}};for(let e of[-1,1])r(13,13,`x`,e*4.94);for(let e of[-1,1])r(10,10,`z`,e*6.44);for(let t=0;t<10;t++)e.push(n(1.28,.18,10.4,-6.7+1.34*(t+.5),1.31,0));for(let t=0;t<3;t++){let r=1.4-(t+1)*(1.4/3);e.push(n(5,1.4/3,1.1,0,r+1.4/6,5.6+t*1.1))}let i=(e,n)=>t.push(new x(.075,.075,1.15,6).translate(e,1.98,n)),a=(e,n,r,i)=>{let a=Math.hypot(r-e,i-n);for(let o of[2,2.48]){let s=new x(.055,.055,a,5).rotateZ(Math.PI/2).rotateY(-Math.atan2(i-n,r-e));t.push(s.translate((e+r)/2,o,(n+i)/2))}};for(let e=0;e<=4;e++)i(-6.3+12.6*e/4,-4.8);for(let e of[-6.3,6.3])for(let t=0;t<=3;t++)i(e,-4.8+9.6*t/3);a(-6.3,-4.8,6.3,-4.8);for(let e of[-6.3,6.3])a(e,-4.8,e,4.8);e.push(n(.25,3.4,3,10.875,1.7,4));for(let t of[-1,1])e.push(n(4,3.4,.25,9,1.7,4+t*1.375));e.push(n(.25,2,3,7.125,1,4)),e.push(n(.25,.8,3,7.125,3,4)),e.push(n(1,.14,2.7,6.7,2.07,4)),e.push(n(.12,.8,2.7,7.05,3.9,4)),t.push(new v(3.3,1.5,4).rotateY(Math.PI/4).translate(9,4.25,4)),t.push(new v(3.5,.26,4).rotateY(Math.PI/4).translate(9,3.5,4));let o=e=>O(e.map(e=>e.index?e.toNonIndexed():e).map(e=>(e.deleteAttribute(`uv`),e)));return{deck:o(e),rail:o(t)}}function i1(){let e=[new x(.1,.1,1.6,4).translate(0,-.8,0),new se(1.8,8,4,0,Math.PI*2,0,Math.PI/2).scale(1,.55,1).translate(0,-2,0),new x(1.5,1.2,1.6,8,1,!0).translate(0,-3.9,0),new x(1.2,1.2,.16,8).translate(0,-4.7,0)];for(let t=0;t<6;t++){let n=t/6*Math.PI*2;e.push(new x(.06,.06,1.2,3).translate(Math.cos(n)*1.55,-2.6,Math.sin(n)*1.55))}return O(e.map(e=>e.index?e.toNonIndexed():e).map(e=>(e.deleteAttribute(`uv`),e)))}function a1(){let{r:e}=E_,t=[],n=[],r=[],i=[],a=[],o=(e,o,s,c,l)=>{for(let u of[0,1,2,0,2,3])t.push(e[u].x,e[u].y,o),n.push(s[u]),r.push(c[u]),i.push(l),a.push(u===0||u===1?-1:1)},s=E_.spokes;for(let t=0;t<s;t++){let n=t/s*Math.PI*2,r=new B(Math.cos(n),Math.sin(n)),i=new B(-r.y,r.x).multiplyScalar(.275),a=3.4,c=e-.8;for(let s=0;s<10;s++){let l=a+(c-a)*s/10,u=a+(c-a)*(s+1)/10,d=r.clone().multiplyScalar(l),f=r.clone().multiplyScalar(u);o([d.clone().sub(i),f.clone().sub(i),f.clone().add(i),d.clone().add(i)],2.45,[l/e,u/e,u/e,l/e],[n,n,n,n],t)}}for(let[t,n]of[[e,.75],[e*.86,.5]])for(let r=0;r<160;r++){let i=r/160*Math.PI*2,a=(r+1)/160*Math.PI*2,s=(e,t)=>new B(Math.cos(e)*t,Math.sin(e)*t);o([s(i,t-n/2),s(a,t-n/2),s(a,t+n/2),s(i,t+n/2)],2.5,[t/e,t/e,t/e,t/e],[i,a,a,i],-1)}let c=new S;return c.setAttribute(`position`,new ue(t,3)),c.setAttribute(`aR`,new ue(n,1)),c.setAttribute(`aA`,new ue(r,1)),c.setAttribute(`aS`,new ue(i,1)),c.setAttribute(`aX`,new ue(a,1)),c}var o1=`
  attribute float aR; attribute float aA; attribute float aS; attribute float aX;
  varying float vR; varying float vA; varying float vS; varying float vX;
  void main() {
    vR = aR; vA = aA; vS = aS; vX = aX;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,s1=`
  uniform float uTime;
  uniform float uOn;
  uniform vec3 uWarm;
  uniform vec3 uRed;
  varying float vR; varying float vA; varying float vS; varying float vX;
  float h1(float n) { return fract(sin(n * 91.7) * 43758.5453); }
  void main() {
    // a soft tube: bright core, falling off to the edges
    float core = exp(-vX * vX * 3.0);
    float k;
    vec3 c;
    if (vS >= 0.0) {
      // spokes: a pulse of light climbs out from the hub every few seconds; some spokes are dead, one stutters.
      // The spoke's number arrives interpolated (3.0 here, 2.99999 there): round it before hashing it, or every
      // pixel draws its own random answer and the spoke glitters
      float id = floor(vS + 0.5);
      float dead = step(h1(id * 3.7 + 1.0), 0.22);
      float stutter = step(0.5, h1(id)) * step(0.82, h1(id + floor(uTime * 9.0)));
      float pulse = exp(-pow(vR - fract(uTime * 0.22 + step(0.5, mod(id, 2.0)) * 0.5), 2.0) * 70.0);
      k = (0.32 + 1.8 * pulse) * (1.0 - dead * 0.9) * (1.0 - stutter * 0.85);
      c = mod(id, 4.0) < 0.5 ? uRed : uWarm;
    } else {
      // rims: dashes chasing round, a long dead arc where the wiring burnt out
      float seg = vA * 72.0 / 6.2831853;
      // anti-aliased against the dash's own screen size: far off, hard steps sparkle along the rim
      float f = fract(seg - uTime * 1.2);
      float aw = max(fwidth(seg), 1e-4);
      float dash = clamp(min(f - 0.45, 1.0 - f) / aw + 0.5, 0.0, 1.0);
      dash = mix(dash, 0.55, smoothstep(0.25, 0.6, aw));
      float arc = smoothstep(0.0, 0.08, abs(fract(vA / 6.2831853 + 0.15) - 0.5) - 0.12);
      float flick = 0.85 + 0.15 * sin(uTime * 23.0 + vA * 9.0);
      k = (0.25 + 0.9 * dash) * arc * flick * (vR > 0.95 ? 1.0 : 0.55);
      c = vR > 0.95 ? uWarm : uRed;
    }
    gl_FragColor = vec4(c * k * core * uOn, 1.0);
  }
`;function c1({quality:e}){let t=Z(()=>{let t=e!==`low`,n=t?co(new C({color:v_,roughness:.66,metalness:.5}),{scale:.45,mottle:.55,chips:.22,under:`#4a2a18`}):new R({color:H(v_,.6)}),r=t1(),i=n1(),{deck:a,rail:o}=r1();return{iron:n,wheel:r,stand:i,deck:a,rail:o,timber:t?co(new C({color:H(U.canvasB,.52),roughness:.88,metalness:.02}),{scale:1.1,mottle:.6,chips:.3,under:`#2e1d12`}):new R({color:H(U.canvasB,.34)}),cabin:i1(),cabinMat:t?co(new C({color:U.canvasA,roughness:.8,metalness:.06,side:2}),{scale:.8,mottle:.5,chips:.16,under:`#3a2416`}):new R({color:H(U.canvasA,.16),side:2}),glowGeo:new se(1.15,8,6).scale(1,.7,1).translate(0,-2.65,0),bulbGeo:new se(.17,6,5),glowMat:new R({color:`#ffffff`,toneMapped:!1}),neon:a1(),neonMat:new z({vertexShader:o1,fragmentShader:s1,uniforms:{uTime:{value:0},uOn:{value:1},uWarm:{value:new A},uRed:{value:new A(U.signal)}},transparent:!0,depthWrite:!1,blending:2,side:2,toneMapped:!1,fog:!1}),haloGeo:new N(E_.r*2.9,E_.r*2.9),haloMat:new z({vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform vec3 uC; varying vec2 vUv;
        void main(){
          float d = length(vUv - 0.5) * 2.9;
          float ring = exp(-pow(d - 1.0, 2.0) * 18.0) * 0.55 + exp(-d * d * 2.2) * 0.35;
          gl_FragColor = vec4(uC * ring * 0.16, 1.0);
        }`,uniforms:{uC:{value:new A}},transparent:!0,depthWrite:!1,blending:2,fog:!1})}}),n=X.useRef(null),r=X.useRef(null),a=X.useRef(null),o=X.useRef(null),s=X.useRef(null),c=X.useMemo(()=>new Set([2,7,12]),[]);X.useLayoutEffect(()=>{a.current?.setColorAt(0,new A(0,0,0))},[t]);let l=X.useMemo(()=>new D,[]),u=X.useMemo(()=>new A,[]),d=X.useMemo(()=>new A(U.lightCore).lerp(new A(U.lightHalo),.6),[]),f=X.useMemo(()=>new A(U.signal),[]),p=X.useRef(-1);return h(({clock:e,camera:m})=>{if(!xn(m))return;let h=e.elapsedTime;if(h-p.current<1/30)return;p.current=h;let g=__?.4:h*.018;n.current&&(n.current.rotation.z=g);let _=.4+.6*i.lights,v=t.neonMat.uniforms;v.uTime.value=__?3:h;let y=us()-ls.t0,b=y>.6&&y<2.2?Math.sin((y-.6)/1.6*Math.PI):0;v.uOn.value=_*(1.6+1.4*b),v.uWarm.value.copy(d),t.haloMat.uniforms.uC.value.copy(d).multiplyScalar(_*(1+b));let x=o.current,S=s.current;x&&(x.intensity=92*_*(1+b*.7)*(.94+.06*Math.sin(h*11+1.3))),S&&(S.intensity=46*_*(1+b*.7));let C=r.current,w=a.current;if(!C||!w)return;let T=0;for(let e=0;e<E_.cabins;e++){let t=e/E_.cabins*Math.PI*2+g;l.position.set(Math.cos(t)*E_.r,Math.sin(t)*E_.r,0);let n=e===9&&!__?Math.sin(h*1.3)*.32+Math.sin(h*.37)*.1:Math.sin(h*.6+e)*.015;if(l.rotation.set(0,0,n),l.updateMatrix(),C.setMatrixAt(e,l.matrix),c.has(e)){w.setMatrixAt(T,l.matrix);let t=e===7?Math.sin(h*17)>.3||Math.sin(h*.9)>-.2?1:.1:.85+.15*Math.sin(h*3+e);w.setColorAt(T,u.copy(e===12?f:d).multiplyScalar(t*_*2.6)),T++}}C.instanceMatrix.needsUpdate=!0,w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0)}),Q.jsxs(`group`,{position:[E_.x,G,E_.z],rotation:[0,E_.yaw,0],children:[Q.jsx(`mesh`,{geometry:t.stand,material:t.iron}),Q.jsx(`mesh`,{geometry:t.deck,material:t.timber}),Q.jsx(`mesh`,{geometry:t.rail,material:t.iron}),e!==`low`&&Q.jsxs(Q.Fragment,{children:[Q.jsx(`pointLight`,{ref:o,layers:wn,position:[7,2.85,4],color:U.lightHalo,distance:27,decay:2}),Q.jsx(`mesh`,{geometry:t.bulbGeo,material:t.glowMat,position:[7,2.85,4]})]}),e===`high`&&Q.jsxs(Q.Fragment,{children:[Q.jsx(`pointLight`,{ref:s,layers:wn,position:[0,5.2,0],color:U.lightHalo,distance:21,decay:2}),Q.jsx(`mesh`,{geometry:t.bulbGeo,material:t.glowMat,position:[0,5.2,0]})]}),Q.jsxs(`group`,{position:[0,E_.hub,0],children:[e!==`low`&&Q.jsx(`mesh`,{geometry:t.haloGeo,material:t.haloMat,position:[0,0,-2.9],renderOrder:-1}),Q.jsxs(`group`,{ref:n,children:[Q.jsx(`mesh`,{geometry:t.wheel,material:t.iron}),Q.jsx(`mesh`,{geometry:t.neon,material:t.neonMat,frustumCulled:!1,renderOrder:2})]}),Q.jsx(`instancedMesh`,{ref:r,args:[t.cabin,t.cabinMat,E_.cabins],frustumCulled:!1}),Q.jsx(`instancedMesh`,{ref:a,args:[t.glowGeo,t.glowMat,c.size],frustumCulled:!1})]})]})}var l1=-330,u1=1100,d1=170,f1=G-4,p1=168,m1=G+2.2,h1=4096,g1=Math.round(h1*d1/u1),_1=e=>(Math.tan(e*Math.PI/180)*(p1-l1)+u1/2)/u1*h1,v1=e=>(f1+d1-(m1+Math.tan(e*Math.PI/180)*(p1-l1)))/d1*g1,$=v1(0)-v1(1);function y1(){let e=document.createElement(`canvas`);e.width=h1,e.height=g1;let t=e.getContext(`2d`),n=go(2027),r=v1(-.15),i=t.createLinearGradient(0,r-$*16,0,r);i.addColorStop(0,W(U.lightHalo,0)),i.addColorStop(.6,W(V(U.lightHalo,U.fill,.5),.1)),i.addColorStop(1,W(U.lightHalo,.3)),t.fillStyle=i,t.fillRect(0,r-$*16,h1,$*16);let a=V(U.bg,`#000000`,.35),o=W(V(U.fill,`#ffffff`,.25),.4);t.fillStyle=a,t.beginPath(),t.moveTo(0,r);for(let e=0;e<=h1;e+=8)t.lineTo(e,r-$*(.5+Math.abs(Math.sin(e*.011))*.7+n()*.3));t.lineTo(h1,g1),t.lineTo(0,g1),t.fill();for(let[e,n]of[[-44,1.4],[-30,1],[27,1.2],[44,1.6]]){let i=_1(e),a=$*n;t.beginPath(),t.moveTo(i-a*2,r-a*.5),t.lineTo(i-a*1.4,r-a*1.3),t.lineTo(i,r-a*2.1),t.lineTo(i+a*1.4,r-a*1.3),t.lineTo(i+a*2,r-a*.5),t.lineTo(i+a*2,r),t.lineTo(i-a*2,r),t.fill(),t.fillRect(i-1.5,r-a*2.1-a*.6,3,a*.6)}{let e=_1(-15.5),n=v1(17),i=r-n,s=i*.085,c=i*.05;t.fillStyle=a,t.beginPath(),t.moveTo(e-s,r),t.lineTo(e-c,n),t.lineTo(e+c,n),t.lineTo(e+s,r),t.fill(),t.beginPath(),t.moveTo(e-c*1.5,n),t.lineTo(e,n-i*.16),t.lineTo(e+c*1.5,n),t.fill(),t.fillRect(e-2,n-i*.26,4,i*.11),t.beginPath(),t.moveTo(e+2,n-i*.255),t.lineTo(e+i*.08,n-i*.24),t.lineTo(e+i*.035,n-i*.225),t.lineTo(e+i*.07,n-i*.205),t.lineTo(e+2,n-i*.21),t.fill(),t.strokeStyle=a,t.lineWidth=i*.028;for(let r=0;r<6;r++){let a=n+i*(.06+r*.155),o=c+(s-c)*(r/6);t.beginPath(),t.moveTo(e-o*1.9,a+i*.07),t.quadraticCurveTo(e,a-i*.03,e+o*1.9,a+i*.02),t.stroke()}t.strokeStyle=o,t.lineWidth=3,t.beginPath(),t.moveTo(e+c,n),t.lineTo(e+s,r),t.stroke()}{let e=_1(-36),n=_1(-20),i=t=>{let i=(t-e)/(n-e);return r-$*(2.5+2.2*Math.sin(i*Math.PI*2.4+.3)+Math.max(0,1-Math.abs(i-.62)*5)*10.5)},s=[e+(n-e)*.8,e+(n-e)*.86];t.strokeStyle=a,t.lineWidth=3;for(let a=e;a<n;a+=$*.55){if(a>s[0]&&a<s[1])continue;let e=i(a);t.beginPath(),t.moveTo(a,e),t.lineTo(a-$*.25,r),t.moveTo(a,e),t.lineTo(a+$*.25,r);for(let n=e+$*.5;n<r;n+=$*.6)t.moveTo(a-$*.2,n),t.lineTo(a+$*.45,n+$*.5);t.stroke()}t.lineWidth=$*.18,t.beginPath();let c=!0;for(let r=e;r<=n;r+=3){if(r>s[0]&&r<s[1]){c=!0;continue}let e=r>=s[1]&&r<s[1]+$*1.5?(s[1]+$*1.5-r)*.9:0,n=i(r)+e;c?(t.moveTo(r,n),c=!1):t.lineTo(r,n)}t.stroke(),t.fillStyle=a;let l=i(s[0]-4);t.save(),t.translate(s[0]-$*.5,l-$*.3),t.rotate(-.5),t.fillRect(-$*.6,-$*.35,$*1.2,$*.55),t.restore(),t.strokeStyle=o,t.lineWidth=2,t.beginPath();for(let n=e;n<=s[0];n+=3)t.lineTo(n,i(n)-$*.1);t.stroke()}t.fillStyle=a;let s=_1(24);t.fillRect(s-$*.7,r-$*3.2,5,$*3.2),t.fillRect(s+$*.7,r-$*3.2,5,$*3.2),t.beginPath(),t.ellipse(s+2,r-$*3.6,$*1.2,$*.7,0,0,Math.PI*2),t.fill(),t.fillRect(_1(46),r-$*9,4,$*9),t.fillStyle=W(U.signal,.95),t.beginPath(),t.arc(_1(46)+2,r-$*9,5,0,Math.PI*2),t.fill();let c=new vt(e);return c.colorSpace=L,c.anisotropy=en(4),c}function b1(){let e=1024,t=document.createElement(`canvas`);t.width=e,t.height=256;let n=t.getContext(`2d`),r=go(612);n.fillStyle=`#000`,n.fillRect(0,0,e,256),n.globalCompositeOperation=`lighter`;let i=(t,r,i,a,o,s)=>{for(let c of[-1024,0,e]){let e=n.createRadialGradient(t+c,r,0,t+c,r,i);e.addColorStop(0,s.replace(`A`,String(o))),e.addColorStop(1,s.replace(`A`,`0`)),n.save(),n.translate(t+c,r),n.scale(1,a/i),n.translate(-(t+c),-r),n.fillStyle=e,n.fillRect(t+c-i,r-i,i*2,i*2),n.restore()}};for(let t=0;t<3;t++){let n=256*(.3+t*.22);for(let t=0;t<26;t++){let t=r()*e,a=n+(r()-.5)*256*.12,o=40+r()*90;i(t,a,o,o*(.18+r()*.15),.22+r()*.2,`rgba(255,0,0,A)`),i(t,a-o*.12,o*.9,o*.06,.25,`rgba(0,255,0,A)`)}}let a=new vt(t);return a.wrapS=o,a}function x1({quality:e}){let t=Z(()=>{let t=new N(u1,d1),n=new R({map:y1(),transparent:!0,depthWrite:!1,fog:!1}),r=new N(1900,280),i=new I(355,184,-411).sub(new I(0,m1,p1)).normalize();return{geo:t,mat:n,cloudGeo:r,cloudMat:new z({vertexShader:`varying vec3 vW; varying vec2 vUv; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
        uniform float uTime;
        uniform sampler2D uMap;
        varying vec3 vW; varying vec2 vUv;
        void main() {
          vec4 c = texture2D(uMap, vec2(vUv.x * 2.0 + uTime * 0.0012, vUv.y));
          float cloud = c.r * smoothstep(0.02, 0.2, vUv.y) * smoothstep(0.95, 0.5, vUv.y);
          vec3 d = normalize(vW - cameraPosition);
          float toward = pow(max(dot(d, vec3(${i.x.toFixed(4)}, ${i.y.toFixed(4)}, ${i.z.toFixed(4)})), 0.0), 18.0);
          // the thin edges catch the most light
          float edge = c.g;
          vec3 col = ${y_(U.fill,.018)} + ${y_(V(U.fill,`#ffffff`,.4),.2)} * (toward * 0.9 + edge * (0.12 + toward * 1.6));
          gl_FragColor = vec4(col, cloud * ${e===`low`?`0.55`:`0.85`});
          #include <colorspace_fragment>
        }`,uniforms:{uTime:{value:0},uMap:{value:b1()}},transparent:!0,depthWrite:!1,fog:!1})}});return h(({clock:e,camera:n})=>{if(!xn(n))return;let r=e.elapsedTime;t.cloudMat.uniforms.uTime.value=__?0:r}),Q.jsxs(`group`,{children:[e!==`low`&&Q.jsx(`mesh`,{geometry:t.cloudGeo,material:t.cloudMat,position:[120,G+110,-450],renderOrder:-4,frustumCulled:!1}),Q.jsx(`mesh`,{geometry:t.geo,material:t.mat,position:[0,f1+d1/2,l1],renderOrder:-3,frustumCulled:!1})]})}var S1=typeof window<`u`&&Tt(),C1=[-37,G,96],w1=.5,T1=30,E1=23,e0=5,t0=26.4,n0=20,r0=11.25,i0=17.825000000000003,a0=[`#ff2fb4`,`#2fe6ff`,`#8b5cff`,`#ffb43a`,U.signal,`#5cffb0`].map(e=>new A(e));function o0(){let e=document.createElement(`canvas`);e.width=1536,e.height=768;let t=e.getContext(`2d`,{willReadFrequently:!0});t.fillStyle=`#000`,t.fillRect(0,0,1536,768),t.fillStyle=`#fff`;let n=(e,n)=>{t.save(),t.translate(e+256,0),t.beginPath(),t.ellipse(0,150,50,62,0,0,Math.PI*2),t.fill(),t.fillRect(-20,200,40,40),t.beginPath(),t.moveTo(-150,512),t.bezierCurveTo(-150,300,-120,240,0,236),t.bezierCurveTo(120,240,150,300,150,512),t.fill(),n===`mic`?(t.beginPath(),t.moveTo(90,270),t.lineTo(150,290),t.lineTo(70,190),t.lineTo(40,175),t.lineTo(50,200),t.fill(),t.lineWidth=30,t.strokeStyle=`#fff`,t.beginPath(),t.moveTo(130,290),t.lineTo(60,190),t.stroke(),t.beginPath(),t.moveTo(-110,280),t.lineTo(-180,80),t.lineTo(-150,60),t.lineTo(-90,250),t.fill(),t.beginPath(),t.arc(-168,62,26,0,Math.PI*2),t.fill()):n===`dj`?(t.lineWidth=16,t.strokeStyle=`#fff`,t.beginPath(),t.arc(0,140,66,Math.PI*1.05,Math.PI*1.95),t.stroke(),t.fillRect(-78,130,26,50),t.fillRect(52,130,26,50),t.fillRect(-230,440,460,72),t.beginPath(),t.moveTo(-140,300),t.lineTo(-170,450),t.lineTo(-120,450),t.lineTo(-100,300),t.fill(),t.beginPath(),t.moveTo(140,300),t.lineTo(170,450),t.lineTo(120,450),t.lineTo(100,300),t.fill()):(t.save(),t.translate(20,400),t.rotate(-.6),t.beginPath(),t.ellipse(0,0,110,75,0,0,Math.PI*2),t.fill(),t.fillRect(80,-14,260,28),t.fillRect(330,-26,60,52),t.restore(),t.beginPath(),t.ellipse(-60,170,70,120,.3,0,Math.PI*2),t.fill()),t.restore()};n(0,`mic`),n(512,`dj`),n(1024,`guitar`),t.textAlign=`center`,t.textBaseline=`middle`,t.font=`150px "Pirata One", Georgia, serif`,t.fillText(`WHO  IS  NEXT ?`,768,588),t.font=`76px "Pirata One", Georgia, serif`,t.fillText(`ARTISTS  REVEALED  SOON`,768,712);let r=new vt(e);return r.anisotropy=en(4),document.fonts?.ready.then(()=>{let e=t.getImageData(0,0,1536,512);t.fillStyle=`#000`,t.fillRect(0,0,1536,768),t.putImageData(e,0,0),t.fillStyle=`#fff`,t.font=`150px "Pirata One", Georgia, serif`,t.fillText(`WHO  IS  NEXT ?`,768,588),t.font=`76px "Pirata One", Georgia, serif`,t.fillText(`ARTISTS  REVEALED  SOON`,768,712),r.needsUpdate=!0}),r}var s0=`
  uniform sampler2D uAtlas;
  uniform float uTime;
  uniform float uSlot;
  uniform float uGlitch;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform float uOn;
  varying vec2 vUv;
  float h1(float n) { return fract(sin(n * 91.7) * 43758.5453); }
  void main() {
    vec2 uv = vUv;
    // a glitch tears the picture into sliding bands
    float band = floor(uv.y * 24.0);
    uv.x += uGlitch * (h1(band + floor(uTime * 30.0)) - 0.5) * 0.18;
    // the wall: a colour field washing across, bars sweeping
    float sweep = 0.5 + 0.5 * sin(uv.x * 5.0 - uTime * 1.6 + sin(uv.y * 3.0 + uTime));
    vec3 bg = mix(uA, uB, sweep) * (0.2 + 0.5 * smoothstep(0.0, 0.6, uv.y));
    bg *= 0.75 + 0.25 * step(0.5, fract(uv.y * 6.0 - uTime * 0.7));
    // the veiled artist on the lower two thirds (a square cell of the atlas, centred), the type above
    float inFig = step(uv.y, 0.68);
    // the whole line-up at once, three cells across; the one being teased now stands out
    float cellI = floor(uv.x * 3.0);
    vec2 f = vec2((fract(uv.x * 3.0) - 0.5) * 1.12 + 0.5, uv.y / 0.68);
    float inside = inFig * step(0.0, f.x) * step(f.x, 1.0);
    vec2 fuv = vec2((clamp(f.x, 0.001, 0.999) + cellI) / 3.0, 1.0 / 3.0 + clamp(f.y, 0.0, 1.0) * 2.0 / 3.0);
    float fig = texture2D(uAtlas, fuv).r * inside;
    float hot = 1.0 - step(0.5, abs(cellI - uSlot));
    // the veil: static crawling over the figure
    float stat = h1(floor(uv.x * 160.0) + floor(uv.y * 90.0) * 160.0 + floor(uTime * 24.0));
    vec3 col = mix(bg, vec3(0.0), fig * (0.97 - 0.2 * stat));
    // a cold rim round the figure where the wall glows behind it
    float rimTap = texture2D(uAtlas, fuv + vec2(0.003, 0.005)).r * inside;
    col += max(fig - rimTap, 0.0) * mix(uB, vec3(1.0), 0.4) * (1.0 + 3.0 * hot);
    col *= mix(1.0, 0.55 + 0.45 * hot, inFig);
    // the type
    float txt = texture2D(uAtlas, vec2(uv.x, ((uv.y - 0.68) / 0.32) / 3.0)).r * (1.0 - inFig);
    col = mix(col * mix(1.0, 0.35, 1.0 - inFig), vec3(1.0, 0.97, 0.92) * 1.05, txt);
    // LED pixels
    vec2 px = fract(vUv * vec2(192.0, 108.0));
    col *= 0.8 + 0.2 * smoothstep(0.5, 0.2, length(px - 0.5));
    col *= uOn * (0.95 + 0.05 * sin(uTime * 50.0));
    gl_FragColor = vec4(col, 1.0);
  }
`,c0=`
  varying float vAlong;
  varying float vFace;
  varying vec3 vC;
  varying vec3 vW;
  void main() {
    // the cone runs from its apex at the origin down -y for 1 unit (scaled per instance)
    vAlong = -position.y;
    vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vec3 n = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
    vFace = abs(dot(n, normalize(cameraPosition - w.xyz)));
    #ifdef USE_INSTANCING_COLOR
      vC = instanceColor;
    #else
      vC = vec3(1.0);
    #endif
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,l0=`
  uniform float uTime;
  varying float vAlong;
  varying float vFace;
  varying vec3 vC;
  varying vec3 vW;
  float bh(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  void main() {
    // soft edges (grazing faces fade), bright at the lens, dying with distance; haze drifting through it
    float edge = pow(vFace, 2.2);
    // and a hot spot at the lens itself, so the fixture reads without a mesh of its own
    float fall = pow(1.0 - clamp(vAlong, 0.0, 1.0), 1.6) + exp(-vAlong * 90.0) * 6.0;
    float haze = 0.7 + 0.3 * sin(vW.x * 0.4 + vW.y * 0.3 + uTime * 0.8) * sin(vW.z * 0.35 - uTime * 0.5);
    gl_FragColor = vec4(vC * edge * fall * haze * 0.16, 1.0);
  }
`;function u0(){let e=[],t=(e,t,n,r,i)=>{let a=e.attributes.position,o=e.attributes.uv,s=new Float32Array(a.count),c=new Float32Array(a.count).fill(t);for(let e=0;e<a.count;e++)s[e]=n+(i?o.getY(e):o.getX(e))*r;return e.setAttribute(`aU`,new b(s,1)),e.setAttribute(`aK`,new b(c,1)),e.index?e.toNonIndexed():e},n=T1/2-1;for(let r of[-1,1])e.push(t(new N(.34,E1).translate(r*n,14.9,1.36),0,0,E1,!0));e.push(t(new N(28,.34).translate(0,26.349999999999998,1.36),0,E1,28,!1)),e.push(t(new N(T1,.26).translate(0,3.1999999999999997,6.02),0,0,T1,!1)),e.push(t(new N(20.6,.22).translate(0,23.650000000000002,-4.1),0,0,n0,!1)),e.push(t(new N(20.6,.22).translate(0,i0-r0/2-.2,-4.1),0,0,n0,!1));for(let n of[-1,1])e.push(t(new N(5.2,9.2).translate(n*20.2,15.425000000000002,.5),1,n<0?0:1,1,!1));let r=[],i=[],a=e=>new B((e-.5)*28,t0+e0*Math.sin(Math.PI*e));for(let e=0;e<48;e++){let t=a(e/48),n=a((e+1)/48),o=new B(-(n.y-t.y),n.x-t.x).normalize().multiplyScalar(.2),s=[t.clone().sub(o),n.clone().sub(o),n.clone().add(o),t.clone().add(o)];for(let t of[0,1,2,0,2,3])r.push(s[t].x,s[t].y,1.4),i.push((e+ +(t===1||t===2))/48,+(t>=2))}let o=new S;o.setAttribute(`position`,new ue(r,3)),o.setAttribute(`uv`,new ue(i,2)),e.push(t(o,2,0,Math.PI*.5*33,!1));for(let t of e)t.deleteAttribute(`normal`);return O(e)}var d0=`
  attribute float aU;
  attribute float aK;
  varying float vU;
  varying float vK;
  varying vec2 vUv;
  void main() {
    vU = aU; vK = aK; vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,f0=`
  uniform float uTime;
  uniform float uBeat;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform float uOn;
  uniform float uLure;
  varying float vU;
  varying float vK;
  varying vec2 vUv;
  float h1(float n) { return fract(sin(n * 91.7) * 43758.5453); }
  void main() {
    vec3 col;
    if (vK > 0.5 && vK < 1.5) {
      // side screens: a spectrum of bars jumping to the beat, under a scrolling colour field
      float bars = 14.0;
      float bi = floor(vUv.x * bars);
      float lvl = 0.25 + 0.7 * h1(bi + floor(uBeat * 2.0) * 13.0 + vU * 7.0) * (0.6 + 0.4 * pow(1.0 - fract(uBeat), 2.0));
      float cell = step(fract(vUv.x * bars), 0.82) * step(fract(vUv.y * 22.0), 0.75);
      float lit = step(vUv.y, lvl) * cell;
      vec3 field = mix(uA, uB, vUv.y) * 0.12;
      col = field + mix(uB, uA, vUv.y) * lit * 1.4;
      col += vec3(1.0) * step(abs(vUv.y - lvl), 0.02) * cell * 0.8;
      // a frame
      vec2 e = min(vUv, 1.0 - vUv);
      col = mix(col, vec3(0.03), step(min(e.x * 5.2, e.y * 9.2), 0.18));
    } else {
      // trim: dashes chasing along the strip, colour sliding between the show's two, white on the beat
      float chase = 0.5 + 0.5 * sin(vU * 1.3 - uTime * 6.0);
      float dash = step(0.35, fract(vU * 2.2 - uTime * 1.5));
      float pulse = pow(1.0 - fract(uBeat), 3.0);
      col = mix(uA, uB, 0.5 + 0.5 * sin(vU * 0.25 + uTime)) * (0.35 + 0.9 * chase * dash);
      col += vec3(1.0, 0.9, 0.8) * pulse * 0.35;
      // the lure runs along it like a fuse
      col += vec3(1.0, 0.85, 0.6) * uLure * 2.0 * exp(-pow(vU - uLure * 40.0, 2.0) * 0.08);
      if (vK > 1.5) col *= 1.15;
    }
    gl_FragColor = vec4(col * uOn, 1.0);
  }
`,p0=`
  varying float vAlong;
  varying float vAcross;
  varying vec3 vC;
  void main() {
    vAlong = -position.y;
    vAcross = position.x * 2.0;
    #ifdef USE_INSTANCING_COLOR
      vC = instanceColor;
    #else
      vC = vec3(1.0);
    #endif
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,m0=`
  varying float vAlong;
  varying float vAcross;
  varying vec3 vC;
  void main() {
    float core = exp(-vAcross * vAcross * 18.0);
    float fall = 1.0 - smoothstep(0.55, 1.0, vAlong);
    gl_FragColor = vec4(vC * core * fall, 1.0);
  }
`,h0=`
  uniform vec3 uA; uniform vec3 uB; uniform float uTime; uniform float uOn; varying vec2 vUv;
  void main(){
    vec2 p = (vUv - vec2(0.5, 0.55)) * vec2(1.0, 1.35);
    float a = exp(-dot(p, p) * 7.0);
    // the rays of light breaking up through the haze behind the rig
    float ang = atan(p.y, p.x);
    float rays = 0.6 + 0.4 * sin(ang * 11.0 + uTime * 0.4) * sin(ang * 5.0 - uTime * 0.25);
    vec3 c = mix(uA, uB, vUv.x + 0.25 * sin(uTime * 0.5));
    gl_FragColor = vec4(c * a * rays * 0.17 * uOn, 1.0);
  }
`,g0=`/models/pronite-stage.glb`;F.preload(g0),nn(()=>F.clear(g0));var _0={launchers:[]};function v0(e,t){let n=e.clone(!0),r=[],i=new R({color:`#ffffff`,toneMapped:!1}),a=new R({color:new A(3.2,3,2.6),toneMapped:!1}),o=new Map,s={alu:.17,steel:.1,brass:.16,grille:.09,deck_top:.1,tape:.16,flame_red:.1},c=[],l=[],u=[],d=[],f=[],p=e=>{let n=e.name,c=o.get(n),l;if(c)return c;if(n===`glow`)l=i;else if(n===`lens`)l=a;else{let i=e;if(t){let e=new R({color:i.color});return e.name=n,r.push({mat:e,k:s[n]??.035,base:i.color.clone()}),o.set(n,e),e}let a=new C({color:i.color,metalness:i.metalness,roughness:i.roughness,envMapIntensity:1.1});a.name=n,r.push({mat:a,k:s[n]??.035}),l=a}return o.set(n,l),l};n.traverse(e=>{let t=e;t.isMesh&&(t.material=Array.isArray(t.material)?t.material.map(p):p(t.material),t.frustumCulled=!0);let n=/^head_(\d+)$/.exec(e.name);n&&(c[+n[1]]=e);let r=/^flame_(\d+)$/.exec(e.name);r&&(l[+r[1]]=e.position);let i=/^co2_(\d+)$/.exec(e.name);i&&(u[+i[1]]=e.position);let a=/^launcher_(\d+)$/.exec(e.name);a&&(d[+a[1]]=e.position),(r||i||a)&&f.push(e)}),f.forEach(e=>e.parent?.remove(e));let m=new I(0,1,0);return _0.launchers=d.map(e=>e.clone().applyAxisAngle(m,w1).add(new I(...C1))),{root:n,lit:r,glow:i,heads:c,flames:l,co2:u}}var y0=`
  attribute vec2 aFx;
  varying vec2 vUv;
  varying float vEnv;
  varying float vSeed;
  void main() {
    vUv = uv; vEnv = aFx.x; vSeed = aFx.y;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,b0=`
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
`,x0=`
  uniform float uTime;
  varying vec2 vUv;
  varying float vEnv;
  varying float vSeed;
  ${b0}
  void main() {
    float x = (vUv.x - 0.5) * 2.0;
    float y = vUv.y;
    // a tongue: wide at the nozzle, licking to a point, swaying as it climbs
    float sway = (vnoise(vec2(y * 3.0 - uTime * 4.0, vSeed * 9.0)) - 0.5) * 0.9 * y;
    float w = mix(0.82, 0.1, pow(y, 0.75));
    float d = abs(x - sway) / max(w, 0.02);
    float body = smoothstep(1.0, 0.15, d);
    float turb = vnoise(vec2(x * 2.5 + vSeed * 5.0, y * 4.0 - uTime * 7.0)) * 0.6 + vnoise(vec2(x * 6.0, y * 9.0 - uTime * 12.0)) * 0.4;
    float tip = 1.0 - smoothstep(0.5, 1.0, y + (turb - 0.5) * 0.7);
    float f = body * tip * smoothstep(0.0, 0.05, y);
    vec3 cool = vec3(0.75, 0.1, 0.02);
    vec3 mid = vec3(1.0, 0.5, 0.1);
    vec3 hot = vec3(1.0, 0.93, 0.65);
    vec3 col = mix(cool, mid, smoothstep(0.05, 0.5, f + (1.0 - y) * 0.25));
    col = mix(col, hot, smoothstep(0.5, 0.95, f * (1.0 - y * 0.55)));
    gl_FragColor = vec4(col * f * vEnv * 2.4, 1.0);
  }
`,S0=`
  uniform float uTime;
  uniform vec3 uTint;
  varying vec2 vUv;
  varying float vEnv;
  varying float vSeed;
  ${b0}
  void main() {
    float x = (vUv.x - 0.5) * 2.0;
    float y = vUv.y;
    // a plume: a tight jet at the mouth billowing wider and thinner with height
    float w = 0.18 + 0.8 * pow(y, 0.6);
    float n = vnoise(vec2(x * 3.0 + vSeed * 7.0, y * 4.0 - uTime * 2.2)) * 0.65 + vnoise(vec2(x * 7.0, y * 8.0 - uTime * 3.5)) * 0.35;
    float body = smoothstep(1.0, 0.2, abs(x) / w + (n - 0.5) * 0.7);
    float fade = (1.0 - smoothstep(0.35, 1.0, y)) * smoothstep(0.0, 0.04, y);
    float a = body * fade * (0.55 + 0.45 * n);
    gl_FragColor = vec4((vec3(0.55, 0.62, 0.7) + uTint * 0.9) * a * vEnv * 0.5, 1.0);
  }
`;function C0(e,t){let n=Math.floor(t/8);if(n%4==3)return 0;let r=t%8,i=n%2==0?e>=8?.3:0:e>=8?4.4:.4+e*.42,a=n%2==0?1.6:1,o=r-i;return o<0||o>a?0:Math.min(1,o/.07)*(1-o/a)**.55}function w0(e,t){let n=Math.floor(t/8),r=t%8,i=n%4==3,a=i?e*.05:4,o=i?2.4:1.5,s=r-a;return s<0||s>o?0:Math.min(1,s/.12)*(1-s/o)**.7}var T0=`/assets/design/logo.webp`;function E0({quality:e}){let t=p(pn,T0),n=e===`low`?4:e===`medium`?8:10,r=e===`low`?0:e===`medium`?6:8,a=F(g0),o=X.useMemo(()=>v0(a.scene,e!==`high`),[a,e]);X.useEffect(()=>()=>{o.lit.forEach(e=>e.mat.dispose()),o.glow.dispose()},[o]);let s=Z(()=>{let e=()=>O([new N(1,1).translate(0,.5,0),new N(1,1).translate(0,.5,0).rotateY(Math.PI/2)]),t=go(9),n=n=>{let r=e(),i=new Float32Array(n*2);for(let e=0;e<n;e++)i[e*2+1]=t();return r.setAttribute(`aFx`,new ae(i,2)),r},r={vertexShader:y0,transparent:!0,depthWrite:!1,blending:2,side:2,fog:!1,toneMapped:!1};return{flameGeo:n(o.flames.length),mistGeo:n(o.co2.length),flameMat:new z({...r,fragmentShader:x0,uniforms:{uTime:{value:0}}}),mistMat:new z({...r,fragmentShader:S0,uniforms:{uTime:{value:0},uTint:{value:new A}}})}}),c=X.useRef(null),l=X.useRef(null),u=Z(()=>{let e=go(55),n=new N(n0,r0),r=new z({vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:s0,uniforms:{uAtlas:{value:o0()},uTime:{value:0},uSlot:{value:0},uGlitch:{value:0},uA:{value:a0[0].clone()},uB:{value:a0[1].clone()},uOn:{value:1}},toneMapped:!1}),i=u0(),a=new z({vertexShader:d0,fragmentShader:f0,uniforms:{uTime:{value:0},uBeat:{value:0},uA:{value:new A},uB:{value:new A},uOn:{value:1},uLure:{value:0}},side:2,toneMapped:!1}),o=document.createElement(`canvas`);o.width=1024,o.height=1536;let s=o.getContext(`2d`);s.scale(2,2);let c=(e,t,n,r,i)=>{let a=s.createLinearGradient(0,0,0,768);a.addColorStop(0,`#${r.getHexString()}`),a.addColorStop(1,`#${i.getHexString()}`),s.fillStyle=`#0b0710`,s.fillRect(e,0,256,768),s.fillStyle=a,s.fillRect(e+14,14,228,740),s.fillStyle=`#0b0710`,s.fillRect(e+24,24,208,720),s.fillStyle=a,s.textAlign=`center`,s.textBaseline=`middle`,s.font=`120px "Honey Star", "Pirata One", Georgia, serif`;let o=[...t];o.forEach((t,n)=>s.fillText(t,e+128,110+n*(520/Math.max(o.length-1,1)))),s.font=`34px "Honey Star", "Pirata One", Georgia, serif`,s.fillStyle=`#ffffff`,s.fillText(n,e+128,715)},l=()=>{c(0,`ELAN`,`PRO-NITE`,a0[0],a0[3]),c(256,`NVISION`,`PRO-NITE`,a0[1],a0[2])};l();let u=new vt(o);u.colorSpace=L,u.anisotropy=en(8),Promise.resolve(document.fonts?.load(`120px "Honey Star"`)).catch(()=>void 0).then(()=>{l(),u.needsUpdate=!0});let d=e=>{let t=new N(3.4,10.2,4,12).translate(e?-12.6:12.6,20.6,-3.6),n=t.attributes.uv;for(let t=0;t<n.count;t++)n.setX(t,n.getX(t)*.5+(e?0:.5));return t},f=O([d(!0),d(!1)]),p=wr(new R({map:u,side:2,color:new A(1.25,1.25,1.25)}),.1,.6,!0),m=new N(8,3.9),h=t.clone();h.colorSpace=L,h.needsUpdate=!0;let g=new R({map:h,transparent:!0,color:new A(2.4,2.1,1.8),toneMapped:!1,depthWrite:!1}),_=new x(.004,.16,1,18,1,!0).translate(0,-.5,0),v=new z({vertexShader:c0,fragmentShader:l0,uniforms:{uTime:{value:0}},transparent:!0,depthWrite:!1,blending:2,side:0,fog:!1}),y=O([new N(.5,1).translate(0,-.5,0),new N(.5,1).translate(0,-.5,0).rotateY(Math.PI/2)]),b=new z({vertexShader:p0,fragmentShader:m0,transparent:!0,depthWrite:!1,blending:2,side:2,fog:!1,toneMapped:!1}),S=new N(90,62),C=new z({vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:h0,uniforms:{uA:{value:new A},uB:{value:new A},uTime:{value:0},uOn:{value:1}},transparent:!0,depthWrite:!1,blending:2,fog:!1}),w=new N(56,30).rotateX(-Math.PI/2),T=new z({vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        uniform vec3 uA; uniform vec3 uB; varying vec2 vUv;
        void main(){
          vec2 p = (vUv - vec2(0.5, 0.75)) * vec2(1.0, 1.6);
          float a = exp(-dot(p, p) * 5.0);
          gl_FragColor = vec4(mix(uA, uB, vUv.x) * a * 0.16, 1.0);
        }`,uniforms:{uA:{value:new A},uB:{value:new A}},transparent:!0,depthWrite:!1,blending:2,fog:!1}),E=[];for(let t=0;t<0;t++)E.push({x:(e()-.5)*36,z:11.5+e()*12,s:.9+e()*.25,flip:e()<.5,up:e()<.3});let D=document.createElement(`canvas`);D.width=256,D.height=256;let k=D.getContext(`2d`);k.fillStyle=`#fff`;for(let e of[0,128])k.beginPath(),k.ellipse(e+64,40,20,24,0,0,Math.PI*2),k.fill(),k.beginPath(),k.moveTo(e+18,256),k.bezierCurveTo(e+14,120,e+30,72,e+64,70),k.bezierCurveTo(e+98,72,e+114,120,e+110,256),k.fill();k.lineWidth=13,k.lineCap=`round`,k.strokeStyle=`#fff`,k.beginPath(),k.moveTo(162,100),k.lineTo(142,6),k.moveTo(222,100),k.lineTo(246,10),k.stroke();let j=new vt(D),M=new N(.9,1.8).translate(0,.9,0),ee=new R({color:`#030205`,alphaMap:j,alphaTest:.5,side:2}),P=(e,t)=>{let n=e.attributes.uv;for(let e=0;e<n.count;e++)n.setX(e,(n.getX(e)+t)*.5);return e},te=P(M.clone(),1);return P(M,0),{screenGeo:n,screenMat:r,stripGeo:i,stripMat:a,bannerGeo:f,bannerMat:p,logoGeo:m,logoMat:g,beamGeo:_,beamMat:v,laserGeo:y,laserMat:b,auraGeo:S,auraMat:C,washGeo:w,washMat:T,crowdDown:E.filter(e=>!e.up),crowdUp:E.filter(e=>e.up),figGeo:M,figUpGeo:te,figMat:ee}}),d=X.useRef(null),f=X.useRef(null),m=X.useRef(null),_=X.useRef(null);X.useLayoutEffect(()=>{let e=new D;for(let[t,n]of[[m.current,u.crowdDown],[_.current,u.crowdUp]])t&&(n.forEach((n,r)=>{e.position.set(n.x,0,n.z),e.scale.set(n.flip?-n.s:n.s,n.s,n.s),e.updateMatrix(),t.setMatrixAt(r,e.matrix)}),t.instanceMatrix.needsUpdate=!0,t.computeBoundingSphere());for(let e=0;e<n;e++)d.current?.setColorAt(e,new A(0,0,0));for(let e=0;e<r;e++)f.current?.setColorAt(e,new A(0,0,0))},[u,n,r]);let v=X.useMemo(()=>new D,[]),y=X.useMemo(()=>new A,[]),b=X.useMemo(()=>new A,[]),S=X.useMemo(()=>new A,[]),C=X.useMemo(()=>new A(`#3dff7a`),[]),w=X.useRef(-1);return h(({clock:e,camera:t})=>{if(!xn(t))return;let a=S1?12:e.elapsedTime;if(a-w.current<1/30&&!S1)return;w.current=a;let p=a*124/60,m=Math.floor(p/8),h=Math.floor(p/16)%4;y.copy(a0[m%a0.length]),b.copy(a0[(m+2)%a0.length]);let _=.25+.75*i.lights,x=us()-ls.t0,T=x>0&&x<1.6?Math.sin(x/1.6*Math.PI):0,E=u.screenMat.uniforms;E.uTime.value=a,E.uA.value.copy(y),E.uB.value.copy(b);let D=a/4.5%3;E.uSlot.value=Math.floor(D);let O=D%1;E.uGlitch.value=S1?0:O<.08||O>.96?1:Math.sin(a*7.1)>.985?.6:0,E.uOn.value=1.15*_;let k=u.stripMat.uniforms;k.uTime.value=a,k.uBeat.value=S1?.5:p,k.uA.value.copy(y),k.uB.value.copy(b),k.uOn.value=1.5*_,k.uLure.value=x>0&&x<1.4?x/1.4:0;let A=u.auraMat.uniforms;A.uA.value.copy(y),A.uB.value.copy(b),A.uTime.value=a,A.uOn.value=_*(.85+.15*(1-p%1)**2),u.washMat.uniforms.uA.value.copy(y).multiplyScalar(_),u.washMat.uniforms.uB.value.copy(b).multiplyScalar(_),S.copy(y).lerp(b,.5).multiplyScalar(_);let j=0;for(let e=0;e<o.flames.length;e++)j=Math.max(j,C0(e,S1?0:p));for(let e of o.lit){let t=e.base?e.mat.color.copy(e.base).multiplyScalar(.8):e.mat.emissive.setScalar(0);t.r+=S.r*e.k+j*e.k*.9,t.g+=S.g*e.k+j*e.k*.35,t.b+=S.b*e.k}o.glow.color.copy(S).multiplyScalar(1.7*function(e){return .55+.45*(1-e%1)**2.5}(p));let M=!S1&&p%32<2&&Math.floor(p*4)%2==0?2:1,N=.75+.25*(1-p%1)**3,ee=d.current;for(let e of o.heads)e?.rotation.set(-(Math.PI-.12),0,0);if(ee?.instanceColor){for(let e=0;e<n;e++){let t=n>1?e/(n-1):.5,r=e*.7,i,a;h===0?(i=-(Math.PI-.25),a=(t-.5)*1.4+Math.sin(p*.25+r)*.15):h===1?(i=-.75+Math.sin(p*.5+r)*.2,a=Math.sin(p*.5+(e%2?0:Math.PI))*.6):h===2?(i=-(Math.PI-.6+Math.sin(p*.5+r)*.45),a=Math.cos(p*.5+r)*.5):(i=-(Math.PI-.1-Math.abs(Math.sin(p*.125))*.4),a=(e%2?1:-1)*(.25+.25*Math.sin(p*.25))),T>0&&(i=g.lerp(i,-.15,T),a=g.lerp(a,1.42,T));let s=o.heads[n>1?Math.round(e*9/(n-1)):4];s?(v.position.copy(s.position),s.rotation.set(i,0,a)):v.position.set((t-.5)*26,27.4,1.6),v.rotation.set(i,0,a);let c=36+e%3*7;v.scale.set(c*.48,c,c*.48),v.updateMatrix(),ee.setMatrixAt(e,v.matrix),S.copy(e%2?y:b).multiplyScalar(_*N*M*1.3),ee.setColorAt(e,S)}ee.instanceMatrix.needsUpdate=!0,ee.instanceColor.needsUpdate=!0,u.beamMat.uniforms.uTime.value=a}let P=c.current;if(P){let e=P.geometry.getAttribute(`aFx`);for(let t=0;t<o.flames.length;t++){let n=S1?0:C0(t,p),r=t>=8,i=(r?7.5:5.2)*(.35+.65*n),a=(r?2.6:1.7)*(.6+.4*n),s=o.flames[t];v.position.set(s.x,s.y,s.z),v.rotation.set(0,0,0),v.scale.set(n>.015?a:1e-4,n>.015?i:1e-4,n>.015?a:1e-4),v.updateMatrix(),P.setMatrixAt(t,v.matrix),e.setX(t,n)}P.instanceMatrix.needsUpdate=!0,e.needsUpdate=!0}let te=l.current;if(te){let e=te.geometry.getAttribute(`aFx`);for(let t=0;t<o.co2.length;t++){let n=S1?0:w0(t,p),r=o.co2[t];v.position.set(r.x,r.y,r.z),v.rotation.set(0,0,0);let i=n>.015;v.scale.set(i?3.4*(.5+.5*n):1e-4,i?9*(.4+.6*n):1e-4,i?3.4*(.5+.5*n):1e-4),v.updateMatrix(),te.setMatrixAt(t,v.matrix),e.setX(t,n)}te.instanceMatrix.needsUpdate=!0,e.needsUpdate=!0,s.mistMat.uniforms.uTime.value=a,s.mistMat.uniforms.uTint.value.copy(S.copy(y).lerp(b,.5).multiplyScalar(_))}s.flameMat.uniforms.uTime.value=a;let ne=f.current;if(ne?.instanceColor){let e=Math.floor(p/8)%3,t=+(e!==1||T>0);for(let n=0;n<r;n++){let i=r>1?n/(r-1):.5,a=-.35+(i-.5)*1.1+Math.sin(p*.5)*.3,o=-(Math.PI-.5-.25*Math.sin(p*.25+i*3));e===2&&(a=-.3+(i-.5)*1.5,o=-(Math.PI-.15-.35*(.5+.5*Math.sin(p*Math.PI*.5)))),T>0&&(o=g.lerp(o,-.2,T),a=g.lerp(a,1.42,T)),v.position.set((i-.5)*6,27.139999999999997,-1.2),v.rotation.set(o,0,a),v.scale.set(1,44,1),v.updateMatrix(),ne.setMatrixAt(n,v.matrix);let s=e===2?Math.floor(p*2+n)%2==0?1:.15:1;ne.setColorAt(n,S.copy(n%3==0?b:C).multiplyScalar(t*s*_*.9))}ne.instanceMatrix.needsUpdate=!0,ne.instanceColor.needsUpdate=!0}}),Q.jsxs(`group`,{position:C1,rotation:[0,w1,0],children:[Q.jsx(`mesh`,{geometry:u.auraGeo,material:u.auraMat,position:[0,22.4,-9],renderOrder:-1}),Q.jsx(`primitive`,{object:o.root}),Q.jsx(`mesh`,{geometry:u.screenGeo,material:u.screenMat,position:[0,i0,-4.2]}),Q.jsx(`mesh`,{geometry:u.stripGeo,material:u.stripMat}),Q.jsx(`mesh`,{geometry:u.bannerGeo,material:u.bannerMat}),Q.jsx(`mesh`,{geometry:u.logoGeo,material:u.logoMat,position:[0,28.5,1.2]}),e!==`low`&&Q.jsx(`mesh`,{geometry:u.washGeo,material:u.washMat,position:[0,.05,13],renderOrder:1}),u.crowdDown.length>0&&Q.jsx(`instancedMesh`,{ref:m,args:[u.figGeo,u.figMat,u.crowdDown.length]}),u.crowdUp.length>0&&Q.jsx(`instancedMesh`,{ref:_,args:[u.figUpGeo,u.figMat,u.crowdUp.length]}),Q.jsx(`instancedMesh`,{ref:c,args:[s.flameGeo,s.flameMat,o.flames.length],frustumCulled:!1,renderOrder:8}),Q.jsx(`instancedMesh`,{ref:l,visible:e!==`low`,args:[s.mistGeo,s.mistMat,o.co2.length],frustumCulled:!1,renderOrder:5}),Q.jsx(`instancedMesh`,{ref:d,args:[u.beamGeo,u.beamMat,n],frustumCulled:!1,renderOrder:6}),r>0&&Q.jsx(`instancedMesh`,{ref:f,args:[u.laserGeo,u.laserMat,r],frustumCulled:!1,renderOrder:6})]})}var ev=9,tv=150;function nv({quality:e}){let t=e===`low`?90:tv,n=Z(()=>{let e=go(404),n=ev*t,r=new Float32Array(n*3),i=new Float32Array(n),a=new Float32Array(n);for(let n=0;n<ev;n++)for(let o=0;o<t;o++){let s=n*t+o,c=1-2*(o+.5)/t,l=Math.sqrt(1-c*c),u=o*2.399963+n;r.set([Math.cos(u)*l,c,Math.sin(u)*l],s*3),i[s]=n,a[s]=e()}let o=new S;return o.setAttribute(`position`,new b(new Float32Array(n*3),3)),o.setAttribute(`aDir`,new b(r,3)),o.setAttribute(`aBurst`,new b(i,1)),o.setAttribute(`aSeed`,new b(a,1)),{geo:o,mat:new z({vertexShader:`
        attribute vec3 aDir; attribute float aBurst; attribute float aSeed;
        uniform float uTime; uniform float uStart[${ev}]; uniform vec3 uOrigin[${ev}]; uniform vec3 uBase[${ev}];
        uniform vec3 uColor[${ev}]; uniform vec3 uColor2[${ev}];
        uniform float uScale;
        varying vec3 vC; varying float vA;
        void main() {
          int b = int(aBurst + 0.5);
          float start = uStart[b]; vec3 origin = uOrigin[b]; vec3 base = uBase[b];
          // two colours per shell, split between the sparks
          vec3 c = mix(uColor[b], uColor2[b], step(0.55, aSeed));
          float age = uTime - start;
          float rise = 1.05;
          vec3 p;
          float a = 0.0;
          float size = 0.0;
          if (age > 0.0 && age < rise) {
            // the shell climbing from its mortar tube: a bright head and a short tail of sparks behind it
            float tail = aSeed < 0.07 ? aSeed / 0.07 : 0.0;
            float k = clamp(age / rise - tail * 0.16, 0.0, 1.0);
            p = mix(base, origin, 1.0 - (1.0 - k) * (1.0 - k));
            p += (tail > 0.0 ? vec3(sin(aSeed * 91.0), 0.0, cos(aSeed * 57.0)) * 0.25 * tail : vec3(0.0));
            a = aSeed < 0.07 ? (1.0 - tail) : 0.0;
            size = 1.3 - 0.7 * tail;
            c = vec3(1.0, 0.8, 0.5);
          } else if (age >= rise && age < rise + 3.0) {
            float e = age - rise;
            float sp = 21.0 * (0.8 + 0.4 * aSeed);
            p = origin + aDir * sp * (1.0 - exp(-e * 2.2)) / 2.2 + vec3(0.0, -2.6 * e * e, 0.0);
            a = (1.0 - e / 3.0);
            a *= a;
            // the tail end crackles
            a *= e > 1.7 ? step(0.5, fract(aSeed * 31.0 + uTime * 9.0)) : 1.0;
            size = 1.1 * (1.0 - 0.4 * e / 3.0);
            c = mix(vec3(1.0, 0.95, 0.85), c, smoothstep(0.0, 0.3, e));
          } else {
            p = vec3(0.0, -9999.0, 0.0);
          }
          vC = c * 6.0;
          vA = a;
          vec4 mv = viewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = size * uScale / max(-mv.z, 1.0);
        }`,fragmentShader:`
        varying vec3 vC; varying float vA;
        void main() {
          float r = length(gl_PointCoord - 0.5) * 2.0;
          float d = exp(-r * r * 5.0);
          if (vA * d < 0.004) discard;
          gl_FragColor = vec4(vC * d * vA, 1.0);
        }`,uniforms:{uTime:{value:0},uStart:{value:Array(ev).fill(-99)},uOrigin:{value:Array.from({length:ev},()=>new I)},uBase:{value:Array.from({length:ev},()=>new I)},uColor:{value:Array.from({length:ev},()=>new A)},uColor2:{value:Array.from({length:ev},()=>new A)},uScale:{value:900}},transparent:!0,depthWrite:!1,blending:2,fog:!1,toneMapped:!1})}}),r=X.useRef([]),i=X.useRef(null),a=X.useRef(0),o=X.useRef(-1);X.useEffect(()=>{let e=e=>{let t=e.target?.closest(`a, button`);if(!t)return;let n=(t.textContent??``).toLowerCase(),i=t.getAttribute(`href`)??``;if(!n.includes(`register`)&&!t.classList.contains(`ticket-btn`)&&!t.classList.contains(`reg-art`)&&!/register|#tickets/i.test(i))return;let a=performance.now()/1e3;for(let e=0;e<5;e++)r.current.push({at:a+e*.38+Math.random()*.15,sound:!0})};return document.addEventListener(`click`,e,!0),()=>document.removeEventListener(`click`,e,!0)},[]);let s=X.useMemo(()=>new I(C1[0],C1[1]+t0,C1[2]),[]);return h(({clock:t,size:c,viewport:l,camera:u})=>{let d=n.mat.uniforms,f=performance.now()/1e3,p=t.elapsedTime;if(d.uTime.value=p,d.uScale.value=c.height*l.dpr,!S1&&e!==`low`&&xn(u)){let e=Math.floor((p*124/60-2)/32);if(o.current<0)o.current=e;else if(e!==o.current){o.current=e;for(let e=0;e<7;e++)r.current.push({at:f+e*.34+Math.random()*.12,sound:!1})}}for(;r.current.length&&r.current[0].at<=f;){let e=r.current.shift(),t=a.current++%ev;d.uStart.value[t]=p;let n=Math.random,i=_0.launchers,o=i.length?i[Math.floor(n()*i.length)]:s;d.uBase.value[t].copy(o),d.uOrigin.value[t].set(o.x+(n()-.5)*22,o.y+24+n()*20,o.z+(n()-.2)*14);let c=a0[Math.floor(n()*a0.length)];d.uColor.value[t].copy(c),d.uColor2.value[t].copy(n()<.5?c:a0[Math.floor(n()*a0.length)]).lerp(new A(1,.9,.7),.15),e.sound&&window.setTimeout(()=>lr.firework(),1050)}i.current&&(i.current.visible=d.uStart.value.some(e=>p-e<4.2))}),Q.jsx(`points`,{ref:i,geometry:n.geo,material:n.mat,frustumCulled:!1,renderOrder:7,visible:!1})}var rv=`/models/midway.glb`;F.preload(rv),nn(()=>F.clear(rv));var iv=new I(355,184,-411).sub(new I(0,G+2,168)).normalize(),av=xt()===`low`?4:8,ov={carousel:[21.6,149.4],swing:[-31,148],teacups:[-20.7,123.8]},sv=`
  varying vec3 vW;
  varying vec3 vN;
  varying vec2 vUv;
  #include <fog_pars_vertex>
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    vec4 mvPosition = viewMatrix * w;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,cv=`
  uniform sampler2D uMap;
  uniform vec3 uTint;
  uniform float uHasMap;
  uniform vec3 uAmb;
  uniform vec3 uMoonC;
  uniform vec3 uMoonD;
  uniform vec3 uPtP[${av}];
  uniform vec3 uPtC[${av}];
  uniform float uGround;
  uniform float uLight;
  varying vec3 vW;
  varying vec3 vN;
  varying vec2 vUv;
  #include <common>
  #include <fog_pars_fragment>
  void main() {
    vec3 alb = uTint;
    if (uHasMap > 0.5) alb *= texture2D(uMap, vUv).rgb;
    vec3 N = normalize(vN);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(cameraPosition - vW);
    // night: a cold ambient from the sky, warmer from the lit dirt below
    float up = N.y * 0.5 + 0.5;
    vec3 E = uAmb * mix(vec3(1.25, 0.9, 0.75), vec3(0.8, 0.9, 1.25), up);
    E += uMoonC * max(dot(N, uMoonD), 0.0);
    for (int i = 0; i < ${av}; i++) {
      vec3 L = uPtP[i] - vW;
      float d2 = max(dot(L, L), 0.5);
      L *= inversesqrt(d2);
      // half-Lambert: the bulbs are all round these, so nothing near one goes fully black
      E += uPtC[i] * uLight * (max(dot(N, L), 0.0) * 0.75 + 0.25) / d2;
    }
    // contact shadow: the base of everything sinks into the ground
    float h = vW.y - uGround;
    float ao = mix(0.35, 1.0, smoothstep(0.0, 1.6, h));
    vec3 col = E * alb * ao * RECIPROCAL_PI;
    // the moon catches the silhouettes
    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0) * max(dot(N, uMoonD) * 0.5 + 0.5, 0.0);
    col += uMoonC * rim * 0.05;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,lv=`
  uniform float uPx; // one render pixel's size in metres, one metre from the lens
  varying vec3 vW;
  varying vec3 vL;
  varying vec3 vN;
  #include <fog_pars_vertex>
  void main() {
    vL = position;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vN = normalize(mat3(modelMatrix) * normal);
    // the neon wound up the poles is a tube far thinner than a pixel from the road, so it broke into a crawling
    // dashed line: every tube and bulb grows by half a pixel, which keeps it whole and is nothing up close
    w.xyz += vN * (0.5 * uPx * max(-(viewMatrix * w).z, 0.0));
    vW = w.xyz;
    vec4 mvPosition = viewMatrix * w;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,uv=`
  uniform vec3 uCore;
  uniform vec3 uHalo;
  uniform float uTime;
  uniform float uLight;
  uniform float uSpin;
  varying vec3 vW;
  varying vec3 vL;
  varying vec3 vN;
  #include <common>
  #include <fog_pars_fragment>
  void main() {
    // a chase: round the rides (by angle about their axis), up the poles' spirals (by height)
    float phase = uSpin > 0.5 ? atan(vL.z, vL.x) * 7.0 : vW.y * 2.6 + vW.x * 0.3 + vW.z * 0.3;
    float chase = 0.55 + 0.45 * smoothstep(0.2, 0.9, sin(phase - uTime * 3.2));
    // glass: a hot core where it faces you, a warmer rim
    vec3 V = normalize(cameraPosition - vW);
    float face = abs(dot(normalize(vN), V));
    vec3 c = mix(uHalo, uCore, smoothstep(0.35, 0.95, face));
    gl_FragColor = vec4(c * chase * uLight * 2.6, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,dv=new B;function fv({quality:e}){let{scene:t}=F(rv),n=X.useMemo(()=>Tt(),[]),r=X.useMemo(()=>{let e=t.clone(!0),n=new A(U.lightCore),r=new A(V(U.lightCore,U.lightHalo,.7)),i=[],a={value:.002},o=[],c=new Map,l=new Map,u=new I;for(let[t,[n,r]]of Object.entries(ov))for(let i of[t,`${t}_base`]){let t=e.getObjectByName(i);t&&t.position.set(n,t.position.y,r)}e.updateMatrixWorld(!0);let d={uAmb:{value:new A(.13,.11,.2)},uMoonC:{value:new A(U.fill).multiplyScalar(.55)},uMoonD:{value:iv.clone()},uPtP:{value:Array.from({length:av},()=>new I(0,-999,0))},uPtC:{value:Array.from({length:av},()=>new A(0,0,0))},uGround:{value:G},uLight:{value:1}},f=new Set;e.traverse(e=>{let t=e;if(!t.isMesh)return;let p=t.material,m=/neon/i.test(p.name),h=Object.keys(ov).some(t=>e.parent?.name===t||e.name===t);if(m){let e=t.geometry.getAttribute(`position`);for(let n=0;n<e.count;n+=3){u.fromBufferAttribute(e,n).applyMatrix4(t.matrixWorld);let r=`${Math.round(u.x/7)},${Math.round(u.z/7)}`,i=l.get(r)??{n:0,p:new I};i.n++,i.p.add(u),l.set(r,i)}}let g=`${p.uuid}${m&&h?`:spin`:``}`,_=c.get(g);if(!_){if(m)_=new z({vertexShader:lv,fragmentShader:uv,uniforms:{...mt.merge([s.fog,{uCore:{value:n},uHalo:{value:r},uTime:{value:0},uLight:{value:1},uSpin:{value:+!!h}}]),uPx:a},fog:!0}),i.push(_),h&&f.add(g);else{let e=p.map;e&&(e.anisotropy=en(16),e.magFilter=ht,e.minFilter=_t,e.generateMipmaps=!0,e.needsUpdate=!0);let t=/glass/i.test(p.name);_=new z({vertexShader:sv,fragmentShader:cv,uniforms:{...mt.clone(s.fog),...d,uMap:{value:e??null},uHasMap:{value:e&&!t?1:0},uTint:{value:t?new A(.04,.05,.07):new A(1,1,1)}},fog:!0,side:2}),o.push(_)}c.set(g,_)}t.material=_,t.layers.set(mn.outside),t.frustumCulled=!0});let p=[...l.values()].sort((e,t)=>t.n-e.n).slice(0,av),m=new A(U.lightHalo);p.forEach((e,t)=>{d.uPtP.value[t].copy(e.p.multiplyScalar(1/e.n)).y+=.8,d.uPtC.value[t].copy(m).multiplyScalar(40+Math.min(e.n,600)*.12)});let h=[],g=(t,n)=>{let r=e.getObjectByName(t);r&&h.push({node:r,speed:n})};return g(`carousel`,.32),g(`swing`,-.55),g(`teacups`,.7),{root:e,bulbs:i,props:o,shared:d,spinners:h,px:a}},[t]);return X.useLayoutEffect(()=>{let e=r.root.getObjectByName(`ground`);e&&(e.visible=!1)},[r,e]),X.useLayoutEffect(()=>()=>{r.bulbs.forEach(e=>e.dispose()),r.props.forEach(e=>e.dispose())},[r]),h(({clock:e,camera:t,gl:a},o)=>{if(!xn(t))return;let s=t;r.px.value=2*Math.tan(g.degToRad(s.fov)/2)/Math.max(a.getDrawingBufferSize(dv).y,1);let c=n?0:e.elapsedTime,l=K.beat.outro,u=(.2+.8*i.lights)*(.4+.6*i.flicker)*(1-.5*l);r.shared.uLight.value=u;for(let e of r.bulbs)e.uniforms.uTime.value=c,e.uniforms.uLight.value=u;if(!n)for(let e of r.spinners)e.node.rotation.y+=e.speed*Math.min(o,.1)}),Q.jsx(`primitive`,{object:r.root})}typeof window<`u`&&Tt(),H(U.bg,1.6),U.metal,V(U.text,`#c9b79a`,.4);function pv(){let e=Z(()=>{let e=[];for(let t=0;t<=20;t++){let n=t/20,r=n*Math.PI;e.push(new B(Math.sin(r)*.32*(.75+.25*n),-Math.cos(r)*.4-.05*(1-n)))}return e.push(new B(.03,-.47),new B(0,-.49)),{skin:new it(e.reverse(),28),mat:new C({color:U.hot,roughness:.28,metalness:0,emissive:H(U.hot,.22),emissiveIntensity:.6}),string:new S().setFromPoints(Array.from({length:16},(e,t)=>new I(Math.sin(t*.9)*.03,-.5-t*.09,0))),line:new ge({color:V(U.text,U.metal,.4),transparent:!0,opacity:.6})}}),t=X.useRef(null),n=X.useMemo(()=>Tt(),[]);return h(({clock:e})=>{let r=t.current;if(!r)return;let a=e.elapsedTime,o=K.beat.aisle,s=g.lerp(22,70,Math.min(1,o*1.15));r.visible=o>.02&&o<.92&&i.lights>.2,r.position.set(Math.sin(a*.4)*.5+.9,on(s)+2.4+(n?0:Math.sin(a*.9)*.15),s),r.rotation.z=n?0:Math.sin(a*.7)*.12}),Q.jsxs(`group`,{ref:t,visible:!1,children:[Q.jsx(`mesh`,{geometry:e.skin,material:e.mat}),Q.jsxs(`line`,{children:[Q.jsx(`primitive`,{object:e.string,attach:`geometry`}),Q.jsx(`primitive`,{object:e.line,attach:`material`})]})]})}function mv(e,t,n=1024,r=512){let i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`);a.shadowColor=W(U.lightHalo,1),a.shadowBlur=24,a.fillStyle=W(V(U.lightHalo,U.lightCore,.4),.95),a.font=`${Math.round(r*.42)}px "Pirata One", Georgia, serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(e,n/2,r/2);for(let e=0;e<18;e++){let e=n*.15+Math.random()*n*.7;a.fillRect(e,r*.62,3,Math.random()*r*.3)}for(let e=0;e<t;e++){let i=(e+.5)*(n/t)+(Math.random()-.5)*60,o=r*(.15+Math.random()*.7);a.save(),a.translate(i,o),a.rotate((Math.random()-.5)*.8),a.globalAlpha=.55,a.beginPath(),a.ellipse(0,0,26,32,0,0,Math.PI*2),a.fill();for(let e=0;e<4;e++)a.beginPath(),a.ellipse(-21+e*14,-50,6,18,(e-1.5)*.12,0,Math.PI*2),a.fill();a.beginPath(),a.ellipse(32,-6,6,14,.9,0,Math.PI*2),a.fill(),a.restore()}let o=new vt(i);return o.colorSpace=L,o}var hv=[{text:``,hands:6,p:[0,3,11.3],r:0,s:[6,2.2]}];function gv(){let e=Z(()=>({geo:new N(1,1),mats:hv.map(e=>new R({map:mv(e.text,e.hands),transparent:!0,opacity:0,depthWrite:!1,blending:2,toneMapped:!1,fog:!1,side:2}))}));return h(()=>{let t=Math.max(1-i.flicker,(1-i.lights)*.8,K.beat.outro,K.cut*.85),n=Math.min(1,Math.max(0,t-.1)*1.6);e.mats.forEach(e=>e.opacity=n*.9)}),Q.jsx(Q.Fragment,{children:hv.map((t,n)=>Q.jsx(`mesh`,{geometry:e.geo,material:e.mats[n],position:t.p,rotation:[0,t.r,0],scale:[t.s[0],t.s[1],1],renderOrder:7},n))})}var _v=`/models/carousel.glb`;F.preload(_v),nn(()=>F.clear(_v));var vv=J?{boards:Y.wood,red:H(U.signal,.5),bone:V(U.text,U.metal,.3),brass:H(U.metal,.6),under:H(U.surface,.9),rust:H(U.surface,1.1),enamelUnder:H(U.metal,.8),dead:H(U.surface,.6)}:{boards:`#2a1e18`,red:`#7a0c16`,bone:`#d4c9b2`,brass:`#5a4c30`,under:`#3a2618`,rust:`#4a2410`,enamelUnder:`#8a7e6a`,dead:`#181210`},yv=J?new A(V(U.lightCore,U.lightHalo,.4)).multiplyScalar(1.6):new A(1.6,.95,.45),bv={h:0,s:0,l:0},xv=new A;function Sv(e){let t=e.getAttribute(`color`);if(!t||e.userData.repainted)return;e.userData.repainted=!0;let n={red:new A(U.signal),pink:new A(U.interact),bone:new A(U.text),brown:new A(U.metal)},r=new A;for(let e=0;e<t.count;e++){r.setRGB(t.getX(e),t.getY(e),t.getZ(e)),r.getHSL(bv);let i=bv.h<.17||bv.h>.94,a=Math.max(r.r,r.g,r.b);!i||a<.004||(bv.s>.6&&r.g<r.r*.4?xv.copy(n.red):r.r>.3&&r.g<r.r*.85&&r.b<r.r*.85&&r.g/r.r<.8?xv.copy(n.pink):a>.25?xv.copy(n.bone):xv.copy(n.brown),xv.multiplyScalar(a/Math.max(1e-4,xv.r,xv.g,xv.b)),t.setXYZ(e,xv.r,xv.g,xv.b))}t.needsUpdate=!0}var Cv=[new I(-4,24,18),new I(0,24.4,15.5),new I(14.8,24.4,4.7)],wv={k:{value:0},color:{value:new A(U.lightCore)},dirs:{value:Cv.map(()=>new I(0,1,0))}},Tv=new I,Ev=5.6,ey=`/assets/stage/carousel-ao.webp`;function ty({shadows:e,capture:t=!0}){let{scene:n}=F(_v),r=p(pn,ey),a=Z(()=>{var e;m_(r,!1);let t=(e,t,n=0)=>p_(new C({color:e,roughness:t,metalness:n}),r,.8),n={boards:co(t(vv.boards,.86),{scale:.9,mottle:.45,rough:.2}),paint_red:co(t(vv.red,.62),{scale:.7,chips:.16,under:vv.under}),bone:co(t(vv.bone,.72),{scale:.6,chips:.12,under:vv.under,mottle:.25}),enamel:(()=>{let e=co(t(`#ffffff`,.46),{scale:.35,chips:.1,under:vv.enamelUnder,mottle:.18,rough:.2});return e.vertexColors=!0,e})(),brass:co(t(vv.brass,.58,.5),{scale:.4,chips:.2,under:`#2e4a40`,rough:.3}),iron:co(t(`#141214`,.62,.6),{scale:.5,chips:.22,under:vv.rust,rough:.3}),mirror:(e=new C({color:`#9aa0b0`,roughness:.16,metalness:1,aoMap:r}),J&&(e.onBeforeCompile=e=>{e.uniforms.uGlintK=wv.k,e.uniforms.uGlintColor=wv.color,e.uniforms.uGlintDirs=wv.dirs,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uGlintK;
uniform vec3 uGlintColor;
uniform vec3 uGlintDirs[3];`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        vec3 rv = reflect(-normalize(vViewPosition), normal);
        float gl = 0.0;
        for (int i = 0; i < 3; i++) gl += pow(max(dot(rv, uGlintDirs[i]), 0.0), 90.0);
        totalEmissiveRadiance += uGlintColor * gl * uGlintK;`)},e.customProgramCacheKey=()=>`glint`),e),mirror_dead:t(`#060507`,.5),bulb:new R({color:`#ffffff`,toneMapped:!1}),bulb_dead:new C({color:vv.dead,roughness:.3})},i=new ye(128,{type:lt,generateMipmaps:!0,minFilter:_t});return n.mirror.envMap=i.texture,{mats:n,ao:r,reflection:i}}),o=X.useMemo(()=>{let t=n.clone(!0);return t.traverse(t=>{let n=t;if(!n.isMesh)return;let r=n.material.name;n.material=a.mats[r]??a.mats.bone,J&&r===`enamel`&&Sv(n.geometry),n.userData.lookSkip=!0,n.castShadow=e&&!r.startsWith(`bulb`),n.receiveShadow=e}),t},[n,a,e]),s=X.useMemo(()=>{let e=new at(.4,220,a.reflection);return e.layers.set(0),e.layers.enable(1),e},[a]),c=X.useRef(0);h(({gl:e,scene:n,camera:r})=>{let l=a.mats.mirror;if(c.current<6&&t&&n.visible&&i.lights>.97&&i.flicker>.97){let t=c.current++,r=[];n.traverse(e=>{e.visible&&(e.isSkinnedMesh||e.userData.apparition||e===o)&&r.push(e)}),r.forEach(e=>e.visible=!1),o.getWorldPosition(s.position),s.position.y+=1.2,s.updateMatrixWorld(),s.coordinateSystem!==e.coordinateSystem&&(s.coordinateSystem=e.coordinateSystem,s.updateCoordinateSystem());let i=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1,a.reflection.texture.generateMipmaps=t===5,e.setRenderTarget(a.reflection,t,0),e.render(n,s.children[t]),e.setRenderTarget(i,l,u),e.xr.enabled=d,r.forEach(e=>e.visible=!0)}let u=(.15+.85*i.lights)*(.45+.55*i.flicker);l.envMapIntensity=2.1*u,wv.k.value=J?1.4*u*(1-.8*K.cut):0,Cv.forEach((e,t)=>wv.dirs.value[t].copy(e).sub(Tv.setFromMatrixPosition(o.matrixWorld)).normalize().transformDirection(r.matrixWorldInverse)),a.mats.bulb.color.copy(yv).multiplyScalar(u*(1-.9*K.cut))});let l=X.useRef(null),u=X.useRef({a:0});return h(({clock:e},t)=>{if(!l.current||Tt())return;let n=e.elapsedTime,r=Ei(n*.18+4.2),i=.07*g.smoothstep(r,.32,.62)+Math.max(0,Math.sin(n*9))*.004*(r>.3&&r<.4);u.current.a+=Math.min(t,.05)*i,l.current.rotation.y=u.current.a}),Q.jsx(`group`,{ref:l,children:Q.jsx(`primitive`,{object:o})})}var ny={ringmaster:[`THE RINGMASTER`,`he never left`],clown:[`THREE FACES`,`one ball, no net`],jester:[`THE HANGED FOOL`,`he never lets go`],magician:[`THE PARROT QUEEN`,`she flies, you fall`]};function ry(e,t,n){let r=1536,i=Math.round(r*n/t),a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`),[s,c]=ny[e],l=()=>{o.clearRect(0,0,r,i);let e=i*.12,t=i*.2,n=i*.86,a=r*.1,l=(t,n,i)=>{o.beginPath(),o.moveTo(t,n+e),o.quadraticCurveTo(r/2,n-e,r-t,n+e),o.lineTo(r-t,i+e),o.quadraticCurveTo(r/2,i-e,t,i+e),o.closePath()},u=s=>{let c=s<0?0:r;o.beginPath(),o.moveTo(c-s*193.60000000000002,t+e+i*.12),o.lineTo(c,t+e+i*.12),o.lineTo(c-s*a*.45,(t+n)/2+e+i*.12),o.lineTo(c,n+e+i*.12),o.lineTo(c-s*193.60000000000002,n+e+i*.12),o.closePath()};for(let e of[-1,1])u(e),o.fillStyle=H(U.signal,.45),o.fill(),o.strokeStyle=H(U.metal,.8),o.lineWidth=5,o.stroke();l(a,t,n);let d=o.createLinearGradient(0,t,0,n+e);d.addColorStop(0,H(U.signal,1.05)),d.addColorStop(.5,H(U.signal,.85)),d.addColorStop(1,H(U.signal,.55)),o.fillStyle=d,o.fill(),o.strokeStyle=H(U.metal,1.1),o.lineWidth=10,o.stroke(),l(171.60000000000002,t+16,n-16),o.strokeStyle=W(U.text,.55),o.lineWidth=2.5,o.stroke();for(let e of[-1,1]){let r=e<0?a:1382.4,s=o.createLinearGradient(r,0,r-e*60,0);s.addColorStop(0,W(U.bg,.45)),s.addColorStop(1,W(U.bg,0)),o.fillStyle=s,l(a,t,n),o.save(),o.clip(),o.fillRect(Math.min(r,r-e*60),0,60,i),o.restore()}let f=(t,n,i,s,c,l,u)=>{o.font=`${n} ${s}px ${i}`;let d=[...t].map(e=>o.measureText(e).width+u),f=d.reduce((e,t)=>e+t,0)-u,p=Math.min(1,(r-2*a-120)/f);o.font=`${n} ${s*p}px ${i}`;let m=r/2-f*p/2;for(let n=0;n<t.length;n++){let i=d[n]*p,a=(m+i/2-r/2)/(r/2),s=c+e*a*a,u=4*e*a/r;o.save(),o.translate(m+i/2,s),o.rotate(Math.atan(u)),o.textAlign=`center`,o.textBaseline=`middle`,o.fillStyle=W(U.bg,.55),o.fillText(t[n],3,4),o.fillStyle=l,o.fillText(t[n],0,0),o.restore(),m+=i}};f(s,`normal`,`"Pirata One", Georgia, serif`,i*.34,i*.43,U.text,6),f(c,`italic`,`"Cormorant Garamond", Georgia, serif`,i*.15,i*.71,V(U.text,U.metal,.25),2)};return l(),function(e,t){let n=new vt(e);return n.colorSpace=L,n.anisotropy=en(8),document.fonts?.ready.then(()=>{t(),n.needsUpdate=!0}),n}(a,l)}var iy={clown:{aspect:.6719,layers:[{name:`far`,rect:[.25145,.48193,.4811,.98389],z:.06,sway:{hinge:.55,amp:.012}},{name:`body`,rect:[.28198,.12842,.70058,1],z:.22,sway:{hinge:.62,amp:.006}},{name:`farArm`,rect:[.13663,.16895,.38372,.34668],z:.3},{name:`head`,rect:[.42878,.03418,.6875,.24707],z:.4},{name:`upper`,rect:[.59084,.23975,.77689,.44287],z:.46},{name:`fore`,rect:[.63881,.35449,.83358,.51855],z:.52},{name:`hand`,rect:[.69913,.44775,.86483,.61572],z:.58}],pivots:{neck:[.535,.228],shoulder:[.632,.27],elbow:[.715,.385],wrist:[.765,.477],tip:[.772,.545],farShoulder:[.355,.265],hips:[.46,.49],farHand:[.255,.185]},eyes:[[.492,.157,.026,.012],[.578,.165,.024,.011]],throwSide:`right`,fx:`balloon`},ringmaster:{aspect:.71,layers:[{name:`far`,rect:[.20977,.43799,.87276,.90479],z:.06,sway:{hinge:.55,amp:.012}},{name:`body`,rect:[.15956,.14258,.77854,1],z:.22,sway:{hinge:.6,amp:.005}},{name:`farArm`,rect:[.12861,.21875,.52751,.97852],z:.3},{name:`head`,rect:[.42297,.03418,.66781,.21777],z:.4},{name:`upper`,rect:[.62242,.19482,.75722,.41553],z:.46},{name:`fore`,rect:[.66919,.29248,.8425,.41553],z:.52},{name:`hand`,rect:[.69257,.16748,.86039,.35889],z:.58}],pivots:{neck:[.53,.2],shoulder:[.677,.245],elbow:[.705,.395],wrist:[.8,.33],tip:[.79,.205],farShoulder:[.38,.26],hips:[.51,.45]},eyes:[[.505,.125,.02,.008],[.56,.125,.02,.008]],throwSide:`right`,fx:`sparkle`,farSway:.006},jester:{aspect:.7822,layers:[{name:`far`,rect:[.56554,.57666,.86267,.86572],z:.06,sway:{hinge:.7,amp:.006}},{name:`body`,rect:[.38514,.23291,.86205,1],z:.22,sway:{hinge:.7,amp:.004}},{name:`farArm`,rect:[.11735,.27881,.4794,.53076],z:.3},{name:`head`,rect:[.31898,.03369,.76342,.30908],z:.4},{name:`upper`,rect:[.62297,.25439,.8377,.43994],z:.46},{name:`fore`,rect:[.75968,.2627,.87953,.44043],z:.52},{name:`hand`,rect:[.80337,.20557,.88577,.32861],z:.58}],pivots:{neck:[.55,.29],shoulder:[.67,.32],elbow:[.795,.415],wrist:[.835,.3],tip:[.845,.24],farShoulder:[.41,.33],hips:[.56,.5]},eyes:[[.48,.235,.02,.008],[.63,.21,.02,.008]],throwSide:`right`,fx:`diamonds`},magician:{aspect:.7612,layers:[{name:`far`,rect:[.23156,.63477,.81655,.98633],z:.06,sway:{hinge:.68,amp:.014}},{name:`body`,rect:[.22001,.14307,.8204,1],z:.22,sway:{hinge:.68,amp:.006}},{name:`farArm`,rect:[.11995,.2959,.4381,.65137],z:.3},{name:`head`,rect:[.3932,.03418,.70879,.33691],z:.4},{name:`upper`,rect:[.62284,.39453,.87171,.56055],z:.46},{name:`fore`,rect:[.7678,.39258,.88069,.54297],z:.52},{name:`hand`,rect:[.78191,.2627,.88198,.45801],z:.58}],pivots:{neck:[.53,.31],shoulder:[.68,.44],elbow:[.82,.515],wrist:[.84,.43],tip:[.835,.29],farShoulder:[.38,.41],hips:[.51,.62]},throwSide:`right`,fx:`smoke`},balancer:{kind:`balancer`,aspect:.4256,layers:[{name:`ball`,rect:[.2,.67462,.97757,1],z:.1},{name:`legBack`,rect:[.5514,.01273,.94019,.36913],z:.06},{name:`legFront`,rect:[.02991,.17104,.65794,.35879],z:.14},{name:`body`,rect:[.23738,.17184,.78318,.73508],z:.22},{name:`head`,rect:[.02991,.35243,.61308,.642],z:.34}],pivots:{contact:[.5645,.708],hips:[.6355,.3453],neck:[.5682,.4885],ball:[.585,.8417]},ballR:.1583,eyes:[[.4916,.5282,.028,.0103],[.5271,.4662,.0224,.0088]]},aerialist:{kind:`aerialist`,aspect:.4335,layers:[{name:`main`,rect:[.01918,.00831,.98593,.99279],z:.2},{name:`head`,rect:[.37852,.52938,.96675,.7245],z:.34}],pivots:{attach:[.7854,.0133],com:[.5478,.5858],neck:[.6074,.694]},swayY:.8215,hangTilt:-.178},trapeze:{kind:`trapeze`,aspect:.641,layers:[{name:`main`,rect:[.02218,0,.98336,.99052],z:.2},{name:`dangleLeg`,rect:[.47043,.67358,.65527,.99111],z:.24},{name:`kickLeg`,rect:[.5573,.56694,.98983,.72571],z:.28},{name:`arm`,rect:[.01386,.48223,.17652,.82346],z:.12},{name:`head`,rect:[.01848,.18365,.28096,.45853],z:.34}],pivots:{neck:[.1756,.4491],shoulder:[.0906,.5124],kickKnee:[.6081,.6013],dangleKnee:[.536,.6943],pivot:[.3993,-.146],com:[.3631,.5698],ropeL:[.353,0],ropeR:[.4436,0]},hangTilt:-.0323,figureTop:.1896}},ay=`elan-cast-look-2`,oy={value:function(){if(typeof window>`u`)return 1;let e=new URLSearchParams(window.location.search).get(`look`);if(e===`cutout`||e===`projection`){try{localStorage.setItem(ay,e)}catch{}return+(e===`cutout`)}try{return localStorage.getItem(ay)===`projection`?0:1}catch{return 1}}()},sy=()=>oy.value>.5;function cy(e){oy.value=+!!e;try{localStorage.setItem(ay,e?`cutout`:`projection`)}catch{}uy&&(uy.textContent=ly())}var ly=()=>`Cast look: ${sy()?`Cut-out`:`Projection`} ⇄`,uy=null;typeof document<`u`&&new URLSearchParams(window.location.search).has(`look`)&&!new URLSearchParams(window.location.search).has(`capture`)&&(uy=document.createElement(`button`),uy.type=`button`,uy.setAttribute(`data-no-drag`,``),uy.textContent=ly(),Object.assign(uy.style,{position:`fixed`,left:`16px`,bottom:`16px`,zIndex:`9999`,padding:`8px 12px`,font:`600 12px/1 system-ui, sans-serif`,letterSpacing:`0.04em`,color:`#f4ead8`,background:`rgba(20, 10, 14, 0.82)`,border:`1px solid rgba(244, 234, 216, 0.35)`,borderRadius:`6px`,cursor:`pointer`}),uy.addEventListener(`click`,e=>{e.stopPropagation(),cy(!sy())}),document.body.appendChild(uy));var dy=`
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float r = length((vUv - 0.5) * 2.0);
    float a = smoothstep(1.0, 0.15, r) * uOpacity;
    gl_FragColor = vec4(0.0, 0.0, 0.0, a);
  }
`,fy=`
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;function py(e,t){let n=new N(e,t).rotateX(-Math.PI/2),r={value:0},i=new z({vertexShader:fy,fragmentShader:dy,uniforms:{uOpacity:r},transparent:!0,depthWrite:!1}),a=new T(n,i);return a.position.y=.025,a.renderOrder=9,a.frustumCulled=!1,{geo:n,mat:i,opacity:r,held:{mesh:a,dispose:()=>{}}}}function my(e,t,n){let r=sy(),i=r?1:2;e.blending!==i&&(e.blending=i,e.needsUpdate=!0),r?e.color.setRGB(.09,.05,.05):e.color.copy(t).multiplyScalar(.7),e.opacity=(r?.92:.55)*n}var hy={sparkle:0,balloon:1,diamonds:2,smoke:3},gy={sparkle:{w:.9,h:.9,anchor:[.5,.5]},balloon:{w:.5,h:.95,anchor:[.5,0]},diamonds:{w:2.2,h:1,anchor:[.5,.5]},smoke:{w:.8,h:1.6,anchor:[.5,.04]}},_y=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,vy=`
  uniform float uTime;
  uniform float uMode;
  uniform float uOpacity;
  uniform float uBurst;
  uniform vec3 uKey;
  uniform vec3 uSecond;
  uniform vec3 uHalo;
  uniform vec3 uMetal;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 1.7; a *= 0.5; }
    return s;
  }
  vec4 sparkle(vec2 uv) {
    vec3 c = vec3(0.0);
    for (int i = 0; i < 7; i++) {
      float fi = float(i);
      vec2 p = vec2(hash(vec2(fi, 1.3)), hash(vec2(fi, 7.1))) * 0.7 + 0.15;
      float ph = uTime * (0.9 + hash(vec2(fi, 3.0))) + fi * 2.1;
      float tw = pow(max(0.0, sin(ph)), 6.0) + uBurst;
      vec2 d = (uv - p) * 9.0;
      float star = 0.02 / (abs(d.x * d.y) + 0.02) * exp(-dot(d, d) * 0.5) + exp(-dot(d, d) * 3.0);
      c += mix(uHalo, uKey, hash(vec2(fi, 9.0)) * 0.5) * star * tw * 0.55;
    }
    return vec4(c, 0.0);
  }
  vec4 balloon(vec2 uv) {
    // the balloon bobs at the top of the quad, its string down to the anchor at the bottom
    float bob = sin(uTime * 0.9) * 0.015;
    float sway = sin(uTime * 0.6) * 0.03;
    vec2 c = vec2(0.5 + sway, 0.74 + bob);
    vec2 q = (uv - c) * vec2(1.0, 0.47 / 0.36);
    // a little narrower at the bottom: an egg
    q.x *= 1.0 + 0.25 * clamp(-q.y / 0.3, 0.0, 1.0);
    float r = length(q) / 0.3;
    float body = smoothstep(1.0, 0.97, r);
    vec3 n = vec3(q / 0.3, sqrt(max(0.0, 1.0 - r * r)));
    float lit = 0.35 + 0.65 * max(0.0, dot(n, normalize(vec3(-0.5, 0.6, 0.6))));
    float spec = pow(max(0.0, dot(reflect(-normalize(vec3(-0.5, 0.6, 0.6)), n), vec3(0.0, 0.0, 1.0))), 30.0);
    vec3 col = uKey * lit * (0.55 + 0.45 * n.z) + uHalo * spec * 0.8;
    // the knot
    vec2 kq = (uv - vec2(c.x, c.y - 0.235)) * vec2(1.0, 1.6);
    float knot = smoothstep(0.02, 0.012, length(kq));
    col = mix(col, uKey * 0.6, knot * (1.0 - body));
    body = max(body, knot);
    // the string: a gentle S from the knot to the anchor
    float sy = clamp(uv.y / (c.y - 0.24), 0.0, 1.0);
    float sx = mix(0.5, c.x, sy) + sin(sy * 6.0 + uTime * 1.3) * 0.012 * sy;
    float str = smoothstep(0.006, 0.0, abs(uv.x - sx)) * step(uv.y, c.y - 0.235);
    vec3 outc = mix(uMetal * 0.7 * str, col, body);
    float a = max(body, str * 0.8);
    return vec4(outc * a, a);
  }
  float diamond(vec2 p, vec2 c, vec2 r) { vec2 d = abs(p - c) / r; return d.x + d.y; }
  vec4 diamonds(vec2 uv) {
    // a column of three diamonds either side, mirrored: one side in the key, its twin in the second colour
    float side = uv.x < 0.5 ? -1.0 : 1.0;
    vec2 p = vec2(abs(uv.x - 0.5), uv.y);
    vec4 acc = vec4(0.0);
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      float ph = uTime * 0.7 + fi * 2.094 + (side > 0.0 ? 3.14159 : 0.0);
      vec2 c = vec2(0.36 + 0.05 * sin(ph * 0.5) + fi * 0.035, 0.22 + fi * 0.28 + 0.02 * sin(ph));
      float s = 0.85 + 0.15 * sin(ph);
      float d = diamond(p, c, vec2(0.05, 0.11) * s);
      float fillA = smoothstep(1.0, 0.94, d);
      float edge = smoothstep(0.08, 0.0, abs(d - 1.0)) ;
      float glow = exp(-max(d - 1.0, 0.0) * 6.0) * 0.35;
      vec3 c1 = (mod(fi + (side > 0.0 ? 1.0 : 0.0), 2.0) < 1.0) ? uKey : uSecond;
      float pulse = 0.55 + 0.45 * sin(ph * 1.3);
      vec3 col = c1 * fillA * (0.5 + 0.5 * pulse) + uMetal * edge + c1 * glow * pulse;
      float a = max(fillA * 0.85, edge);
      acc = acc + vec4(col, a) * (1.0 - acc.a);
    }
    return acc;
  }
  vec4 smoke(vec2 uv) {
    // a thin wisp rises from the anchor, curling and widening as it climbs, thinning out at the top
    float y = uv.y;
    float t = uTime * 0.35;
    float curl = sin(y * 7.0 - uTime * 1.1) * 0.08 * y + (fbm(vec2(y * 3.0 - t, t)) - 0.5) * 0.25 * y;
    float w = 0.025 + 0.15 * y;
    float dx = (uv.x - 0.5 - curl) / w;
    float n = fbm(vec2(uv.x * 6.0 - curl * 4.0, y * 5.0 - uTime * 0.7));
    // a ribbon, not a cone: dense only along a thin curling core, broken up by the noise
    float core = exp(-dx * dx * 2.2);
    float wisp = smoothstep(0.35, 0.8, n) * core;
    float dens = wisp * smoothstep(0.0, 0.06, y) * smoothstep(1.0, 0.3, y);
    dens = clamp(dens * (0.55 + 0.8 * uBurst), 0.0, 1.0);
    vec3 col = mix(uKey, uSecond, smoothstep(0.2, 0.9, y) * 0.5) * 0.8;
    return vec4(col * dens * 0.7, dens * 0.4);
  }
  void main() {
    vec4 c;
    if (uMode < 0.5) c = sparkle(vUv);
    else if (uMode < 1.5) c = balloon(vUv);
    else if (uMode < 2.5) c = diamonds(vUv);
    else c = smoke(vUv);
    // soft edges, so the quad never shows
    vec2 e = smoothstep(vec2(0.0), vec2(0.06), vUv) * smoothstep(vec2(1.0), vec2(0.94), vUv);
    gl_FragColor = c * uOpacity * e.x * e.y;
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function yy(e,t,n){let r=gn(U),i=r[t]??r[0];return new z({vertexShader:_y,fragmentShader:vy,uniforms:{uTime:n,uMode:{value:hy[e]},uOpacity:{value:0},uBurst:{value:0},uKey:{value:new A(i.key)},uSecond:{value:new A(i.haze)},uHalo:{value:new A(U.lightHalo)},uMetal:{value:new A(U.metal)}},transparent:!0,premultipliedAlpha:!0,depthWrite:!1})}var by=iy,xy=3.4,Sy=2.5,Cy=.62,wy=3.82,Ty=new I(0,13,9),Ey=new I(0,xy*.5,0),e2=1.75,t2={far:10,body:11,farArm:12,head:14,upper:16,fore:17,hand:18},n2=2.25,r2={value:3};function i2(){return h(({gl:e})=>{r2.value=n2*e.getPixelRatio()}),null}var a2=`
  uniform float uScan;
  float scanline() {
    float amp = 0.12 * smoothstep(2.3, 3.1, uScan);
    return 1.0 - amp + amp * sin(gl_FragCoord.y * 6.2832 / max(uScan, 1.0));
  }
`,o2=`
  uniform float uTime;
  uniform float uSwayAmp;
  uniform float uSwayHinge;
  uniform float uSeed;
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec3 p = position;
    // cloth below the hinge swings on its own slow clock (coat-tails, a trouser flare)
    float w = clamp((uSwayHinge - uv.y) / max(uSwayHinge, 0.001), 0.0, 1.0);
    p.x += uSwayAmp * w * w * (sin(uTime * 0.7 + uSeed + uv.y * 2.0) + 0.4 * sin(uTime * 1.3 + uSeed * 2.0));
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,s2=`
  uniform sampler2D uMap;
  uniform sampler2D uSil;
  uniform vec4 uRect;
  uniform vec2 uTexel;
  uniform vec3 uRim;
  uniform float uRimK;
  uniform float uOpacity;
  uniform float uGain;
  uniform vec4 uEye0;
  uniform vec4 uEye1;
  uniform float uBlink;
  uniform float uLayerW;
  uniform vec3 uBand; // world y of the tear band's centre, its half height, its sideways shift (m)
  uniform float uCut; // 0 projection, 1 cut-out (castLook.ts)
  varying vec2 vUv;
  varying vec3 vWorld;
  ${a2}
  vec3 toLinear(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
  vec2 lid(vec2 uv, vec4 e) {
    if (e.z <= 0.0) return uv;
    vec2 q = (uv - e.xy) / e.zw;
    float w = smoothstep(1.0, 0.45, length(q)) * uBlink;
    uv.y = e.y + (uv.y - e.y) / (1.0 - 0.8 * w);
    return uv;
  }
  void main() {
    vec2 uv = vUv;
    // the tear: a band of the picture slips sideways for a few frames
    float band = step(abs(vWorld.y - uBand.x), uBand.y) * step(0.0001, abs(uBand.z)) * (1.0 - uCut);
    uv.x -= band * uBand.z / uLayerW;
    if (uBlink > 0.001) uv = lid(lid(uv, uEye0), uEye1);
    vec4 t = texture2D(uMap, uv);
    if (t.a < 0.01) discard;
    vec3 col = toLinear(clamp(t.rgb / t.a, 0.0, 1.0));
    // the figure's own outline (not the cuts between layers): soft silhouette in the ghost's space
    vec2 g = vec2(mix(uRect.x, uRect.z, vUv.x), 1.0 - mix(uRect.w, uRect.y, vUv.y));
    float sil = texture2D(uSil, g).r;
    float outer = 1.0 - smoothstep(0.7, 0.97, sil);
    float o = 6.0;
    float aL = texture2D(uMap, uv - vec2(uTexel.x * o, 0.0)).a;
    float aR = texture2D(uMap, uv + vec2(uTexel.x * o, 0.0)).a;
    float aU = texture2D(uMap, uv + vec2(0.0, uTexel.y * o)).a;
    float edge = clamp(1.0 - min(min(aL, aR), aU), 0.0, 1.0) * outer;
    // projected light: the paint's own colours, a little over unity, in fine scanlines
    float scan = mix(scanline(), 1.0, uCut);
    vec3 c = col * mix(uGain, 1.0, uCut) * scan;
    // a faint chromatic fringe where the picture ends, and the act's colour bright along the edge
    c += outer * (vec3(0.55, 0.04, 0.0) * (1.0 - aL) + vec3(0.0, 0.12, 0.6) * (1.0 - aR)) * 0.45 * uGain * (1.0 - uCut);
    c += uRim * edge * edge * uRimK * mix(1.0, 0.4, uCut);
    c += band * uRim * 0.35;
    // solid in the middle so faces read, thinning to haze towards the outline
    float solid = mix(mix(0.42, 0.95, smoothstep(0.5, 0.95, sil)), 1.0, uCut);
    float a = t.a * uOpacity;
    // the cut-out: the paint itself, lit from above by the follow-spot (a soft fall-off down the figure); out of
    // the light it stays solid but goes dark instead of fading like a projection does
    c *= mix(1.0, mix(0.7, 1.03, smoothstep(0.0, 0.9, g.y)) * (0.32 + 0.68 * uOpacity), uCut);
    a = mix(a, t.a * min(1.0, uOpacity * 4.0), uCut);
    gl_FragColor = vec4(c * a, a * solid);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,c2=`
  varying float vAlong;
  varying vec3 vN;
  varying vec3 vV;
  varying vec3 vLocal;
  void main() {
    vAlong = 1.0 - uv.y;
    vLocal = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`,l2=`
  uniform vec3 uColor;
  uniform float uLevel;
  uniform float uTime;
  varying float vAlong;
  varying vec3 vN;
  varying vec3 vV;
  varying vec3 vLocal;
  float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
  float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }
  void main() {
    // the cone's walls fade where they turn edge-on: what's left reads as a soft shaft
    float face = abs(dot(normalize(vN), normalize(vV)));
    float soft = pow(face, 2.2);
    float along = smoothstep(0.0, 0.25, vAlong) * mix(0.35, 1.0, vAlong) * smoothstep(1.0, 0.9, vAlong);
    #ifdef DUST
    float dust = 0.65 + 0.7 * noise(vLocal * vec3(9.0, 3.0, 9.0) + vec3(0.0, -uTime * 0.25, uTime * 0.1));
    #else
    float dust = 1.0;
    #endif
    float k = soft * along * dust * uLevel * 0.13;
    // additive blending in three scales the colour by alpha
    gl_FragColor = vec4(uColor, k);
    #include <colorspace_fragment>
  }
`,u2=`
  uniform vec3 uColor;
  uniform float uLevel;
  varying vec2 vUv;
  void main() {
    vec2 d = (vUv - 0.5) * 2.0;
    float r = length(d);
    float k = exp(-r * r * 3.2) * smoothstep(1.0, 0.7, r) * uLevel * 0.6;
    gl_FragColor = vec4(uColor, k);
    #include <colorspace_fragment>
  }
`,d2=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,f2=`
  uniform sampler2D uMap;
  uniform float uOpacity;
  varying vec2 vUv;
  ${a2}
  void main() {
    vec4 t = texture2D(uMap, vUv);
    if (t.a < 0.01) discard;
    float scan = scanline();
    float a = t.a * uOpacity;
    gl_FragColor = vec4(t.rgb * 1.1 * scan * a, a * 0.88);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,{damp:p2,clamp:m2,lerp:h2}=g,g2=e=>m2(e,0,1),_2=e=>e<=0||e>=1?0:Math.sin(Math.PI*e),v2=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)},y2=[-.24,-.95,-.6],b2=[.55,.3,.42],x2=[.38,.12,.1];function S2(e,t,n){let r=q((e-.5)/.38),i=q((e-.9)/.13),a=q((e-1.04)/.42),o=_2((e-.97)/.3),s=1-q(t*1.4);for(let e=0;e<3;e++)n[e]=(y2[e]*r*(1-i)+h2(b2[e],x2[e],a)*i)*s;return n[2]+=o*.45*s,n}function C2(e){let t=K.beat,n=q(t.aisle*3-2)*(1-q(t.outro*1.6)),r=.1*(1-q((t.close-.7)/.3)),i;return i=t.act===e?(t.act===0?1:q(g2((t.turn-(t.act-1))*1.6)))*(1-q(g2(t.leave*1.7))):t.act>=1&&e===t.act-1?1-q(g2((t.turn-(t.act-1))*1.6-.25)):t.act===0?h2(1,r,q(t.approach)):r,{level:i*n,focus:t.act===e?t.close:0}}function w2(e){let t=by[e.id];return t?Q.jsx(E2,{...e,meta:t}):null}var T2=(e,t)=>{let n=by[e];return n?[`/assets/cast/layers/${e}/silhouette.webp`,...n.layers.map(n=>`/assets/cast/layers/${e}/${n.name}-${t?2048:1024}.webp`)]:[]};function E2({id:e,index:t,angle:n,fine:r=!0,hiRes:a=!0,meta:o}){let s=a?2048:1024,[c,...l]=p(pn,T2(e,a)),u=w(e=>e.camera),d=X.useMemo(()=>Tt(),[]),f=o.throwSide===`left`?-1:1,m=Z(()=>{let n=gn(U)[t]??gn(U)[0],i=xy*o.aspect,a=o.pivots.hips[0],u=(e,t)=>new B((e-a)*i,(1-t)*xy),d=e=>u(o.pivots[e][0],o.pivots[e][1]),f={value:0},p={value:0},m={value:1.05},h={value:.55},g={value:new A(n.key)},_={value:0},v={value:new I(0,0,0)},y=new gt(0,0,0,0);c.colorSpace=``;let b=new Map,S=(e,t=!0)=>new z({vertexShader:o2,fragmentShader:s2,uniforms:e,transparent:!0,premultipliedAlpha:!0,depthWrite:t});o.layers.forEach((e,n)=>{let r=l[n];r.colorSpace=``,r.anisotropy=en(8);let[a,d,x,C]=e.rect,w=(x-a)*i,T=(C-d)*xy,E=new N(w,T,1,e.sway?16:1),D=e.name===`head`&&o.eyes?o.eyes:[],O=e=>{let t=D[e];return t?new gt((t[0]-a)/(x-a),1-(t[1]-d)/(C-d),t[2]/(x-a),t[3]/(C-d)):y},k=S({uMap:{value:r},uSil:{value:c},uRect:{value:new gt(a,d,x,C)},uTexel:{value:new B(1/((x-a)*s*o.aspect),1/((C-d)*s))},uTime:f,uSwayAmp:{value:e.sway?e.sway.amp*xy:0},uSwayHinge:{value:e.sway?g2((C-e.sway.hinge)/(C-d)):0},uSeed:{value:t*2.3+n},uRim:g,uRimK:h,uOpacity:p,uGain:m,uEye0:{value:O(0)},uEye1:{value:O(1)},uBlink:e.name===`head`?_:{value:0},uLayerW:{value:w},uBand:v,uCut:oy,uScan:r2});b.set(e.name,{meta:e,geo:E,mat:k,centre:u((a+x)/2,(d+C)/2)})});let C=(e,t,n)=>{let r=b.get(e);if(!r)return null;let i=new T(r.geo,n??r.mat);return i.position.set(r.centre.x-t.x,r.centre.y-t.y,0),i.renderOrder=t2[e]??12,i.frustumCulled=!1,i},w=e=>b.get(e)?.meta.z??.24,E=d(`hips`),O=new Ee;O.position.set(E.x,E.y,0);let k={},j=(e,t,n)=>{let r=new Ee,i=new I(t.x-E.x,t.y-E.y,n);return r.position.copy(i),O.add(r),k[e]={g:r,base:i,z:n},r};for(let e of[`far`,`body`])b.has(e)&&j(e,E,w(e)).add(C(e,E));if(b.has(`farArm`)){let e=o.pivots.farShoulder?d(`farShoulder`):E;j(`farArm`,e,w(`farArm`)).add(C(`farArm`,e))}let M=d(`neck`),ee=j(`head`,M,w(`head`)),P=C(`head`,M);P&&ee.add(P);let te=d(`shoulder`),ne=d(`elbow`),re=d(`wrist`),ie=d(`tip`),ae=w(`upper`),F=w(`fore`),oe=w(`hand`),se=e=>{let t=e?[`upper`,`fore`,`hand`].map(e=>S({...b.get(e).mat.uniforms,uOpacity:{value:0},uRimK:{value:0}},!1)):[],n=new Ee;n.position.set(te.x-E.x,te.y-E.y,ae-e*.004);let r=new Ee;r.position.set(ne.x-te.x,ne.y-te.y,F-ae);let i=new Ee;i.position.set(re.x-ne.x,re.y-ne.y,oe-F);let a=C(`upper`,te,t[0]),o=C(`fore`,ne,t[1]),s=C(`hand`,re,t[2]);for(let[t,n]of[[a,0],[o,1],[s,2]])t&&(t.renderOrder=e?15:t2.upper+n);return a&&n.add(a),o&&r.add(o),s&&i.add(s),n.add(r),r.add(i),O.add(n),{s:n,e:r,w:i,mats:t}},ce=se(0);k.arm={g:ce.s,base:ce.s.position.clone(),z:ae};let le=[se(1),se(2)];for(let e of le)e.s.visible=!1;let L=new D;L.position.set(ie.x-re.x,ie.y-re.y,.03),ce.w.add(L);let ue=o.fx,de=null,fe=null;if(ue){let e=gy[ue],n=new N(e.w,e.h);if(n.translate(e.w*(.5-e.anchor[0]),e.h*(.5-e.anchor[1]),0),fe=yy(ue,t,f),de=new T(n,fe),de.renderOrder=19,de.frustumCulled=!1,ue===`balloon`&&o.pivots.farHand&&k.farArm){let e=d(`farHand`),t=o.pivots.farShoulder?d(`farShoulder`):E;de.position.set(e.x-t.x,e.y-t.y,-.05),de.rotation.z=.3,de.renderOrder=13,k.farArm.g.add(de)}else ue===`diamonds`?(de.position.set(0,.28,-.04),de.renderOrder=13,ee.add(de)):(O.add(de),de.userData.followGrip=!0)}let pe=new x(.06,1,1,28,1,!0);pe.translate(0,-.5,0);let me={value:0},he=V(U.lightCore,n.key,.3),ge=new z({vertexShader:c2,fragmentShader:l2,uniforms:{uColor:{value:new A(he)},uLevel:me,uTime:f},defines:r?{DUST:1}:{},transparent:!0,depthWrite:!1,blending:2,side:2}),_e=new T(pe,ge),ve=Ey.clone().sub(Ty);_e.position.copy(Ty),_e.quaternion.setFromUnitVectors(new I(0,-1,0),ve.clone().normalize()),_e.scale.set(e2,ve.length(),e2),_e.renderOrder=8,_e.frustumCulled=!1;let ye=new N(4.2,2.6).rotateX(-Math.PI/2),be=new z({vertexShader:d2,fragmentShader:u2,uniforms:{uColor:{value:new A(he)},uLevel:me},transparent:!0,depthWrite:!1,blending:2}),xe=new T(ye,be);xe.position.set(0,.02,.2),xe.scale.set(.8,1,1),xe.renderOrder=8;let R=new N(Sy,Cy),Se={value:0},Ce=new z({vertexShader:d2,fragmentShader:f2,uniforms:{uMap:{value:ry(e,Sy,Cy)},uOpacity:Se,uScan:r2},transparent:!0,premultipliedAlpha:!0,depthWrite:!1}),we=new T(R,Ce);return we.position.set(0,wy,.3),we.renderOrder=19,{scene:{figure:O,slots:k,arm:ce,smears:le,grip:L,fx:de,headG:ee,beam:_e,poolMesh:xe,title:we,figY0:E.y,dispose:()=>{}},fxMat:fe,fxGeo:de?.geometry,beamGeo:pe,beamMat:ge,beamLevel:me,poolGeo:ye,poolMat:be,titleGeo:R,titleMat:Ce,titleOpacity:Se,time:f,opacity:p,gain:m,rimK:h,blink:_,band:v,layerGeos:[...b.values()].map(e=>e.geo),layerMats:[...b.values()].map(e=>e.mat),smearMats:le.flatMap(e=>e.mats)}}),g=Z(()=>py(1.7,1)),_=X.useRef(null),v=X.useRef(null),y=X.useRef({yaw:0,init:!1,shown:0,look:new B,nextBlink:3+t,blinkT:-10,nextTear:2+t*1.7,tearT:-10,tearY:1,tearShift:0}),b=X.useMemo(()=>new I,[]),S=X.useMemo(()=>[0,0,0],[]),C=X.useMemo(()=>[0,0,0],[]);return h(({clock:e},r)=>{let a=_.current,s=v.current;if(!a||!s)return;let c=e.elapsedTime,l=Math.min(r,.05),p=K.beat,h=y.current,x=m.scene,w=p.act===t&&p.arrive>.99&&p.outro<1,{level:T,focus:E}=C2(t);h.shown=d?T:p2(h.shown,T,14,l);let D=h.shown;if(!d&&!sy()&&D>.01&&D<.97&&(D*=v2(Math.floor(c*22)+t*13.1)<D*1.1?1:.25),!d&&!sy()&&(D*=.95+.05*Math.sin(c*7.3+t*2)*Math.sin(c*2.1+t)),D*=1-.85*K.cut,a.visible=D>.004,!a.visible)return;let O=n+K.angle;b.set(Math.sin(O)*an,0,Math.cos(O)*an);let k=Math.atan2(u.position.x-b.x,u.position.z-b.z)-O,A=Math.atan2(Math.sin(k-h.yaw),Math.cos(k-h.yaw));!h.init||d?(h.yaw=k,h.init=!0):h.yaw+=A*(1-Math.exp(-l*3)),s.rotation.y=h.yaw,m.time.value=d?0:c,m.opacity.value=D,m.beamLevel.value=D*(1-.85*E),m.scene.beam.visible=!sy(),g.opacity.value=sy()?.55*D:0,m.titleOpacity.value=D*q((E-.35)/.5),m.rimK.value=.5+.25*E;let j=d?0:g2(h.shown*1.2);!d&&c>h.nextTear&&(h.tearT=c,h.tearY=.4+Math.random()*2.8,h.tearShift=(Math.random()<.5?-1:1)*(.03+Math.random()*.06),h.nextTear=c+(h.shown<.97?.25:3+Math.random()*5));let M=c-h.tearT<.11;s.updateWorldMatrix(!0,!1);let N=s.matrixWorld.elements[13];m.band.value.set(N+h.tearY,.05+.04*v2(h.tearT),M?h.tearShift:0),h.look.set(p2(h.look.x,i.cursorX,2,l),p2(h.look.y,-i.cursorY,2,l));let ee=h.look.x*j*E,P=h.look.y*j*E,te=w&&!d?p.act>0?2*q(g2(p.swap*1.25-.1)):p.windup+p.throw:0,ne=w?p.leave:1;S2(te,ne,S);let re=_2((te-.86)/.36),ie=q((te-.9)/.13)*(1-q(ne*1.4));for(let[e,n]of Object.entries(x.slots))n.g.position.set(n.base.x+ee*n.z*.14,n.base.y+P*n.z*.07,n.base.z),e===`body`&&(n.g.position.y+=Math.sin(c*1.25+t)*.004*j,n.g.scale.y=1+Math.sin(c*1.25+t)*.003*j);x.figure.position.y=x.figY0,x.figure.rotation.y=f*.07*ie*j;let ae=x.headG;ae.position.y+=Math.sin(c*1.25+t-.9)*.006*j+re*.025,ae.rotation.z=.03*Math.sin(c*.5+t)*j-ee*.07+f*.05*re,ae.rotation.y=ee*.16,ae.rotation.x=-P*.06;let F=x.slots.farArm;F&&(F.g.rotation.z=(o.farSway??.025)*Math.sin(c*.8+1+t)*j),x.arm.s.rotation.z=f*S[0]+.012*Math.sin(c*.9+t)*j,x.arm.e.rotation.z=f*S[1],x.arm.w.rotation.z=f*S[2];let I=sy()?0:g2(_2((te-.88)/.24)*1.4)*j;x.smears.forEach((e,t)=>{if(e.s.visible=I>.02,e.s.visible){S2(te-.035*(t+1),ne,C),e.s.position.copy(x.arm.s.position),e.s.position.z-=.004*(t+1),e.s.rotation.z=f*C[0],e.e.rotation.z=f*C[1],e.w.rotation.z=f*C[2],e.s.scale.setScalar(1+.03*(t+1));for(let n of e.mats)n.uniforms.uOpacity.value=I*(t?.16:.3)*D}}),!d&&c>h.nextBlink&&(h.blinkT=c,h.nextBlink=c+2.8+Math.random()*4.2),m.blink.value=_2((c-h.blinkT)/.17)*j,m.fxMat&&(m.fxMat.uniforms.uOpacity.value=D,m.fxMat.uniforms.uBurst.value=re),x.grip.updateWorldMatrix(!0,!1),x.fx?.userData.followGrip&&(x.figure.updateWorldMatrix(!0,!1),x.grip.getWorldPosition(b),x.fx.position.copy(x.figure.worldToLocal(b)),x.fx.position.z+=.04),w&&K.grip.setFromMatrixPosition(x.grip.matrixWorld)}),Q.jsx(`group`,{rotation:[0,n,0],position:[Math.sin(n)*an,0,Math.cos(n)*an],children:Q.jsxs(`group`,{ref:_,visible:!1,children:[Q.jsx(`primitive`,{object:m.scene.beam}),Q.jsx(`primitive`,{object:m.scene.poolMesh}),Q.jsxs(`group`,{ref:v,children:[Q.jsx(`primitive`,{object:g.held.mesh}),Q.jsx(`primitive`,{object:m.scene.figure}),Q.jsx(`primitive`,{object:m.scene.title})]})]})})}var e4=iy.aerialist,t4=3.75,n4=4.25,r4=6,i4=Math.sqrt(9.8/r4),a4=.42,o4={main:12,head:14},{damp:s4,clamp:c4}=g,l4=e=>c4(e,0,1),u4=o2.replace(`uniform float uSeed;`,`uniform float uSeed;
  uniform float uDrag;
  uniform float uWave;
  uniform float uStretch;`).replace(`vec4 wp = modelMatrix`,`// below the hinge the arm hangs free: it trails the swing, ripples along its length and stretches as the rope gives
    p.x += uDrag * w * w + uWave * w * sin(uv.y * 11.0 - uTime * 2.3 + uSeed) + uWave * 0.5 * w * sin(uv.y * 23.0 - uTime * 3.7);
    p.y -= uStretch * w;
    vec4 wp = modelMatrix`),d4=e=>[`/assets/cast/layers/aerialist/silhouette.webp`,...e4.layers.map(t=>`/assets/cast/layers/aerialist/${t.name}-${e?2048:1024}.webp`)];function f4({id:e,index:t,angle:n,fine:r=!0,hiRes:i=!0}){let a=e4,o=i?2048:1024,[s,...c]=p(pn,d4(i)),l=w(e=>e.camera),u=X.useMemo(()=>Tt(),[]),d=Z(()=>{let n=gn(U)[t]??gn(U)[0],i=t4*a.aspect,[l,u]=a.pivots.attach,d=(e,t)=>new B((e-l)*i,(u-t)*t4),f={value:0},p={value:0},m={value:1.05},h={value:.55},g={value:new A(n.key)},_={value:new I(0,0,0)},v={value:0},y={value:0},b={value:0},S=new gt(0,0,0,0);s.colorSpace=``;let C=[],w=[],E={};a.layers.forEach((e,n)=>{let r=c[n];r.colorSpace=``,r.anisotropy=en(8);let[l,u,x,D]=e.rect,O=(x-l)*i,k=(D-u)*t4,A=e.name===`main`,j=new N(O,k,A?6:1,A?48:1),M=new z({vertexShader:A?u4:o2,fragmentShader:s2,uniforms:{uMap:{value:r},uSil:{value:s},uRect:{value:new gt(l,u,x,D)},uTexel:{value:new B(1/((x-l)*o*a.aspect),1/((D-u)*o))},uTime:f,uSwayAmp:{value:0},uSwayHinge:{value:A?l4((D-a.swayY)/(D-u)):0},uSeed:{value:t*2.3+n},uRim:g,uRimK:h,uOpacity:p,uGain:m,uEye0:{value:S},uEye1:{value:S},uBlink:{value:0},uLayerW:{value:O},uBand:_,uCut:oy,uScan:r2,...A?{uDrag:v,uWave:y,uStretch:b}:{}},transparent:!0,premultipliedAlpha:!0}),ee=new T(j,M);ee.renderOrder=o4[e.name]??12,ee.frustumCulled=!1,C.push(j),w.push(M),E[e.name]={mesh:ee,centre:d((l+x)/2,(u+D)/2),z:e.z}});let D=new Ee;D.position.set(0,10.25,0);let O=new Ee;O.position.set(0,-6,0);let k=-a.hangTilt;D.add(O);let j=E.main;j.mesh.position.set(j.centre.x,j.centre.y,j.z),O.add(j.mesh);let M=d(a.pivots.neck[0],a.pivots.neck[1]),ee=new Ee;ee.position.set(M.x,M.y,E.head.z),E.head.mesh.position.set(E.head.centre.x-M.x,E.head.centre.y-M.y,0),ee.add(E.head.mesh),O.add(ee);let P=V(U.lightCore,n.key,.3),te=new N(.035,r4);te.translate(0,-3,0);let ne=new R({color:new A(P).multiplyScalar(.7),transparent:!0,opacity:0,depthWrite:!1,blending:2,toneMapped:!1,side:2}),re=new T(te,ne);re.renderOrder=11,re.frustumCulled=!1,D.add(re);let ie=new x(.06,1,1,28,1,!0);ie.translate(0,-.5,0);let ae={value:0},F=new z({vertexShader:c2,fragmentShader:l2,uniforms:{uColor:{value:new A(P)},uLevel:ae,uTime:f},defines:r?{DUST:1}:{},transparent:!0,depthWrite:!1,blending:2,side:2}),oe=new T(ie,F),se=Ey.clone().setY(n4-t4*.45).clone().sub(Ty);oe.position.copy(Ty),oe.quaternion.setFromUnitVectors(new I(0,-1,0),se.clone().normalize()),oe.scale.set(e2,se.length(),e2),oe.renderOrder=8,oe.frustumCulled=!1;let ce=new N(4.2,2.6).rotateX(-Math.PI/2),le=new z({vertexShader:d2,fragmentShader:u2,uniforms:{uColor:{value:new A(P)},uLevel:ae},transparent:!0,depthWrite:!1,blending:2}),L=new T(ce,le);L.position.set(0,.02,.2),L.scale.set(.6,1,1),L.renderOrder=8;let ue=new N(Sy,Cy),de={value:0},fe=new z({vertexShader:d2,fragmentShader:f2,uniforms:{uMap:{value:ry(e,Sy,Cy)},uOpacity:de,uScan:r2},transparent:!0,premultipliedAlpha:!0,depthWrite:!1}),pe=new T(ue,fe);return pe.position.set(0,a4,.3),pe.renderOrder=19,{scene:{pend:D,rig:O,head:ee,rope:re,beam:oe,pool:L,title:pe,hangTilt:k,dispose:()=>{}},geos:[...C,te,ie,ce,ue],mats:[...w,ne,F,le,fe],ropeMat:ne,ropeLight:new A(P),beamLevel:ae,titleOpacity:de,time:f,opacity:p,rimK:h,band:_,drag:v,wave:y,stretch:b}}),f=Z(()=>py(2.2,1.4)),m=X.useRef(null),g=X.useRef(null),_=X.useRef({yaw:0,init:!1,shown:0,act:0,nextTear:4.3,tearT:-10,tearY:1,tearShift:0}),v=X.useRef({th:.05,thV:0,rock:0,rockV:0,nod:0,nodV:0,drop:0,dropV:0,phase:0,nextDrop:6+t}),y=X.useMemo(()=>new I,[]);return h(({clock:e},r)=>{let i=m.current,a=g.current;if(!i||!a)return;let o=e.elapsedTime,s=Math.min(r,.05),c=K.beat,p=_.current,h=d.scene,b=c.act===t&&c.arrive>.99&&c.outro<1,{level:x,focus:S}=C2(t);p.shown=u?x:s4(p.shown,x,14,s);let C=p.shown;if(!u&&!sy()&&C>.01&&C<.97&&(C*=v2(Math.floor(o*22)+t*13.1)<C*1.1?1:.25),!u&&!sy()&&(C*=.95+.05*Math.sin(o*7.3+t*2)*Math.sin(o*2.1+t)),C*=1-.85*K.cut,i.visible=C>.004,!i.visible)return;p.act=s4(p.act,+!!b,2,s);let w=1+.8*p.act,T=u?0:l4(p.shown*1.2),E=v.current;if(!u){let e=Math.ceil(s/(1/120)),n=s/e;for(let r=0;r<e;r++){E.phase+=n;let e=(.07*w*(.8+.2*Math.sin(E.phase*.13+t))-Math.abs(E.th)*1.1)*.9*Math.sign(E.thV||1)+.04*Math.sin(E.phase*.71+2),r=-i4*i4*Math.sin(E.th)-.25*E.thV+e;E.thV+=r*n,E.th+=E.thV*n;let i=-11*E.rock-1.6*E.rockV-r*1.15;E.rockV+=i*n,E.rock+=E.rockV*n;let a=-26*E.nod-3.2*E.nodV-(r+i)*.55;E.nodV+=a*n,E.nod+=E.nodV*n;let o=-38*E.drop-2.6*E.dropV;E.dropV+=o*n,E.drop+=E.dropV*n}p.act>.6&&E.phase>E.nextDrop?(E.dropV-=3.4,E.nodV+=1.2,E.nextDrop=E.phase+4.5+2*v2(E.phase)):p.act<=.6&&E.phase>E.nextDrop&&(E.nextDrop=E.phase+3)}let D=n+K.angle;y.set(Math.sin(D)*an,0,Math.cos(D)*an);let O=Math.atan2(l.position.x-y.x,l.position.z-y.z)-D,k=Math.atan2(Math.sin(O-p.yaw),Math.cos(O-p.yaw));!p.init||u?(p.yaw=O,p.init=!0):p.yaw+=k*(1-Math.exp(-s*3));let A=(.26*Math.sin(o*.37+t)+.1*Math.sin(o*.83+1.3))*(1+.9*p.act)*T;a.rotation.y=p.yaw+A,h.pend.rotation.z=E.th*T,h.rig.rotation.z=h.hangTilt+E.rock*T,h.rig.position.y=-6+E.drop*T+.015*Math.sin(o*1.1+t)*T,h.head.rotation.z=c4(E.nod,-.07,.07)*T+.025*Math.sin(o*.6+1)*T,d.drag.value=c4(-(E.thV*r4*.06+E.rockV*.25),-.35,.35)*T,d.wave.value=(.025+.05*Math.min(1,Math.abs(E.thV)*2+Math.abs(E.rockV)))*T,d.stretch.value=c4(-E.drop*.4,-.05,.12)*T,d.time.value=u?0:o,d.opacity.value=C,my(d.ropeMat,d.ropeLight,C),d.beamLevel.value=C*(1-.85*S),d.scene.beam.visible=!sy(),f.opacity.value=sy()?.3*C:0,f.held.mesh.position.x=Math.sin(E.th*T)*7.875,d.titleOpacity.value=C*q((S-.35)/.5),d.rimK.value=.5+.25*S,!u&&o>p.nextTear&&(p.tearT=o,p.tearY=.6+Math.random()*3.15,p.tearShift=(Math.random()<.5?-1:1)*(.03+Math.random()*.06),p.nextTear=o+(p.shown<.97?.25:3+Math.random()*5)),a.updateWorldMatrix(!0,!1),d.band.value.set(a.matrixWorld.elements[13]+p.tearY,.05+.04*v2(p.tearT),o-p.tearT<.11?p.tearShift:0)}),Q.jsx(`group`,{rotation:[0,n,0],position:[Math.sin(n)*an,0,Math.cos(n)*an],children:Q.jsxs(`group`,{ref:m,visible:!1,children:[Q.jsx(`primitive`,{object:d.scene.beam}),Q.jsx(`primitive`,{object:d.scene.pool}),Q.jsxs(`group`,{ref:g,children:[Q.jsx(`primitive`,{object:f.held.mesh}),Q.jsx(`primitive`,{object:d.scene.pend}),Q.jsx(`primitive`,{object:d.scene.title})]})]})})}var p4=iy.trapeze,m4=4.25,h4=5.45,g4=6,_4=(p4.pivots.com[1]-p4.pivots.pivot[1])*m4,v4=Math.sqrt(9.8/_4),y4=.42,b4={arm:11,main:12,dangleLeg:13,kickLeg:14,head:15},x4={arm:`shoulder`,dangleLeg:`dangleKnee`,kickLeg:`kickKnee`,head:`neck`},{damp:S4,clamp:C4}=g,w4=e=>C4(e,0,1),T4=e=>[`/assets/cast/layers/trapeze/silhouette.webp`,...p4.layers.map(t=>`/assets/cast/layers/trapeze/${t.name}-${e?2048:1024}.webp`)];function E4({id:e,index:t,angle:n,fine:r=!0,hiRes:i=!0}){let a=p4,o=i?2048:1024,[s,...c]=p(pn,T4(i)),l=w(e=>e.camera),u=X.useMemo(()=>Tt(),[]),d=Z(()=>{let n=gn(U)[t]??gn(U)[0],i=m4*a.aspect,[l,u]=a.pivots.pivot,d=(e,t)=>new B((e-l)*i,(u-t)*m4),f={value:0},p={value:0},m={value:1.05},h={value:.55},g={value:new A(n.key)},_={value:new I(0,0,0)},v=new gt(0,0,0,0);s.colorSpace=``;let y=new Ee;y.position.set(0,h4,0);let b=new Ee;y.add(b);let S={},C=[],w=[];a.layers.forEach((e,n)=>{let r=c[n];r.colorSpace=``,r.anisotropy=en(8);let[l,u,y,x]=e.rect,E=(y-l)*i,D=(x-u)*m4,O=new N(E,D),k=new z({vertexShader:o2,fragmentShader:s2,uniforms:{uMap:{value:r},uSil:{value:s},uRect:{value:new gt(l,u,y,x)},uTexel:{value:new B(1/((y-l)*o*a.aspect),1/((x-u)*o))},uTime:f,uSwayAmp:{value:0},uSwayHinge:{value:0},uSeed:{value:t*2.3+n},uRim:g,uRimK:h,uOpacity:p,uGain:m,uEye0:{value:v},uEye1:{value:v},uBlink:{value:0},uLayerW:{value:E},uBand:_,uCut:oy,uScan:r2},transparent:!0,premultipliedAlpha:!0}),A=new T(O,k);A.renderOrder=b4[e.name]??12,A.frustumCulled=!1,C.push(O),w.push(k);let j=d((l+y)/2,(u+x)/2),M=x4[e.name];if(M){let t=d(a.pivots[M][0],a.pivots[M][1]),n=new Ee;n.position.set(t.x,t.y,e.z),A.position.set(j.x-t.x,j.y-t.y,0),n.add(A),b.add(n),S[e.name]=n}else A.position.set(j.x,j.y,e.z),b.add(A)});let E=V(U.lightCore,n.key,.3),D=new R({color:new A(E).multiplyScalar(.7),transparent:!0,opacity:0,depthWrite:!1,blending:2,toneMapped:!1,side:2}),O=[],k=(e,t,n)=>{let r=e.distanceTo(t),i=new N(.035,r);O.push(i);let a=new T(i,D);a.position.set((e.x+t.x)/2,(e.y+t.y)/2,n),a.rotation.z=Math.atan2(t.y-e.y,t.x-e.x)-Math.PI/2,a.renderOrder=11,a.frustumCulled=!1,b.add(a)},j=new B(0,0);k(d(a.pivots.ropeL[0],0),j,.2),k(d(a.pivots.ropeR[0],0),j,.2);let M=new N(.04,g4);M.translate(0,g4/2,0),O.push(M);let ee=new T(M,D);ee.renderOrder=11,ee.frustumCulled=!1,y.add(ee);let P=new x(.06,1,1,28,1,!0);P.translate(0,-.5,0);let te={value:0},ne=new z({vertexShader:c2,fragmentShader:l2,uniforms:{uColor:{value:new A(E)},uLevel:te,uTime:f},defines:r?{DUST:1}:{},transparent:!0,depthWrite:!1,blending:2,side:2}),re=new T(P,ne),ie=Ey.clone().setY(h4-_4).clone().sub(Ty);re.position.copy(Ty),re.quaternion.setFromUnitVectors(new I(0,-1,0),ie.clone().normalize()),re.scale.set(e2,ie.length(),e2),re.renderOrder=8,re.frustumCulled=!1;let ae=new N(4.2,2.6).rotateX(-Math.PI/2),F=new z({vertexShader:d2,fragmentShader:u2,uniforms:{uColor:{value:new A(E)},uLevel:te},transparent:!0,depthWrite:!1,blending:2}),oe=new T(ae,F);oe.position.set(0,.02,.2),oe.scale.set(.6,1,1),oe.renderOrder=8;let se=new N(Sy,Cy),ce={value:0},le=new z({vertexShader:d2,fragmentShader:f2,uniforms:{uMap:{value:ry(e,Sy,Cy)},uOpacity:ce,uScan:r2},transparent:!0,premultipliedAlpha:!0,depthWrite:!1}),L=new T(se,le);return L.position.set(0,y4,.3),L.renderOrder=19,{scene:{pend:y,rig:b,joints:S,beam:re,pool:oe,title:L,hangTilt:-a.hangTilt,dispose:()=>{}},geos:[...C,...O,P,ae,se],mats:[...w,D,ne,F,le],ropeMat:D,ropeLight:new A(E),beamLevel:te,titleOpacity:ce,time:f,opacity:p,rimK:h,band:_}}),f=Z(()=>py(2.2,1.4)),m=X.useRef(null),g=X.useRef(null),_=X.useRef({yaw:0,init:!1,shown:0,act:0,nextTear:4.7,tearT:-10,tearY:1,tearShift:0}),v=X.useRef({th:-.06,thV:0,kick:0,kickV:0,dang:0,dangV:0,arm:0,armV:0,nod:0,nodV:0,phase:0,flourish:0,nextFlourish:5+t}),y=X.useMemo(()=>new I,[]);return h(({clock:e},r)=>{let i=m.current,a=g.current;if(!i||!a)return;let o=e.elapsedTime,s=Math.min(r,.05),c=K.beat,p=_.current,h=d.scene,b=c.act===t&&c.arrive>.99&&c.outro<1,{level:x,focus:S}=C2(t);p.shown=u?x:S4(p.shown,x,14,s);let C=p.shown;if(!u&&!sy()&&C>.01&&C<.97&&(C*=v2(Math.floor(o*22)+t*13.1)<C*1.1?1:.25),!u&&!sy()&&(C*=.95+.05*Math.sin(o*7.3+t*2)*Math.sin(o*2.1+t)),C*=1-.85*K.cut,i.visible=C>.004,!i.visible)return;p.act=S4(p.act,+!!b,2,s);let w=1+.9*p.act,T=u?0:w4(p.shown*1.2),E=v.current;if(!u){let e=Math.ceil(s/(1/120)),n=s/e;for(let r=0;r<e;r++){E.phase+=n;let e=(.09*w*(.8+.2*Math.sin(E.phase*.11+t))-Math.abs(E.th)*1.1)*.8*Math.sign(E.thV||1)+.03*Math.sin(E.phase*.67+1),r=-v4*v4*Math.sin(E.th)-.22*E.thV+e;E.thV+=r*n,E.th+=E.thV*n;let i=C4(E.thV*.55*w,-.16,.2),a=-34*(E.kick-i)-6*E.kickV;E.kickV+=a*n,E.kick+=E.kickV*n;let o=-20*E.dang-2.4*E.dangV-r*.7;E.dangV+=o*n,E.dang+=E.dangV*n;let s=E.flourish>0?Math.sin(Math.min(1,E.flourish/1.6)*Math.PI):0;E.flourish=Math.max(0,E.flourish-n);let c=-14*(E.arm+.55*s)-1.8*E.armV-r*.9;E.armV+=c*n,E.arm+=E.armV*n;let l=-26*E.nod-3.2*E.nodV-r*.5;E.nodV+=l*n,E.nod+=E.nodV*n}p.act>.6&&E.phase>E.nextFlourish&&Math.abs(E.thV)<.05?(E.flourish=1.6,E.nodV+=.8,E.nextFlourish=E.phase+4.5+2.5*v2(E.phase)):p.act<=.6&&E.phase>E.nextFlourish&&(E.nextFlourish=E.phase+3)}let D=n+K.angle;y.set(Math.sin(D)*an,0,Math.cos(D)*an);let O=Math.atan2(l.position.x-y.x,l.position.z-y.z)-D,k=Math.atan2(Math.sin(O-p.yaw),Math.cos(O-p.yaw));!p.init||u?(p.yaw=O,p.init=!0):p.yaw+=k*(1-Math.exp(-s*3));let A=(.12*Math.sin(o*.31+t)+.05*Math.sin(o*.77+2.1))*(1+.6*p.act)*T;a.rotation.y=p.yaw+A,h.pend.rotation.z=E.th*T,h.rig.rotation.z=h.hangTilt;let j=h.joints;j.kickLeg&&(j.kickLeg.rotation.z=E.kick*T),j.dangleLeg&&(j.dangleLeg.rotation.z=C4(E.dang,-.16,.16)*T),j.arm&&(j.arm.rotation.z=(C4(E.arm,-.7,.3)+.03*Math.sin(o*.9+2))*T),j.head&&(j.head.rotation.z=(C4(E.nod,-.07,.07)+.03*Math.sin(o*.5+1))*T),d.time.value=u?0:o,d.opacity.value=C,my(d.ropeMat,d.ropeLight,C),d.beamLevel.value=C*(1-.85*S),d.scene.beam.visible=!sy(),f.opacity.value=sy()?.3*C:0,f.held.mesh.position.x=Math.sin(E.th*T)*_4,d.titleOpacity.value=C*q((S-.35)/.5),d.rimK.value=.5+.25*S,!u&&o>p.nextTear&&(p.tearT=o,p.tearY=h4-m4*(.3+Math.random()*.8),p.tearShift=(Math.random()<.5?-1:1)*(.03+Math.random()*.06),p.nextTear=o+(p.shown<.97?.25:3+Math.random()*5)),a.updateWorldMatrix(!0,!1),d.band.value.set(a.matrixWorld.elements[13]+p.tearY,.05+.04*v2(p.tearT),o-p.tearT<.11?p.tearShift:0)}),Q.jsx(`group`,{rotation:[0,n,0],position:[Math.sin(n)*an,0,Math.cos(n)*an],children:Q.jsxs(`group`,{ref:m,visible:!1,children:[Q.jsx(`primitive`,{object:d.scene.beam}),Q.jsx(`primitive`,{object:d.scene.pool}),Q.jsxs(`group`,{ref:g,children:[Q.jsx(`primitive`,{object:f.held.mesh}),Q.jsx(`primitive`,{object:d.scene.pend}),Q.jsx(`primitive`,{object:d.scene.title})]})]})})}var e3=iy.balancer,t3={ball:10,legBack:11,legFront:12,body:13,head:14},{damp:n3,clamp:r3}=g,i3=e=>r3(e,0,1),a3=e=>[`/assets/cast/layers/balancer/silhouette.webp`,...e3.layers.map(t=>`/assets/cast/layers/balancer/${t.name}-${e?2048:1024}.webp`)];function o3({id:e,index:t,angle:n,fine:r=!0,hiRes:i=!0}){let a=e3,o=i?2048:1024,[s,...c]=p(pn,a3(i)),l=w(e=>e.camera),u=X.useMemo(()=>Tt(),[]),d=Z(()=>{let n=gn(U)[t]??gn(U)[0],i=xy*a.aspect,l=a.pivots.ball[0],u=(e,t)=>new B((e-l)*i,(1-t)*xy),d=e=>u(a.pivots[e][0],a.pivots[e][1]),f={value:0},p={value:0},m={value:1.05},h={value:.55},g={value:new A(n.key)},_={value:0},v={value:new I(0,0,0)},y=new gt(0,0,0,0);s.colorSpace=``;let b=[],S=[],C={};a.layers.forEach((e,n)=>{let r=c[n];r.colorSpace=``,r.anisotropy=en(8);let[l,d,x,w]=e.rect,E=(x-l)*i,D=(w-d)*xy,O=new N(E,D),k=t=>{let n=e.name===`head`?a.eyes[t]:void 0;return n?new gt((n[0]-l)/(x-l),1-(n[1]-d)/(w-d),n[2]/(x-l),n[3]/(w-d)):y},A=new z({vertexShader:o2,fragmentShader:s2,uniforms:{uMap:{value:r},uSil:{value:s},uRect:{value:new gt(l,d,x,w)},uTexel:{value:new B(1/((x-l)*o*a.aspect),1/((w-d)*o))},uTime:f,uSwayAmp:{value:0},uSwayHinge:{value:0},uSeed:{value:t*2.3+n},uRim:g,uRimK:h,uOpacity:p,uGain:m,uEye0:{value:k(0)},uEye1:{value:k(1)},uBlink:e.name===`head`?_:{value:0},uLayerW:{value:E},uBand:v,uCut:oy,uScan:r2},transparent:!0,premultipliedAlpha:!0}),j=new T(O,A);j.renderOrder=t3[e.name]??12,j.frustumCulled=!1,b.push(O),S.push(A),C[e.name]={mesh:j,centre:u((l+x)/2,(d+w)/2),z:e.z}});let w=(e,t,n,r)=>{let i=new Ee;i.position.set(t.x-n.x,t.y-n.y,r);let a=C[e];return a&&(a.mesh.position.set(a.centre.x-t.x,a.centre.y-t.y,a.z-r),i.add(a.mesh)),i},E=new B(0,0),D=d(`ball`),O=d(`contact`),k=w(`ball`,D,E,0),j=w(`body`,O,E,0),M=w(`legBack`,d(`hips`),O,0),ee=w(`legFront`,d(`hips`),O,0),P=w(`head`,d(`neck`),O,0);j.add(M,ee,P);let te=new Ee;te.add(k,j);let ne=new x(.06,1,1,28,1,!0);ne.translate(0,-.5,0);let re={value:0},ie=V(U.lightCore,n.key,.3),ae=new z({vertexShader:c2,fragmentShader:l2,uniforms:{uColor:{value:new A(ie)},uLevel:re,uTime:f},defines:r?{DUST:1}:{},transparent:!0,depthWrite:!1,blending:2,side:2}),F=new T(ne,ae),oe=Ey.clone().sub(Ty);F.position.copy(Ty),F.quaternion.setFromUnitVectors(new I(0,-1,0),oe.clone().normalize()),F.scale.set(e2,oe.length(),e2),F.renderOrder=8,F.frustumCulled=!1;let se=new N(4.2,2.6).rotateX(-Math.PI/2),ce=new z({vertexShader:d2,fragmentShader:u2,uniforms:{uColor:{value:new A(ie)},uLevel:re},transparent:!0,depthWrite:!1,blending:2}),le=new T(se,ce);le.position.set(0,.02,.2),le.scale.set(.8,1,1),le.renderOrder=8;let L=new N(Sy,Cy),ue={value:0},de=new z({vertexShader:d2,fragmentShader:f2,uniforms:{uMap:{value:ry(e,Sy,Cy)},uOpacity:ue,uScan:r2},transparent:!0,premultipliedAlpha:!0,depthWrite:!1}),fe=new T(L,de);return fe.position.set(0,wy,.3),fe.renderOrder=19,{scene:{figure:te,ball:k,fig:j,legBack:M,legFront:ee,head:P,beam:F,pool:le,title:fe,ballC:D,contact:O,ballR:a.ballR*xy,dispose:()=>{}},geos:[...b,ne,se,L],mats:[...S,ae,ce,de],beamLevel:re,titleOpacity:ue,time:f,opacity:p,rimK:h,blink:_,band:v}}),f=Z(()=>py(1.5,.95)),m=X.useRef(null),g=X.useRef(null),_=X.useRef({yaw:0,init:!1,shown:0,act:0,nextBlink:2.2,blinkT:-10,nextTear:3.1,tearT:-10,tearY:1,tearShift:0}),v=X.useMemo(()=>new I,[]);return h(({clock:e},r)=>{let i=m.current,a=g.current;if(!i||!a)return;let o=e.elapsedTime,s=Math.min(r,.05),c=K.beat,p=_.current,h=d.scene,y=c.act===t&&c.arrive>.99&&c.outro<1,{level:b,focus:x}=C2(t);p.shown=u?b:n3(p.shown,b,14,s);let S=p.shown;if(!u&&!sy()&&S>.01&&S<.97&&(S*=v2(Math.floor(o*22)+t*13.1)<S*1.1?1:.25),!u&&!sy()&&(S*=.95+.05*Math.sin(o*7.3+t*2)*Math.sin(o*2.1+t)),S*=1-.85*K.cut,i.visible=S>.004,!i.visible)return;let C=n+K.angle;v.set(Math.sin(C)*an,0,Math.cos(C)*an);let w=Math.atan2(l.position.x-v.x,l.position.z-v.z)-C,T=Math.atan2(Math.sin(w-p.yaw),Math.cos(w-p.yaw));!p.init||u?(p.yaw=w,p.init=!0):p.yaw+=T*(1-Math.exp(-s*3)),a.rotation.y=p.yaw,d.time.value=u?0:o,d.opacity.value=S,d.beamLevel.value=S*(1-.85*x),d.scene.beam.visible=!sy(),f.opacity.value=sy()?.55*S:0,d.titleOpacity.value=S*q((x-.35)/.5),d.rimK.value=.5+.25*x;let E=u?0:i3(p.shown*1.2);!u&&o>p.nextTear&&(p.tearT=o,p.tearY=.4+Math.random()*(xy-.6),p.tearShift=(Math.random()<.5?-1:1)*(.03+Math.random()*.06),p.nextTear=o+(p.shown<.97?.25:3+Math.random()*5)),a.updateWorldMatrix(!0,!1),d.band.value.set(a.matrixWorld.elements[13]+p.tearY,.05+.04*v2(p.tearT),o-p.tearT<.11?p.tearShift:0),p.act=n3(p.act,+!!y,2.5,s);let D=1+.7*p.act,O=(.15*Math.sin(o*.85+t)+.05*Math.sin(o*2.3+1.7)+.02*Math.sin(o*5.1))*D*E,k=(.1275*Math.cos(o*.85+t)+.05*2.3*Math.cos(o*2.3+1.7))*D*E,A=(-.55*(.15*Math.sin(o*.85+t-.6))*D-.06*k+.012*Math.sin(o*6.7))*E,j=o%3.6/3.6,M=p.act*E*_2((j-.55)/.3)**1.6,N=p.act*E*_2((j-.84)/.1),ee=h.ballR,P=-O*ee;f.held.mesh.position.x=h.ballC.x+P,h.ball.position.set(h.ballC.x+P,h.ballC.y*(1-.05*N),0),h.ball.rotation.z=O,h.ball.scale.set(1+.05*N,1-.05*N,1),h.fig.position.set(h.contact.x+P,h.contact.y-.1*ee*N+.22*M,0),h.fig.rotation.z=A,h.legFront.rotation.z=(.14*Math.sin(o*.85+t-.3)+.05*Math.sin(o*3.1)-A*1.4)*D*E+.35*M,h.legBack.rotation.z=(-.11*Math.sin(o*.85+t+.5)-.04*Math.sin(o*2.7+2)-A*1.1)*D*E-.3*M,h.head.rotation.z=(.07*Math.sin(o*1.7+.4)+.035*Math.sin(o*3.9)+A*.8)*E-.12*M,!u&&o>p.nextBlink&&(p.blinkT=o,p.nextBlink=o+2.4+Math.random()*3.6),d.blink.value=_2((o-p.blinkT)/.17)*E}),Q.jsx(`group`,{rotation:[0,n,0],position:[Math.sin(n)*an,0,Math.cos(n)*an],children:Q.jsxs(`group`,{ref:m,visible:!1,children:[Q.jsx(`primitive`,{object:d.scene.beam}),Q.jsx(`primitive`,{object:d.scene.pool}),Q.jsxs(`group`,{ref:g,children:[Q.jsx(`primitive`,{object:f.held.mesh}),Q.jsx(`primitive`,{object:d.scene.figure}),Q.jsx(`primitive`,{object:d.scene.title})]})]})})}var s3=3.7,c3=48,l3=140,u3=J?{stripeA:U.canvasA,stripeB:U.canvasB,stain:tn(H(U.bg,1)).join(`,`),stainEdge:tn(H(U.surface,1)).join(`,`),velvet:H(U.curtain,.8),trim:H(U.metal,.6)}:{stripeA:`#9c1220`,stripeB:`#cfc4ae`,stain:`40,24,14`,stainEdge:`60,36,20`,velvet:`#6e0c16`,trim:`#5a4c30`},d3=J?new A(V(U.lightCore,U.lightHalo,.4)).multiplyScalar(1.6):new A(1.6,.95,.42),f3=J?new A(V(U.lightCore,U.lightHalo,.4)).multiplyScalar(1.5):new A(1.5,.88,.38),p3=J?new A(U.interact).multiplyScalar(1.5):f3;function m3(){let e=document.createElement(`canvas`);e.width=1024,e.height=256;let t=e.getContext(`2d`);for(let e=0;e<16;e++)t.fillStyle=e%2?u3.stripeA:u3.stripeB,t.fillRect(e*64,0,65,256);let n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,`rgba(0,0,0,.55)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,1024,256);let r=h3(7);for(let e=0;e<26;e++){let e=r()*1024,n=r()*256,i=10+r()*50,a=t.createRadialGradient(e,n,0,e,n,i);a.addColorStop(0,`rgba(${u3.stain},.42)`),a.addColorStop(.7,`rgba(${u3.stain},.22)`),a.addColorStop(.75,`rgba(${u3.stainEdge},.38)`),a.addColorStop(1,`rgba(${u3.stain},0)`),t.fillStyle=a,t.beginPath(),t.ellipse(e,n,i,i*(.6+r()*.8),r()*3,0,Math.PI*2),t.fill()}t.globalCompositeOperation=`destination-out`,t.fillStyle=`#000`;for(let e=0;e<7;e++){let e=r()*1024,n=120+r()*130;t.beginPath(),t.moveTo(e,n);for(let i=0;i<9;i++)t.lineTo(e+(r()-.5)*70,n+(r()-.3)*60);t.closePath(),t.fill()}t.globalCompositeOperation=`source-over`;let i=new vt(e);return i.colorSpace=L,i.anisotropy=en(8),i}function h3(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}var g3=new Set([3,4,17,29,30,41]),_3=22;function v3(e,t){return new it(new l(e.map(([e,t])=>new I(e,t,0)),!1,`catmullrom`,.2).getPoints(e.length*8).map(e=>new B(e.x,e.y)),t)}function y3({y:e}){let t=Z(()=>{let e=m3(),t=wr(new C({map:e,roughness:.85,side:2,alphaTest:.5}),.05,.9),n=v3([[3.75,0],[3.5,.32],[3,1.1],[1.6,2.3],[.5,3],[.14,3.25]],96),r=new x(3.72,3.72,.8,192,4,!0),i=r.attributes.position,a=h3(31),o=Array.from({length:24},(e,t)=>t===5||t===16?.1:.55+a()*.6);for(let e=0;e<i.count;e++){if(i.getY(e)>-.39)continue;let t=Math.atan2(i.getX(e),i.getZ(e)),n=Math.floor((t/(Math.PI*2)+1)%1*24);i.setY(e,-.12-.34*Math.abs(Math.sin(t*12))*o[n]-(a()<.08?.18:0))}return r.computeVertexNormals(),{map:e,canvas:t,roof:n,valance:r,velvet:wr(new C({color:u3.velvet,roughness:.7,side:2}),.09,1.3,!0),gold:new C({color:u3.trim,roughness:.6,metalness:.5}),rim:new he(3.7600000000000002,.07,10,160),finial:v3([[.34,0],[.4,.12],[.18,.3],[.3,.62],[.12,.92],[.04,1.6],[.01,1.9]],32),tassel:new v(.07,.34,8),lamp:new se(.075,10,8),lampMat:new R({color:`#ffffff`,toneMapped:!1})}}),n=X.useRef(null),r=X.useRef(null);X.useLayoutEffect(()=>{let e=new D,t=n.current;for(let n=0;n<c3;n++){let r=n/c3*Math.PI*2;e.position.set(Math.sin(r)*3.8400000000000003,-.02,Math.cos(r)*3.8400000000000003),e.updateMatrix(),t.setMatrixAt(n,e.matrix),t.setColorAt(n,new A(0,0,0))}t.instanceMatrix.needsUpdate=!0;let i=r.current;for(let t=0;t<24;t++){let n=(t+.5)/24*Math.PI*2;e.position.set(Math.sin(n)*s3,-.62,Math.cos(n)*s3),e.rotation.set(Math.PI,0,0),e.updateMatrix(),i.setMatrixAt(t,e.matrix)}i.instanceMatrix.needsUpdate=!0},[]);let a=X.useMemo(()=>new A,[]),o=X.useRef(-1);return h(({clock:e})=>{let t=e.elapsedTime;if(t-o.current<1/30)return;o.current=t;let r=n.current;if(!r?.instanceColor)return;let s=i.lights*(.3+.7*i.flicker)*(1-K.beat.outro*.5)*(1-.9*K.cut);for(let e=0;e<c3;e++){let n=(Math.floor(t*6)+e)%4==0?1:.32;g3.has(e)?n=.02:e===_3&&(n*=Math.sin(t*37)*Math.sin(t*5.3)>.2?1:.05),r.setColorAt(e,a.copy(d3).multiplyScalar(s*n))}r.instanceColor.needsUpdate=!0}),Q.jsxs(`group`,{position:[0,e,0],children:[Q.jsx(`mesh`,{geometry:t.roof,material:t.canvas}),Q.jsx(`mesh`,{geometry:t.valance,material:t.velvet,position:[0,-.2,0]}),Q.jsx(`mesh`,{geometry:t.rim,material:t.gold,rotation:[Math.PI/2,0,0]}),Q.jsx(`mesh`,{geometry:t.finial,material:t.gold,position:[0,3.2,0]}),Q.jsx(`instancedMesh`,{ref:r,args:[t.tassel,t.gold,24]}),Q.jsx(`instancedMesh`,{ref:n,args:[t.lamp,t.lampMat,c3],frustumCulled:!1})]})}function b3({radius:e,y:t}){let n=Z(()=>({geo:new se(.055,8,6),mat:new R({color:`#ffffff`,toneMapped:!1})})),r=X.useRef(null);X.useLayoutEffect(()=>{let n=new D,i=r.current;for(let r=0;r<l3;r++){let a=r/l3*Math.PI*2;n.position.set(Math.sin(a)*e,t,Math.cos(a)*e),n.updateMatrix(),i.setMatrixAt(r,n.matrix),i.setColorAt(r,new A(0,0,0))}i.instanceMatrix.needsUpdate=!0},[e,t]);let a=X.useRef({phase:0,angle:0,last:-1}),o=X.useMemo(()=>new A,[]);return h(({clock:e},t)=>{let n=a.current,s=e.elapsedTime,c=Math.abs(K.angle-n.angle)/Math.max(t,1/120);if(n.angle=K.angle,n.phase+=t*(1.2+Math.min(14,c*40)),s-n.last<1/30)return;n.last=s;let l=r.current;if(!l?.instanceColor)return;let u=i.lights*(.3+.7*i.flicker)*(1-.9*K.cut);for(let e=0;e<l3;e++){let t=.5+.5*Math.cos(e/l3*Math.PI*2*14-n.phase),r=u*(.16+.84*t*t*t);l.setColorAt(e,o.copy(e%5==4?p3:f3).multiplyScalar(r))}l.instanceColor.needsUpdate=!0}),Q.jsx(`instancedMesh`,{ref:r,args:[n.geo,n.mat,l3],frustumCulled:!1})}var x3=J?{bone:V(U.text,U.metal,.35),under:H(U.surface,.9),rust:H(U.surface,1.1),rope:H(U.curtain,.7),dead:H(U.surface,.7),glow:[W(U.lightCore,1),W(U.lightHalo,.42),W(U.lightHalo,0)]}:{bone:`#c9bc9e`,under:`#3a2618`,rust:`#4a2410`,rope:`#6a0c14`,dead:`#1c1612`,glow:[`rgba(255,214,150,1)`,`rgba(255,170,90,.42)`,`rgba(255,120,40,0)`]},S3=J?new A(V(U.lightCore,U.lightHalo,.5)).multiplyScalar(1.1):new A(1.1,.72,.36),C3=11,w3=[[11.02,-.58],[15.6,-3*.8]],T3=e=>w3[0][1]+(w3[1][1]-w3[0][1])*(e-w3[0][0])/(w3[1][0]-w3[0][0]),E3=11.98,e6=ar.map((e,t)=>t*Math.PI/2),t6=12,n6=new Set([2,7,8]),r6=[[-.02,-.3],[.05,-.28],[.12,-.18],[.14,-.06],[.1,.01],[0,.03],[-.3,.03]];function i6(){let e=Array.from({length:15},(e,t)=>{let n=w3[0][0]+(w3[1][0]-w3[0][0])*t/14;return new B(n,T3(n))}),t=new it(e,192),n=t.getAttribute(`position`);for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getZ(e),i=Math.hypot(t,r),a=Math.atan2(t,r),o=Math.min(i-w3[0][0],w3[1][0]-i);o<.05||n.setY(e,n.getY(e)+Math.min(1,o)*(.07*Math.sin(a*23+i*2.1)+.05*Math.sin(a*61-i*5.3)))}return t.computeVertexNormals(),h_(t)}function a6(e,t,n,r=()=>!1){let i=[];for(let a=0;a<e;a++){if(r(a))continue;let o=a/e*Math.PI*2;i.push({p:[Math.sin(o)*t,n,Math.cos(o)*t],r:[0,o,0]})}return i}function o6(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,2,64,64,64);n.addColorStop(0,x3.glow[0]),n.addColorStop(.16,x3.glow[1]),n.addColorStop(1,x3.glow[2]),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new vt(e);return r.colorSpace=L,r}function s6(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`),n=t.createRadialGradient(128,128,10,128,128,128);return n.addColorStop(0,`rgba(0,0,0,.92)`),n.addColorStop(.5,`rgba(0,0,0,.6)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,256,256),new vt(e)}function c6(e,t){let n=[];for(let r=0;r<t6;r++){let i=r===4?.95:.22+.06*Math.sin(r*3.1),a=r/t6*Math.PI*2,o=(r+1)/t6*Math.PI*2,s=Array.from({length:13},(n,r)=>{let s=r/12,c=a+(o-a)*s;return new I(Math.sin(c)*e,t-i*4*s*(1-s),Math.cos(c)*e)});n.push(new pe(new l(s),24,.035,6,!1))}let r=l6(n);return n.forEach(e=>e.dispose()),r}function l6(e){let t=e.reduce((e,t)=>e+t.getAttribute(`position`).count,0),n=new Float32Array(t*3),r=new Float32Array(t*3),i=[],a=0;for(let t of e){n.set(t.getAttribute(`position`).array,a*3),r.set(t.getAttribute(`normal`).array,a*3);for(let e of t.getIndex().array)i.push(e+a);a+=t.getAttribute(`position`).count}let o=new S;return o.setAttribute(`position`,new b(n,3)),o.setAttribute(`normal`,new b(r,3)),o.setIndex(i),o}var u6=`/assets/stage/turntable-ao.webp`;function d6({shadows:e,fine:t=!0,hiRes:n=!0}){let r=p(we,u6),a=Z(()=>{let e=ar.map((e,t)=>({angle:e6[t],suit:e.suit})),t=bo(C3,an,e,r.image,31),n=new C({map:t,roughness:.95}),i=co(new C({map:xo(),roughness:.68}),{scale:.5,mottle:.2}),a=function(){let{c:e,x:t}=_o(512);return yo(t,512,[V(U.bg,U.surface,.8),H(U.surface,1.15),U.bg],14e3,go(7)),vo(e,!0,[40,1])}();a.repeat.set(60,3);let o=p_(new C({map:a,roughness:.96}),m_(r,!0),.9,1),s=co(new C({color:x3.bone,roughness:.66}),{scale:.4,chips:.15,under:x3.under}),c=co(new C({color:`#151315`,roughness:.6,metalness:.6}),{scale:.3,chips:.25,under:x3.rust}),u=new C({color:x3.rope,roughness:.9}),d=co(new C({map:So(),roughness:.6}),{scale:.35,chips:.12,under:x3.under}),f=new j(C3,128);f.rotateX(-Math.PI/2);let p=(e,t,n=160)=>new x(e,e,t,n,1,!0),m=new it(new l([[.12,0],[.1,.08],[.05,.14],[.05,.96],[.09,1.02],[.04,1.08]].map(([e,t])=>new I(e,t,0))).getPoints(32).map(e=>new B(e.x,e.y)),10),h=new se(.11,14,10),g=new R({color:S3.clone(),toneMapped:!1}),_=new C({color:x3.dead,roughness:.25}),v=c6(E3,T3(E3)+.98),y=i6(),b=o6(),S=new le({map:b,blending:2,depthWrite:!1,transparent:!0,opacity:.55,fog:!1}),w=new se(.17,16,10,-Math.PI/2,Math.PI,0,Math.PI/2);w.scale(1,.9,1.4),w.rotateY(Math.PI);let T=s6(),E=new R({map:T,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),D=new N(4.2,4.2).rotateX(-Math.PI/2),O=new it(new l([[1.84,0],[1.86,.05],[1.8,.12],[1.84,.15],[1.78,.18],[.01,.17]].map(([e,t])=>new I(e,t,0)),!1,`catmullrom`,.2).getPoints(32).map(e=>new B(e.x,e.y)),96);return{floor:n,floorMap:t,curb:i,earth:o,dirtMap:a,bone:s,iron:c,ropeMat:u,tub:d,disc:f,tableAo:r,w1:p(10.98,.4),c1:function(e,t,n){let r=new l(n.map(([n,r])=>new I(e+n,t+r,0)),!1,`catmullrom`,.2);return new it(r.getPoints(n.length*6).map(e=>new B(e.x,e.y)),160)}(C3,0,r6),bank:y,post:m,globe:h,globeMat:g,deadGlobe:_,rope:v,glowMap:b,glow:S,hood:w,contact:T,contactMat:E,contactGeo:D,plinth:O}}),o=X.useMemo(()=>a6(t6,E3,T3(E3)-.04),[]),s=X.useMemo(()=>a6(t6,E3,T3(E3)+1.12,e=>n6.has(e)),[]),c=X.useMemo(()=>a6(t6,E3,T3(E3)+1.12,e=>!n6.has(e)),[]),u=X.useMemo(()=>a6(24,15.399999999999999,-.8*3+.02),[]),d=X.useRef(null),f=X.useRef(0);return h(({clock:e})=>{let t=K.beat,n=sn-t.turn*(Math.PI/2);f.current=Math.sin(e.elapsedTime*.18)*.006*(1-t.close),K.angle=n+f.current,d.current&&(d.current.rotation.y=K.angle);let r=(.15+.85*i.lights)*(.5+.5*i.flicker)*(1-.9*K.cut);a.globeMat.color.copy(S3).multiplyScalar(r),a.glow.opacity=.55*r}),Q.jsxs(`group`,{position:[0,cn,0],children:[Q.jsx(`mesh`,{geometry:a.bank,material:a.earth,receiveShadow:!0}),Q.jsx(io,{geometry:a.post,material:a.iron,items:o}),Q.jsx(`mesh`,{geometry:a.rope,material:a.ropeMat}),Q.jsx(io,{geometry:a.globe,material:a.globeMat,items:s}),Q.jsx(io,{geometry:a.globe,material:a.deadGlobe,items:c}),s.map((e,t)=>Q.jsx(`sprite`,{material:a.glow,position:e.p,scale:1.3},t)),Q.jsx(io,{geometry:a.hood,material:a.iron,items:u}),u.filter((e,t)=>t%3==0).map((e,t)=>Q.jsx(`sprite`,{material:a.glow,position:[e.p[0]*.985,e.p[1]+.12,e.p[2]*.985],scale:.9},t)),Q.jsxs(`group`,{ref:d,children:[Q.jsx(`mesh`,{geometry:a.w1,material:a.curb,position:[0,-.38,0]}),Q.jsx(`mesh`,{geometry:a.c1,material:a.bone}),Q.jsx(`mesh`,{geometry:a.disc,material:a.floor,receiveShadow:!0}),Q.jsx(ty,{shadows:e,capture:t}),Q.jsx(y3,{y:Ev}),Q.jsx(b3,{radius:11.2,y:-.08}),ar.map((e,r)=>{let i=Math.sin(e6[r])*an,o=Math.cos(e6[r])*an;return Q.jsxs(`group`,{children:[Q.jsx(`mesh`,{geometry:a.plinth,material:a.tub,position:[i,0,o]}),Q.jsx(`mesh`,{geometry:a.contactGeo,material:a.contactMat,position:[i,.18,o]}),Q.jsx(`group`,{position:[0,.17,0],children:e.performer===`clown`?Q.jsx(o3,{id:e.performer,index:r,angle:e6[r],fine:t,hiRes:n}):e.performer===`jester`?Q.jsx(f4,{id:e.performer,index:r,angle:e6[r],fine:t,hiRes:n}):e.performer===`magician`?Q.jsx(E4,{id:e.performer,index:r,angle:e6[r],fine:t,hiRes:n}):Q.jsx(w2,{id:e.performer,index:r,angle:e6[r],fine:t,hiRes:n})})]},e.performer)})]})]})}var f6=()=>St(`/assets/inside/curtains.webp`),p6=3,m6=9.5,h6=1366/768*m6,g6=[...[-1,1].flatMap(e=>[0,1].map(t=>({pos:[e*(22+t*5),13.8,-5-t*7],rotY:e*(-.75+t*.2)}))),...[-1,1].map(e=>{let t=Math.PI+e*.62;return{pos:[Math.sin(t)*32.5,13.2,Math.cos(t)*32.5],rotY:t+Math.PI}})],_6=`
  uniform float uTime;
  uniform float uSeed;
  uniform vec2 uCell;
  varying vec2 vUv;
  varying float vFold;
  varying float vSlope;
  varying float vDown;
  void main() {
    vec3 p = position;
    float u = uv.x;
    float v = uv.y;
    float down = 1.0 - v;
    // pleats: gathered tight at the rod, falling deeper towards the hem, a little uneven
    float ph = u * ${7 .toFixed(1)} * 6.2831853 + sin(u * 17.0 + uSeed) * 0.5;
    float depth = 0.16 + 0.36 * down;
    float f = sin(ph);
    // the hem breathes in the air moving round the tent
    float sway = sin(uTime * 0.55 + uSeed * 3.0 + u * 2.4) * 0.18 * down * down;
    p.z += f * depth + sway;
    // the cloth draws in a touch under the rod's gather
    p.x *= 1.0 - 0.035 * (1.0 - smoothstep(0.0, 0.18, down));
    vFold = f;
    vSlope = cos(ph);
    vDown = down;
    vUv = (vec2(u, v) + uCell) / vec2(${p6.toFixed(1)}, ${2 .toFixed(1)});
    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,v6=`
  uniform sampler2D uMap;
  uniform float uLight;
  varying vec2 vUv;
  varying float vFold;
  varying float vSlope;
  varying float vDown;
  void main() {
    vec3 tex = texture2D(uMap, vUv).rgb;
    // valleys sink into shadow, ridges catch the light; velvet glows along the turning edge of each pleat
    float ridge = 0.5 + 0.5 * vFold;
    float shade = mix(0.42, 1.08, ridge);
    float sheen = pow(abs(vSlope), 8.0) * 0.22;
    // warm light thrown up from the ring, stronger at the hem
    vec3 warm = vec3(1.0, 0.62, 0.34);
    vec3 col = tex * shade * (0.55 + 0.45 * uLight) + tex * warm * vDown * vDown * 0.35 * uLight;
    col += vec3(0.42, 0.12, 0.14) * sheen * (0.5 + 0.5 * uLight);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function y6(){let e=p(pn,f6()),t=Z(()=>{e.colorSpace=L,e.anisotropy=en(8);let t=new N(m6,h6,70,24),n={uTime:{value:0},uLight:{value:1},uMap:{value:e}},r=g6.map((e,t)=>new z({vertexShader:_6,fragmentShader:v6,fog:!1,side:2,uniforms:{...n,uSeed:{value:t*1.7+.3},uCell:{value:new B(t%p6,1-Math.floor(t/p6))}}})),i=new x(.16,.16,10.7,10);return i.rotateZ(Math.PI/2),{geo:t,shared:n,mats:r,rod:i,knob:new se(.36,12,8),gold:new R({color:`#7a5420`})}});return h(({clock:e})=>{t.shared.uTime.value=e.elapsedTime,t.shared.uLight.value=i.lights*(.5+.5*i.flicker)*(1-.6*K.cut)}),Q.jsx(`group`,{children:g6.map((e,n)=>Q.jsxs(`group`,{position:e.pos,rotation:[0,e.rotY,0],children:[Q.jsx(`mesh`,{geometry:t.geo,material:t.mats[n]}),Q.jsx(`mesh`,{geometry:t.rod,material:t.gold,position:[0,8.598567708333333,.1]}),Q.jsx(`mesh`,{geometry:t.knob,material:t.gold,position:[-5.35,8.598567708333333,.1]}),Q.jsx(`mesh`,{geometry:t.knob,material:t.gold,position:[5.35,8.598567708333333,.1]})]},n))})}var b6=typeof window<`u`&&Tt(),x6=e=>e.layers.isEnabled(mn.inside),S6=new A(`#fff2c8`),C6=[`#ff3d7a`,`#ffb43a`,`#ffe27a`,`#ff6a2a`,`#5cffb0`,`#ffffff`].map(e=>new A(e)),w6=`
  uniform float uTime;
  uniform float uOn;
  varying vec3 vP;
  float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vn(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), u.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
  void main() {
    // the canopy as the painting's sky: a stormy red-orange, torn clouds drifting, teal haze low at the sides
    float a = atan(vP.x, vP.z);
    float hgt = clamp((vP.y - 10.0) / 54.0, 0.0, 1.0);
    vec2 uv = vec2(a * 3.2, hgt * 5.0) + vec2(uTime * 0.012, 0.0);
    float cl = fbm(uv * 1.6);
    float streak = fbm(vec2(a * 9.0 + uTime * 0.02, hgt * 2.0));
    vec3 red = vec3(0.55, 0.08, 0.04);
    vec3 orange = vec3(1.0, 0.36, 0.08);
    vec3 dark = vec3(0.12, 0.02, 0.03);
    vec3 teal = vec3(0.05, 0.32, 0.24);
    vec3 col = mix(red, orange, smoothstep(0.45, 0.8, cl));
    col = mix(col, dark, smoothstep(0.55, 0.3, streak) * 0.7);
    col = mix(col, teal, (1.0 - smoothstep(0.0, 0.45, hgt)) * 0.55);
    // brightest towards the peak, where the light of the ring collects
    col *= 0.35 + 0.65 * smoothstep(0.1, 0.9, hgt) + 0.4 * pow(hgt, 3.0);
    // the gores of the canvas still read through it
    col *= 0.82 + 0.18 * smoothstep(0.0, 0.08, abs(fract(a * 32.0 / 6.2831853) - 0.5));
    gl_FragColor = vec4(col * uOn, 1.0);
  }
`;function T6(){let e=Z(()=>{let e=[];e.push(new B(78.8,12),new B(78.8,23.5));for(let t=1;t<=20;t++){let n=t/20,r=78.8*(1-n)+3.2*n;e.push(new B(r,23.5+36*n**1.7))}return{geo:new it(e,96),mat:new z({vertexShader:`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:w6,uniforms:{uTime:{value:0},uOn:{value:.55}},transparent:!0,depthWrite:!1,blending:2,side:1,toneMapped:!1})}});return h(({clock:t,camera:n})=>{x6(n)&&(e.mat.uniforms.uTime.value=t.elapsedTime,e.mat.uniforms.uOn.value=.6-.2*K.beat.close-.4*K.cut)}),Q.jsx(`mesh`,{geometry:e.geo,material:e.mat,renderOrder:-2})}var E6=`
  attribute float aPh;
  uniform float uTime;
  uniform float uScale;
  uniform float uMin;
  uniform float uOn;
  varying float vK;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    // a wave of light runs up each string to the king pole, and every bulb shimmers a little
    vK = uOn * (0.55 + 0.45 * step(0.0, sin(aPh * 0.9 - uTime * 3.5))) * (0.85 + 0.15 * sin(uTime * 11.0 + aPh * 7.0));
    gl_PointSize = max(0.55 * uScale / max(-mv.z, 1.0), uMin);
  }
`,eb=`
  uniform vec3 uColor;
  varying float vK;
  void main() {
    float r = length(gl_PointCoord - 0.5) * 2.0;
    float d = exp(-r * r * 3.5);
    if (d < 0.03) discard;
    gl_FragColor = vec4(uColor * d * vK * 2.2, 1.0);
  }
`;function tb({count:e}){let{size:t,viewport:n}=w(),r=Z(()=>{let t=[],n=[];for(let r=0;r<e;r++){let i=r/e*Math.PI*2+.07,a=new I(Math.sin(i)*3,55,Math.cos(i)*3),o=new I(Math.sin(i)*77,24,Math.cos(i)*77);for(let e=0;e<=44;e++){let i=e/44,s=a.clone().lerp(o,i);s.y-=Math.sin(Math.PI*i)*5.5,t.push(s.x,s.y,s.z),n.push(44-e+r*.37)}}for(let e=0;e<160;e++){let r=e/160*Math.PI*2;t.push(Math.sin(r)*76.8,23.6-Math.abs(Math.sin(r*16))*1.4,Math.cos(r)*76.8),n.push(e*.5)}let r=new S;return r.setAttribute(`position`,new ue(t,3)),r.setAttribute(`aPh`,new ue(n,1)),r.computeBoundingSphere(),{geo:r,mat:new z({vertexShader:E6,fragmentShader:eb,uniforms:{uTime:{value:0},uScale:{value:900},uMin:{value:2},uOn:{value:1},uColor:{value:S6.clone()}},transparent:!0,depthWrite:!1,blending:2,toneMapped:!1})}});return h(({clock:e,camera:i})=>{if(!x6(i))return;let a=r.mat.uniforms;a.uTime.value=b6?2:e.elapsedTime,a.uScale.value=t.height*n.dpr,a.uMin.value=1.6*n.dpr,a.uOn.value=1-.3*K.beat.close-.7*K.cut}),Q.jsx(`points`,{geometry:r.geo,material:r.mat,renderOrder:6})}function nb({quality:e}){let t=e===`high`?6:4,n=e===`high`?180:e===`medium`?130:90,{size:r,viewport:i}=w(),a=Z(()=>{let e=t*n,r=new Float32Array(e*3),i=new Float32Array(e),a=new Float32Array(e);for(let e=0;e<t;e++)for(let t=0;t<n;t++){let o=e*n+t,s=1-2*(t+.5)/n,c=Math.sqrt(1-s*s),l=t*2.399963+e;r.set([Math.cos(l)*c,s,Math.sin(l)*c],o*3),i[o]=e,a[o]=(Math.sin(o*12.9898)*43758.5453%1+1)%1}let o=new S;o.setAttribute(`position`,new b(new Float32Array(e*3),3)),o.setAttribute(`aDir`,new b(r,3)),o.setAttribute(`aBurst`,new b(i,1)),o.setAttribute(`aSeed`,new b(a,1));let s=Array.from({length:t-1},(e,t)=>`if (b == ${t+1}) { start = uStart[${t+1}]; origin = uOrigin[${t+1}]; c = uColor[${t+1}]; }`).join(`
`);return{geo:o,mat:new z({vertexShader:`
        attribute vec3 aDir; attribute float aBurst; attribute float aSeed;
        uniform float uTime; uniform float uStart[${t}]; uniform vec3 uOrigin[${t}]; uniform vec3 uColor[${t}];
        uniform float uScale; uniform float uMin;
        varying vec3 vC; varying float vA;
        void main() {
          int b = int(aBurst + 0.5);
          float start = uStart[0]; vec3 origin = uOrigin[0]; vec3 c = uColor[0];
          ${s}
          float age = uTime - start;
          vec3 p = vec3(0.0, -9999.0, 0.0);
          float a = 0.0;
          float size = 0.0;
          float rise = 0.7;
          if (age > 0.0 && age < rise) {
            float k = age / rise;
            p = mix(vec3(origin.x * 0.6, 4.0, origin.z * 0.6), origin, 1.0 - (1.0 - k) * (1.0 - k));
            a = aSeed < 0.02 ? 1.0 : 0.0;
            size = 0.5;
            c = vec3(1.0, 0.8, 0.5);
          } else if (age >= rise && age < rise + 2.6) {
            float e = age - rise;
            float sp = 9.0 * (0.75 + 0.5 * aSeed);
            p = origin + aDir * sp * (1.0 - exp(-e * 2.2)) / 2.2 + vec3(0.0, -2.4 * e * e, 0.0);
            a = 1.0 - e / 2.6;
            a *= a;
            a *= e > 1.5 ? step(0.5, fract(aSeed * 31.0 + uTime * 9.0)) : 1.0;
            size = 0.42 * (1.0 - 0.4 * e / 2.6);
            c = mix(vec3(1.0, 0.95, 0.85), c, smoothstep(0.0, 0.15, e));
          }
          vC = c * 3.2;
          vA = a;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = a > 0.0 ? max(size * uScale / max(-mv.z, 1.0), uMin) : 0.0;
        }`,fragmentShader:`
        varying vec3 vC; varying float vA;
        void main() {
          float r = length(gl_PointCoord - 0.5) * 2.0;
          float d = exp(-r * r * 4.0);
          if (vA * d < 0.004) discard;
          gl_FragColor = vec4(vC * d * vA, 1.0);
        }`,uniforms:{uTime:{value:0},uStart:{value:Array(t).fill(-99)},uOrigin:{value:Array.from({length:t},()=>new I)},uColor:{value:Array.from({length:t},()=>new A)},uScale:{value:900},uMin:{value:1.5}},transparent:!0,depthWrite:!1,blending:2,toneMapped:!1})}}),o=X.useRef({at:0,i:0});return h(({clock:e,camera:n})=>{let s=a.mat.uniforms,c=e.elapsedTime;if(s.uTime.value=c,s.uScale.value=r.height*i.dpr,s.uMin.value=1.3*i.dpr,!x6(n)||b6)return;let l=o.current;if(c<l.at)return;let u=l.i++%t,d=Math.PI+(Math.random()-.5)*2.4,f=22+Math.random()*20;s.uStart.value[u]=c,s.uOrigin.value[u].set(Math.sin(d)*f,20+Math.random()*12,Math.cos(d)*f),s.uColor.value[u].copy(C6[Math.floor(Math.random()*C6.length)]);let p=K.beat.close>.5?2.5:1;l.at=c+(l.i%5<2?.4:1.1+Math.random()*1.2)*p}),Q.jsx(`points`,{geometry:a.geo,material:a.mat,frustumCulled:!1,renderOrder:8})}function rb({quality:e}){let t=X.useRef(null);return X.useLayoutEffect(()=>{t.current?.traverse(e=>e.layers.set(mn.inside))},[]),Q.jsxs(`group`,{ref:t,children:[Q.jsx(T6,{}),Q.jsx(y6,{}),Q.jsx(tb,{count:e===`low`?12:20}),Q.jsx(nb,{quality:e})]})}var ib=typeof location<`u`&&new URLSearchParams(location.search).has(`capture`),ab=typeof location<`u`?new URLSearchParams(location.search):new URLSearchParams,ob=Number(ab.get(`dpr`))||0,sb=ab.get(`aa`),cb=ab.get(`post`),lb=new Set([]),ub=new Set([]),db=31,fb=12,pb={inside:!1,card:!1};function mb(e){pb[e]=!0,pb.inside&&pb.card&&!t.getState().stageSettled&&(performance.mark?.(`stage:settled`),t.getState().setStageSettled())}var hb=`/hdri/circus_arena_512.hdr`;pt.preload({files:hb}),function(){if(performance.mark?.(`stage:chunk`),typeof window>`u`||!J)return;let e=xt()===`high`,t=[fm,ey];for(let{performer:n}of ar)t.push(n===`clown`?a3(e):n===`jester`?d4(e):n===`magician`?T4(e):T2(n,e));ub.has(`inside`)||t.push(f6()),ub.has(`tent`)||t.push(nc()),ub.has(`stage`)||t.push(T0),ub.has(`avenue`)||t.push(bc()),ub.has(`inlays`)||t.push(Sh);for(let e of t)e.length&&p.preload(pn,e);p.preload(we,u6),nn(()=>{for(let e of t)e.length&&p.clear(pn,e);p.clear(we,u6),pt.clear({files:hb})})}();var gb=e=>performance.mark?.(e),_b=0;n.addEventListener(`curtain`,()=>{vb>0&&(_b=performance.now()+900)});var vb=0,yb=()=>performance.now()<_b;function bb({onReady:e,onDrawn:t,offscreen:n}){let r=X.useRef({step:`start`,textures:[],objects:[],inside:[],lights:[],rt:null,restore:null,compiled:null,drained:null,pmrem:null,post:null,late:[],fenced:null});return X.useEffect(()=>(vb++,()=>{r.current.step!==`done`&&vb--,r.current.restore?.(),r.current.rt?.dispose(),r.current.post?.release()}),[]),h(({gl:i,scene:a,camera:o})=>{let s=r.current;if(s.step===`done`||s.step===`compiling`||s.step===`inside-compiling`||s.step===`pmrem`&&!s.pmrem||s.step!==`fencing`&&yb())return;let c=performance.now();if(s.step===`start`){gb(`stage:start`),a.visible=!1,_n(a);let e=new Set;a.traverse(t=>{let n=t.material;if(n)for(let t of Array.isArray(n)?n:[n]){for(let n of Object.values(t))n instanceof rt&&e.add(n);let n=t.uniforms;if(n)for(let{value:t}of Object.values(n))t instanceof rt&&e.add(t)}}),s.textures=[...e],er(i),s.post=Sb??Tb(),Sb=null,s.step=`post`}else if(s.step===`post`)gb(`stage:post`),s.post?.compile(i,a),s.step=`pmrem-compile`;else if(s.step===`pmrem-compile`)gb(`stage:pmrem-compile`),s.step=`pmrem`,t8(i,e8(a)).then(e=>s.pmrem=e);else if(s.step===`pmrem`){gb(`stage:pmrem`);let e=n?new f(1,1,{type:lt}):null,t=i.getRenderTarget();i.setRenderTarget(e),n8(i,a,o),i.setRenderTarget(t),e?.dispose(),s.pmrem?.(),s.pmrem=null,s.step=`batch`}else if(s.step===`batch`){gb(`stage:batch`);let e=n?new f(1,1,{type:lt}):null,t=i.getRenderTarget();i.setRenderTarget(e),s.compiled=Promise.all([c8(i,a,o),s.post?.ready??null]).finally(()=>{e?.dispose(),gb(`stage:compiled`)}),i.setRenderTarget(t),s.drained=Tn(i),s.step=`textures`}else if(s.step===`textures`){if(s.drained&&!s.drained())return;s.drained=null;let e=Math.min(en(16),i.capabilities.getMaxAnisotropy());for(;s.textures.length&&performance.now()-c<fb;){let t=s.textures.pop();t.anisotropy=e,i.initTexture(t)}if(s.textures.length)return;gb(`stage:textures-done`),s.step=`compiling`,(s.compiled??Promise.resolve()).finally(()=>{s.lights.length=0,s.objects.length=0,s.inside.length=0,s.late.length=0;let e=f8(a),t=new Set;a.traverse(n=>{if(n.isLight)s.lights.push(n);else if(n.isMesh||n.isPoints||n.isLine||n.isSprite){let r=s8(n);if(r?s.late.push(n):s.objects.push(n),!e||!(n.layers.mask&bn)||!r&&!u8(n))return;let i=n,a=`${(Array.isArray(i.material)?i.material:[i.material]).map(e=>e.uuid).join(`.`)}|${i.isInstancedMesh}|${i.isSkinnedMesh}|${Object.keys(i.geometry?.attributes??{}).sort().join(`,`)}`;if(t.has(a))return;t.add(a),s.inside.push(n)}});let r=[],i=[],o=[];a.traverse(e=>{if(e.isLight){let t=e.visible;e.traverseAncestors(e=>{!e.visible&&e!==a&&(t=!1)}),t||o.push(e)}e.visible||(r.push(e),e.visible=!0),e.frustumCulled&&(i.push(e),e.frustumCulled=!1)});let c=o.map(e=>e.visible);o.forEach(e=>e.visible=!1),s.lights.forEach(e=>e.layers.enable(db)),s.restore=()=>{s.lights.forEach(e=>e.layers.disable(db)),r.forEach(e=>e.visible=!1),i.forEach(e=>e.frustumCulled=!0),o.forEach((e,t)=>e.visible=c[t])},n&&!s.rt&&(s.rt=new f(1,1,{type:lt})),s.step=`drawing`})}else if(s.step===`drawing`){for(;s.objects.length&&performance.now()-c<fb;)i8(i,a,o,s.objects.splice(0,2),s.rt);if(s.objects.length)return;s.restore?.(),s.restore=null,s.step=s.inside.length||s.late.length?`inside`:`done`,s.step===`done`&&(vb--,mb(`inside`),s.rt?.dispose(),s.rt=null),a.visible=!0,Cb=!0,s.post?.release(),s.post=null,gb(`stage:drawn`),t(),s.step===`done`&&requestAnimationFrame(e)}else if(s.step===`inside`){let e=i.getRenderTarget();i.setRenderTarget(s.rt),s.step=`inside-compiling`,gb(`stage:inside-start`);let t=Promise.all([a8(i,a,o),p8(i,a,o,!0)]);gb(`stage:inside-submitted`),t.finally(()=>{s.step=`inside-drawing`,mb(`inside`)}),i.setRenderTarget(e)}else if(s.step===`fencing`){if(!s.fenced?.())return;s.step=`done`,vb--,gb(`stage:inside-done`),requestAnimationFrame(e)}else{for(;s.late.length&&performance.now()-c<fb;)r8(i,a,o,s.late.splice(0,2),s.rt,`current`);for(;!s.late.length&&s.inside.length&&performance.now()-c<fb;)r8(i,a,o,s.inside.splice(0,2),s.rt);s.late.length||s.inside.length||(s.rt?.dispose(),s.rt=null,s.fenced=Tn(i),s.step=`fencing`)}}),null}var xb=null,Sb=null,Cb=!1,wb=e=>{xb=e,e&&!Cb&&!Sb&&(Sb=Tb())};function Tb(){let e=xb;if(!e)return null;let t=e.render;e.render=()=>{};let n=!1,r={ready:null,release:()=>{n||(n=!0,e.render=t)},compile:(n,i)=>{r.ready=Eb(n,i,()=>t.call(e,0))}};return r}function Eb(e,t,n){let r=new Set,i=e.render;e.render=(n,i)=>{if(n!==t)for(let t of e.compile(n,i))r.add(t)};try{n()}catch{}finally{e.render=i}let a=Tn(e),o=[...r];return new Promise(t=>{let n=()=>{if(a()){for(;o.length;){let t=e.properties.get(o[0]).currentProgram;if(t&&!t.isReady())break;o.shift()}if(!o.length)return t()}window.setTimeout(n,10)};n()})}function e8(e){let t=new Map;return e.traverse(n=>{let r=n.material;if(r)for(let n of Array.isArray(r)?r:[r]){if(!n.isMeshStandardMaterial)continue;let r=n.envMap??e.environment;r&&!t.has(r.uuid)&&t.set(r.uuid,r)}}),[...t.values()]}function t8(e,t){if(!t.length)return Promise.resolve(()=>{});let n=[],r=[],i=[],a=e.getRenderTarget();try{for(let a of t){let t=new xe(e);n.push(t);let o=a.mapping===301||a.mapping===302,s=a.image;t._setSize(o?s.length===0?16:s[0].width??s[0].image.width:s.width/4);let c=t._allocateTargets();r.push(c),t._compileMaterial=()=>{},o?t.compileCubemapShader():t.compileEquirectangularShader(),e.setRenderTarget(c);let l=t._lodMeshes[0].geometry;for(let n of[o?t._cubemapMaterial:t._equirectMaterial,t._ggxMaterial])n&&(i.push(n),e.compile(new T(l,n),new u))}}catch{}finally{e.setRenderTarget(a)}r.forEach(e=>e.dispose());let o=()=>n.forEach(e=>e.dispose()),s=Tn(e);return new Promise(t=>{let n=()=>{if(s()){for(;i.length;){let t=e.properties.get(i[0]).currentProgram;if(t&&!t.isReady())break;i.shift()}if(!i.length)return t(o)}window.setTimeout(n,10)};n()})}function n8(e,t,n){let r=new Set,i=[];t.traverse(e=>{let n=e.material;if(n)for(let a of Array.isArray(n)?n:[n]){let n=!!a.isMeshStandardMaterial,o=a.envMap??(n?t.environment:null);if(!o)continue;let s=`${o.uuid}|${n}`;r.has(s)||(r.add(s),i.push(e))}}),i.length&&m8(t,n,()=>{for(let r of i)e.compile(r,n,t)})}function r8(e,t,n,r,i,a=`inside`){let o=[];t.traverseVisible(e=>{e.isLight&&(a===`current`||!d8(e))&&o.push(e)});let s=[],c=[],l=e=>{e.visible||(e.visible=!0,s.push(e))};for(let e of r)l(e),e.traverseAncestors(l),e.frustumCulled&&(e.frustumCulled=!1,c.push(e));o.forEach(e=>e.layers.enable(db));try{i8(e,t,n,r,i)}finally{o.forEach(e=>e.layers.disable(db)),s.forEach(e=>e.visible=!1),c.forEach(e=>e.frustumCulled=!0)}}function i8(e,t,n,r,i){let a=r.map(e=>e.layers.mask);r.forEach(e=>e.layers.enable(db));let o=n.layers.mask;n.layers.set(db);let s=e.getRenderTarget();if(i)e.setRenderTarget(i),e.render(t,n),e.setRenderTarget(s);else{e.setRenderTarget(null),e.getViewport(g8),e.getScissor(_8);let r=e.getScissorTest();e.setViewport(h8.set(0,0,1,1)),e.setScissor(h8),e.setScissorTest(!0),e.render(t,n),e.setViewport(g8),e.setScissor(_8),e.setScissorTest(r),e.setRenderTarget(s)}n.layers.mask=o,r.forEach((e,t)=>e.layers.mask=a[t])}function a8(e,t,n){return m8(t,n,()=>Cn(e,t,n))}var o8=1|1<<mn.outside,s8=e=>(e.layers.mask&o8)===0;function c8(e,t,n){return m8(t,n,()=>{let r=[];t.traverse(e=>{e.visible&&(e.isMesh||e.isPoints||e.isLine||e.isSprite)&&s8(e)&&(e.visible=!1,r.push(e))});try{return Cn(e,t,n)}finally{r.forEach(e=>e.visible=!0)}})}function l8(e){let t=e;return!!(t.isMeshStandardMaterial||t.isMeshLambertMaterial||t.isMeshPhongMaterial||t.isMeshToonMaterial||t.isShadowMaterial||t.isShaderMaterial&&t.lights)}function u8(e){let t=e.material;return!!t&&(Array.isArray(t)?t:[t]).some(l8)}var d8=e=>!!e.isLight&&(e.layers.mask&bn)===0;function f8(e){let t=!1;return e.traverse(e=>void(t||(t=d8(e)))),t}function p8(e,t,n,r=!1){return f8(t)?m8(t,n,()=>{let i=[],a=[];t.traverse(e=>{let t=e;d8(e)?e.visible&&a.push(e):t.material&&(!r&&!u8(t)||!(t.layers.mask&bn))&&i.push([t,t.material])}),a.forEach(e=>e.visible=!1),i.forEach(([e])=>e.material=void 0);try{return Cn(e,t,n)}finally{i.forEach(([e,t])=>e.material=t),a.forEach(e=>e.visible=!0)}}):Promise.resolve()}function m8(e,t,n){let r=[],i=[],a=[];e.traverse(t=>{if(!t.isLight)return;let n=t.visible;t.traverseAncestors(t=>{!t.visible&&t!==e&&(n=!1)}),n||a.push(t)});let o=a.map(e=>e.visible);e.traverse(e=>{e.visible||(r.push(e),e.visible=!0),e.frustumCulled&&(i.push(e),e.frustumCulled=!1)}),a.forEach(e=>e.visible=!1);let s=t.layers.mask;t.layers.enableAll();try{return n()}finally{t.layers.mask=s,r.forEach(e=>e.visible=!1),i.forEach(e=>e.frustumCulled=!0),a.forEach((e,t)=>e.visible=o[t])}}var h8=new gt,g8=new gt,_8=new gt;function v8(e,t,n,r,i,a){m8(t,n,()=>{i!==void 0&&n.layers.set(i);let o=e.getRenderTarget();if(r){let r=a??new f(1,1,{type:1016});e.setRenderTarget(r),e.render(t,n),e.setRenderTarget(o),a||r.dispose()}else{e.setRenderTarget(null),e.getViewport(g8),e.getScissor(_8);let r=e.getScissorTest();e.setViewport(h8.set(0,0,1,1)),e.setScissor(h8),e.setScissorTest(!0),e.render(t,n),e.setViewport(g8),e.setScissor(_8),e.setScissorTest(r),e.setRenderTarget(o)}})}function y8({offscreen:e}){let t=X.useRef(0),n=X.useRef(!1);return h(({gl:r,scene:i,camera:a})=>{if(!i.visible||n.current||t.current++<25)return;n.current=!0;let o=e?new f(1,1,{type:lt}):null,s=r.getRenderTarget();r.setRenderTarget(o);let c=Promise.all([a8(r,i,a),p8(r,i,a,!0)]);r.setRenderTarget(s),c.finally(()=>o?.dispose())}),null}function b8(){let e=X.useRef(0);return h(({scene:t})=>{if(!J||e.current>30)return;let n=e.current++;(n===0||n===30)&&_n(t)},-1),null}function x8({children:e}){let t=X.useRef(null);return h(({clock:e})=>{if(!t.current||!J||Tt())return;let n=e.elapsedTime;t.current.rotation.z=Math.sin(n*.37)*.007+Math.sin(n*.91)*.002,t.current.rotation.x=Math.sin(n*.29+1)*.005}),Q.jsx(`group`,{ref:t,position:J?[0,G+gs-5.2,83.2]:[0,2.4,-19],scale:J?1.75:2.2,children:e})}function S8(e){return Z(()=>{let t={};for(let[n,r]of Object.entries(e)){if(!r||n===`signpost`||n===`clownHead`||n===`clownTongue`){t[n]=null;continue}let e=new rt(r);e.colorSpace=L,e.anisotropy=en(4),e.needsUpdate=!0,t[n]=e}return t})}function C8({material:e,shadows:t,idle:n}){let r=X.useRef(null);return h(()=>{r.current&&(r.current.visible=i.curtain<1||K.beat.aisle<.08)}),Q.jsx(`group`,{ref:r,position:[0,on(66)+2.3-4.9-.55,58.6],children:Q.jsx(fa,{material:e,castShadow:t,idle:n})})}function w8({quality:e,textures:t,images:n}){let r=Ct[e],i=Z(()=>{let e=function(){let e=bi(),t=xi(256,9);return t.repeat.set(10,14),new be({map:e,roughness:.82,sheen:1,sheenColor:new A(J?H(U.curtain,1.35):`#c0302a`),sheenRoughness:.35,bumpMap:t,bumpScale:.6,side:2})}();return{m:e,map:e.map,bump:e.bumpMap}});return Q.jsxs(Q.Fragment,{children:[Q.jsx(`color`,{attach:`background`,args:[Y.bg]}),Q.jsx(`fogExp2`,{attach:`fog`,args:[Y.fog,Y.fogDensity]}),Q.jsx(b8,{}),J&&Q.jsx(ai,{}),Q.jsx(ym,{}),Q.jsx(rh,{}),Q.jsx(hh,{shadows:r.shadows}),Q.jsx(Sn,{i:0}),Q.jsxs(En,{layer:J?mn.inside:0,children:[Q.jsx(Sn,{i:1,children:Q.jsx(pm,{bannerLeft:t.bannerLeft,bannerRight:t.bannerRight,rich:e===`high`,banners:!J})}),Q.jsx(Sn,{i:2,children:ub.has(`house`)?null:e===`low`&&!J?Q.jsx(sf,{step:2*r.seatStep}):Q.jsx(hp,{near:e===`high`?40:e===`medium`?21:0,closeCull:e===`low`})}),Q.jsx(Sn,{i:3,children:Q.jsx(d6,{shadows:r.shadows,reflect:r.reflect,fine:e!==`low`,hiRes:e===`high`})}),Q.jsxs(Sn,{i:4,children:[J&&Q.jsx(ui,{count:r.shafts}),J&&Q.jsx(_i,{fine:e!==`low`}),J&&Q.jsx(X.Suspense,{fallback:null,children:!ub.has(`inside`)&&Q.jsx(rb,{quality:e})}),J&&Q.jsx(pv,{}),J&&Q.jsx(gv,{}),r.fog&&Q.jsx(`group`,{scale:[2.4,1,2.4],position:[0,2.6,0],children:Q.jsx(no,{})})]})]}),Q.jsx(Sn,{i:5,children:J?Q.jsx(Ea,{}):Q.jsx(C8,{material:i.m,shadows:r.shadows,idle:e!==`low`})}),Q.jsxs(En,{layer:J?mn.outside:0,children:[Q.jsx(Sn,{i:6,children:Q.jsx(x8,{children:!ub.has(`title`)&&Q.jsx(uu,{shadows:r.shadows})})}),Q.jsxs(Sn,{i:7,children:[Q.jsx(`group`,{position:vm,children:Q.jsx(nd,{image:n.signpost,shadows:!1})}),!1,J&&Q.jsxs(Q.Fragment,{children:[!ub.has(`sky`)&&Q.jsx(ol,{}),!ub.has(`tent`)&&Q.jsx(rc,{})]})]}),Q.jsx(Sn,{i:8,children:J&&!ub.has(`avenue`)&&Q.jsx(rl,{detail:e!==`low`,mirror:e===`high`})}),Q.jsx(Sn,{i:9,children:J&&Q.jsxs(Q.Fragment,{children:[!1,!1,!ub.has(`fog`)&&Q.jsx(cl,{layers:e===`low`?1:3}),!ub.has(`far`)&&Q.jsx(x_,{})]})}),Q.jsx(Sn,{i:10,children:J&&!ub.has(`skyline`)&&Q.jsx(x1,{quality:e})}),Q.jsx(Sn,{i:11,children:J&&!ub.has(`wheel`)&&Q.jsx(c1,{quality:e})}),Q.jsx(Sn,{i:12,children:J&&Q.jsxs(Q.Fragment,{children:[!ub.has(`lamps`)&&Q.jsx(T_,{quality:e}),e!==`low`&&!1,Q.jsx(b_,{})]})}),Q.jsx(Sn,{i:13,children:J&&!ub.has(`stage`)&&Q.jsx(E0,{quality:e})}),Q.jsx(Sn,{i:14,children:J&&Q.jsxs(Q.Fragment,{children:[Q.jsx(nv,{quality:e}),!1,!ub.has(`road`)&&Q.jsx(X.Suspense,{fallback:null,children:Q.jsx(fv,{quality:e})}),!ub.has(`inlays`)&&Q.jsx(X.Suspense,{fallback:null,children:Q.jsx(wh,{})}),!1]})})]}),Q.jsxs(Sn,{i:15,children:[Q.jsx(`pointLight`,{position:[0,15,-11],color:Y.practical[0],intensity:180*Y.practical[2],distance:26,decay:2}),Q.jsx(`pointLight`,{position:[0,on(54)+5,58],color:Y.practical[1],intensity:70*Y.practical[2],distance:20,decay:2}),!ub.has(`motes`)&&Q.jsx(vh,{count:r.dust}),Q.jsx(ne,{files:hb,environmentIntensity:Y.env,environmentRotation:[0,2.2,0]})]})]})}function T8(){let e=X.useMemo(()=>new B(0,0),[]);return h(({clock:t})=>{let n=1-i.flicker,r=Math.sin(t.elapsedTime*90)*.5+.5;e.set(n*.006*r,n*.002)}),e}function E8(e){e&&(e.edgeDetectionMaterial.edgeDetectionThreshold=.03)}function ex(){let e=X.useRef(null),t=X.useMemo(()=>({on:!0,clean:null,update:null}),[]),n=X.useMemo(()=>rn(new I),[]),r=X.useMemo(()=>new I,[]);return h(()=>{let i=e.current;if(!i)return;t.clean!==i&&(function(e){let t=e;sd(t.maskPass.fullscreenMaterial)&&sd(t.bokehNearBasePass.fullscreenMaterial)}(i),t.clean=i);let a=K.beat.close;r.set(n.x,n.y+1.6,n.z+.5),i.target=r,i.bokehScale=2.4*a;let o=a>.001;o!==t.on&&(t.on=o,t.update||(t.update=i.update.bind(i)),i.update=o?t.update:()=>{},i.blendMode.opacity.value=+!!o)}),e}function tx({quality:e,bare:t,lean:n}){return e===`low`||n?Q.jsx(nx,{bare:t}):Q.jsx(rx,{quality:e})}function nx({bare:e}){return Q.jsxs(ie,{ref:wb,multisampling:0,enableNormalPass:!1,children:[!e&&!lb.has(`nosharp`)&&Q.jsx(ud,{amount:.75}),!e&&!lb.has(`nobloom`)&&Q.jsx(Te,{ref:cd,mipmapBlur:!0,levels:3,intensity:Y.bloom[1]*.85,luminanceThreshold:Y.bloom[0],luminanceSmoothing:.12,radius:.45}),Q.jsx(Se,{mode:Y.agx?fe.AGX:fe.ACES_FILMIC}),Q.jsx(ut,{saturation:Y.grade.sat}),J&&Q.jsx(pd,{black:.004,contrast:.32,halation:0}),lb.has(`smaa`)?Q.jsx(oe,{ref:E8,preset:me.MEDIUM}):!lb.has(`nosmaa`)&&Q.jsx(et,{})]})}function rx({quality:e}){let t=e===`high`,n=T8(),r=ex();return Q.jsxs(ie,{ref:wb,multisampling:0,enableNormalPass:!1,children:[Q.jsx(ud,{split:n,amount:t?.6:.7}),t&&Q.jsx(_e,{ref:r,worldFocusRange:5.5,bokehScale:0,height:620}),Q.jsx(Te,{ref:cd,mipmapBlur:!0,levels:t?6:3,intensity:Y.bloom[1],luminanceThreshold:Y.bloom[0],luminanceSmoothing:.12,radius:.45}),Q.jsx(Se,{mode:Y.agx?fe.AGX:fe.ACES_FILMIC}),Q.jsx(ut,{saturation:Y.grade.sat}),J?Q.jsx(pd,{black:.004,contrast:.32,halation:e===`high`?.1:0}):Q.jsx(st,{brightness:Y.grade.brightness,contrast:Y.grade.contrast}),Q.jsx(ft,{offset:.3,darkness:Y.grade.vignette}),Q.jsx(oe,{ref:E8,preset:t?me.ULTRA:me.HIGH})]})}var ix={camera:null};function ax(){return h(({camera:e})=>{ix.camera=e}),null}function ox(e){for(let t of e.children)if(t.visible&&(t.isMesh||t.isPoints||ox(t)))return!0;return!1}function sx({quality:e}){let n=X.useRef(0),r=X.useRef(null);X.useEffect(()=>(vb++,()=>{n.current>=0&&vb--}),[]),h(({camera:e,gl:i,scene:a})=>{let o=ix.camera,s=e;o&&(s.position.copy(o.position),s.quaternion.copy(o.quaternion),(s.fov!==o.fov||s.near!==o.near||s.far!==o.far)&&(s.fov=o.fov,s.near=o.near,s.far=o.far,s.updateProjectionMatrix()),s.updateMatrixWorld()),n.current>=0&&n.current<4&&!yb()&&++n.current===4&&(performance.mark?.(`card:warm`),a8(i,a,e).finally(()=>{v8(i,a,e,!1),r.current=Tn(i)})),r.current?.()&&(r.current=null,n.current=-1,vb--,mb(`card`),t.getState().setCardReady())},-100);let i=X.useRef(!0);return h(({gl:e,scene:t,camera:n})=>{let r=ox(t);r&&e.render(t,n),r!==i.current&&(i.current=r,e.domElement.style.visibility=r?``:`hidden`)},1),Q.jsx(f_,{fine:e!==`low`})}function cx({quality:e,active:t}){let n=Math.min(e===`low`?1.75:2,(window.devicePixelRatio||1)*(e===`high`?1.25:1));return Q.jsx(k,{className:`stage-canvas stage-canvas--card`,style:{position:`absolute`,inset:0,pointerEvents:`none`},frameloop:t?`always`:`never`,dpr:n,camera:{fov:40,near:.15,far:900,position:[0,12,66]},gl:{antialias:!0,alpha:!0,powerPreference:`high-performance`,preserveDrawingBuffer:ib,toneMapping:Y.agx?6:4,toneMappingExposure:Y.exposure,stencil:!1},onCreated:({gl:e})=>{e.debug.checkShaderErrors=!1,er(e),e.setClearColor(0,0),performance.mark?.(`card:created`)},"aria-hidden":!0,children:Q.jsx(X.Suspense,{fallback:null,children:Q.jsx(sx,{quality:e})})})}function lx({children:e}){let t=vn(ux),n=w(e=>e.scene);return X.useLayoutEffect(()=>{n.visible=!1},[n]),Q.jsx(yn.Provider,{value:t,children:t.at>=0?e:null})}var ux=16,dx=()=>{let e=typeof document<`u`?document.timeline?.currentTime:null;return typeof e==`number`?e:performance.now()},fx=e=>{let t=e.layers.isEnabled(mn.inside),n=e.layers.isEnabled(mn.outside);return t&&n?`mixed`:t?`in`:`out`},px=X.lazy(()=>ur(()=>import(`./ExploreMode-BboEY9v0.js`).then(e=>({default:({offscreen:t})=>Q.jsxs(Q.Fragment,{children:[Q.jsx(e.default,{}),Q.jsx(e.ExploreWarm,{offscreen:t})]})})),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19])));function mx({offscreen:e}){let n=nr(e=>e.warm||e.mode!==`off`),r=t(e=>e.phase===`ready`),[i,a]=X.useState(!1);return X.useEffect(()=>{if(!r||i)return;if(typeof window.requestIdleCallback==`function`){let e=window.requestIdleCallback(()=>a(!0),{timeout:3e3});return()=>window.cancelIdleCallback(e)}let e=window.setTimeout(()=>a(!0),1500);return()=>window.clearTimeout(e)},[r,i]),n||i?Q.jsx(px,{offscreen:e}):null}function hx({onDecline:e,onIncline:t,onSet:n,onExhausted:r,level:i}){let a=X.useRef({last:0,spent:0,stuck:0,deltas:[],quiet:0,cleanWindows:0,zone:null,ceiling:{out:1/0,in:1/0},held:{out:0,in:0},settled:{out:0,in:0},pending:0});return h(({camera:o})=>{let s=dx(),c=a.current,l=c.last?s-c.last:0;c.last=s;let u=fx(o);if(u!==c.zone){let e=c.zone===null;c.zone=u,c.deltas.length=0,c.spent=0,c.cleanWindows=0,c.pending=!e&&u!==`mixed`&&c.held[u]?Math.min(c.held[u],c.ceiling[u]):0}if(cr.getState().playing){c.deltas.length=0,c.spent=0;return}if(c.pending){let e=c.pending;if(c.pending=0,Math.abs(e-i())>.02&&n(e)){c.quiet=s+1500;return}}if(!l||l>250||c.quiet>s||or(s))return;c.deltas.push(l);let d=u===`mixed`||c.settled[u]<3;if(c.spent+=l,c.deltas.length<(d?60:120)&&c.spent<(d?1e3:2e3))return;c.spent=0;let f=c.deltas.filter(e=>e>25).length/c.deltas.length,p=c.deltas.filter(e=>e>20).length/c.deltas.length;c.deltas.length=0;let m=f>.5;if(f>.03||p>.25)u!==`mixed`&&(d||(c.ceiling[u]=Math.min(c.ceiling[u],i()-.01)),c.settled[u]=0),c.cleanWindows=0,e(m)?(c.quiet=s+(d?1e3:2500),c.stuck=0):u!==`mixed`&&(f>.1||p>.5)&&++c.stuck>=3&&(c.stuck=0,r(m));else if(f===0&&p<.02){if(c.stuck=0,u===`mixed`)return;if(c.held[u]=i(),d){c.settled[u]++;return}++c.cleanWindows>=5&&i()+.08<c.ceiling[u]&&(c.cleanWindows=0,t()&&(c.quiet=s+2500))}else c.cleanWindows=0}),null}function gx({quality:e,images:n,active:r,onReady:i,onContextLost:a}){let o=S8(n),s=Ct[e],c=Math.min(s.stageDpr[1],(window.devicePixelRatio||1)*(e===`high`?1.34:1)),l=Math.min(s.stageDpr[0],c),[u,d]=X.useState(()=>{if(ob)return ob;let e=Math.sqrt(s.pixels*1e6/(window.innerWidth*window.innerHeight));return+Math.min(c,Math.max(l,e)).toFixed(2)}),f=cb===null?s.post:cb===`1`,[p,m]=X.useState(!1),[h,g]=X.useState(!1),_=t(e=>e.phase===`ready`),v=t(e=>e.sceneReady),[y,b]=X.useState(v);v&&!y&&b(!0);let x=X.useCallback(()=>b(!0),[]);X.useEffect(()=>{pb.inside=!1,pb.card=!1},[]);let S=X.useRef({dpr:u,post:f,bare:p,lean:h});X.useEffect(()=>{S.current={dpr:u,post:f,bare:p,lean:h}});let C=X.useRef(!0);return X.useEffect(()=>(C.current=!0,()=>{C.current=!1}),[]),Q.jsxs(Q.Fragment,{children:[Q.jsxs(k,{className:`stage-canvas`,frameloop:r?`always`:`never`,dpr:u,shadows:s.shadows?`percentage`:!1,camera:{fov:40,near:.15,far:900,position:[0,12,66]},gl:{antialias:sb===null?e===`high`:sb===`1`,powerPreference:`high-performance`,preserveDrawingBuffer:ib,toneMapping:Y.agx?6:4,toneMappingExposure:Y.exposure,stencil:!1},onCreated:e=>{let{gl:t}=e;t.debug.checkShaderErrors=!1,er(t),e.raycaster.layers.enableAll(),t.domElement.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),C.current&&a()})},"aria-hidden":!0,children:[_&&!ob&&Q.jsx(hx,{onDecline:t=>{let n=S.current.dpr;return n>l+.04?(d(t?l:Math.max(l,+(n-.15).toFixed(2))),!0):e!==`low`&&f&&!S.current.lean?(g(!0),!0):f&&!S.current.bare?(m(!0),!0):!1},onExhausted:t=>wt(e,t),onIncline:()=>{let e=S.current.dpr;return e>=c-.01?!1:(d(Math.min(c,+(e+.08).toFixed(2))),!0)},onSet:e=>{let t=+Math.min(c,Math.max(l,e)).toFixed(2);return Math.abs(t-S.current.dpr)<.01?!1:(d(t),!0)},level:()=>S.current.dpr}),Q.jsx(X.Suspense,{fallback:null,children:Q.jsxs(lx,{children:[Q.jsx(w8,{quality:e,textures:o,images:n}),Q.jsxs(Sn,{i:ux,children:[Q.jsx(bb,{onReady:i,onDrawn:x,offscreen:f}),Q.jsx(y8,{offscreen:f})]})]})}),Q.jsx(X.Suspense,{fallback:null,children:Q.jsx(mx,{offscreen:f})}),f&&Q.jsx(tx,{quality:e,bare:p,lean:h}),Q.jsx(ax,{}),Q.jsx(i2,{})]}),y&&Q.jsx(cx,{quality:e,active:r})]})}export{gx as default,v8 as prerender,a8 as warmAll,p8 as warmInside};