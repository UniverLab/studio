// UniverLab video engine, shared by every piece. Everything is a pure function of t (seconds), so any
// frame can be rendered alone. World: origin at the stage centre, 1000 units = frame width.
const TEMAS={
 dia:{INK:'#1D1510',SEPIA:'#6B5A43',ACENTO:'#87222C',PAPEL:'#F4F0EA',RULE:'#C8C0B4',RULE2:'#DED7CC',PIE:'#5D5852'},
 noche:{INK:'#ECEBE4',SEPIA:'#B9BDB5',ACENTO:'#E6C84A',PAPEL:'#222928',RULE:'#4A5450',RULE2:'#333C3A',PIE:'#B9BDB5'}};
const P=window.PIEZA, NOCHE=P.tema==='noche', {INK,SEPIA,ACENTO,PAPEL,RULE,RULE2,PIE}=TEMAS[NOCHE?'noche':'dia'], GARNET=ACENTO, PARCH=PAPEL;
const q=new URLSearchParams(location.search), W=+q.get('w')||1080, H=+q.get('h')||1080, VERT=H>W, ANCHO=W>H, LW=Math.min(W,H)/1080;
const cv=document.getElementById('c'), g=cv.getContext('2d'); cv.width=W; cv.height=H;
const L=VERT?{cx:W/2,cy:770,cap:1300,head:176,foot:1470,qy:760}:ANCHO?{cx:W/2,cy:490,cap:926,head:58,foot:1002,qy:520}:{cx:W/2,cy:482,cap:838,head:70,foot:986,qy:540};
const U=VERT?1.1448:ANCHO?1.12:1.08; // px per world unit
const rng=s=>{let a=s>>>0;return()=>{a=(a+0x6d2b79f5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), lerp=(a,b,t)=>a+(b-a)*t;
const sm=(a,b,x)=>{const t=cl((x-a)/(b-a||1e-6));return t*t*(3-2*t)};
const io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, out3=t=>1-Math.pow(1-t,3);
const win=(t,a,b,f=.4)=>sm(a,a+f,t)*(1-sm(b-f,b,t));
const X=x=>L.cx+x*U, Y=y=>L.cy+y*U;
const T=window.TIEMPOS, TOTAL=T.total;
const clip=n=>T.clips.find(c=>c.name===n);
const nw=w=>w.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9-]/g,'');
// time of a spoken word: at('cosmico','breve') start; n picks the nth match
const at=(c,w,n=0,e='a')=>{const m=clip(c).words.filter(x=>nw(x.w)===nw(w));if(!m[n])throw Error('word '+c+'/'+w);return m[n][e]};
/* ── particles ── */
const N=3200, A=1400, B=2760; // [0,A) figure, [A,B) companions, [B,N) sky
const r0=rng(5), DEL=Array.from({length:N},()=>r0()), SZ=Array.from({length:N},()=>.75+.6*r0()), PH=Array.from({length:N},()=>r0()*6.283);
let STATES=[]; // {t0,dur,f:(i,t)=>[x,y,size,alpha], arc}
const particles=(t,a=1)=>{ if(a<=0)return;
  let k=-1; for(let j=0;j<STATES.length;j++) if(t>=STATES[j].t0) k=j; if(k<0)return;
  const S=STATES[k], P=k?STATES[k-1]:S; g.fillStyle=INK;
  for(let i=0;i<N;i++){
    const u=cl((t-S.t0-DEL[i]*S.dur*.45)/(S.dur*.55)), e=k?io(u):1, b=S.f(i,t); let x=b[0],y=b[1],s=b[2],al=b[3];
    if(e<1){const p=P.f(i,t),arc=Math.sin(Math.PI*e)*(S.arc??26)*(DEL[i]-.5)*2,dx=b[0]-p[0],dy=b[1]-p[1],d=Math.hypot(dx,dy)||1;
      x=lerp(p[0],b[0],e)-dy/d*arc; y=lerp(p[1],b[1],e)+dx/d*arc; s=lerp(p[2],b[2],e); al=lerp(p[3],b[3],e);}
    const yy=Y(y);al*=a*sm(L.head+64,L.head+130,yy)*(1-sm(L.cap-96,L.cap-58,yy)); if(al<.02||s<.05)continue; const r=s*SZ[i]*LW; g.globalAlpha=al; g.beginPath(); g.arc(X(x),Y(y),r,0,6.2832); g.fill();
  } g.globalAlpha=1; };
