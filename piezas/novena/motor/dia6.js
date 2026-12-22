// Day 6: footprints, a census, a long road. The weight on the back becomes a body with gravity,
// «la panza»; the point circles it, jumps, falls back, and at last opens an orbit with room to create.
const le=(w,n,e)=>at('lectura',w,n,e), co=(w,n,e)=>at('cosmico',w,n,e), pu=(w,n,e)=>at('puente',w,n,e);
const r6=rng(113), RA=pts(N,()=>r6()), RB=pts(N,()=>r6()), GA=pts(N,()=>{const a=r6(),b=r6();return Math.sqrt(-2*Math.log(a+1e-6))*Math.cos(6.283*b)});
const inside=(P,n,seed)=>{const m=mask(1000,1000,x=>{x.beginPath();P.forEach(([a,b],k)=>x[k?'lineTo':'moveTo'](a+500,b+500));x.closePath();x.fill()});return fill(m,1000,1000,n,seed).map(p=>[p[0]-500,p[1]-500])};
/* ── the census sheet ── */
const SHY=VERT?-110:-62, SW=VERT?205:185, SH=VERT?245:205, sheet=(t,a)=>{if(a<=0)return;const u=io(cl((t-pu('tramite')+.5)/1));line([[-SW,SHY-SH],[SW,SHY-SH],[SW,SHY+SH],[-SW,SHY+SH],[-SW,SHY-SH]],u,2,INK,a);
 const t0=pu('tramite')-.1,t1=pu('obliga')-.1;for(let r=0;r<7;r++){const y=SHY-SH+62+r*(SH*2-95)/6;line([[-SW+26,y+17],[SW-26,y+17]],sm(t0+r*.08,t0+.5+r*.08,t),1,SEPIA,a*.6);for(let c=0;c<5;c++){const x=-SW+42+c*(SW*2-84)/4.75,k=(r*5+c)/35,s=lerp(t0,t1,k);for(let j=0;j<4;j++)line([[x+j*9,y-14],[x+j*9-1,y+11]],cl((t-s-j*.03)/.09),2,INK,a);line([[x-7,y+8],[x+34,y-11]],cl((t-s-.14)/.1),2,(r*7+c*3)%11===0?GARNET:INK,a)}}
 // the seal of Augustus
 const sl=cl((t-pu('augusto'))/.35);if(sl>0){const x=SW-52,y=SHY+SH-34,R=46*lerp(1.5,1,out3(sl));g.globalAlpha=a*sl;g.fillStyle=PARCH;g.beginPath();g.arc(X(x),Y(y),R*1.16*U,0,7);g.fill();g.globalAlpha=1;for(let k=0;k<22;k++){const s=k%2?1:-1,q=Math.floor(k/2)/11,an=Math.PI/2+s*(.28+q*2.4),px=x+Math.cos(an)*R,py=y+Math.sin(an)*R,d=an+s*(Math.PI/2+.5*(k%4<2?1:-1));line([[px,py],[px+Math.cos(d)*15,py+Math.sin(d)*15]],1,3.4,GARNET,a*sl)}label('CAESAR',x,y+1,a*sl,20,GARNET,s=>mono(s,600))}};
