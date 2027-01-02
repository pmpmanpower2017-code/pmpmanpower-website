(function(){
var s=document.querySelector('.hx');if(!s)return;
var red=matchMedia('(prefers-reduced-motion: reduce)').matches;
// sliding headline
var it=s.querySelectorAll('.rw>b'),i=0;
if(it.length>1&&!red)setInterval(function(){var o=it[i];o.classList.remove('on');o.classList.add('out');setTimeout(function(){o.classList.remove('out')},700);i=(i+1)%it.length;it[i].classList.add('on')},2800);
// water ripple: desktop with a mouse only
var rs=s.querySelector('.routes');if(red&&rs&&rs.pauseAnimations)rs.pauseAnimations();
if(red||!matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)').matches)return;
var img=s.querySelector('.hbg img'),cv=document.createElement('canvas');
var gl=cv.getContext('webgl',{premultipliedAlpha:false,antialias:false});if(!gl)return;
function sh(t,src){var o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);return o}
var N=24,p=gl.createProgram();
gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0,1);}'));
gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;uniform sampler2D T;uniform vec2 R,I,P;uniform float t;uniform vec3 D['+N+'];'+
'void main(){vec2 q=v*R;vec2 off=vec2(0);float lt=0.;for(int k=0;k<'+N+';k++){vec3 d=D[k];float age=t-d.z;if(age<0.||age>4.5)continue;vec2 dv=q-d.xy;float r=length(dv);float front=age*200.;float w=exp(-pow((r-front)/70.,2.))*exp(-age*.75);float h=sin((r-front)*.06)*w;off+=normalize(dv+1e-4)*h*9.;lt+=h;}'+
'vec2 uv=(q+off)/R;float ra=R.x/R.y,ia=I.x/I.y;vec2 s=ra>ia?vec2(1.,ia/ra):vec2(ra/ia,1.);vec2 o=ra>ia?vec2(0.,(1.-s.y)*P.y):vec2((1.-s.x)*P.x,0.);'+
'vec4 c=texture2D(T,clamp(uv*s+o,0.,1.));c.rgb+=lt*.10;gl_FragColor=c;}'));
gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return;gl.useProgram(p);
var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
var a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
var U=function(n){return gl.getUniformLocation(p,n)},uR=U('R'),uI=U('I'),uT=U('t'),uD=U('D');
var drops=new Float32Array(N*3).fill(-99),di=0,t0=performance.now(),last=0,lx=-1e4,ly=-1e4,run=false,vis=true;
function start(){var tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
['TEXTURE_MIN_FILTER','TEXTURE_MAG_FILTER'].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,gl[k],gl.LINEAR)});
['TEXTURE_WRAP_S','TEXTURE_WRAP_T'].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,gl[k],gl.CLAMP_TO_EDGE)});
try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)}catch(e){return}
gl.uniform2f(uI,img.naturalWidth,img.naturalHeight);var op=getComputedStyle(img).objectPosition.split(' ').map(function(v){return parseFloat(v)/100});gl.uniform2f(gl.getUniformLocation(p,'P'),op[0],op[1]);img.parentNode.appendChild(cv);size();
addEventListener('resize',size);s.addEventListener('mousemove',mv);
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(s);draw()}
function size(){var r=img.parentNode.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,1.5);cv.width=r.width*k;cv.height=r.height*k;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(uR,r.width,r.height);cv.dataset.k=k}
function mv(e){var r=img.parentNode.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,n=performance.now();
if(n-last<160&&Math.hypot(x-lx,y-ly)<90)return;last=n;lx=x;ly=y;drops[di*3]=x;drops[di*3+1]=y;drops[di*3+2]=(n-t0)/1000;di=(di+1)%N;cv.classList.add('on');if(!run)draw()}
function draw(){var t=(performance.now()-t0)/1000,alive=false;for(var k=0;k<N;k++)if(t-drops[k*3+2]<4.5)alive=true;
if(!alive||!vis){run=false;cv.classList.remove('on');return}run=true;gl.uniform1f(uT,t);gl.uniform3fv(uD,drops);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);requestAnimationFrame(draw)}
if(img.complete&&img.naturalWidth)start();else img.addEventListener('load',start);
})();