const pts=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
/* ── shape sources ── */
const mask=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});draw(x);const d=x.getImageData(0,0,w,h).data;return(px,py)=>px>=0&&py>=0&&px<w&&py<h&&d[((py|0)*w+(px|0))*4+3]>110};
// n points evenly spread inside a mask (jittered grid, spacing solved to fit n), shuffled
const fill=(m,w,h,n,seed)=>{const r=rng(seed);let lo=.8,hi=60,best=[];
  const grid=s=>{const o=[],rr=rng(seed+1);let row=0;for(let y=0;y<h;y+=s*.866,row++)for(let x=(row%2)*s/2;x<w;x+=s){const a=x+(rr()-.5)*s*.5,b=y+(rr()-.5)*s*.5;if(m(a,b))o.push([a,b])}return o};
  for(let k=0;k<18;k++){const s=(lo+hi)/2,o=grid(s);if(o.length>=n){best=o;lo=s}else hi=s}
  if(!best.length)best=grid(lo); for(let i=best.length-1;i>0;i--){const j=r()*(i+1)|0;[best[i],best[j]]=[best[j],best[i]]} return best.slice(0,n)};
const textShape=(str,font,size,y0=0,n=N,seed=9)=>{const w=Math.round(1000),h=Math.round(size*1.7);const m=mask(w,h,x=>{x.font=font.replace('$',size);x.textAlign='center';x.textBaseline='middle';x.fillText(str,w/2,h/2)});
  const p=fill(m,w,h,n,seed);return i=>{const a=p[i%p.length];return[a[0]-w/2,a[1]-h/2+y0]}};
const spiral=(n,size,seed)=>{const r=rng(seed);return pts(n,k=>{if(k%6===0){const a=r()*6.283,d=Math.pow(r(),1.6)*size*.17;return[d,a,0]}const t=Math.pow(r(),.7);return[size*(.08+t*.92)+(r()-.5)*size*.1,t*3.4*Math.PI+(k%2)*Math.PI+(r()-.5)*.5,1]})};
/* ── the human figure, seen from behind: parts sampled apart so joints can move ── */
const HUM=(()=>{const w=200,h=360,ox=100,oy=350;
  const raw=fn=>mask(w*2,h*2,x=>{x.scale(2,2);x.translate(ox,oy);x.fillStyle=x.strokeStyle='#000';fn(x)});
  // points of a part: 45 % on its contour so the figure reads even when sparse, the rest inside
  const part=(fn,n,s)=>{const m=raw(fn),e=[];for(let y=1;y<h*2-1;y++)for(let x=1;x<w*2-1;x++)if(m(x,y)&&!(m(x-1,y)&&m(x+1,y)&&m(x,y-1)&&m(x,y+1)))e.push([x,y]);
    const r=rng(s),ne=Math.round(n*.45),pick=[];let best=e.slice();for(let i=best.length-1;i>0;i--){const j=r()*(i+1)|0;[best[i],best[j]]=[best[j],best[i]]}
    let d=14;while(pick.length<ne&&d>.5){pick.length=0;for(const p of best){if(pick.every(q=>Math.abs(q[0]-p[0])+Math.abs(q[1]-p[1])>d))pick.push(p);if(pick.length>=ne)break}d*=.86}
    const all=[...pick,...fill(m,w*2,h*2,n-pick.length,s+50)];for(let i=all.length-1;i>0;i--){const j=r()*(i+1)|0;[all[i],all[j]]=[all[j],all[i]]}return all.map(p=>[p[0]/2-ox,p[1]/2-oy])};
  const limb=(x,P)=>{for(let k=1;k<P.length;k++){const[a,b]=[P[k-1],P[k]],n=40;for(let j=0;j<=n;j++){const u=j/n;x.beginPath();x.arc(lerp(a[0],b[0],u),lerp(a[1],b[1],u),lerp(a[2],b[2],u)/2,0,7);x.fill()}}};
  const arm=s=>x=>limb(x,[[s*31,-257,11],[s*36,-238,13],[s*39,-198,10],[s*40,-182,9.5],[s*37,-146,6.5],[s*35.5,-134,7.5],[s*34,-122,4.5]]);
  const torso=x=>{x.beginPath();x.moveTo(-6.5,-286);x.bezierCurveTo(-8,-272,-20,-268,-33,-262);x.bezierCurveTo(-35,-240,-31,-222,-25,-196);x.bezierCurveTo(-22,-180,-27,-166,-29,-148);x.lineTo(29,-148);x.bezierCurveTo(27,-166,22,-180,25,-196);x.bezierCurveTo(31,-222,35,-240,33,-262);x.bezierCurveTo(20,-268,8,-272,6.5,-286);x.closePath();x.fill();
    limb(x,[[-14,-150,27],[-12.5,-118,22],[-11,-84,15.5],[-11.5,-58,16],[-10,-12,8],[-12,-3,8]]);limb(x,[[14.5,-150,27],[17,-118,22],[19,-84,15.5],[21,-58,16],[21.5,-12,8],[26,-3,8]])};
  const head=x=>{x.beginPath();x.ellipse(0,-309,16,21.5,0,0,7);x.fill();x.fillRect(-6,-292,12,14)};
  const n=[960,180,130,130];return{torso:part(torso,n[0],21),head:part(head,n[1],22),la:part(arm(-1),n[2],23),ra:part(arm(1),n[3],24),n}})();