/* ── the road ── */
const RY=VERT?-60:0, ROAD=spl([[150,-252],[70,-206],[128,-130],[26,-74],[84,8],[-34,52],[-10,112],[-92,158]].map(([x,y])=>[x,y+RY]),16), onRoad=u=>{const f=cl(u)*(ROAD.length-1),k=Math.floor(f),n=Math.min(k+1,ROAD.length-1);return mix(ROAD[k],ROAD[n],f-k)}, RU=t=>io(cl((t-pu('viajar')+.5)/1.9));
/* ── the walkers ── profile figures in one line */
const WK=VERT?1.06:.94, SPR=t=>sm(le('empacar')-.1,le('caminar')+.2,t)*(1-.75*sm(le('peso')-.3,le('bruto'),t)), PH6=(()=>{const o=[0];for(let k=1;k<=T.total*30+2;k++)o.push(o[k-1]+SPR(k/30)*4.6/30);return o})(), ph=t=>{const x=Math.max(0,t)*30,k=Math.floor(x);return lerp(PH6[k],PH6[Math.min(k+1,PH6.length-1)],x-k)};
const MAR=[[-104,190],[-86,96],[-66,6],[-52,-56],[-54,-104],[-36,-138],[0,-152],[26,-142],[37,-122],[35,-112],[44,-99],[36,-94],[38,-86],[26,-76],[22,-62],[29,-40],[33,-14],[50,14],[66,44],[64,74],[51,100],[50,140],[58,190]], VEL=[[20,-144],[4,-104],[9,-62],[-8,8],[-20,96],[-28,188]], MAA=[[2,-50],[-10,-18],[-12,20],[2,40,1],[26,36],[46,40],[60,36]];
const JOS=[[-50,128],[-44,44],[-43,-30],[-38,-88],[-18,-108],[-17,-124],[-27,-142],[-18,-166],[6,-174],[25,-163],[29,-148],[39,-135,1],[30,-130],[33,-118],[27,-96],[12,-92],[20,-76],[27,-44],[27,14],[36,72],[46,128],[-50,128]], JAR=[[-8,-74],[-14,-44],[2,-22,1],[28,-28],[54,-34]], JLE=[[-9,90],[-8,140],[-12,178],[10,182],[14,190],[-22,190],[-24,140],[-28,90]];
const MXW=VERT?-158:-136, JXW=VERT?122:108, bend=t=>.2*sm(le('peso')-.3,le('material'),t);
const trM=(t,P)=>{const b=2.6*Math.abs(Math.sin(ph(t)))*(ph(t)>.01);return P.map(([x,y])=>{const z=MXW+x*WK;return[z,hill(MXW)+(y-190)*WK-b]})};
const trJ=(t,P)=>{const b=2.6*Math.abs(Math.cos(ph(t)+.6)),q=bend(t);return P.map(([x,y])=>{const r=rot([x,y],[0,120],q*cl((130-y)/200)),sq1=1-.35*q*cl((130-y)/130);return[JXW+r[0]*WK,hill(JXW)+(190-(190-r[1])*sq1)*WK-190*WK-b]})};
const MARP=spl(MAR),VELP=spl(VEL),MAAP=spl(MAA),JOSP=spl(JOS),JARP=spl(JAR),JLEP=spl(JLE,6), INM=inside(MARP,1000,71), INJ=inside(JOSP,1000,73);
const LR=t=>(24+(VERT?84:72)*io(cl((t-le('peso')+.35)/(le('material',0,'b')-le('peso')+.2))))*WK*sm(le('empacar')-.2,le('empacar')+.4,t), LC6=t=>{const s=trJ(t,[[-34,-84]])[0],R=LR(t);return[s[0]-R*.8,s[1]-R*.62]};
const ground6=(t,u,a)=>{if(a<=0||u<=0)return;const P=s=>pts(41,k=>{const x=s*k*13.2;return[x,hill(x)+3]});line(P(1),u,2.1,INK,a);line(P(-1),u,2.1,INK,a);const sh=(ph(t)*19)%27;for(let k=0;k<40;k++){const x=-500+k*27-sh,y=hill(x)+9,i=k+Math.floor(ph(t)*19/27);line([[x,y],[x-9,y+13+(i%3)*6]],sm(.4,1,u-Math.abs(x)/1800),1.2,SEPIA,a*.55)}};
const walkers=(t,a)=>{if(a<=0)return;const u=io(cl((t-le('ni')+.3)/1.5)),v=io(cl((t-le('ni',1)+.4)/1.5)),w=ph(t);line(trM(t,MARP),u,2.3,INK,a);line(trM(t,VELP),sm(.4,1,u),1.5,SEPIA,a);line(trM(t,MAAP),sm(.6,1,u),1.8,INK,a);
 for(const s of[0,Math.PI]){const q=.3*Math.sin(w+s)*sm(0,.4,w);line(trJ(t,JLEP.map(p=>{const r=rot(p,[0,70],q);return[r[0]+(s?9:-3),Math.min(190,r[1])]})).map(p=>p),sm(.6,1,v),s?1.5:2.2,s?SEPIA:INK,a)}
 line(trJ(t,JOSP),v,2.3,INK,a);line(trJ(t,JARP),sm(.6,1,v),1.8,INK,a);const h=trJ(t,[[54,-34]])[0],st=Math.sin(w)*13;line([[h[0]+st*.25,h[1]-58],[h[0]+6-st,hill(h[0])+1]],sm(.7,1,v),2.6,INK,a);
 const R=LR(t);if(R>1){const c=LC6(t);line(pts(61,k=>{const an=k/60*6.2832,q=1+.03*Math.sin(an*3+1)+.02*Math.sin(an*5);return[c[0]+Math.cos(an)*R*q,c[1]+Math.sin(an)*R*q]}),1,2.2,INK,a);line([c,trJ(t,[[14,-70]])[0]].map((p,k)=>k?p:[p[0]+R*.7,p[1]+R*.7]),1,1.8,INK,a)}};
