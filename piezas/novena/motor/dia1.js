// Day 1: the prayer's full stop becomes a candle, the cosmos comes down to Earth,
// Verbo becomes Logos, and the immensity condenses into a person.
const c=(w,n,e)=>at('cosmico',w,n,e), le=(w,n,e)=>at('lectura',w,n,e), p2=(w,n,e)=>at('premisa2',w,n,e), pu=(w,n,e)=>at('puente',w,n,e), ci=(w,n,e)=>at('cita',w,n,e), zz=(w,n,e)=>at('cierre',w,n,e);
const UP=11; // the prayer shown on screen: up to "hombres,"
const GY=VERT?205:190, FS=VERT?1.18:1.02; // ground line and figure scale
/* shapes */
const rF=rng(71), FIELD=pts(N,()=>[(rF()*2-1)*560,(rF()*2-1)*(VERT?860:560)]), rS=rng(73), SKY=pts(N,()=>[(rS()*2-1)*540,-GY*0-60-Math.pow(rS(),.8)*(VERT?640:400)]);
const SP=spiral(N,400,53), QA=quoteShape('apertura',UP), QC=quoteShape('cita'), VB=textShape('Verbo','700 $px OldStd',230,-30), LG=textShape('λόγος','700 $px OldStd',230,-30);
const sph=pts(N,i=>{const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;return[Math.cos(a)*r,y,Math.sin(a)*r]});
const drift=(i,t,k=1)=>[Math.sin(t*.35+PH[i])*5*k,Math.cos(t*.29+PH[i]*1.7)*5*k];
const S={
 off:(i,t)=>{const p=QA(i);return[p[0],p[1],1.5,0]},
 dust:(i,t)=>{const p=FIELD[i],d=drift(i,t,2);return[p[0]+d[0],p[1]-(t-3.4)*4+d[1],1.5,i%6?0:.42]},
 gone:(i,t)=>{const p=FIELD[i];return[p[0]*1.2,p[1]*1.2,1.2,0]},
 cita0:(i)=>{const p=QC(i);return[p[0],p[1],1.5,0]}, cita1:(i)=>{const p=QC(i);return[p[0],p[1],1.5,.85]},
 verbo:(i,t)=>{const p=VB(i);return[p[0],p[1],2.1,.95]}, logos:(i,t)=>{const p=LG(i);return[p[0],p[1],2.1,.95]},
 order:(i,t)=>{const k=i%7,R=48+k*(VERT?46:37),n=Math.floor(N/7),j=Math.floor(i/7),w=(k%2?-1:1)*(.22-.02*k),m=12+k*10,a=(j%m)/m*6.2832+t*w+Math.floor(j/m)*.011*(k+2);return[Math.cos(a)*R,Math.sin(a)*R-20,1.7,.8]},
 globe:(i,t)=>{const[a,b,z]=sph[i],th=t*.45,x=a*Math.cos(th)+z*Math.sin(th),f=z*Math.cos(th)-a*Math.sin(th);return[x*205,b*205-20,1.2+1*cl(f+.3),f>0?.35+.6*f:.1]},
 inf:(i,t)=>{const a=i/N*6.2832+t*.55,d=1+Math.sin(a)**2,e=(DEL[i]-.5)*Math.abs(PH[i]-3.14)*13,r=285+e;return[r*Math.cos(a)/d,r*1.05*Math.sin(a)*Math.cos(a)/d-20+(PH[(i+7)%N]-3.14)*1.6,1.6,.8]},
 point:(i,t)=>[Math.cos(PH[i])*3,Math.sin(PH[i])*3-20,1,0],
 field:(i,t)=>{const p=FIELD[i],d=drift(i,t),b=1+.035*(t-c('imagen'));return[p[0]*b+d[0],p[1]*b+d[1],1.2+1.1*SZ[i]*(i%9===0),.3+.5*(i%4===0)]},
 galaxy:(i,t)=>{const p=SP[i],w=t*(p[2]?.16:.3),b=.82+.05*(t-c('inimaginable')),a=p[1]+w+.35,x=Math.cos(a)*p[0]*b,y=Math.sin(a)*p[0]*b*.46;return[x*Math.cos(-.3)-y*Math.sin(-.3),x*Math.sin(-.3)+y*Math.cos(-.3)-30,1.5,.85]},
 person:(i,t)=>figure(i,t,0), people:(i,t)=>figure(i,t,1),
 ashes:(i,t)=>{const p=FIELD[i];return[p[0],p[1]-160-40*(t-zz('dia')),1.2,0]},
};
const lift=t=>sm(c('haciendose'),c('conciencia')+.35,t);
const COMP=[[-268,.66,.2],[-140,.84,1.1],[138,.52,2.3],[262,.8,3.7]]; // x, size, phase
const hill=x=>GY+(x*x)/(2*1500);
function figure(i,t,comp){
 if(i<A){const p=human(i,A,lift(t)),b=Math.sin(t*1.5)*1.1;return[p[0]*FS,hill(0)+p[1]*FS*(1+.0016*b),1.65,.95]}
 if(i<B){const k=(i-A)%4,m=(B-A)/4,[x,s,ph]=COMP[k],p=human(Math.floor((i-A)/4),m),q=SKY[i];if(!comp)return[q[0],q[1],1.2,0];return[x+p[0]*FS*s,hill(x)+p[1]*FS*s*(1+.002*Math.sin(t*1.4+ph)),1.35,.85]}
 const p=SKY[i],tw=.5+.5*Math.sin(t*1.3+PH[i]);return[p[0]+3*Math.sin(t*.2+PH[i]),p[1],1.1+1.3*(i%7===0),.25+.5*tw*(i%3?.6:1)]}