const rot=(p,c,a)=>{const s=Math.sin(a),k=Math.cos(a),x=p[0]-c[0],y=p[1]-c[1];return[c[0]+x*k-y*s,c[1]+x*s+y*k]};
// point j of a figure; lift 0..1 raises the right arm and tips the head back
const human=(j,m,lift=0)=>{const M=HUM,[a,b,c,d]=M.n,tot=a+b+c+d;j=Math.floor(j/m*tot+.5)%tot;
  // interleave parts so any subset keeps the whole silhouette
  const q=(j*607)%tot; if(q<a)return M.torso[q%M.torso.length]; if(q<a+b)return rot(M.head[(q-a)%M.head.length],[0,-282],-.16*lift);
  if(q<a+b+c)return M.la[(q-a-b)%M.la.length]; return rot(M.ra[(q-a-b-c)%M.ra.length],[32,-254],-2.5*lift)};
/* ── line work ── */
const stroke=(p,w=1.6,c=INK,a=1)=>{if(a<=0)return;g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w*LW;g.lineCap=g.lineJoin='round';g.stroke(p);g.globalAlpha=1};
// draw a polyline (world units) up to fraction u
const line=(P,u=1,w,c,a)=>{if(u<=0)return;let tot=0;const d=[];for(let i=1;i<P.length;i++){const l=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);d.push(l);tot+=l}let left=tot*cl(u);const p=new Path2D();p.moveTo(X(P[0][0]),Y(P[0][1]));
  for(let i=1;i<P.length&&left>0;i++){const f=Math.min(1,left/(d[i-1]||1));p.lineTo(X(lerp(P[i-1][0],P[i][0],f)),Y(lerp(P[i-1][1],P[i][1],f)));left-=d[i-1]}stroke(p,w,c,a)};
const arcP=(cx,cy,rx,ry,a0,a1,n=90)=>pts(n+1,k=>{const a=lerp(a0,a1,k/n);return[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]});
/* ── the garnet point: "nosotros" ── */
const flame=(x,y,r,f,t,k=1)=>{ // f 0 = dot, 1 = flame; x,y in world units, base of the flame at y
  const px=X(x),py=Y(y),R=r*U*k; g.fillStyle=GARNET; if(f<.02){g.beginPath();g.arc(px,py,R,0,7);g.fill();return}
  const fl=1+.07*Math.sin(t*9.3)+.05*Math.sin(t*15.1+1),h=R*(1+f*3.3*fl),w=R*(1+f*.22),s=R*.35*f*Math.sin(t*6.1);
  g.beginPath();g.moveTo(px+s,py-h);g.bezierCurveTo(px+w*.35,py-h*.55,px+w,py-h*.35,px+w,py-R*.1);g.bezierCurveTo(px+w,py+R*.75,px-w,py+R*.75,px-w,py-R*.1);g.bezierCurveTo(px-w,py-h*.35,px-w*.45,py-h*.5,px+s,py-h);g.fill();
  if(f>.5){g.globalAlpha=(f-.5)*2;g.fillStyle=PARCH;g.beginPath();g.ellipse(px,py-R*.12,w*.36,R*(.55+.25*fl),0,0,7);g.fill();g.globalAlpha=1}};
