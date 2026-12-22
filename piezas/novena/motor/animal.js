// The human animal: the same person, crouched, with no layers on. Shared by days 3, 5 and 9, loaded after
// comun.js. A skeleton in profile with a pose per state; every part is an outline, so it can be drawn as a line.
// Catmull-Rom through points; a point flagged with 1 is a corner
const spl=(P,n=9)=>{const o=[];for(let i=0;i<P.length-1;i++){const b=P[i],c=P[i+1],a=b[2]||!i?b:P[i-1],d=c[2]||i===P.length-2?c:P[i+2];for(let k=0;k<n;k++){const u=k/n,v=u*u,w=v*u;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*u+(2*a[j]-5*b[j]+4*c[j]-d[j])*v+(3*b[j]-a[j]-3*c[j]+d[j])*w)))}}o.push(P.at(-1).slice(0,2));return o};
// joints: hip, waist, chest, neck, head (centre, tilt), near/far knee+ankle+toe angle, near/far elbow+wrist
const POSE={
 alerta:{h:[-78,34],w:[-34,-18],c:[26,-44],n:[62,-66],k:[92,-104,.04],nk:[2,20],na:[-44,98],fk:[-14,30],fa:[-72,98],ne:[58,22],nw:[70,98],fe:[78,12],fw:[104,96]},
 panza:{h:[-44,66],w:[-40,12],c:[-12,-42],n:[10,-76],k:[34,-116,.24],nk:[52,34],na:[12,98],fk:[70,40],fa:[38,98],ne:[-22,12],nw:[22,20],fe:[34,-2],fw:[34,34]},
 hambre:{h:[-56,62],w:[-44,8],c:[-8,-40],n:[20,-68],k:[50,-104,-.12],nk:[42,30],na:[2,98],fk:[60,36],fa:[30,98],ne:[42,2],nw:[92,-64],fe:[62,-8],fw:[104,-52]},
 miedo:{h:[-58,78],w:[-60,24],c:[-30,-20],n:[0,-34],k:[34,-56,.1],nk:[46,14],na:[14,98],fk:[58,20],fa:[32,98],ne:[18,30],nw:[62,18],fe:[40,20],fw:[72,2]},
 calma:{h:[-46,80],w:[-48,22],c:[-28,-32],n:[-12,-68],k:[8,-108,-.02],nk:[46,30],na:[30,98],fk:[62,52],fa:[84,98],ne:[14,4],nw:[58,22],fe:[34,20],fw:[76,40]}};
