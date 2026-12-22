// Shared by days 2-8: the prayer, the candle of the day, the way into the cosmos, and the closing.
// A day file calls iniciar({up, humo, cita, secciones, estados, punto(t), antes(t), despues(t), captions(t)}).
const D=T.day, GY=VERT?205:190, FS=VERT?1.18:1.02, hill=x=>GY+(x*x)/3000;
const p2=(w,n,e)=>at('premisa2',w,n,e), zz=(w,n,e)=>at('cierre',w,n,e), ci0=clip('cita').start, ci1=clip('cita').words.at(-1).b, INTRO=p2('univerlab',0,'b')+.15;
const rF=rng(71), FIELD=pts(N,()=>[(rF()*2-1)*560,(rF()*2-1)*(VERT?860:560)]), rS=rng(73), SKY=pts(N,()=>[(rS()*2-1)*540,-60-Math.pow(rS(),.8)*(VERT?640:400)]);
const drift=(i,t,k=1)=>[Math.sin(t*.35+PH[i])*5*k,Math.cos(t*.29+PH[i]*1.7)*5*k], sq=x=>x*x, beat=x=>Math.exp(-sq((x%1)*7))+.6*Math.exp(-sq(((x%1)-.23)*8));
const lit=(k)=>k<D, NX=D-1;
/* candles: the first D are lit, older ones burnt lower */
const CX=k=>-352+k*88, CB=VERT?150:120, CW=25, CHk=k=>132-(k<NX?(NX-k)*7:0);
const closing=t=>t>zz('dia')-1;
const CAM=t=>{const a=io(cl((t-p2('hoy')-.1)/1.7)),pz=1+.09*sm(5.4,10,t);return closing(t)?{s:1,x:0,y:-10}:{s:lerp((VERT?2.3:1.95)*pz,1,a),x:lerp(CX(NX),0,a),y:lerp(CB-(VERT?112:101),-10,a)}};
const cam=(t,x,y)=>{const k=CAM(t);return[(x-k.x)*k.s,(y-k.y)*k.s-10]}, WICK=(t,k)=>cam(t,CX(k)+.6,CB-CHk(k)-9);
const candle=(t,k,u,a)=>{if(u<=0||a<=0)return;const x=CX(k),h=CHk(k),s=CAM(t).s,P=p=>p.map(([a,b])=>cam(t,a,b)),r=CW/2;
 line(P([[x-r,CB],[x-r,CB-h+5],...arcP(x,CB-h+5,r,5,Math.PI,2*Math.PI,16),[x+r,CB]]),u,1.7*Math.sqrt(s),INK,a);line(P(arcP(x,CB-h+5,r,4.4,Math.PI,0,16)),sm(.6,1,u),1.2*Math.sqrt(s),INK,a*.8);
 for(let j=0;j<4;j++)line(P([[x-r+3.4+j*3.1,CB-h+13+j*1.5],[x-r+3.4+j*3.1,CB-7-((j*13)%19)]]),sm(.55+j*.08,.95,u),Math.sqrt(s),SEPIA,a*.75);
 line(P([[x,CB-h+6],[x+.6,CB-h-5]]),sm(.8,1,u),1.7*Math.sqrt(s),INK,a)};