const rays=(x,y,r,t,a)=>{for(let k=0;k<14;k++){const an=-Math.PI/2+(k-6.5)*.235,l=.55+.45*Math.sin(t*2.6+k*1.9),r1=r+r*.42*l;line([[x+Math.cos(an)*r,y+Math.sin(an)*r],[x+Math.cos(an)*r1,y+Math.sin(an)*r1]],1,1.5,SEPIA,a*(.45+.4*l))}};
/* ── type ── */
const ital=s=>`italic 440 ${s}px Garamond`, rom=(s,w=520)=>`${w} ${s}px Garamond`, disp=s=>`700 ${s}px OldStd`, mono=(s,w=450)=>`${w} ${s}px Mono`;
const wrap=(words,font,max)=>{g.font=font;const o=[];let cur=[];for(const w of words){if(cur.length&&g.measureText([...cur,w].map(x=>x.w).join(' ')).width>max){o.push(cur);cur=[]}cur.push(w)}o.push(cur);return o};
const QCACHE={};
const quoteLayout=(c,upto=1e9)=>{const key=c+upto;if(QCACHE[key])return QCACHE[key];const ws=clip(c).words.slice(0,upto),size=Math.round((VERT?72:60)*(ws.length>38?.84:1)),font=ital(size);const lines=wrap(ws,font,W*(VERT?.78:.76)),lh=size*1.34,y0=L.qy-(lines.length-1)*lh/2;const o=[];g.font=font;
  lines.forEach((l,k)=>{const full=g.measureText(l.map(x=>x.w).join(' ')).width;let x=(W-full)/2;for(const w of l){const ww=g.measureText(w.w).width;o.push({...w,x,y:y0+k*lh,ww});x+=ww+g.measureText(' ').width}});return QCACHE[key]={font,size,words:o}};
const quote=(c,t,a,label,upto)=>{if(a<=0)return;const Q=quoteLayout(c,upto);g.textBaseline='alphabetic';g.textAlign='left';
  for(const w of Q.words){const u=sm(w.a-.12,w.a+.28,t);g.font=Q.font;g.fillStyle=INK;g.globalAlpha=a*lerp(.13,1,u);g.fillText(w.w,w.x,w.y+ (1-u)*0)}
  g.globalAlpha=a;g.textAlign='center';g.font=mono(VERT?22:20,500);g.fillStyle=SEPIA;g.letterSpacing='1.5px';g.fillText(label,W/2,Q.words[0].y-Q.size*2.0);g.letterSpacing='0px';g.globalAlpha=1};
// where the pen is while a quote is being said (px)
const pen=(c,t,upto)=>{const w=quoteLayout(c,upto).words;let k=0;for(let i=0;i<w.length;i++)if(t>=w[i].a)k=i;const e=w[k],n=w[k+1],u=cl((t-e.a)/Math.max(.08,(n?Math.min(e.b,n.a):e.b)-e.a));const end=sm(w.at(-1).b-.1,w.at(-1).b+.25,t);return[e.x+e.ww*u+8*end,e.y+lerp(17,-5,end)]};
const quoteShape=(c,upto)=>{const Q=quoteLayout(c,upto);const m=mask(W,H,x=>{x.font=Q.font;for(const w of Q.words)x.fillText(w.w,w.x,w.y)});const p=fill(m,W,H,N,31);return i=>{const a=p[i%p.length];return[(a[0]-L.cx)/U,(a[1]-L.cy)/U]}};
/* ── captions: 2-3 words, no box, the spoken word in garnet ── */
const CH=(()=>{const o=[];for(const c of T.clips){if(c.who!=='u')continue;let cur=[];const push=()=>{if(cur.length)o.push({ws:cur,a:cur[0].a,b:cur.at(-1).b});cur=[]};
  const small=w=>nw(w).length<=3;
  c.words.forEach((w,i)=>{const len=[...cur,w].map(x=>x.w).join(' ').length;if(cur.length&&(ANCHO?len>46:len>21||cur.length>=3&&!(small(cur.at(-1).w)&&cur.length<4&&len<=21)))push();cur.push(w);if((ANCHO?/[.:;?]»?$/:/[.,:;]»?$/).test(w.w))push()});push()}
  for(let i=0;i<o.length;i++){const n=o[i+1];o[i].end=n&&n.a-o[i].b<.7?n.a:o[i].b+.45}return o})();