STATES=[{t0:-9,dur:.1,f:S.off},{t0:3.15,dur:.01,f:(i)=>{const p=QA(i);return[p[0],p[1],1.5,.8]}},{t0:3.5,dur:2.6,f:S.dust,arc:60},{t0:p2('cruzaremos'),dur:1.6,f:S.gone},
 {t0:ci('creada')-3,dur:.01,f:S.cita0},{t0:ci('creada',0,'b')+.1,dur:.01,f:S.cita1},{t0:ci('creada',0,'b')+.28,dur:1.75,f:S.verbo,arc:50},{t0:le('griego')-.05,dur:1.25,f:S.logos,arc:40},
 {t0:le('dios')-.15,dur:1.9,f:S.order,arc:60},{t0:le('buscar')-.2,dur:1.7,f:S.globe,arc:50},{t0:le('encarnarse')+.35,dur:1.5,f:S.inf,arc:40},{t0:le('entrando'),dur:2.0,f:S.point,arc:120},
 {t0:c('pensamiento'),dur:2.2,f:S.field,arc:30},{t0:c('vertiginosa')-.2,dur:2.6,f:S.galaxy,arc:60},{t0:c('condensandose')-.1,dur:2.5,f:S.person,arc:110},{t0:c('en',3)-.05,dur:1.15,f:S.people,arc:30},
 {t0:zz('dia')-.35,dur:2.0,f:S.ashes,arc:40}];
/* candles */
const CX=k=>-352+k*88, CB=VERT?150:120, CH0=132, CW=25;
const CAM=t=>{const a=io(cl((t-p2('durante')-.3)/2.1)),pz=1+.09*sm(5.4,12,t);return t<40?{s:lerp((VERT?2.3:1.95)*pz,1,a),x:lerp(CX(0),0,a),y:lerp(CB-(VERT?112:101),-10,a)}:{s:1,x:0,y:-10}};
const cam=(t,x,y)=>{const k=CAM(t);return[(x-k.x)*k.s,(y-k.y)*k.s-10]};
const candle=(t,k,u,a)=>{const x=CX(k),h=CH0*(k===0&&t>40?.93:1),s=CAM(t).s,P=(p)=>p.map(([a,b])=>cam(t,a,b)),r=CW/2;if(u<=0||a<=0)return;
 line(P([[x-r,CB],[x-r,CB-h+5],...arcP(x,CB-h+5,r,5,Math.PI,2*Math.PI,16).map(p=>p),[x+r,CB]]),u,1.7*Math.sqrt(s),INK,a);line(P(arcP(x,CB-h+5,r,4.4,Math.PI,0,16)),sm(.6,1,u),1.2*Math.sqrt(s),INK,a*.8);
 for(let j=0;j<4;j++)line(P([[x-r+3.4+j*3.1,CB-h+13+j*1.5],[x-r+3.4+j*3.1,CB-7-((j*13)%19)]]),sm(.55+j*.08,.95,u),1*Math.sqrt(s),SEPIA,a*.75);
 line(P([[x,CB-h+6],[x+.6,CB-h-5]]),sm(.8,1,u),1.7*Math.sqrt(s),INK,a)};
