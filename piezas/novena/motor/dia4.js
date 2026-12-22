// Day 4: vanity opens like a peacock's fan; «nada» was inside «anonadado» all along; and the circle
// whose centre splits into two foci. One string becomes two: same curve family, confocal all the way.
const le=(w,n,e)=>at('lectura',w,n,e), co=(w,n,e)=>at('cosmico',w,n,e), pu=(w,n,e)=>at('puente',w,n,e);
const r4=rng(83), RA=pts(N,()=>r4()), RB=pts(N,()=>r4()), GA=pts(N,()=>{const a=r4(),b=r4();return Math.sqrt(-2*Math.log(a+1e-6))*Math.cos(6.283*b)});
const PS=.8, HEAD=[0,GY-309*FS*PS], FC=[0,GY-178*FS*PS];
/* ── the fan ── 19 feathers behind the figure; o opens it, rel lets it go */
const NF=19, FR=VERT?430:372, fAng=(k,o)=>-Math.PI/2+(k-(NF-1)/2)/((NF-1)/2)*1.78*o, fLen=k=>FR*(1-.1*Math.abs((k-(NF-1)/2)/((NF-1)/2)))*(k%2?.86:1);
const OP=t=>t<ci0?io(cl((t-pu('vencer')+.1)/1.9))*(1-io(cl((t-pu('usa')+.1)/1.5))):.82*io(cl((t-co('coincidimos')+.2)/1.2)), RL=t=>t<ci0?0:cl((t-co('soltar')+.05)/2.1);
const fOff=(k,t)=>{const r=RL(t),u=cl(r*1.5-.5*((k*7)%NF)/NF);return{dx:Math.sin(k*2.3+t)*26*u+(k-9)*16*u*u,dy:-430*u*u,a:1-sm(.35,.95,u),tw:.5*u*Math.sin(k*1.7+t*1.6)}};
const fPt=(k,q,w,t)=>{const o=OP(t),f=fOff(k,t),an=fAng(k,o)+f.tw,l=fLen(k)*(.12+.88*o)*q;return[FC[0]+Math.cos(an)*l-Math.sin(an)*w+f.dx,FC[1]+Math.sin(an)*l+Math.cos(an)*w+f.dy]};
const fan=(t,a)=>{const o=OP(t);if(o<.02||a<=0)return;for(let k=0;k<NF;k++){const f=fOff(k,t),al=a*f.a*sm(.02,.3,o);if(al<.02)continue;line(pts(13,j=>fPt(k,.16+.7*j/12,0,t)),1,1.3,SEPIA,al*.8);const e=s=>pts(33,j=>{const an=j/32*6.283;return fPt(k,.9+Math.cos(an)*s*.085,Math.sin(an)*s*19*o,t)});line(e(1),1,1.7,INK,al);line(e(.5),1,1.4,GARNET,al*.85)}};
/* ── the word ── */
const WS=VERT?160:158, WY=VERT?-90:-56, WW='anonadado', AN=textShape(WW,'700 $px OldStd',WS,WY);
const letters=(t)=>{const a0=win(t,ci1+1.5,le('anonadarse')+.05,.35);if(a0<=0)return 0;g.font=disp(WS*U);const ws=[...WW].map(c=>g.measureText(c).width),tot=ws.reduce((a,b)=>a+b,0),pre=ws.slice(0,3).reduce((a,b)=>a+b,0),mid=ws.slice(3,7).reduce((a,b)=>a+b,0);
 const k=io(cl((t-le('nada')+.25)/.9)),go=1-sm(le('viene')-.15,le('viene')+.2,t),sh=((tot/2)-(pre+mid/2))*k;g.textBaseline='middle';g.textAlign='left';let x=W/2-tot/2+sh;
 [...WW].forEach((c,i)=>{const is=i>2&&i<7,d=0;g.globalAlpha=a0*(is?1:go);g.fillStyle=INK;g.fillText(c,x+d*W/1080,Y(WY));if(is){g.globalAlpha=a0*sm(le('viene')+.15,le('viene')+.5,t);g.fillStyle=GARNET;g.fillText(c,x,Y(WY))}x+=ws[i]});g.globalAlpha=1;return a0};