/* ── the body with gravity, and the orbit ── */
const PC=VERT?[-205,70]:[-238,62], RP=VERT?122:108, AD=VERT?-.9:-.46, RM=VERT?520:556, RC=RP+46;
const RAa=t=>{const b=w=>win(t,co(w)-.15,co(w)+1.0,.35);return RC+6+70*b('pensar')+70*b('investigar')+80*b('construir')+(90)*sm(co('fuga')-.1,co('fuga')+.6,t)+110*sm(co('tiempo')-.1,co('tiempo')+.5,t)+110*sm(co('cooperacion')-.1,co('cooperacion')+.6,t)+(RM-RC-316)*sm(co('herramientas')-.2,co('herramientas')+.7,t)};
const rOf=(th,ra)=>{const e=(ra-RC)/(ra+RC),p=RC*(1+e);return p/(1-e*Math.cos(th-AD))};
const tO=co('panza')-.6, tEnd=zz('dia')-.3, SIM=(()=>{let best=null;const tar=co('crear')+.1;for(let q=0;q<48;q++){let th=q/48*6.2832,o=[],d=9;for(let k=0;tO+k/60<=tEnd+.5;k++){const t=tO+k/60;o.push(th);if(Math.abs(t-tar)<.009)d=Math.abs(Math.atan2(Math.sin(th-AD),Math.cos(th-AD)));const r=rOf(th,RAa(t));th+=2.9*Math.pow(RC/r,1.75)/60}if(!best||d<best.d)best={d,o}}return best.o})();
const thAt=t=>{const x=cl((t-tO)*60,0,SIM.length-1.001),k=Math.floor(x);return lerp(SIM[k],SIM[k+1],x-k)}, orb=t=>{const th=thAt(t),r=rOf(th,RAa(t));return[PC[0]+Math.cos(th)*r,PC[1]+Math.sin(th)*r]};
const HX=[PC[0]+Math.cos(AD)*RM,PC[1]+Math.sin(AD)*RM], HR=VERT?74:68, HXP=k=>[HX[0]+Math.cos(-Math.PI/2+k*Math.PI/3)*HR,HX[1]+Math.sin(-Math.PI/2+k*Math.PI/3)*HR];
const F6={
 polvo:(i,t)=>{const x=(RA[i]*2-1)*520,y=hill(x)-Math.abs(GA[i])*(5+16*DEL[i])*(1+.2*Math.sin(t+PH[i]));return[x,y,1.4,i<1500?.6:0]},
 nada:(i,t)=>{const p=FIELD[i],d=drift(i,t,2);return[p[0]+d[0],p[1]+d[1],1.3,i%5?0:.35]},
 mapa:(i,t)=>{const x=(RA[i]*2-1)*520,k=Math.floor(RB[i]*15),y=-290+k*36+RY+22*Math.sin(x*.012+k*.9)+12*Math.sin(x*.027-k*1.7),q=onRoad(cl((y-RY+252)/410)),d=Math.abs(x-q[0]);return[x,y+GA[i]*1.6,1.25,.42*sm(14,60,d)]},
 camino:(i,t)=>{if(i<1000)return[...trM(t,[INM[i]])[0],1.4,.6];if(i<2000)return[...trJ(t,[INJ[i-1000]])[0],1.4,.6*sm(le('ni',1)-.3,le('ni',1)+.8,t)];const c=LC6(t),R=LR(t)*.95,a=RA[i]*6.283,q=Math.sqrt(RB[i]);return[c[0]+Math.cos(a)*R*q,c[1]+Math.sin(a)*R*q,1.55,R>2&&DEL[i]<Math.pow(R/100,1.5)+.06?.85:0]},
 panza:(i,t)=>{if(i<2300){const z=RA[i]*2-1,s=Math.sqrt(1-z*z),a=RB[i]*6.283+t*.35,br=1+.025*Math.sin(t*3.2),x=Math.cos(a)*s,dp=Math.sin(a)*s;const lb=sm(co('panza')-.3,co('panza')+.1,t)*(1-sm(.85,1.15,Math.hypot(x*RP/88,z*RP/29)));return[PC[0]+x*RP*br*.97,PC[1]+z*RP*br*.97,dp>0?1.7:1.2,(dp>0?.9:.3)*(1-lb)]}
  if(i<2700){const k=i%12,u=DEL[i],a=k<6?HXP(k):HX,b=k<6?HXP((k+1)%6):HXP(k-6),g0=sm(co('crear')-.6+RB[i]*.9,co('crear')+.1+RB[i]*.9,t);return[lerp(a[0],b[0],u)+GA[i]*1.6,lerp(a[1],b[1],u)+GA[i]*1.6,1.6,.9*g0]}const p=SKY[i%N];return[p[0],p[1],1.1+1.4*(i%6===0),.25+.45*Math.max(0,Math.sin(t*1.2+PH[i]))]},
};
iniciar({ up:6, rotulo:'GOZOS', cita:'CONSIDERACIÓN DEL DÍA SEXTO',
 humo:[['naciones',-1,0],['Emmanuel',1,.4],['anhelo',-1,.8],['rebaño',1,1.2],['cayado',-1,1.6]],
 secciones:[[ci0-.4,'§ La cita'],[le('es')-.2,'§ En español de hoy'],[co('en')-.2,'§ Pensamiento Cósmico'],[co('fuga')-.3,'§ La fuga parcial']],
 estados:[{t0:pu('detalle')-.5,dur:1.5,f:F6.polvo,arc:40},{t0:pu('cuenta')-.3,dur:1.1,f:F6.nada,arc:40},{t0:pu('obliga')-.2,dur:1.3,f:F6.mapa,arc:30},{t0:ci0-.8,dur:.7,f:'cita',a:0},{t0:ci1+.1,dur:.01,f:'cita',a:.85},{t0:ci1+.26,dur:1.7,f:F6.camino,arc:50},{t0:co('en')-.1,dur:1.9,f:F6.panza,arc:40}],
 punto(t){ const P=(a,b,t0,d)=>mix(a,b,io(cl((t-t0)/d))), G0=[-420,hill(-420)-9];
  if(t<ci0){const w=sm(pu('detalle'),pu('cuenta'),t),x=lerp(-420,300,w),st=[x,hill(x)-9-16*Math.abs(Math.sin(w*22))];if(t<pu('cuenta')-.1)return{p:P([0,0],t<pu('detalle')?G0:st,INTRO+.4,1.5),r:R0};
   return{p:P(P(st,[-SW+42,SHY-SH+40],pu('cuenta')-.1,.9),onRoad(RU(t)),pu('obliga')-.3,.8),r:R0*1.1,ring:t>pu('belen')?cl((t-pu('belen'))/1.1)%1:0}}
  const e=toW(pen('cita',99)), wo=trM(t,[[42,64]])[0], he=trJ(t,[[0,-50]])[0];
  if(t<co('en')-.1)return{p:P(P(P(e,wo,ci1+.3,1.3),he,le('jose')-.4,.9),LC6(t),le('peso')-.4,.8),r:R0*1.15*(1+.35*beat(Math.max(0,t)*.95)),ring:t>le('embarazo')&&t<le('jose')-.4?cl((t-le('embarazo'))/1.2)%1:0};
  const c=P(LC6(Math.min(t,co('en'))),PC,co('en')-.1,1.4);
  return{p:t<tO?c:mix(PC,orb(t),io(cl((t-tO)/.8))),r:R0*1.15,ring:t>co('crear')?cl((t-co('crear'))/1.2)%1:0}},
 antes(t){
  // a very earthly detail: steps
  const f=win(t,pu('hay')-.2,pu('tramite')-.4,.4);if(f>0){horizon(t,io(cl((t-pu('hay')+.2)/1.4)),f);const w=sm(pu('detalle'),pu('cuenta'),t);for(let k=0;k<15;k++){const x=-410+k*50;if(lerp(-420,300,w)<x+10)break;const y=hill(x)+(k%2?30:17);g.save();g.translate(X(x),Y(y));g.rotate(.12*(x/400));g.globalAlpha=f*.9;g.fillStyle=INK;g.beginPath();g.ellipse(0,0,11*U,4.4*U,0,0,7);g.fill();g.beginPath();g.ellipse(-14*U,0,5*U,3.6*U,0,0,7);g.fill();g.restore()}g.globalAlpha=1}
  sheet(t,win(t,pu('cuenta'),pu('obliga')+.15,.3));
  const r=win(t,pu('obliga')-.1,ci0-.3,.3);if(r>0){g.setLineDash([3,10]);line(ROAD,io(cl((t-pu('obliga')+.1)/1.1)),3,INK,r);g.setLineDash([]);line(ROAD,RU(t),2.6,GARNET,r);const a=ROAD[0],b=ROAD.at(-1);ring(a[0],a[1],10,r,INK,2.2);ring(b[0],b[1],10,r*sm(pu('obliga')+.6,pu('obliga')+1,t),INK,2.2);label('Nazaret',a[0]+92,a[1]+2,r*sm(pu('jose')-.2,pu('jose')+.2,t),44,INK);label('Belén',b[0]-84,b[1]+2,r*sm(pu('belen')-.2,pu('belen')+.1,t),44,GARNET)}
  const w=win(t,ci1+.8,co('en')+.35,.4);ground6(t,io(cl((t-ci1-.8)/1.3)),w);walkers(t,w);
  // gravity
  const out=1-sm(zz('dia')-.25,zz('dia')+.35,t);if(t>co('en')){const a=sm(co('base')-.2,co('base')+.4,t)*out;ring(PC[0],PC[1],RP*(1+.025*Math.sin(t*3.2)),a,INK,2.2);label('la panza',PC[0],PC[1]+2,a*sm(co('panza')-.15,co('panza')+.2,t),48,INK);
   const ug=win(t,co('urgencia')-.1,co('fuga'),.5);for(let k=0;k<3;k++){const q=((t*.7+k/3)%1);ring(PC[0],PC[1],RP+120*(1-q),ug*Math.sin(Math.PI*q)*.5,SEPIA,1.4)}
   if(t>tO+.8){const ra=RAa(t);line(pts(121,k=>{const th=AD+k/120*6.2832,r0=rOf(th,ra);return[PC[0]+Math.cos(th)*r0,PC[1]+Math.sin(th)*r0]}),sm(tO+.8,tO+2,t),1.3,SEPIA,out*.6);
    const L0=Math.min(1.5,t-tO-.8),Q=pts(26,k=>orb(t-L0*(1-k/25)));for(let k=1;k<26;k++)line([Q[k-1],Q[k]],1,1+2.6*k/25,GARNET,out*.75*k/25)}
   ['tiempo','cooperacion','herramientas'].forEach((s,k)=>{const x=VERT?285:28,y=(VERT?[140,82,24]:[122,66,10])[k];label(['tiempo','cooperación','herramientas'][k],x,y+(VERT?70:0),out*sm(co(s)-.1,co(s)+.25,t),42,k<3?SEPIA:INK)});
   const h=sm(co('crear')-.5,co('crear')+1.1,t)*1.15;if(h>0){for(let k=0;k<6;k++){line([HXP(k),HXP((k+1)%6)],cl(h*3-k*.3),2.2,INK,out);line([HX,HXP(k)],cl(h*3-1-k*.2),1.8,k%2?INK:GARNET,out)}rays(HX[0],HX[1],HR+16,t,out*sm(.8,1.1,h)*.8)}}
  return 0},
 despues(t){}
});