const caption=(t,a=1)=>{const c=CH.find(c=>t>=c.a-.06&&t<c.end-.06);if(!c||a<=0)return;const size=VERT?86:ANCHO?46:70;g.font=rom(size);g.textAlign='left';g.textBaseline='alphabetic';const clean=c.ws.map(w=>ANCHO?w.w:w.w.replace(/[.,:;]/g,''));
  const sp=g.measureText(' ').width,tw=clean.reduce((s,w)=>s+g.measureText(w).width,0)+sp*(clean.length-1),e=out3(cl((t-c.a+.06)/.2));let x=(W-tw)/2;const y=L.cap+(1-e)*14;
  g.shadowColor=PAPEL;g.shadowBlur=26;clean.forEach((w,i)=>{const W0=c.ws[i],n=c.ws[i+1],on=t>=W0.a-.05&&(!n||t<n.a-.05);g.globalAlpha=a*e*(t>=W0.a-.05?1:.3);g.fillStyle=on?GARNET:INK;for(let k=0;k<3;k++)g.fillText(w,x,y);x+=g.measureText(w).width+sp});g.shadowBlur=0;g.globalAlpha=1};/* ── drawing helpers ── */
const sq=x=>x*x, PO=(t,t0,d)=>io(cl((t-t0)/d)), mix=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
const dot=(x,y,r,col=INK,a=1)=>{if(a<=.01)return;g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(X(x),Y(y),r*LW,0,7);g.fill();g.globalAlpha=1};
const ring=(x,y,r,a,col=GARNET,lw=2)=>{if(a<=.01)return;g.globalAlpha=a;g.strokeStyle=col;g.lineWidth=lw*LW;g.beginPath();g.arc(X(x),Y(y),Math.max(.1,r*U),0,7);g.stroke();g.globalAlpha=1};
const label=(s,x,y,a,size=44,col=SEPIA,font=ital,al='center')=>{if(a<=.01)return;g.globalAlpha=a;g.font=font(size);g.fillStyle=col;g.textAlign=al;g.textBaseline='middle';g.fillText(s,X(x),Y(y));g.globalAlpha=1};
const frase=(t,a,b,s,y=362,size=62)=>{const v=win(t,a,b,.3);if(v<=0)return;g.globalAlpha=v;g.font=rom(size);g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;g.shadowColor=PARCH;g.shadowBlur=24;for(let k=0;k<3;k++)g.fillText(s,W/2,Y(y)+(1-sm(a,a+.3,t))*14);g.shadowBlur=0;g.globalAlpha=1};
const rM=rng(311), RA=pts(N,()=>rM()), RB=pts(N,()=>rM()), FIELD=pts(N,()=>[(rM()*2-1)*(ANCHO?810:480),(rM()*2-1)*300-30]), drift=(i,t,k=1)=>[Math.sin(t*.35+PH[i])*6*k,Math.cos(t*.29+PH[i]*1.7)*6*k];
const rect=(x,y,a,b)=>[[x-a,y-b],[x+a,y-b],[x+a,y+b],[x-a,y+b],[x-a,y-b]];
const rrect=(x,y,a,b,r)=>[...arcP(x+a-r,y-b+r,r,r,-Math.PI/2,0,8),...arcP(x+a-r,y+b-r,r,r,0,Math.PI/2,8),...arcP(x-a+r,y+b-r,r,r,Math.PI/2,Math.PI,8),...arcP(x-a+r,y-b+r,r,r,Math.PI,1.5*Math.PI,8),[x+a-r,y-b]];
const tick=(x,y,s,u,a=1,c=ACENTO,lw=5)=>line([[x-s,y],[x-s*.25,y+s*.75],[x+s*1.1,y-s*.85]],u,lw,c,a);
const cruz=(x,y,s,u,a=1,c=ACENTO,lw=4)=>{line([[x-s,y-s],[x+s,y+s]],cl(u*2),lw,c,a);line([[x+s,y-s],[x-s,y+s]],cl(u*2-1),lw,c,a)};
const V=(a,b)=>VERT?b:a; // square (or wide) value, vertical value
const FS=V(1.02,1.18);
// point j of n of a standing figure with its feet at x,y
const fig=(j,n,x,y,s,t,lift=0)=>{const p=human(j,n,lift),k=s*FS;return[x+p[0]*k,y+p[1]*k*(1+.0016*Math.sin(t*1.5+x))]};
// a yarn: the stroke breaks what it crosses, so the eye sees which strand is on top. f(v)->[x,y], v in [v0,v1]
const hebra=(f,v0,v1,n,w=2.4,c=INK,a=1,halo=8)=>{if(a<=.01||v1<=v0)return;const m=Math.max(2,Math.ceil(n*(v1-v0))),st=6;g.lineCap='butt';g.lineJoin='round';const q=pts(m+1,k=>{const p=f(lerp(v0,v1,k/m));return[X(p[0]),Y(p[1])]});
 for(let k=0;k<m;k+=st){const e=Math.min(m,k+st),path=(i0,i1)=>{g.beginPath();g.moveTo(...q[Math.max(0,i0)]);for(let j=Math.max(0,i0)+1;j<=Math.min(m,i1);j++)g.lineTo(...q[j])};
  g.globalAlpha=a;if(halo){path(k,e);g.strokeStyle=PAPEL;g.lineWidth=(w+halo)*LW;g.stroke()}path(k-1,e+1);g.strokeStyle=c;g.lineWidth=w*LW;g.stroke()}g.globalAlpha=1};