/* ── circle to ellipse ── b stays, the foci part */
const EY=VERT?-110:-62, ER=VERT?238:208, EC=VERT?262:262, SEP=t=>io(cl((t-co('elipse')+.25)/2.1))*EC, sx=(b,c)=>Math.sqrt(b*b+c*c), TH=t=>-1.25+(t-co('pasar'))*.62;
const ell=(b,c,n=120)=>pts(n+1,k=>{const a=TH(co('pasar')+.6)+k/n*6.2832;return[Math.cos(a)*sx(b,c),EY+Math.sin(a)*b]});
const RINGS=[.2,.36,.52,.68,.84,1];
const F4={
 pavo:(i,t)=>{if(i<A)return person(i,t,{s:PS,r:1.5});const j=i-A,k=j%NF,o=OP(t),f=fOff(k,t),eye=j%5<2;if(eye){const a=RA[i]*6.283,q=Math.sqrt(RB[i]),p=fPt(k,.9+Math.cos(a)*q*.08,Math.sin(a)*q*18*o,t);return[p[0],p[1],1.35,.75*f.a*sm(.05,.4,o)]}
  const q=.2+.62*RA[i],p=fPt(k,q,GA[i]*lerp(3,11,q)*o,t);return[p[0],p[1],1.2,.5*f.a*sm(.05,.4,o)]},
 word:i=>{const p=AN(i);return[p[0],p[1],1.8,.95]},
 suelto:(i,t)=>{const p=FIELD[i],d=drift(i,t,2);return[p[0]+d[0],p[1]+d[1],1.3,i%5?0:.35]},
 borrarse:(i,t)=>{if(i>=A){const p=FIELD[i];return[p[0],p[1],1.3,i%5?0:.35]}const p=person(i,t,{s:PS,r:1.5}),h=cl((p[1]-HEAD[1]+30)/330),u=cl((t-le('borrarse')-(1-h)*1.15-DEL[i]*.35)/1.5),d=FIELD[i];return[p[0]+(d[0]-p[0])*u*u*.7+Math.sin(u*5+PH[i])*16*u,p[1]-150*u*u*(.4+DEL[i])+(d[1]-p[1])*u*u*.3,lerp(1.5,1.1,u),.95*(1-sm(.35,1,u))]},
 infinito:(i,t)=>{const z=((RB[i]+t*.035)%1),s=.35+1.15*z*z,p=FIELD[i],a=.05*Math.sin(PH[i])+.02*t;const x=p[0]*s*1.15,y=p[1]*s*1.15;return[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)-40,.8+1.5*z*(i%7===0?1.7:1),.85*sm(0,.15,z)*(1-sm(.9,1,z))]},
 orbitas:(i,t)=>{const k=i%21,r=k<1?0:k<3?1:k<6?2:k<10?3:k<15?4:5,c=SEP(t),b=ER*RINGS[r],a=RA[i]*6.283+t*(.42-.05*r),w=GA[i]*2.6,g0=sm(co('pasar')+.3+r*.22+DEL[i]*.5,co('pasar')+1+r*.22+DEL[i]*.5,t);const X1=Math.cos(a)*(sx(b,c)+w),Y1=EY+Math.sin(a)*(b+w),ly=EY+(VERT?52:42),lb=t>co('centro')-.3?sm(co('centro')-.3,co('centro'),t):0,h1=Math.hypot((X1+c)/46,(Y1-ly)/30),h2=c>120?Math.hypot((X1-c+26)/84,(Y1-ly)/30):9;return[X1,Y1,i%9?1.35:2.2,.8*g0*(1-lb*(1-sm(.8,1.15,Math.min(h1,h2))))]},
};
iniciar({ up:5, rotulo:'GOZOS', cita:'CONSIDERACIÓN DEL DÍA CUARTO',
 humo:[['Jesé',-1,0],['orbe',1,.4],['fragante',-1,.8],['nardo',1,1.2],['valles',-1,1.6]],
 secciones:[[ci0-.4,'§ La cita'],[le('hoy')-.2,'§ Etimología'],[co('en')-.2,'§ Pensamiento Cósmico'],[co('pasar')-.2,'§ Del círculo a la elipse']],
 estados:[{t0:pu('reflexiona')-.5,dur:1.6,f:F4.pavo,arc:50},{t0:ci0-.8,dur:.7,f:'cita',a:0},{t0:ci1+.1,dur:.01,f:'cita',a:.85},{t0:ci1+.26,dur:1.6,f:F4.word,arc:50},{t0:le('viene')-.25,dur:1.1,f:F4.suelto,arc:40},
  {t0:le('anonadarse')-.25,dur:1.15,f:F4.borrarse,arc:40},{t0:le('cero')-.1,dur:1.5,f:F4.infinito,arc:40},{t0:co('en')+.2,dur:1.7,f:F4.pavo,arc:60},{t0:co('pasar')-.25,dur:1.7,f:F4.orbitas,arc:60}],
 punto(t){ const P=(a,b,t0,d)=>mix(a,b,io(cl((t-t0)/d))), UW=[0,WY+WS*.62];
  if(t<ci0)return{p:P([0,0],HEAD,INTRO+.3,1.5),r:R0*(1+.6*OP(t)),ring:t>pu('vanidad')?cl((t-pu('vanidad'))/1.3)%1:0};
  const e=toW(pen('cita',99));
  if(t<le('anonadarse')-.2)return{p:P(e,UW,ci1+.3,1.2),r:R0*(1+.8*Math.exp(-sq((t-le('nada')-.1)*2.6))),ring:t>le('nada')?cl((t-le('nada'))/1.1)%1:0};
  if(t<co('en')+.2){const k=sm(le('reducir'),le('cero',0,'b'),t);return{p:P(P(UW,HEAD,le('anonadarse')-.2,.9),[0,-40],le('frente')-.2,1.6),r:R0*lerp(1.1,.5,k)}}
  if(t<co('pasar')-.2)return{p:P([0,-40],HEAD,co('en')+.2,1.5),r:R0*(lerp(.5,1.15,sm(co('en')+.2,co('en')+1.7,t))+.5*OP(t)*(1-sm(0,.5,RL(t)))),ring:t>co('desaparecer')?cl((t-co('desaparecer'))/1.1)%1:0};
  const p=P(HEAD,[0,EY],co('pasar')-.2,1.2);return{p:[p[0]-SEP(t),p[1]],r:R0*1.3*(1+.8*Math.exp(-sq((t-co('yo')-.15)*2.4))),ring:t>co('permanece')-.1?cl((t-co('permanece')+.1)/1.2)%1:0}},
 antes(t){
  if(t<ci0)fan(t,win(t,pu('vencer')-.2,ci0-.3,.3));
  else if(t<co('pasar')+.5)fan(t,sm(co('coincidimos')-.2,co('coincidimos')+.2,t)*(t>co('coincidimos')-.2));
  const hz=Math.max(win(t,pu('reflexiona')-.2,ci0-.35,.4),win(t,co('coincidimos')-.4,co('pasar')+.25,.4));horizon(t,io(cl((t-(t<ci0?pu('reflexiona')-.2:co('coincidimos')-.4))/1.3)),hz);
  const wq=letters(t);label('hoy: sorprendido',0,WY+WS*.62+(VERT?72:58),win(t,le('decir')+.1,le('raiz')-.05,.3),46);label('a uno mismo, a cero',0,0,0);
  // the ego, reduced to zero
  const eg=win(t,le('anonadarse')+.5,le('cero',0,'b')+.15,.3);if(eg>0){const k=1-io(cl((t-le('reducir')+.1)/(le('cero',0,'b')-le('reducir')+.1))),R=150*k;ring(HEAD[0],HEAD[1],R,eg,GARNET,2.2);label('yo',HEAD[0]+R*.72+26,HEAD[1]-R*.72-14,eg*sm(.15,.5,k),48,GARNET)}
  // one string, then two
  const out=1-sm(zz('dia')-.25,zz('dia')+.35,t);if(t>co('pasar')-.1){const c=SEP(t),u=io(cl((t-co('pasar')-.35)/1.9)),th=TH(t),q=[Math.cos(th)*sx(ER,c),EY+Math.sin(th)*ER],k=c/EC;
   line(ell(ER,c),u,2.3,INK,out);const s=sm(co('pasar')+.2,co('pasar')+.6,t)*out;line([[-c,EY],q],1,1.9,GARNET,s);if(k>.01)line([[c,EY],q],1,1.9,INK,s*sm(0,.2,k));dot(q[0],q[1],6,INK,s);
   if(k>.01)dot(c,EY,9,INK,out*sm(0,.15,k));
   label('yo',-c,EY+(VERT?52:42),out*sm(co('centro')-.3,co('centro')+.1,t),50,GARNET);label('el otro',c-26,EY+(VERT?52:42),out*sm(.75,1,k),50,INK)}
  return wq},
 despues(t){}
});