const litFlames=(t,a,u)=>{for(let k=0;k<NX;k++){const b=a*u(k);if(b<=.01)continue;const w=WICK(t,k);g.globalAlpha=b;flame(w[0],w[1],6.8*Math.sqrt(CAM(t).s),1,t+k*3.7);g.globalAlpha=1}};
const ground=(t,u,a)=>{for(const d of[-1,1])line([cam(t,CX(NX),CB),cam(t,CX(NX)+d*1100,CB)],u,1.7,INK,a)};
const orbit=(k,t)=>{const a=34+k*31,th=k*2.3+t*(.75/(1+k*.35));return[Math.cos(th)*a,Math.sin(th)*a*.42]};
const toW=a=>[(a[0]-L.cx)/U,(a[1]-L.cy)/U], mix=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)], R0=VERT?6.6:6.2;
// a hairline human crowd or single figure from particles [0,A)
const person=(i,t,o={})=>{const p=human(i,A,o.lift||0),s=(o.s||1)*FS;return[(o.x||0)+p[0]*s,(o.y??hill(o.x||0))+p[1]*s*(1+.0016*Math.sin(t*1.5)),o.r||1.65,.95]};
const horizon=(t,u,a)=>{if(a<=0||u<=0)return;const P=s=>pts(41,k=>{const x=s*k*13.2;return[x,hill(x)+3]});line(P(1),u,2.1,INK,a);line(P(-1),u,2.1,INK,a);for(let k=0;k<38;k++){const x=-500+k*27,y=hill(x)+9;line([[x,y],[x-9,y+13+(k%3)*6]],sm(.4,1,u-Math.abs(x)/1800),1.2,SEPIA,a*.55)}};
const label=(s,x,y,a,size=44,col=SEPIA,font=ital)=>{if(a<=.01)return;g.globalAlpha=a;g.font=font(Math.round(size*(VERT?1.15:1)));g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(s,X(x),Y(y));g.globalAlpha=1};
const dot=(x,y,r,col=INK,a=1)=>{if(a<=.01)return;g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(X(x),Y(y),r*W/1080,0,7);g.fill();g.globalAlpha=1};
const ring=(x,y,r,a,col=GARNET,w=2)=>{if(a<=.01)return;g.globalAlpha=a;g.strokeStyle=col;g.lineWidth=w*W/1080;g.beginPath();g.arc(X(x),Y(y),Math.max(.1,r*U),0,7);g.stroke();g.globalAlpha=1};
// particles say a word, then the crisp word takes over while it holds
const word=(str,size,y,t,a,b)=>{const w=win(t,a,b,.3);if(w>0){g.globalAlpha=w;g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;g.font=disp(size*U);g.fillText(str,W/2,Y(y));g.globalAlpha=1}return w};
let C0, QA, QC;
function iniciar(c){ C0=c; QA=quoteShape('apertura',c.up); QC=quoteShape('cita');
 const s0=(sz,al)=>i=>{const p=QA(i);return[p[0],p[1],sz,al]}, gone=i=>{const p=FIELD[i];return[p[0]*1.2,p[1]*1.2,1.2,0]};
 STATES=[{t0:-9,dur:.1,f:s0(1.5,0)},{t0:3.15,dur:.01,f:s0(1.5,.8)},{t0:3.5,dur:2.6,arc:60,f:(i,t)=>{const p=FIELD[i],d=drift(i,t,2);return[p[0]+d[0],p[1]-(t-3.4)*4+d[1],1.5,i%6?0:.42]}},{t0:p2(D<9?'cruzamos':'cruzando'),dur:1.5,f:gone},
  ...c.estados.map(e=>e.f==='cita'?{...e,f:i=>{const p=QC(i);return[p[0],p[1],1.5,e.a]}}:e),{t0:zz('dia')-.35,dur:1.9,arc:40,f:i=>{const p=FIELD[i];return[p[0],p[1]-190,1.2,0]}}].sort((a,b)=>a.t0-b.t0);
}
const LIFT=()=>at('premisa','pero');
function heroAt(t){ const W0=WICK(t,NX), UP=C0.up;
 if(t<3.45)return{p:toW(pen('apertura',t,UP)),r:R0,f:0};
 if(t<p2('con')){const a=io(cl((t-3.45)/1.7)),p0=toW(pen('apertura',3.45,UP)),q=mix(p0,W0,a);q[1]-=Math.sin(Math.PI*a)*90;return{p:q,r:lerp(R0,7.4*Math.sqrt(CAM(t).s)*1.15,a),f:sm(4.9,5.6,t),rays:1}}
 const t1=p2('con'),t2=p2('cosmico',0,'b'); if(t<INTRO){const a=io(cl((t-t1)/(t2-t1)));return{p:mix(W0,[0,0],a),r:lerp(8.5,5.6,a),f:1-sm(0,.5,a)}}
 if(t>=ci0-.45&&t<ci1+.3){const a=io(cl((t-ci0+.45)/.5)),b=C0.punto(ci0-.46).p;return{p:mix(b,toW(pen('cita',Math.max(t,ci0))),a),r:R0,f:0}}
 if(t>zz('dia')-.3){const b=C0.punto(zz('dia')-.31),a=io(cl((t-zz('dia')+.3)/1.2));return{p:mix(b.p,W0,a),r:lerp(b.r,8.2,a),f:sm(zz('dia')+.7,zz('dia')+1.3,t),rays:1}}
 return C0.punto(t)}
