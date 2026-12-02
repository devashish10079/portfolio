import {useEffect,useRef,useState} from 'react';

// Native WebGL point sculpture: no third-party runtime or network dependency.
export default function BlossomGL({fallback}:{fallback:React.ReactNode}){
 const ref=useRef<HTMLCanvasElement>(null);const [failed,setFailed]=useState(false);
 useEffect(()=>{
 const c=ref.current;if(!c)return;const gl=c.getContext('webgl',{alpha:true,antialias:true});if(!gl){setFailed(true);return}
 const vertex=`attribute vec3 position;attribute vec3 color;attribute float size;uniform float angle;uniform float aspect;uniform float pixelRatio;uniform vec2 pointer;varying vec3 vColor;void main(){float co=cos(angle),si=sin(angle);vec3 p=vec3(position.x*co-position.z*si,position.y,position.x*si+position.z*co);p.y+=pointer.y*.13;float depth=4.5+p.z;gl_Position=vec4((p.x+pointer.x*.18)*2.7/aspect,(p.y-.45)*2.7,depth*.10,depth);gl_PointSize=clamp(size*pixelRatio*4.5/depth,1.,24.);vColor=color;}`;
 const fragment=`precision mediump float;varying vec3 vColor;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float a=1.-smoothstep(.55,1.,r);gl_FragColor=vec4(vColor*(1.15-.25*r),a);}`;
 const shader=(kind:number,source:string)=>{const sh=gl.createShader(kind);if(!sh)return null;gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){gl.deleteShader(sh);return null}return sh};
 const vs=shader(gl.VERTEX_SHADER,vertex),fs=shader(gl.FRAGMENT_SHADER,fragment);if(!vs||!fs){if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);setFailed(true);return}
 const program=gl.createProgram();if(!program){gl.deleteShader(vs);gl.deleteShader(fs);setFailed(true);return}gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);setFailed(true);return}gl.useProgram(program);
 let seed=67;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};const data:number[]=[];
 const point=(x:number,y:number,z:number,r:number,g:number,b:number,s:number)=>data.push(x,y,z,r,g,b,s);
 const line=(a:number[],b:number[],r:number,g:number,blue:number,size:number,count:number)=>{for(let i=0;i<count;i++){const t=i/(count-1);point(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,r,g,blue,size)}};
 // Branches, dense blossoms, illuminated portal, and floating island.
 line([0,-.62,0],[-.12,.5,0],.48,.24,.14,9,90);
 for(let j=0;j<12;j++){const a=j*2.399;const end=[Math.cos(a)*(.55+rnd()*.45),.65+rnd()*.65,Math.sin(a)*(.45+rnd()*.4)];line([-.1,.12+j*.035,0],end,.57,.30,.20,3.5,45);for(let k=0;k<210;k++){const u=rnd()*Math.PI*2,v=rnd()*2-1,rad=Math.cbrt(rnd())*.35;const w=Math.sqrt(1-v*v);point(end[0]+Math.cos(u)*w*rad,end[1]+v*rad,end[2]+Math.sin(u)*w*rad,1,.40+rnd()*.37,.28+rnd()*.38,2+rnd()*5)}}
 for(let i=0;i<1800;i++){const a=rnd()*Math.PI*2,r=Math.sqrt(rnd());point(Math.cos(a)*r*1.04,-.66-rnd()*.36*(1-r),Math.sin(a)*r*.8,.19+rnd()*.17,.10+rnd()*.11,.07,2+rnd()*3)}
 for(const x of [-1.18,1.18])for(const z of [-.88,.88]){line([x,-.72,z],[x,1.65,z],1,.56,.32,2.4,100);line([x,1.65,z],[-x,1.65,z],1,.56,.32,2,100);line([x,1.65,z],[x,1.65,-z],1,.56,.32,2,100);line([x,-.72,z],[-x,-.72,z],.72,.35,.16,1.8,80);line([x,-.72,z],[x,-.72,-z],.72,.35,.16,1.8,80)}
 for(let j=0;j<3;j++)for(let i=0;i<400;i++){const a=i/400*Math.PI*2;point(Math.cos(a)*(1.4+j*.12),-.25+Math.sin(a)*.20+j*.03,Math.sin(a)*(1.1+j*.1),1,.52,.23,1.7)}
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
 for(const [name,n,offset] of [['position',3,0],['color',3,12],['size',1,24]] as const){const loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,28,offset)}
 const angle=gl.getUniformLocation(program,'angle'),aspect=gl.getUniformLocation(program,'aspect'),ratio=gl.getUniformLocation(program,'pixelRatio'),pointer=gl.getUniformLocation(program,'pointer');
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
 let mx=0,my=0,raf=0,visible=true;const motion=matchMedia('(prefers-reduced-motion: reduce)');const move=(e:PointerEvent)=>{mx=e.clientX/innerWidth-.5;my=.5-e.clientY/innerHeight};const observer=new IntersectionObserver(e=>{visible=e[0]?.isIntersecting??true});observer.observe(c);
 const draw=(t:number)=>{if(visible&&!document.hidden){const d=Math.min(devicePixelRatio,1.75),w=Math.max(1,Math.round(c.clientWidth*d)),h=Math.max(1,Math.round(c.clientHeight*d));if(c.width!==w||c.height!==h){c.width=w;c.height=h}gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1f(angle,motion.matches ? .55 : t*.00018+mx*.7);gl.uniform1f(aspect,w/h);gl.uniform1f(ratio,d);gl.uniform2f(pointer,motion.matches?0:mx,motion.matches?0:my);gl.drawArrays(gl.POINTS,0,data.length/7)}raf=requestAnimationFrame(draw)};
 const lost=(e:Event)=>{e.preventDefault();cancelAnimationFrame(raf);setFailed(true)};c.addEventListener('webglcontextlost',lost);window.addEventListener('pointermove',move,{passive:true});raf=requestAnimationFrame(draw);
 return()=>{cancelAnimationFrame(raf);observer.disconnect();window.removeEventListener('pointermove',move);c.removeEventListener('webglcontextlost',lost);gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs)};
 },[]);
 return failed?<>{fallback}</>:<canvas ref={ref} className="cin-scene" role="img" aria-label="Interactive three-dimensional cherry blossom sculpture inside a luminous portal"/>;
}
