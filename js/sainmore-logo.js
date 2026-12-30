/*! sainmore logo 2.0.0: the app's ball (v0.8.57). No requests, nothing stored. */
(()=>{var Z=(e,n)=>()=>(e&&(n=e(e=0)),n);var ce=(e,n)=>()=>(n||e((n={exports:{}}).exports,n),n.exports);function It(e){return!e||e.length<5?ie:[e[0],e[2],e[3],e[4]].map(n=>{let c=D(parseInt(n.slice(1,7),16)||0);return[c,[c[0]*.58,c[1]*.58,c[2]*.62]]})}function Ft(e,n,c){let o=c?n:n+1,r=[];for(let a=0;a<e;a++)for(let t=0;t<n;t++)for(let[l,u]of[[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]])r.push((a+l)*o+(t+u)%o);return new Uint16Array(r)}function Ot(e=!1){let{strips:n,twist:c,inner:o,tip:r}=v,a=v.gap*(e?1.12:1),t=v.bevel*(e?1.25:1),l=i=>Math.cos(i)*Math.PI/n-a*(.3+.7*Math.pow(Math.cos(i),.8)),u=0;for(let i=Math.PI/2,h=0;h<50;h++){let m=(u+i)/2;l(m)>0?u=m:i=m}let L=i=>{let h=Math.max(0,l(i)),m=Math.sqrt(2*r*Math.max(0,u-Math.abs(i))+1e-9);return h*m/Math.pow(h**3+m**3+1e-12,1/3)},M=e?12:26,s=e?3:5,p=[],d=i=>i/s*Math.PI/2;for(let i=0;i<=M;i++)p.push((h,m)=>[(-1+2*i/M)*(h-m),1]);for(let i=1;i<=s;i++)p.push((h,m)=>[h-m+m*Math.sin(d(i)),1-m+m*Math.cos(d(i))]);for(let i=0;i<=s;i++)p.push((h,m,T)=>[h-m+m*Math.cos(d(i)),T+m-m*Math.sin(d(i))]);for(let i=1;i<=M;i++)p.push((h,m,T)=>[(1-2*i/M)*(h-m),T]);for(let i=1;i<=s;i++)p.push((h,m,T)=>[-(h-m+m*Math.sin(d(i))),T+m-m*Math.cos(d(i))]);for(let i=0;i<=s;i++)p.push((h,m)=>[-(h-m+m*Math.cos(d(i))),1-m+m*Math.sin(d(i))]);let y=p.length,R=(i,h)=>{let m=L(i),T=Math.min(1,m/.16),g=1-(1-o)*(.3+.7*Math.sqrt(T*(2-T))),[G,_]=p[(h+y)%y](m,Math.min(t,m*.55,(1-g)*.48),g);return{s:G,r:_,w:m}},x=(i,h)=>{let{s:m,r:T}=R(i,h),g=c*Math.sin(i)*Math.PI/4+m/Math.max(.02,Math.cos(i));return[T*Math.cos(i)*Math.sin(g),T*Math.sin(i),T*Math.cos(i)*Math.cos(g)]},S=e?52:170,b=[];for(let i=0;i<=S;i++){let h=-u*Math.cos(i/S*Math.PI)*.9999,m=Math.max(-u*.9995,Math.min(u*.9995,h)),T=[];for(let g=0;g<y;g++){let G=wt(x(Math.min(u*.9999,m+.001),g),x(Math.max(-u*.9999,m-.001),g)),{s:_,w:W}=R(h,g);T.push([...x(h,g),...Ct(le(wt(x(m,g+1),x(m,g-1)),G)),_/Math.max(.02,Math.cos(h)),g<=M?_/Math.max(1e-4,W):9,W])}b.push(T)}return{corners:new Float32Array(b.flat(2)),triangles:Ft(S,y,!0)}}function Nt(){let c=(r,a)=>{let t=r/40*Math.PI-Math.PI/2,l=a/64*2*Math.PI;return[Math.cos(t)*Math.sin(l),Math.sin(t),Math.cos(t)*Math.cos(l)]},o=[];for(let r=0;r<=40;r++)for(let a=0;a<=64;a++){let t=c(r,a);o.push(...t,...t,0,9,0)}return{corners:new Float32Array(o),triangles:Ft(40,64,!1)}}function X(e,n){let[c,o,r]=Ct(e),a=Math.cos(n*St),t=Math.sin(n*St),l=1-a;return new Float32Array([a+c*c*l,o*c*l+r*t,r*c*l-o*t,c*o*l-r*t,a+o*o*l,r*o*l+c*t,c*r*l+o*t,o*r*l-c*t,a+r*r*l])}function Q(e,n){let c=new Float32Array(9);for(let o=0;o<3;o++)for(let r=0;r<3;r++)c[o*3+r]=e[r]*n[o*3]+e[3+r]*n[o*3+1]+e[6+r]*n[o*3+2];return c}function Gt(e,n,{since:c=Bt,hover:o=!1,round:r=Ut,pace:a=1}={}){let t={...e};c<t.since&&c<ft&&(t.from=t.spin,t.to=Math.ceil((t.spin+200)/360)*360),t.since=c;let l=c>=ft;if(t.spin=l?0:t.from+(t.to-t.from)*fe(c),l&&(t.from=t.to=0),t.rest>0)l&&(t.rest-=n*a),t.rest<=0&&(t.rest=0,t.through=0,t.turn%=r.length);else{let[M,s]=r[t.turn%r.length];t.through+=n*a/(Math.abs(s)>90?st.half:st.quarter),t.through>=1&&(t.stand=Q(X(M,s),t.stand).map(Math.round),t.turn=(t.turn+1)%r.length,t.through=0,t.rest=me(t.stand)?st.long:st.rest)}let u=Math.max(o?v.hover:0,vt(c)),L=t.open+(u-t.open)*(1-Math.pow(.95,60*n));return t.open=Math.abs(u-L)<.002?u:L,t}function Ht(e,n,c=1){let o=Math.max(n?v.hover:0,vt(e.since));return e.rest>0&&e.since>=ft&&e.open===o?e.rest/c:0}function Vt(e,n=Ut){let c=vt(e.since),[o,r]=n[e.turn%n.length],a=e.rest>0?0:r*(J(0,1,e.through)+ue(e.through))/2;return{open:e.open,haze:v.haze+(v.openHaze-v.haze)*J(0,.6,e.open)+.12*c,glow:.95+.55*J(0,.8,e.open)+.1*c,turn:Q(X([0,1,0],e.spin),Q(X(o,a),e.stand))}}var D,St,v,ie,Et,Pt,wt,le,Ct,Ut,sn,st,ft,Bt,Dt,J,ue,fe,vt,me,kt,Mt=Z(()=>{D=e=>[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255],St=Math.PI/180,v={strips:4,gap:.225,twist:-1.55,inner:.86,bevel:.045,tip:.2,core:.46,openCore:.56,size:.97,grow:.27,narrow:.3,out:.09,ease:.05,yaw:-14,pitch:9,tilt:-18,hover:.58,haze:.88,openHaze:.96,reach:1.62,openReach:1.78,soft:.11,wide:.3},ie=[[D(8013311),D(4661956)],[D(816370),D(670909)],[[.32,1.1,1.18],[.17,.86,1.02]],[D(15856639),D(12174071)]],Et={low:D(16764188),high:D(16769613),pale:D(16774064),amber:D(11753984),edge:D(13095678)},Pt={low:[.945,.376,.129],high:[1,.451,.188],pale:[1,.7,.52],amber:[.66,.17,.02]};wt=(e,n)=>[e[0]-n[0],e[1]-n[1],e[2]-n[2]],le=(e,n)=>[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]],Ct=e=>{let n=Math.hypot(...e)||1;return[e[0]/n,e[1]/n,e[2]/n]};Ut=[[[0,1,0],90],[[1,0,0],-180],[[0,1,0],-90],[[1,0,0],-180],[[0,1,0],90],[[1,0,-1],180],[[1,0,0],180],[[1,0,1],180],[[1,0,-1],-180]],sn=[0,1,2,3].map(()=>[[0,1,0],90]),st={quarter:3.4,half:4.8,rest:2,long:2.4},ft=4,Bt=1e9,Dt=()=>({turn:0,through:0,rest:st.long,stand:X([0,1,0],0),open:0,since:Bt,from:0,to:0,spin:0}),J=(e,n,c)=>{let o=Math.min(1,Math.max(0,(c-e)/(n-e)));return o*o*(3-2*o)},ue=e=>{let n=Math.min(1,Math.max(0,e));return n*n*n*(n*(6*n-15)+10)},fe=e=>1-(1-(1-(.7*Math.exp(-e/.7)-.1024390243902439*Math.exp(-e*9.761904761904763))/.5975609756097561))*(1-J(2.4,ft,e)),vt=e=>e<0||!Number.isFinite(e)||e>=3?0:e<.3?e/.3:e<1.3?1:1-(e-1.3)/1.7;me=e=>e[8]>.5;kt=e=>Q(Q(X([1,0,0],v.pitch),X([0,0,1],v.tilt)),Q(X([0,1,0],v.yaw),e))});var cn,he,ln,Wt=Z(()=>{cn=-18*Math.PI/180,he=[];for(let e of[-1,1])for(let n of[-1,1])for(let c of[-1,1])he.push([e,n,c]);ln=520/58});function zt(e,n,c){let o=Math.cos(e),r=Math.sin(e),a=Math.cos(n),t=Math.sin(n),l=Math.cos(c),u=Math.sin(c);return[a*l,-a*u,t,o*u+r*l*t,o*l-r*u*t,-r*a,r*u-o*l*t,r*l+o*u*t,o*a]}function Ne(e,n,c=12){let o=-e/2,r=-e/2,a=[],t=s=>{let p=a[a.length-1];p&&p.x===s.x&&p.y===s.y||a.push(s)},l=(s,p)=>{t(s),t(p)},u=(s,p,d)=>{for(let y=0;y<=c;y++){let R=y/c,x=(1-R)*(1-R),S=2*(1-R)*R,b=R*R;t({x:x*s.x+S*p.x+b*d.x,y:x*s.y+S*p.y+b*d.y})}};l({x:o,y:r+n},{x:o,y:r+e-n}),u({x:o,y:r+e-n},{x:o,y:r+e},{x:o+n,y:r+e}),l({x:o+n,y:r+e},{x:o+e-n,y:r+e}),u({x:o+e-n,y:r+e},{x:o+e,y:r+e},{x:o+e,y:r+e-n}),l({x:o+e,y:r+e-n},{x:o+e,y:r+n}),u({x:o+e,y:r+n},{x:o+e,y:r},{x:o+e-n,y:r}),l({x:o+e-n,y:r},{x:o+n,y:r}),u({x:o+n,y:r},{x:o,y:r},{x:o,y:r+n});let L=a[0],M=a[a.length-1];return a.length>2&&M.x===L.x&&M.y===L.y&&a.pop(),a}function Ue(e,n,c){let o=Number.EPSILON,r=e.x-n.x,a=e.y-n.y,t=c.x-e.x,l=c.y-e.y,u=r*r+a*a,L=r*l-a*t,M,s,p;if(Math.abs(L)>o){let d=Math.sqrt(u),y=Math.sqrt(t*t+l*l),R=n.x-a/d,x=n.y+r/d,S=c.x-l/y,b=c.y+t/y,i=((S-R)*l-(b-x)*t)/(r*l-a*t);M=R+r*i-e.x,s=x+a*i-e.y;let h=M*M+s*s;if(h<=2)return{x:M,y:s};p=Math.sqrt(h/2)}else{let d=!1;r>o?t>o&&(d=!0):r<-o?t<-o&&(d=!0):Math.sign(a)===Math.sign(l)&&(d=!0),d?(M=-a,s=r,p=Math.sqrt(u)):(M=r,s=a,p=Math.sqrt(u/2))}return{x:M/p,y:s/p}}function Yt(e=Ee,n=ve,c=Me,o=xe,r=3,a=1){let t=o,l=Ne(e,c),u=l.length,L=[];for(let f=0;f<u;f++)L.push(Ue(l[f],l[(f+u-1)%u],l[(f+1)%u]));let M=a+r*2+1,s=new Float64Array(M*u*3),p=0,d=(f,w)=>{for(let P=0;P<u;P++){let N=(p*u+P)*3;s[N]=l[P].x+L[P].x*f,s[N+1]=l[P].y+L[P].y*f,s[N+2]=w}p++};for(let f=0;f<r;f++){let w=f/r;d(o*Math.sin(w*Math.PI/2),-t*Math.cos(w*Math.PI/2))}d(o,0);for(let f=1;f<=a;f++)d(o,n/a*f);for(let f=r-1;f>=0;f--){let w=f/r;d(o*Math.sin(w*Math.PI/2),n+t*Math.cos(w*Math.PI/2))}let y=1/0,R=1/0,x=1/0,S=-1/0,b=-1/0,i=-1/0;for(let f=0;f<s.length;f+=3)y=Math.min(y,s[f]),S=Math.max(S,s[f]),R=Math.min(R,s[f+1]),b=Math.max(b,s[f+1]),x=Math.min(x,s[f+2]),i=Math.max(i,s[f+2]);let h=(y+S)/2,m=(R+b)/2,T=(x+i)/2;for(let f=0;f<s.length;f+=3)s[f]=s[f]-h,s[f+1]=s[f+1]-m,s[f+2]=s[f+2]-T;let g=[],G=[],_=[];for(let f=0;f<2;f++){let w=(f===0?0:M-1)*u;for(let P=1;P<u-1;P++)g.push(w,w+P,w+P+1),G.push(0,0,f===0?-1:1),_.push(f)}let W=2;for(let f=u-1;f>=0;f--){let w=f,P=(f+u-1)%u;for(let N=0;N<a+r*2;N++){let it=w+u*N,nt=P+u*N,lt=P+u*(N+1),ot=w+u*(N+1);for(let bt of[[it,nt,ot],[nt,lt,ot]]){let[$,H,Y]=bt,rt=s[H*3]-s[$*3],E=s[H*3+1]-s[$*3+1],A=s[H*3+2]-s[$*3+2],I=s[Y*3]-s[$*3],C=s[Y*3+1]-s[$*3+1],U=s[Y*3+2]-s[$*3+2],F=E*U-A*C,V=A*I-rt*U,K=rt*C-E*I,ut=Math.hypot(F,V,K);ut<1e-12||(F/=ut,V/=ut,K/=ut,g.push($,H,Y),G.push(F,V,K),_.push(W++))}}}return{positions:s,tris:Int32Array.from(g),normals:Float64Array.from(G),groups:Int32Array.from(_),groupCount:W}}var B,pe,de,be,Ee,ve,Me,xe,Re,ge,mt,Ae,ye,Te,Le,_e,Se,$t,we,Pe,Ie,Ce,Fe,Oe,ht,Kt,hn,tt,xt,Be,De,Ge,pn,dn,bn,He,En,vn,Mn,xn,Rn,gn,An,yn,Tn,Ln,_n,Sn,wn,Pn,In,Cn,Rt=Z(()=>{Wt();B=e=>[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255],pe=4.25,de=Math.tan(20*Math.PI/180),be=.62,Ee=1.02,ve=.1,Me=.18,xe=.035,Re=.48,ge=.24,mt=[{axis:[0,0,1],rx:0,ry:0,colour:B(7162623)},{axis:[0,0,-1],rx:0,ry:Math.PI,colour:B(3878278)},{axis:[1,0,0],rx:0,ry:Math.PI/2,colour:B(4405450)},{axis:[-1,0,0],rx:0,ry:-Math.PI/2,colour:B(165063)},{axis:[0,1,0],rx:-Math.PI/2,ry:0,colour:B(13095678)},{axis:[0,-1,0],rx:Math.PI/2,ry:0,colour:B(1448246)}],Ae=B(16436245),ye=B(14251782),Te=.88,Le=.16,_e=B(16638023),Se=.78,$t=(e,n,c)=>{let o=Math.hypot(e,n,c);return[e/o,n/o,c/o]},we=$t(3.2,4.2,5),Pe=B(14202110).map(e=>e*1.55),Ie=$t(-4,-3,3),Ce=B(3718648).map(e=>e*.9),Fe=B(16498468).map(e=>e*1.9),Oe=8,ht={CAM_Z:pe,TAN_HALF_FOV:de,TILE_DISTANCE:be,TILE_METALNESS:Re,TILE_ROUGHNESS:ge,TILES:mt,CORE_COLOUR:Ae,CORE_EMISSIVE:ye,CORE_METALNESS:Te,CORE_ROUGHNESS:Le,SHELL_COLOUR:_e,AMBIENT:Se,KEY_DIR:we,KEY_COLOUR:Pe,RIM_DIR:Ie,RIM_COLOUR:Ce,GOLD_COLOUR:Fe,GOLD_REACH:Oe};Kt=e=>e?.length===mt.length?e.map(n=>B(parseInt(n.slice(1),16))):mt.map(n=>n.colour),hn=Kt(),tt=Yt(),xt=tt.positions.length/3,Be=tt.tris.length/3,De=8,Ge=xt/De,pn=2*(Ge-2),dn=(()=>{let e=new Int32Array(tt.groupCount).fill(-1);for(let n=0;n<Be;n++)e[tt.groups[n]]<0&&(e[tt.groups[n]]=n);return e})(),bn=mt.map(e=>zt(e.rx,e.ry,0)),He=tt.groupCount,En=6*He,vn=new Float64Array(6*xt*3),Mn=new Float32Array(6*xt*3),xn=new Float64Array(54),Rn=new Float64Array(18),gn=new Float32Array(0),An=new Int32Array(0),yn=new Uint8Array(0),Tn=new Int32Array(9),Ln=new Int32Array(9),_n=new Float64Array(9),Sn=new Float64Array(9),wn=new Float64Array(9),Pn=new Float64Array(9),In=new Float64Array(9),Cn=(()=>{let e=new Float64Array(258);for(let n=0;n<e.length;n++){let c=n/256;e[n]=Math.pow(2,(-5.55473*c-6.98316)*c)}return e})()});function qt(){Xt=!1}function $e(){if(!Xt)return!1;try{return localStorage.getItem(We)==="software"}catch{return!1}}function jt(){return!Ve&&!ke&&!$e()}function Qt(e){try{let n=e.getExtension("WEBGL_debug_renderer_info");return ze.test(String(n?e.getParameter(n.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)))}catch{return!1}}var O,Ve,ke,Xt,We,k,z,pt,Zt,Dn,Gn,Hn,Vn,ze,gt=Z(()=>{Rt();O=ht,Ve=!1,ke=!1,Xt=!0;We="afw.logo.renderer";k=e=>{let n=e.toPrecision(9);return/[.e]/i.test(n)?n:n+".0"},z=e=>`vec3(${k(e[0])}, ${k(e[1])}, ${k(e[2])})`,pt=`
const float CAM_Z = ${k(O.CAM_Z)};
const float AMBIENT = ${k(O.AMBIENT)};
const vec3 KEY_DIR = ${z(O.KEY_DIR)};
const vec3 KEY_COLOUR = ${z(O.KEY_COLOUR)};
const vec3 RIM_DIR = ${z(O.RIM_DIR)};
const vec3 RIM_COLOUR = ${z(O.RIM_COLOUR)};
const vec3 GOLD_COLOUR = ${z(O.GOLD_COLOUR)};
const float GOLD_REACH = ${k(O.GOLD_REACH)};
`,Zt=`
// One light: a Lambert diffuse and a GGX specular (Schlick fresnel, correlated Smith visibility), as three.js r128 has them.
vec3 lightOne(vec3 n, vec3 v, float nvRaw, float nv, float snv, float a2, vec3 l, vec3 col, vec3 diff, vec3 f0) {
  float nl = dot(n, l);
  if (nl <= 0.0) return vec3(0.0);
  float lv = dot(l, v);
  float len = sqrt(2.0 + 2.0 * lv);
  float isl = 1.0 / (len > 0.0 ? len : 1.0);
  float nh = max((nl + nvRaw) * isl, 0.0);
  float lh = clamp((1.0 + lv) * isl, 0.0, 1.0);
  float fres = exp2((-5.55473 * lh - 6.98316) * lh);
  float vis = 0.5 / max(nl * snv + nv * sqrt(a2 + (1.0 - a2) * nl * nl), 1e-6);
  float den = nh * nh * (a2 - 1.0) + 1.0;
  float spec = nl * vis * (a2 / (den * den));
  return nl * col * diff + col * spec * (f0 + (1.0 - f0) * fres);
}

// The colour of a point h with unit normal n; the eye is at (0, 0, CAM_Z).
vec3 shade(vec3 h, vec3 n, vec3 base, float metalness, float roughness, vec3 emissive) {
  vec3 diff = base * (1.0 - metalness);
  vec3 f0 = vec3(0.04) + (base - vec3(0.04)) * metalness;
  float rough = clamp(roughness, 0.0525, 1.0);
  float a2 = rough * rough * rough * rough;
  vec3 v0 = vec3(-h.x, -h.y, CAM_Z - h.z);
  float vl = length(v0);
  vec3 v = v0 / (vl > 0.0 ? vl : 1.0);
  float nvRaw = dot(n, v);
  float nv = max(nvRaw, 0.0);
  float snv = sqrt(a2 + (1.0 - a2) * nv * nv);
  vec3 c = AMBIENT * diff + emissive;
  c += lightOne(n, v, nvRaw, nv, snv, a2, KEY_DIR, KEY_COLOUR, diff, f0);
  c += lightOne(n, v, nvRaw, nv, snv, a2, RIM_DIR, RIM_COLOUR, diff, f0);
  // The amber point light in the middle of the sun: the way to it is straight back to the origin.
  float d = max(length(h), 1e-9);
  float att = 1.0 - d / GOLD_REACH;
  if (att > 0.0) c += lightOne(n, v, nvRaw, nv, snv, a2, -h / d, GOLD_COLOUR * att, diff, f0);
  return clamp(c, 0.0, 1.0);
}
`,Dn=`#version 300 es
precision highp float;
precision highp int;
${pt}
uniform float uThz;
uniform mat3 uM[6];
uniform vec3 uT[6];
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
flat out vec3 vN;
flat out int vPlate;
out vec3 vW;
void main() {
  vec3 w = uM[gl_InstanceID] * aPos + uT[gl_InstanceID];
  vN = uM[gl_InstanceID] * aNormal;
  vPlate = gl_InstanceID;
  vW = w;
  // The picture's own projection: x / (depth × thz); the depth buffer holds 1 - 1 / depth (nearer is smaller).
  float depth = CAM_Z - w.z;
  gl_Position = vec4(w.xy / uThz, depth - 2.0, depth);
}
`,Gn=`#version 300 es
precision highp float;
precision highp int;
${pt}
${Zt}
const float TILE_METALNESS = ${k(O.TILE_METALNESS)};
const float TILE_ROUGHNESS = ${k(O.TILE_ROUGHNESS)};
uniform vec3 uBase[6];
flat in vec3 vN;
flat in int vPlate;
in vec3 vW;
out vec4 outColor;
void main() {
  outColor = vec4(shade(vW, normalize(vN), uBase[vPlate], TILE_METALNESS, TILE_ROUGHNESS, vec3(0.0)), 1.0);
}
`,Hn=`#version 300 es
precision highp float;
precision highp int;
${pt}
uniform float uThz;
uniform float uR;
layout(location = 0) in vec3 aPos;
out vec3 vW;
out vec3 vN;
void main() {
  vec3 w = aPos * uR;
  vW = w;
  vN = aPos;
  float depth = CAM_Z - w.z;
  gl_Position = vec4(w.xy / uThz, depth - 2.0, depth);
}
`,Vn=`#version 300 es
precision highp float;
precision highp int;
${pt}
${Zt}
const vec3 CORE_COLOUR = ${z(O.CORE_COLOUR)};
const vec3 CORE_EMISSIVE = ${z(O.CORE_EMISSIVE)};
const float CORE_METALNESS = ${k(O.CORE_METALNESS)};
const float CORE_ROUGHNESS = ${k(O.CORE_ROUGHNESS)};
const vec3 SHELL_COLOUR = ${z(O.SHELL_COLOUR)};
uniform int uMode;
uniform float uShellAlpha;
uniform float uEmissiveK;
uniform float uGeoRough;
in vec3 vW;
in vec3 vN;
out vec4 outColor;
void main() {
  if (uMode == 1) {
    // The shell: flat colour, see-through (premultiplied).
    outColor = vec4(SHELL_COLOUR * uShellAlpha, uShellAlpha);
    return;
  }
  outColor = vec4(shade(vW, normalize(vN), CORE_COLOUR, CORE_METALNESS, CORE_ROUGHNESS + uGeoRough, CORE_EMISSIVE * uEmissiveK), 1.0);
}
`,ze=/swiftshader|llvmpipe|basic render|software/i});function Tt(e){if(e-yt>700&&(At=at,Jt=at>.5?0:1,te=e),e-yt>8){yt=e;let n=Math.min(1,(e-te)/3200);at=At+(Jt-At)*n*n*(3-2*n)}return at}function ee(){if(typeof document>"u"||!document.documentElement.hasAttribute("data-deck"))return 0;let e=at,n=Tt(performance.now());if(n!==e)for(let c of document.querySelectorAll(".brand-ai"))c.style.setProperty("--ball-hue",n.toFixed(3));return n}var at,At,Jt,te,yt,Lt=Z(()=>{at=1,At=1,Jt=0,te=0,yt=-1/0});function dt(e,n,c){let o=e.createProgram();for(let[a,t]of[[e.VERTEX_SHADER,n],[e.FRAGMENT_SHADER,c]]){let l=e.createShader(a);if(!l)throw new Error("no shader");if(e.shaderSource(l,t),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(l)??"shader");e.attachShader(o,l),e.deleteShader(l)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(o)??"program");let r=new Map;return{p:o,u(a){return r.has(a)||r.set(a,e.getUniformLocation(o,a)),r.get(a)}}}function re(e,{plates:n,onLost:c,preserve:o=!1,checkRenderer:r=!0}={}){if(!jt())return null;let a=null;try{a=e.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,premultipliedAlpha:!0,preserveDrawingBuffer:o,powerPreference:"low-power",failIfMajorPerformanceCaveat:r})}catch{return null}if(!a)return null;let t=a,l=()=>t.getExtension("WEBGL_lose_context")?.loseContext();if(r&&Qt(t))return l(),null;try{let u=t.drawingBufferWidth,L=u<=en,M=L?192:256,s=dt(t,Ke,je(L?20:56)),p=dt(t,Xe,qe),d=dt(t,Ze,Qe),y=u<=200?3:2,R=dt(t,Je,tn(y)),x=It(n),S=(E,A)=>[E[1]*A[2]-E[2]*A[1],E[2]*A[0]-E[0]*A[2],E[0]*A[1]-E[1]*A[0]],b=E=>E.map(A=>A/Math.hypot(...E)),i=b([j.KEY_DIR[0],j.KEY_DIR[1],j.KEY_DIR[2]]),h=b(S([0,1,0],i)),m=S(i,h),T=new Float32Array([h[0],m[0],i[0],h[1],m[1],i[1],h[2],m[2],i[2]]),g=t.createTexture(),G=t.createFramebuffer();t.bindTexture(t.TEXTURE_2D,g),t.texStorage2D(t.TEXTURE_2D,1,t.DEPTH_COMPONENT24,M,M);for(let[E,A]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE],[t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE],[t.TEXTURE_COMPARE_FUNC,t.LEQUAL]])t.texParameteri(t.TEXTURE_2D,E,A);t.bindFramebuffer(t.FRAMEBUFFER,G),t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,g,0),t.drawBuffers([t.NONE]),t.readBuffer(t.NONE);let _=u*y,W=t.createFramebuffer(),f=Math.min(4,Number(t.getParameter(t.MAX_SAMPLES))||0);t.bindFramebuffer(t.FRAMEBUFFER,W);for(let[E,A]of[[t.RGBA8,t.COLOR_ATTACHMENT0],[t.DEPTH_COMPONENT24,t.DEPTH_ATTACHMENT]]){let I=t.createRenderbuffer();t.bindRenderbuffer(t.RENDERBUFFER,I),t.renderbufferStorageMultisample(t.RENDERBUFFER,f,E,_,_),t.framebufferRenderbuffer(t.FRAMEBUFFER,A,t.RENDERBUFFER,I)}let w=t.createTexture(),P=t.createFramebuffer();t.bindTexture(t.TEXTURE_2D,w),t.texStorage2D(t.TEXTURE_2D,1,t.RGBA8,_,_),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,P),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,w,0);let N=(E,A,I,C)=>{let U=t.createVertexArray();t.bindVertexArray(U),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,E,t.STATIC_DRAW);for(let F=0;F*A<I;F++)t.enableVertexAttribArray(F),t.vertexAttribPointer(F,A,t.FLOAT,!1,I*4,F*A*4);return C&&(t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,C,t.STATIC_DRAW)),{a:U,n:C?.length??E.length/I}},[it,nt]=[Ot(L),Nt()],lt=N(it.corners,3,9,it.triangles),ot=N(nt.corners,3,9,nt.triangles),bt=N(new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]),2,2),$=new Float32Array([1,0,0,0,1,0,0,0,1]);t.frontFace(t.CCW),t.clearColor(0,0,0,0);let H=!1,Y=E=>{E.preventDefault(),!H&&(H=!0,c?.())};e.addEventListener("webglcontextlost",Y);let rt=(E,A,I,C)=>{t.uniformMatrix3fv(E.u("uR"),!1,A),t.uniform1f(E.u("uScale"),1+v.grow*I),t.uniform1f(E.u("uNarrow"),v.narrow*I),t.bindVertexArray(lt.a);for(let U=0;U<v.strips;U++){let F=U*2*Math.PI/v.strips,V=Math.cos(F),K=Math.sin(F);t.uniformMatrix3fv(E.u("uM"),!1,new Float32Array([V,0,-K,0,1,0,K,0,V])),t.uniform3f(E.u("uT"),K*v.out*I,0,V*v.out*I),C&&(t.uniform3fv(E.u("uBase"),x[U][0]),t.uniform3fv(E.u("uDeep"),x[U][1])),t.drawElements(t.TRIANGLES,lt.n,t.UNSIGNED_SHORT,0)}};return{draw(E,A,I=ee()){if(H)return;let C=Vt(E,A),U=kt(C.turn),F=v.core+(v.openCore-v.core)*C.open,V=j.TAN_HALF_FOV/1.08*(1+v.ease*C.open);t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.enable(t.DEPTH_TEST),t.depthMask(!0),t.disable(t.CULL_FACE),t.bindFramebuffer(t.FRAMEBUFFER,G),t.viewport(0,0,M,M),t.clear(t.DEPTH_BUFFER_BIT),t.useProgram(p.p),t.uniformMatrix3fv(p.u("uSun"),!1,T),rt(p,U,C.open,!1),t.bindFramebuffer(t.FRAMEBUFFER,W),t.viewport(0,0,_,_),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.enable(t.CULL_FACE),t.useProgram(s.p),t.bindTexture(t.TEXTURE_2D,g),t.uniform1i(s.u("uMap"),0),t.uniformMatrix3fv(s.u("uSun"),!1,T),t.uniform1f(s.u("uK"),v.size),t.uniform1f(s.u("uThz"),V),t.uniform1f(s.u("uGlow"),C.glow),t.uniform1f(s.u("uCore"),F),t.uniform1f(s.u("uHue"),I),t.uniform1i(s.u("uGold"),0),rt(s,U,C.open,!0),t.uniform1i(s.u("uGold"),1),t.uniform1f(s.u("uScale"),F),t.uniform1f(s.u("uNarrow"),0),t.uniformMatrix3fv(s.u("uM"),!1,$),t.uniform3f(s.u("uT"),0,0,0),t.bindVertexArray(ot.a),t.drawElements(t.TRIANGLES,ot.n,t.UNSIGNED_SHORT,0),t.useProgram(d.p),t.uniform1f(d.u("uK"),v.size),t.uniform1f(d.u("uThz"),V),t.uniform1f(d.u("uCore"),F),t.uniform1f(d.u("uHue"),I),t.uniform1f(d.u("uA"),C.haze),t.uniform1f(d.u("uReach"),F*(v.reach+(v.openReach-v.reach)*J(0,.6,C.open))),t.disable(t.CULL_FACE),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.depthMask(!1),t.bindVertexArray(bt.a),t.drawArrays(t.TRIANGLES,0,6),t.depthMask(!0),t.disable(t.BLEND),t.bindFramebuffer(t.READ_FRAMEBUFFER,W),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,P),t.blitFramebuffer(0,0,_,_,0,0,_,_,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,u,u),t.disable(t.DEPTH_TEST),t.useProgram(R.p),t.bindTexture(t.TEXTURE_2D,w),t.uniform1i(R.u("uT"),0),t.drawArrays(t.TRIANGLES,0,6)},dispose(){H||(H=!0,e.removeEventListener("webglcontextlost",Y),l())}}}catch{return l(),null}}var j,ct,et,Ye,ne,q,oe,Ke,Xe,qe,je,Ze,Qe,Je,tn,en,se=Z(()=>{Rt();gt();Lt();Mt();j=ht,ct=e=>{let n=Number(e).toPrecision(8);return/[.e]/.test(n)?n:n+".0"},et=e=>`vec3(${e.map(ct).join(",")})`,Ye={low:"LO",high:"HI",pale:"PALE",amber:"AMBER"},ne=e=>e.map(n=>`#define ${Ye[n]} mix(${et(Et[n])},${et(Pt[n])},uHue)`).join(`
`),q=(e,n)=>`mix(vec3(${e}),vec3(${n}),uHue)`,oe=`uniform mat3 uM,uR; uniform vec3 uT; uniform float uScale,uNarrow;
vec3 round_(vec3 p,float t){ float c=cos(t),s=sin(t); return vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s); }`,Ke=`#version 300 es
precision highp float; ${oe}
uniform float uK,uThz;
layout(location=0) in vec3 a; layout(location=1) in vec3 b; layout(location=2) in vec3 x;
centroid out vec3 vS,vNs,vW,vL,vNl;
void main(){
  float t=-uNarrow*x.x;
  vL=a; vNl=b;
  vS=uM*(round_(a,t)*uScale)+uT; vNs=uM*round_(b,t);
  vec3 w=uR*(vS*uK); vW=w;
  float d=4.25-w.z;
  gl_Position=vec4(w.xy/uThz,d-2.,d);
}`,Xe=`#version 300 es
precision highp float; ${oe}
uniform mat3 uSun;
layout(location=0) in vec3 a; layout(location=2) in vec3 x;
void main(){ vec3 p=uSun*(uR*(uM*(round_(a,-uNarrow*x.x)*uScale)+uT)); gl_Position=vec4(p.xy/1.5,-p.z/1.5,1.); }`,qe=`#version 300 es
precision highp float; void main(){}`,je=e=>`#version 300 es
precision highp float; precision highp sampler2DShadow;
centroid in vec3 vS,vNs,vW,vL,vNl; out vec4 o;
uniform mat3 uR,uSun; uniform vec3 uBase,uDeep; uniform float uGlow,uCore,uHue; uniform bool uGold; uniform sampler2DShadow uMap;
const vec3 KEY=${et(j.KEY_DIR)}, KC=${et(j.KEY_COLOUR)}, RIM=${et(j.RIM_DIR)};
${ne(["low","high","pale","amber"])}
const vec3 EDGE=${et(Et.edge)};
const int TAPS=${e};

// One lamp on a glossy surface.
vec3 one(vec3 n,vec3 v,float nr,float nv,float sn,float a2,vec3 l,vec3 col,vec3 diff,vec3 f0){
  float nl=dot(n,l); if(nl<=0.)return vec3(0);
  float lv=dot(l,v),isl=1./max(sqrt(2.+2.*lv),1e-4),nh=max((nl+nr)*isl,0.),lh=clamp((1.+lv)*isl,0.,1.);
  float fr=exp2((-5.55473*lh-6.98316)*lh),vis=.5/max(nl*sn+nv*sqrt(a2+(1.-a2)*nl*nl),1e-6),den=nh*nh*(a2-1.)+1.;
  return nl*col*diff+col*(nl*vis*(a2/(den*den)))*(f0+(1.-f0)*fr);
}
// 0 = in the light, 1 = in shadow; samples weigh less towards the rim, so the edge fades without steps.
float shadow(vec3 p,vec3 n,float w){
  p+=n*.026; vec3 q=uSun*p; vec2 uv=q.xy/3.+.5; float z=-q.z/3.+.5,s=0.,t=0.;
  for(int i=0;i<TAPS;i++){
    float r=sqrt((float(i)+.5)/float(TAPS)),u=float(i)*2.39996323; vec2 d=r*vec2(cos(u),sin(u));
    float k=1.02-dot(d,d); s+=k*texture(uMap,vec3(uv+d*w/3.,z-.004)); t+=k;
  }
  return 1.-s/t;
}
// The room the ball mirrors: a dim violet one with a round lamp and a tall blue window.
vec3 room(vec3 d){
  vec3 c=mix(vec3(.015,.014,.035),vec3(.20,.18,.34),smoothstep(-.5,1.,d.y));
  vec3 u=normalize(cross(vec3(0,1,0),KEY)),w=cross(KEY,u); float k=dot(d,KEY);
  if(k>0.){ vec2 q=vec2(dot(d,u),dot(d,w))/k; c+=vec3(1.,.97,1.)*2.2*(1.-smoothstep(.72,1.12,length(q/vec2(.46,.26)))); }
  vec3 r=normalize(vec3(-.95,-.15,.35)); k=dot(d,r);
  if(k>0.){ vec2 q=vec2(dot(d,normalize(cross(vec3(0,1,0),r))),d.y-r.y*k)/k,e=smoothstep(vec2(.24,1.02),vec2(0.,.78),abs(q)); c+=vec3(.25,.72,1.)*1.1*e.x*e.y; }
  return c;
}
// Too bright goes to white, never to another colour.
vec3 fit(vec3 c){ float m=max(c.r,max(c.g,c.b)); return m>1.?mix(c/m,vec3(1),min((m-1.)*.42,.94)):c; }

void main(){
  vec3 ns=normalize(vNs),n=normalize(uR*ns),v=normalize(vec3(0,0,4.25)-vW),P=uR*vS;
  float nr=dot(n,v),nv=max(nr,0.);
  if(uGold){
    // The golden ball: pale where the lamp is, deep orange on the far side, a warm rim, the lamp mirrored in it; the strips' shadows fall on it.
    float sh=shadow(P,n,${ct(v.soft*1.3)}),ao=shadow(P,n,${ct(v.wide)});
    sh=1.-(1.-sh*.72)*(1.-smoothstep(.05,.95,ao)*.62);
    float up=dot(n,normalize(vec3(.34,.62,.71)));
    vec3 c=mix(${q(".86,.36,.01",".70,.13,.01")},LO*vec3(1.,.93,.8),smoothstep(-.62,.30,up));
    c=mix(c,HI,smoothstep(.22,.74,up));
    c=mix(c,PALE,smoothstep(.70,1.,up)*(.55+.25*uGlow));
    c=mix(c,c*${q(".97,.74,.36",".90,.56,.44")},smoothstep(.10,1.,sh)*.46);
    c+=${q("1.,.50,.08","1.,.26,.06")}*pow(1.-nv,2.6)*.42;
    c+=room(reflect(-v,n))*${q("1.,.82,.40","1.,.62,.44")}*(.05+.55*pow(1.-nv,3.5))*(1.-.5*sh);
    float hl=max(dot(n,normalize(KEY+v)),0.);
    c+=vec3(1.,.98,.90)*(pow(hl,260.)*1.1+pow(hl,26.)*.20)*(1.-.8*sh);
    o=vec4(fit(c),1); return;
  }
  // A strip. outer: 1 on its outside, -1 on its inside.
  float outer=dot(normalize(vNl),normalize(vL)),face=smoothstep(.60,.97,outer),inside=smoothstep(.15,-.45,outer),nl=dot(n,KEY);
  float sh=max(shadow(P,n,${ct(v.soft)})*smoothstep(0.,.35,nl)*(1.-face),smoothstep(.34,-.20,nl)*(1.-face));
  const float ME=.48,A2=.0039;
  float sn=sqrt(A2+(1.-A2)*nv*nv),edge=smoothstep(.30,.75,outer)*(1.-smoothstep(.93,.995,outer));
  vec3 base=mix(uDeep,uBase,smoothstep(-1.1,.6,vW.y+vW.x*.3));
  base=mix(base,EDGE,edge*.55*smoothstep(-.1,.7,nl));
  vec3 diff=base*(1.-ME),f0=vec3(.04)+(base-.04)*ME,c=.60*diff;
  c+=one(n,v,nr,nv,sn,A2,KEY,mix(KC,vec3(1.36,1.33,1.45),smoothstep(.45,.85,base.r*.5+base.g*.5))*.92,diff,f0);
  c+=one(n,v,nr,nv,sn,.10,RIM,mix(vec3(.20,.52,.95),vec3(.42,.55,.85),smoothstep(.45,.85,base.g))*.62,diff,f0);
  c+=room(reflect(-v,n))*(f0+(1.-f0)*pow(1.-nv,5.))*.85;
  c*=1.-.22*sh*(1.-edge);
  // The golden ball lights the insides near it …
  vec3 L=-vS; float d=length(L); L/=max(d,1e-3);
  float near=max(d-uCore,0.),shi=shadow(P,n,${ct(v.wide)});
  float g=smoothstep(-.45,.80,dot(ns,L))*(.55+.45*uGlow)/(1.+near*near*42.);
  vec3 lit=mix(AMBER*.74,mix(LO,HI,.55),smoothstep(.12,.80,g)*(1.-.50*shi));
  lit=mix(lit,mix(HI,base,.62)*(.80+.2*g),(1.-inside)*smoothstep(.45,.85,uBase.r*.5+uBase.g*.5)*.75);
  c=mix(c,lit,smoothstep(.03,.62,g)*(1.-face)*.82);
  // … it is mirrored in them where the reflected line of sight meets it …
  vec3 r=reflect(-v,n); float b=dot(-P,r),dd=length(P+r*max(b,0.));
  float mirror=smoothstep(uCore*1.12,uCore*.62,dd)*step(0.,b)*(1.-face)*(1.-.45*shi);
  c=mix(c,mix(${q("1.,.66,.10","1.,.36,.10")},HI,smoothstep(uCore*.95,uCore*.35,dd)),mirror*.86);
  // … and its light shines off them.
  vec3 lw=normalize(-P); float sp=pow(max(dot(n,normalize(lw+v)),0.),7.)*max(dot(n,lw),0.)*inside*(1.-.30*shi);
  c=c*(1.-.72*sp)+mix(${q("1.,.60,.05","1.,.34,.08")},HI,smoothstep(.35,.95,sp))*sp*.80;
  o=vec4(fit(c),1);
}`,Ze=`#version 300 es
precision highp float; uniform float uK,uThz; layout(location=0) in vec2 a; out vec2 p;
void main(){ p=a*1.7; gl_Position=vec4(p*uK/uThz,2.25,4.25); }`,Qe=`#version 300 es
precision highp float; in vec2 p; out vec4 o; uniform float uA,uCore,uReach,uHue;
${ne(["low","high"])}
void main(){
  float x=clamp((length(p)-uCore*.90)/(uReach-uCore*.90),0.,1.),g=uA*pow(1.-x,2.4);
  o=vec4(mix(mix(LO,HI,.30),mix(LO,${q("1.,.50,.06","1.,.24,.04")},smoothstep(.15,.95,x)),smoothstep(.05,.45,x))*g,g);
}`,Je=`#version 300 es
precision highp float; layout(location=0) in vec2 a; void main(){ gl_Position=vec4(a,0.,1.); }`,tn=e=>`#version 300 es
precision highp float; uniform sampler2D uT; out vec4 o; const int N=${e};
float w(float x){ x=abs(x); if(x<1e-4)return 1.; if(x>=2.)return 0.; float p=3.14159265*x; return 2.*sin(p)*sin(p*.5)/(p*p); }
void main(){
  ivec2 b=ivec2(gl_FragCoord.xy)*N,m=textureSize(uT,0)-1; vec4 s=vec4(0); float t=0.;
  for(int y=-2*N+N/2;y<2*N+(N+1)/2;y++)for(int x=-2*N+N/2;x<2*N+(N+1)/2;x++){
    float k=w((float(x)+.5)/float(N)-.5)*w((float(y)+.5)/float(N)-.5);
    if(k==0.)continue;
    s+=texelFetch(uT,clamp(b+ivec2(x,y),ivec2(0),m),0)*k; t+=k;
  }
  s=clamp(s/t,0.,1.); o=vec4(min(s.rgb,s.aaa),s.a);
}`;en=90});var on=ce(()=>{Mt();se();gt();Lt();var _t=matchMedia("(prefers-reduced-motion: reduce)");function nn(e){let n=null,c=Dt(),o=0,r=0,a=0,t=!1,l=!0,u=!1,L=()=>Math.min(1536,Math.round((e.clientWidth||e.width)*Math.min(3,Math.max(1,devicePixelRatio||1)))),M=()=>{u=!0,s();let b=e.cloneNode(!1);delete b.dataset.sainmoreReady,b.dataset.sainmoreRenderer="still",document.documentElement.style.removeProperty("--ball-hue"),e.replaceWith(b)},s=()=>{o&&cancelAnimationFrame(o),clearTimeout(r),o=r=a=0},p=()=>!u&&!document.hidden&&l&&!_t.matches&&e.isConnected,d=()=>{let b=Tt(performance.now());n.draw(c,void 0,b),document.documentElement.style.setProperty("--ball-hue",b.toFixed(3)),e.dataset.sainmoreReady="1"},y=b=>{c=Gt(c,b,{hover:t})},R=b=>{if(o=0,!p())return;if(a&&b-a<1e3/60-3){o=requestAnimationFrame(R);return}let i=a?Math.min(.1,(b-a)/1e3):0;a=b,y(i),d();let h=Ht(c,t);h>.05?r=window.setTimeout(()=>{r=0,y(h),a=0,x()},h*1e3):o=requestAnimationFrame(R)};function x(){if(!(u||o||r)){if(!n){if(!p())return;if(e.width=e.height=L(),n=re(e,{onLost:M}),!n)return M();e.dataset.sainmoreRenderer="gpu"}p()&&(a=0,o=requestAnimationFrame(R))}}let S=b=>{t=b,clearTimeout(r),r=0,x()};e.addEventListener("pointerenter",()=>S(!0)),e.addEventListener("pointerleave",()=>S(!1)),document.addEventListener("visibilitychange",()=>document.hidden?s():x()),new IntersectionObserver(b=>{l=b[b.length-1].isIntersecting,l?x():s()}).observe(e),_t.addEventListener("change",()=>{_t.matches?(s(),delete e.dataset.sainmoreReady):x()}),x()}qt();var ae=()=>document.querySelectorAll("canvas.sainmore-logo").forEach(nn);"requestIdleCallback"in window?requestIdleCallback(ae,{timeout:1500}):setTimeout(ae,200)});on();})();