const runPose=ph=>{const s=Math.sin(ph),c=Math.cos(ph),b=6*Math.abs(c),h=[-30,10-b],leg=(q)=>{const a=1.05*q+.25,kx=h[0]+Math.sin(a)*62,ky=h[1]+Math.cos(a)*62,f=a-1.15+.85*Math.max(0,q),ax=kx+Math.sin(f)*60,ay=Math.min(98,ky+Math.cos(f)*60);return[[kx,ky],[ax,ay]]},[nk,na]=leg(s),[fk,fa]=leg(-s),c0=[26,-72-b],arm=q=>{const a=.15+1.1*q,ex=c0[0]+6+Math.sin(a)*50,ey=c0[1]+6+Math.cos(a)*50,f=a+1.35;return[[ex,ey],[ex+Math.sin(f)*46,ey+Math.cos(f)*46]]},[ne,nw]=arm(-s),[fe,fw]=arm(s);return{h,w:[-8,-32-b],c:c0,n:[50,-100-b],k:[80,-136-b,.02],nk,na,fk,fa,ne,nw,fe,fw}};
const blend=(a,b,u)=>{const o={};for(const k in a)o[k]=a[k].map((v,i)=>lerp(v,b[k][i],u));return o};
// [pose or function of the phase, weight]: later ones win
const humanPose=L=>{let p=null;for(const[q,u]of L){if(u<=0&&p)continue;const x=typeof q==='string'?POSE[q]:q;p=p?blend(p,x,cl(u)):{...x}}return p};
// outline of a tapered limb around a smooth centre line
const limbO=(P,R,n=12,seat=0)=>{const C=spl(P,n),m=C.length,L_=[],Q=[];for(let i=0;i<m;i++){const a=C[Math.max(0,i-1)],b=C[Math.min(m-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,f=i/(m-1)*(R.length-1),k=Math.min(R.length-2,Math.floor(f)),r=lerp(R[k],R[k+1],f-k);L_.push([C[i][0]+dy/d*r,C[i][1]-dx/d*r]);Q.push([C[i][0]-dy/d*r,C[i][1]+dx/d*r])}
 const e=C[m-1],e0=C[m-2],an=Math.atan2(e[1]-e0[1],e[0]-e0[0]),r=R.at(-1),cap=pts(7,k=>{const a=an-Math.PI/2+(k+1)/8*Math.PI;return[e[0]+Math.cos(a)*r,e[1]+Math.sin(a)*r]});const a0=Math.atan2(C[1][1]-C[0][1],C[1][0]-C[0][0]),st=seat?pts(11,k=>{const a=a0+Math.PI/2+(k+1)/12*Math.PI;return[C[0][0]+Math.cos(a)*R[0],C[0][1]+Math.sin(a)*R[0]]}):[];return[...st,...L_,...cap,...Q.reverse()]};
const PERFIL=[[2,112],[8,98],[32,112],[62,106],[82,94],[86,78],[77,63],[89,53],[85,45],[77,42,1],[91,33],[86,23],[81,15],[100,11],[109,0],[98,-20],[82,-46],[75,-60],[83,-76],[80,-104],[64,-138],[26,-162],[-24,-168],[-70,-150],[-97,-108],[-100,-58],[-86,-14],[-67,22],[-56,60]];
const headP=(p,o)=>{const s=.285,j=o.jaw||0,[x,y,a]=p.k;const T_=([u,v])=>{const q=rot([u*s,v*s],[0,0],a);return[x+q[0],y+q[1]]};
 const P=PERFIL.map((q,i)=>i>=1&&i<=8?[...rot(q,[-6,24],.5*j),q[2]]:i===9?[lerp(77,42,j),43,1]:q);const mouth=j>.05?[[42,43],[38,46]]:[[77,42],[60,44]];return{out:spl(P,5).map(T_),T_,mouth:mouth.map(T_)}};
// a person in profile; o: jaw, fear (hair on end, wide eye), u: how much of the line is drawn
const drawHumano=(p,w,u,a,lw=2.6,o={})=>{if(u<=0||a<=0)return;const k=Math.max(.6,Math.sqrt(w.s)),M=P=>P.map(([x,y])=>[w.x+x*w.s,w.y+y*w.s]),fr=o.fear||0;
 const part=(P,u0,u1,c=INK,l=1)=>{const v=cl((u-u0)/(u1-u0));if(v<=0)return;const Q=M(P);if(v>=1){g.globalAlpha=1;g.fillStyle=PARCH;g.beginPath();Q.forEach((q,i)=>g[i?'lineTo':'moveTo'](X(q[0]),Y(q[1])));g.closePath();g.fill()}line(Q,v,lw*k*l,c,a)};
 const foot=(an,kn)=>{const back=Math.atan2(an[1]-kn[1],an[0]-kn[0]),flat=sm(78,94,an[1]),d=lerp(back-1.45,0,flat);return limbO([[an[0]-8*Math.cos(d),an[1]-8*Math.sin(d)+3],[an[0]+12*Math.cos(d),an[1]+12*Math.sin(d)+4],[an[0]+32*Math.cos(d),an[1]+32*Math.sin(d)+6]],[8,7.5,5],4)};
 const hand=(wr,el)=>{const d=Math.atan2(wr[1]-el[1],wr[0]-el[0]);return limbO([wr,[wr[0]+9*Math.cos(d),wr[1]+9*Math.sin(d)],[wr[0]+20*Math.cos(d+.25),wr[1]+20*Math.sin(d+.25)]],[7,8.5,4.5],4)};
 const sh=[lerp(p.c[0],p.n[0],.35),lerp(p.c[1],p.n[1],.35)+8],hp=[p.h[0]+4,p.h[1]-2];
 part(hand(p.fw,p.fe),.6,.8,SEPIA,.7);part(limbO([sh,p.fe,p.fw],[14,10.5,6.5]),.5,.8,SEPIA,.7);part(foot(p.fa,p.fk),.6,.8,SEPIA,.7);part(limbO([hp,p.fk,p.fa],[25,16,8.5]),.5,.8,SEPIA,.7);
 part(limbO([p.h,p.w,p.c,p.n,[lerp(p.n[0],p.k[0],.55),lerp(p.n[1],p.k[1],.55)]],[33,26,32,17,11.5],12,1),0,.5);
 const H=headP(p,o);part(H.out,.25,.6);
 const fa_=a*sm(.6,.8,u);if(fa_>0){const e=M([H.T_([60,-42])])[0],er=(2.1+1.5*fr)*k*1.15;dot(e[0],e[1],er,INK,fa_);const by=-62-14*fr+7*(o.ang||0);line(M([H.T_([76,by+10*(o.ang||0)-6*fr]),H.T_([62,by-4]),H.T_([44,by+5+8*fr])]),1,1.7*k,INK,fa_);line(M(H.mouth),1,1.8*k,INK,fa_);line(M(pts(9,j=>{const q=-1.9+j*.5;return H.T_([-18+15*Math.cos(q),-18+20*Math.sin(q)])})),1,1.2*k,SEPIA,fa_);
  // loose hair: two rows of locks that fall back, and lift when there is fear
  for(let j=0;j<46;j++){const row=j%2,f=Math.floor(j/2)/22,q=-.78-f*2.35,R=row?1:.8,x=-8+Math.cos(q)*90*R,y=-58+Math.sin(q)*108*R,v=((j*37)%11)/11,l=(46+26*v)*(1-.3*fr),fall=lerp(-2.72,-4.5,sm(.1,.95,f))+.3*(v-.5),up=q-.35+.75*(v-.5),d=lerp(fall,up,fr*.85),c=lerp(-.4*(1-f),.5*(v-.5),fr),T3=m=>H.T_([x+Math.cos(d+c*m)*l*m,y+Math.sin(d+c*m)*l*m]);line(M(spl([H.T_([x,y]),T3(.5),T3(1)],4)),1,(1.25+.5*v)*k,j%5?INK:SEPIA,fa_)}}
 part(foot(p.na,p.nk),.65,.95);part(limbO([hp,p.nk,p.na],[28,18,9]),.55,.9);part(hand(p.nw,p.ne),.75,1);part(limbO([sh,p.ne,p.nw],[16,11.5,7]),.65,1)};
// a star of the body, tied to its bone: c in [0,1) picks the part, (u,v) the place along and across
const bodyPt=(p,c,u,v)=>{const sh=[lerp(p.c[0],p.n[0],.35),lerp(p.c[1],p.n[1],.35)+8],two=(A_,B_,C_,r0,r1,r2)=>{const f=u*2,s=f<1?[A_,B_,f,lerp(r0,r1,f)]:[B_,C_,f-1,lerp(r1,r2,f-1)],dx=s[1][0]-s[0][0],dy=s[1][1]-s[0][1],d=Math.hypot(dx,dy)||1,o=v*s[3]*.82;return[lerp(s[0][0],s[1][0],s[2])-dy/d*o,lerp(s[0][1],s[1][1],s[2])+dx/d*o]};
 if(c<.48)return two(p.h,p.w,p.c,28,24,30);if(c<.6)return two(p.c,p.n,[p.k[0]-4,p.k[1]+16],28,15,10);if(c<.84)return two(p.h,p.nk,p.na,25,16,8);return two(sh,p.ne,p.nw,14,10,6)};