const WICK=(t,k)=>cam(t,CX(k)+.6,CB-CH0*(k===0&&t>40?.93:1)-9);
/* the garnet point */
const hero=t=>{const W0=WICK(t,0),toW=(a)=>[(a[0]-L.cx)/U,(a[1]-L.cy)/U],mix=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
 const R=VERT?6.6:6.2; const sq=x=>x*x, beat=x=>Math.exp(-sq((x%1)*7))+.6*Math.exp(-sq(((x%1)-.23)*8));
 if(t<3.45)return{p:toW(pen('apertura',t,UP)),r:R,f:0};
 if(t<p2('con')){const a=io(cl((t-3.45)/1.9)),p0=toW(pen('apertura',3.45,UP)),q=mix(p0,W0,a);q[1]-=Math.sin(Math.PI*a)*90;return{p:q,r:lerp(R,7.4*Math.sqrt(CAM(t).s)*1.15,a),f:sm(at('premisa','cada')-.6,at('premisa','diciembre')+.2,t),c:1}}
 const t1=p2('con'),t2=p2('cosmico');
 if(t<ci('la')-.45){const a=io(cl((t-t1)/(t2-t1)));return{p:mix(W0,[0,0],a),r:lerp(8.5,5.6,a),f:1-sm(0,.5,a)}}
 if(t<ci('creada',0,'b')+.3){const a=io(cl((t-ci('la')+.45)/.5));return{p:mix([0,0],toW(pen('cita',Math.max(t,ci('la')))),a),r:R,f:0}}
 const e=toW(pen('cita',99)), tv=ci('creada',0,'b')+.3;
 if(t<le('dios')-.1){const a=io(cl((t-tv)/1.2)),y=VERT?120:108;return{p:mix(e,[0,y],a),r:R,f:0}}
 if(t<c('pensamiento')){const a=io(cl((t-le('dios')+.1)/1)),y=VERT?120:108,b=t>le('cuerpo')?beat((t-le('cuerpo'))*.95):0;return{p:[0,lerp(y,-20,a)],r:R*(1+.9*b+1.1*sm(le('entrando'),le('humano'),t)),f:0,ring:t>le('cuerpo')?((t-le('cuerpo'))*.95)%1:0}}
 const ch=[0,GY-236*FS];
 if(t<zz('dia')-.3){const a=io(cl((t-c('condensandose'))/1.9)),u=t>c('uno')?Math.exp(-sq((t-c('uno')-.15)*3.2)):0;return{p:mix([0,-25],ch,a),r:lerp(R*1.5,R*1.15,a)*(1+1.2*u),f:0,ring:t>c('uno')&&t<c('uno')+1?t-c('uno'):t>c('ahora')-.3?cl(t-c('ahora')+.3):0}}
 const a=io(cl((t-zz('dia')+.3)/1.3)),q=mix(ch,W0,a);return{p:q,r:lerp(R,8.2,a),f:sm(zz('dia')+.75,zz('dia')+1.4,t)}};