// which entry of [[t0,...],...] is active
const activo=(H,t)=>{let k=0;for(let i=0;i<H.length;i++)if(t>=H[i][0])k=i;return k};
// the accent point: HERO is [[t0, t=>({p,r,f,ring,rays})],...]; positions are joined with an eased move
const heroe=(H,t,d=.8)=>{const k=activo(H,t),h=H[k][1](t);if(k&&t<H[k][0]+d){const o=H[k-1][1](H[k][0]),u=PO(t,H[k][0],d);h.p=mix(o.p,h.p,u);h.r=lerp(o.r,h.r,u);h.f=lerp(o.f||0,h.f||0,u);h.a=lerp(o.a??1,h.a??1,u)}return h};
const pintaHeroe=(h,t)=>{const a=(h.a??1);if(a<=.01)return;if((h.f||0)>.4&&h.rays)rays(h.p[0],h.p[1]-18,34,t,(h.f-.4)*1.4*a);if(h.ring)ring(h.p[0],h.p[1],h.r+h.ring*80,(1-h.ring)*a,ACENTO,2.4);g.globalAlpha=a;flame(h.p[0],h.p[1],h.r,h.f||0,t);g.globalAlpha=1};
/* ── fixed frame ── */
const logo=new Image(); logo.src=NOCHE?'logo-noche.png':'logo-dia.png';
const limpiar=()=>{g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H)};
const recorte=()=>{g.beginPath();g.rect(37,37,W-74,H-74);g.clip()};
const marco=(t,o={})=>{const m=26;g.globalAlpha=1;g.lineWidth=2;g.strokeStyle=RULE;g.strokeRect(m,m,W-2*m,H-2*m);g.lineWidth=1;g.strokeStyle=RULE2;g.strokeRect(m+9,m+9,W-2*m-18,H-2*m-18);
 g.textBaseline='alphabetic';g.textAlign='left';g.fillStyle=INK;g.font=disp(44);g.fillText(P.nombre,70,L.head+38);const w0=g.measureText(P.nombre).width;g.fillStyle=ACENTO;g.fillRect(70,L.head+54,70,4);g.fillStyle=SEPIA;g.font=mono(21);g.fillText(P.rotulo||'',70+w0+16,L.head+37);
 const s='UNIVERLAB · univerlab.org';g.font=mono(21,520);const w=g.measureText(s).width,x=(W-w-46)/2;g.drawImage(logo,x,L.foot,34,34*logo.height/logo.width);g.fillStyle=PIE;g.fillText(s,x+46,L.foot+24);
 if(P.capitulos){const C=P.capitulos.map(c=>[clip(c[0]).start-.35,c[1]]),k=Math.max(0,activo(C,t)),u=sm(C[k][0],C[k][0]+.5,t);g.textAlign='right';g.font=ital(34);g.fillStyle=SEPIA;g.globalAlpha=u;g.fillText(C[k][1],W-72,L.head+37);g.globalAlpha=1;for(let j=0;j<C.length;j++){const x1=W-72-(C.length-1-j)*46;g.fillStyle=j<k?SEPIA:j===k?ACENTO:RULE;g.fillRect(x1-38,L.head+64,38,j===k?4:2)}}
 // a source line under the drawing: every figure on screen says where it comes from
 for(const[a,b,f]of o.fuentes||[]){const v=win(t,a,b,.35);if(v>0){g.globalAlpha=v;g.font=mono(VERT?22:19);g.textAlign='center';g.fillStyle=SEPIA;g.fillText(f,W/2,L.cap+(VERT?62:48));g.globalAlpha=1}}};