const zUp=t=>lerp(2,7,io(cl((t-p2('filosofia')+.25)/(INTRO-p2('filosofia')-.1))));
window.render=t=>{ g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,W,H);
 // the cosmos opens, then folds into the garnet point as the day's story starts
 const fold=io(cl((t-INTRO-(C0.abre??.1))/1.1)), pa=sm(p2('cosmico',0,'b')-.35,p2('filosofia')+.15,t)*(1-sm(.82,1,fold)); svg.style.transformOrigin=`${L.cx}px ${L.cy}px`; svg.style.transform=fold>0?`scale(${(1-fold*.985).toFixed(4)})`:''; plate(zUp(t),+pa.toFixed(3));
 g.save();g.beginPath();g.rect(37,37,W-74,H-74);g.clip();
 const ca=(1-sm(p2('con'),p2('pensamiento')+.2,t))*(t<INTRO);
 if(ca>0){candle(t,NX,io(cl((t-3.9)/1.5)),ca);for(let k=0;k<9;k++)if(k!==NX)candle(t,k,io(cl((t-(p2('hoy')+Math.abs(k-NX)*.1))/.6)),ca);ground(t,io(cl((t-4.4)/1.4)),ca);litFlames(t,ca,k=>sm(p2('hoy')+.5+(NX-k)*.1,p2('hoy')+.9+(NX-k)*.1,t))}
 const oa=sm(p2('con')-.1,p2('con')+.3,t)*(1-sm(p2('filosofia')-.1,p2('filosofia')+.5,t));
 if(oa>0){const u=io(cl((t-p2('con'))/1.3));for(let k=0;k<9;k++){line(arcP(0,0,34+k*31,(34+k*31)*.42,-.4,5.9),sm(.25,1,u-k*.02),1.2,SEPIA,oa*.55);const a=WICK(t,k),b=orbit(k,t);if(k!==NX)dot(lerp(a[0],b[0],u),lerp(a[1],b[1],u),4.2,INK,oa)}}
 {const w0=WICK(t,NX);C0.humo.forEach(([w,d,o],k)=>{const u=cl((t-LIFT()+.3-o)/2.9);if(u<=0||u>=1)return;label(w,w0[0]+d*(64+78*out3(u))+Math.sin(t*1.1+k*2)*7,w0[1]-10-(VERT?330:225)*u,.62*sm(0,.2,u)*(1-sm(.55,1,u))*ca,36)})}
 quote('apertura',t,1-sm(3.2,3.7,t),'NOVENA DE AGUINALDOS · '+C0.rotulo,C0.up);
 quote('cita',t,sm(ci0-.6,ci0-.1,t)*(1-sm(ci1+.05,ci1+.35,t)),C0.cita);
 const mid=t>INTRO&&t<zz('dia')+1.2; let dim=0; if(mid&&C0.antes)dim=C0.antes(t)||0;
 particles(t,1-.75*dim); if(mid&&C0.despues)C0.despues(t);
 const fa=sm(zz('dia')+.1,zz('dia')+.5,t);
 if(fa>0){for(let k=0;k<9;k++)candle(t,k,io(cl((t-(zz('dia')+.25+k*.12))/.75)),fa);ground(t,io(cl((t-zz('dia')-.1)/1.4)),fa);litFlames(t,fa,k=>sm(zz('dia')+.8+k*.12,zz('dia')+1.2+k*.12,t));
  g.globalAlpha=sm(zz('dia')+.5,zz('dia')+1,t);g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle=INK;g.font=disp(VERT?124:104);g.fillText(`Día ${D} de 9`,W/2,Y(VERT?-235:-190));g.globalAlpha=1;
  const rg=at('cierre','regalo'),u=io(cl((t-rg+2)/1.5)),pu=1+.05*Math.exp(-sq((t-rg-.2)*3)),[bx,by]=cam(t,CX(8),CB),s=27*pu;
  if(u>0){const bt=by+16,bb=by+16+46*pu;line([[bx,by+3],[bx,bt-13]],u,1.2,SEPIA,.7);line([[bx-s,bt],[bx-s,bb],[bx+s,bb],[bx+s,bt],[bx-s,bt]],u,1.8,INK);line([[bx-s-4,bt],[bx+s+4,bt]],u,1.8,INK);line([[bx,bt],[bx,bb]],sm(.5,1,u),2.4,GARNET);line(arcP(bx-8,bt-5,8,6,.6,6.4,24),sm(.6,1,u),2.2,GARNET);line(arcP(bx+8,bt-5,8,6,2.6,-3.2,24),sm(.6,1,u),2.2,GARNET)}
  const e=clip('cierre').words.at(-2),m=sm(e.a,e.b+.3,t);if(m>0&&D<9){const w=WICK(t,D);rays(w[0],w[1]-6,17,t,m*.8)}}
 const h=heroAt(t),s=closing(t)?1:Math.sqrt(CAM(t).s);
 if(h.f>.4&&h.rays)rays(h.p[0],h.p[1]-18*s,36*s,t,(h.f-.4)*1.5*(t<INTRO?ca:1));
 if(h.ring)ring(h.p[0],h.p[1],h.r+h.ring*70,(1-h.ring)*.7); if((h.a??1)>0){g.globalAlpha=h.a??1;flame(h.p[0],h.p[1],h.r,h.f||0,t);g.globalAlpha=1}
 g.restore();
 const SE=[[0,'§ Oración'],[3.4,'§ La Novena'],[p2('pensamiento'),'§ Pensamiento Cósmico'],...C0.secciones,[zz('dia'),'§ Mañana']];let si=0;for(let i=0;i<SE.length;i++)if(t>=SE[i][0])si=i;
 chrome(SE[si][1],t<.4?1:sm(SE[si][0],SE[si][0]+.4,t)*(si+1<SE.length?1-sm(SE[si+1][0]-.3,SE[si+1][0],t):1));
 caption(t,t>zz('dia')-.1&&t<Math.min(zz('en'),zz('manana'))-.1?0:1);
};