/* plate depth: pull back through the universe, then come down to the human world */
const zAt=t=>{const up=lerp(2,7,io(cl((t-p2('filosofia')+.3)/(p2('univerlab',0,'b')-p2('filosofia')-.1)))),dn=io(cl((t-pu('plantea')-.1)/(pu('humano',0,'b')-pu('plantea')+.15)));return lerp(up,0,dn)};
const orbit=(k,t)=>{const a=34+k*31,th=k*2.3+t*(.75/(1+k*.35));return[Math.cos(th)*a,Math.sin(th)*a*.42]};
/* sky links for "somos parte de su historia material" */
const LINKS=(()=>{const r=rng(17),o=[];const heads=[[0,hill(0)-309*FS],...COMP.map(([x,s])=>[x,hill(x)-309*FS*s])];heads.forEach((h,k)=>{let p=h;for(let j=0;j<3;j++){const n=[p[0]+(r()-.5)*150+(k?Math.sign(h[0])*18:0),Math.max(p[1]-50-r()*(VERT?95:34),VERT?-520:-292+k*14)];o.push([p,n,j,k]);p=n}});return o})();
const SECT=[[0,'§ Oración'],[3.4,'§ La Novena'],[p2('pensamiento'),'§ Pensamiento Cósmico'],[26.1,'§ La cita'],[34.1,'§ Vocabulario'],[51.6,'§ Pensamiento Cósmico'],[74,'§ Mañana']];
window.render=t=>{
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);
 // plate
 const pa=sm(p2('cosmico',0,'b')-.35,p2('filosofia')+.15,t)*(1-sm(ci('la')-.75,ci('la')-.2,t)); plate(zAt(t),+pa.toFixed(3));
 g.save();g.beginPath();g.rect(37,37,W-74,H-74);g.clip();
 // candles, first pass
 const ca=(1-sm(p2('con'),p2('pensamiento')+.2,t))*(t<30), n9=p2('dias');
 if(ca>0){candle(t,0,io(cl((t-4.5)/2)),ca);for(let k=1;k<9;k++)candle(t,k,io(cl((t-(p2('estos')-.35+k*.11))/.7)),ca);{const u=io(cl((t-5.2)/1.6));for(const d of[-1,1])line([cam(t,CX(0),CB),cam(t,CX(0)+d*1000,CB)],u,1.7,INK,ca)}}
 // the nine wicks become nine bodies in orbit
 const oa=sm(p2('con')-.1,p2('con')+.3,t)*(1-sm(p2('filosofia')-.1,p2('filosofia')+.5,t));
 if(oa>0){const u=io(cl((t-p2('con'))/1.5));for(let k=0;k<9;k++){line(arcP(0,0,34+k*31,(34+k*31)*.42,-.4,5.9),sm(.25,1,u-k*.02),1.2,SEPIA,oa*.55);const a=WICK(t,k),b=orbit(k,t);if(k){g.fillStyle=INK;g.globalAlpha=oa;g.beginPath();g.arc(X(lerp(a[0],b[0],u)),Y(lerp(a[1],b[1],u)),4.2*W/1080,0,7);g.fill();g.globalAlpha=1}}}
 // the prayer's words nobody stopped to understand, rising like smoke
 {const w0=WICK(t,0);[['Benignísimo',-1,0],['caridad',1,.5],['disteis',-1,1.0],['prenda',1,1.5],['vuestro',-1,2.0]].forEach(([w,d,o],k)=>{const u=cl((t-at('premisa','pero')+.2-o)/3.1);if(u<=0||u>=1)return;const x=w0[0]+d*(64+78*out3(u))+Math.sin(t*1.1+k*2)*7,y=w0[1]-10-(VERT?330:225)*u;g.globalAlpha=.62*sm(0,.2,u)*(1-sm(.55,1,u))*ca;g.font=ital(VERT?44:36);g.fillStyle=SEPIA;g.textAlign='center';g.textBaseline='middle';g.fillText(w,X(x),Y(y))});g.globalAlpha=1}
 // quotes
 quote('apertura',t,1-sm(3.2,3.7,t),'NOVENA DE AGUINALDOS · ORACIÓN',UP);
 const qa=sm(ci('la')-.6,ci('la')-.1,t)*(1-sm(ci('creada',0,'b')+.05,ci('creada',0,'b')+.35,t)); quote('cita',t,qa,'CONSIDERACIÓN DEL DÍA PRIMERO');
 // horizon under the figures
 const ha=sm(c('cuerpo')-.2,c('cuerpo')+.1,t)*(1-sm(zz('dia')-.2,zz('dia')+.4,t)); if(ha>0){const u=io(cl((t-c('un')+.1)/1.5)),P=s=>pts(41,k=>{const x=s*k*13.2;return[x,hill(x)+3]});line(P(1),u,2.1,INK,ha);line(P(-1),u,2.1,INK,ha);for(let k=0;k<38;k++){const x=-500+k*27,y=hill(x)+9;line([[x,y],[x-9,y+13+(k%3)*6]],sm(.4,1,u-Math.abs(x)/1800),1.2,SEPIA,ha*.55)}}
 // the glass between us and the cosmos, gone at "somos parte"
 const ga=sm(c('no'),c('espectadores'),t)*(1-sm(c('parte')-.15,c('parte')+.45,t)); if(ga>0){const R=360,u=io(cl((t-c('no'))/1.2)),gx=1+.16*sm(c('parte')-.15,c('parte')+.45,t);g.setLineDash([9,11]);line(arcP(0,GY+8,R*gx,R*(VERT?1.16:1.07)*gx,Math.PI,2*Math.PI),1,1.7,GARNET,ga*.8*u);g.setLineDash([])}
 // links
 const la=sm(c('parte'),c('parte')+.2,t)*(1-sm(zz('dia')-.4,zz('dia')+.2,t)); if(la>0)for(const[a,b,j,k]of LINKS){const u=io(cl((t-c('parte')-j*.5-k*.12)/.75));line([a,b],u,1.4,INK,la*.6);if(u>.97){g.fillStyle=INK;g.globalAlpha=la;g.beginPath();g.arc(X(b[0]),Y(b[1]),(j===2?4.6:3.4)*W/1080,0,7);g.fill();g.globalAlpha=1}}
 // particles, then the crisp word once they settle
 const wa=win(t,35.9,le('griego')+.12,.3), wl=win(t,le('logos')+.35,le('dios')+.1,.3);
 particles(t,1-.75*Math.max(wa,wl));
 g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;g.font=disp(230*U);if(wa>0){g.globalAlpha=wa;g.fillText('Verbo',W/2,Y(-30))}if(wl>0){g.globalAlpha=wl;g.fillText('λόγος',W/2,Y(-30))}
 const gl=win(t,le('griego'),le('dios')+.3,.35);if(gl>0){g.globalAlpha=gl;g.font=ital(VERT?52:46);g.fillStyle=SEPIA;g.fillText('logos: palabra, razón',W/2,Y(VERT?180:165))}g.globalAlpha=1;
 // closing: nine candles, one lit
 const fa=sm(zz('dia')+.1,zz('dia')+.5,t);
 if(fa>0){for(let k=0;k<9;k++)candle(t,k,io(cl((t-(zz('dia')+.25+k*.12))/.75)),fa);{const u=io(cl((t-zz('dia')-.1)/1.4));for(const d of[-1,1])line([cam(t,CX(0),CB),cam(t,CX(0)+d*1000,CB)],u,1.7,INK,fa)};
  g.globalAlpha=sm(zz('uno')-.1,zz('uno')+.4,t);g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle=INK;g.font=disp(VERT?124:104);g.fillText(`Día ${T.day} de 9`,W/2,Y(VERT?-235:-190));g.globalAlpha=1;
  // a gift tied around the ninth candle's place
  const u=io(cl((t-zz('navidad')+.1)/1.5)),gp=zz('regalo'),pu2=1+.05*Math.exp(-Math.pow((t-gp-.2)*3,2)),[bx,by]=cam(t,CX(8),CB),s=27*pu2; if(u>0){const bt=by+16,bb=by+16+46*pu2;line([[bx,by+3],[bx,bt-13]],u,1.2,SEPIA,.7);line([[bx-s,bt],[bx-s,bb],[bx+s,bb],[bx+s,bt],[bx-s,bt]],u,1.8,INK);line([[bx-s-4,bt],[bx+s+4,bt]],u,1.8,INK);line([[bx,bt],[bx,bb]],sm(.5,1,u),2.4,GARNET);line(arcP(bx-8,bt-5,8,6,.6,6.4,24),sm(.6,1,u),2.2,GARNET);line(arcP(bx+8,bt-5,8,6,2.6,-3.2,24),sm(.6,1,u),2.2,GARNET)}
  const m=sm(zz('vemos'),zz('manana'),t);if(m>0){const w=WICK(t,1);rays(w[0],w[1]-6,17,t,m*.8)}}
 // the garnet point above everything
 const h=hero(t),s=t<40?Math.sqrt(CAM(t).s):1;if(h.f>.4)rays(h.p[0],h.p[1]-18*s,(h.c?40:34)*s*.95,t,(h.f-.4)*1.5*(t<30?ca:1));
 if(h.ring){g.globalAlpha=(1-h.ring)*.7;g.strokeStyle=GARNET;g.lineWidth=2.2*W/1080;g.beginPath();g.arc(X(h.p[0]),Y(h.p[1]),(h.r+h.ring*70)*U,0,7);g.stroke();g.globalAlpha=1}
 flame(h.p[0],h.p[1],h.r,h.f,t);g.restore();
 // gaze: a line from the raised hand to one star, "conciencia aquí y ahora"
 const ya=sm(c('conciencia'),c('aqui')+.2,t)*(1-sm(zz('dia')-.4,zz('dia'),t));if(ya>0){const hd=rot([34,-120],[32,-254],-2.5),a=[hd[0]*FS,hill(0)+hd[1]*FS-6],b=[a[0]+46,a[1]-(VERT?150:62)];line([a,b],ya,1.6,GARNET,.85*ya);g.fillStyle=GARNET;g.globalAlpha=ya;g.beginPath();g.arc(X(b[0]),Y(b[1]),5*W/1080,0,7);g.fill();g.globalAlpha=1}
 let si=0;for(let i=0;i<SECT.length;i++)if(t>=SECT[i][0])si=i;chrome(SECT[si][1],sm(SECT[si][0],SECT[si][0]+.4,t)*(si+1<SECT.length?1-sm(SECT[si+1][0]-.3,SECT[si+1][0],t):1)||(t<.4?1:0));
 caption(t,t>zz('dia')-.1&&t<zz('en')-.1?0:1);
};
