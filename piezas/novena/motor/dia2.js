// Day 2: consent. A force that stops and asks; a path that really forks; Pascal's "here and not there";
// and, once here, a decision that grows.
const le=(w,n,e)=>at('lectura',w,n,e), pi=(w,n,e)=>at('pascal-intro',w,n,e), pa_=(w,n,e)=>at('pascal',w,n,e), co=(w,n,e)=>at('cosmico',w,n,e), pu=(w,n,e)=>at('puente',w,n,e);
const AQ=textShape('Aquiescencia','700 $px OldStd',124,-40);
const r2=rng(91), JX=pts(N,()=>r2()*2-1), JY=pts(N,()=>{const a=r2(),b=r2();return Math.sqrt(-2*Math.log(a+1e-6))*Math.cos(6.283*b)});
const bez=(P,u)=>{const[a,b,c,d]=P,v=1-u;return[0,1].map(k=>v*v*v*a[k]+3*v*v*u*b[k]+3*v*u*u*c[k]+u*u*u*d[k])};
const FY=VERT?70:62, BR=s=>[[0,FY],[0,FY-95],[s*205,FY-70],[s*215,FY-(VERT?270:225)]], STEM=[[0,GY+10],[0,FY]];
const PS=.62, PCH=[0,GY-236*FS*PS];
const CELL=44, HERE=[-3*CELL,0*CELL], THERE=[[4*CELL,-3*CELL],[2*CELL,2*CELL],[-6*CELL,-4*CELL],[6*CELL,1*CELL],[-1*CELL,-5*CELL]], TY=-20;
const PX=-150, TX=165;
// the tree of what we do with our small space-time
const TREE=(()=>{const r=rng(29),o=[],tips=[];const go=(x,y,a,l,d,t)=>{const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;o.push({P:[[x,y],[lerp(x,x2,.5)+(r()-.5)*l*.16,lerp(y,y2,.5)],[x2,y2]],d,t});if(d>=6){tips.push([x2,y2,t+1]);return}const n=d<1?2:(r()<.22?3:2);for(let k=0;k<n;k++)go(x2,y2,a+(k-(n-1)/2)*(.62-.03*d)+(r()-.5)*.22,l*(.74+r()*.12),d+1,t+1)};go(TX,hill(TX),-Math.PI/2+.03,VERT?92:74,0,0);return{o,tips}})();
const F2={
 fuerza:(i,t)=>{const k=i%11,c=-640,R=640+(VERT?34:26)-k*44+5*Math.sin(t*1.6-k*.8),a=JX[i]*(.95+.02*k);return[Math.sin(a)*R,c+Math.cos(a)*R,1.6,.85-.055*k]},
 aq:i=>{const p=AQ(i);return[p[0],p[1],1.8,.95]},
 camino:(i,t)=>{const s=i%2?1:-1,u=((i/N*37.7+t*.11)%1+1)%1,p=bez(BR(s),u),w=5+9*u;return[p[0]+JY[i]*w*.5,p[1]+JX[i]*w*.5,1.35,.75*(s>0?sm(le('rehusar'),le('poder'),t):sm(le('potestativo'),le('rehusar'),t))*sm(0,.08,u)*(1-sm(.9,1,u))]},
 ola:(i,t)=>{if(i<A)return person(i,t,{s:PS,r:1.35});let x=FIELD[i][0]*1.05,y=((JX[i]*750+t*62+3000)%1500)-(VERT?1150:1180);const cx=0,cy=GY-150*FS*PS,dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy)||1,R=150*sm(le('instante')-.6,le('instante')+.5,t)+58;if(d<R+60){const k=R+(d/(R+60))*60;x=cx+dx/d*k;y=cy+dy/d*k}return[x,y,1.8,y>hill(x)-6?0:.8]},
 plaza:(i,t)=>{const c=Math.floor(i/50)-32,r=i%50-25,tw=.55*sm(pi('vertigo')-.6,pi('vertigo',0,'b'),t)*Math.exp(-Math.hypot(c*17,r*17)/420),x=c*17,y=r*17;return[x*Math.cos(tw)-y*Math.sin(tw),x*Math.sin(tw)+y*Math.cos(tw),1.35,.55]},
 linea:(i,t)=>{const h=sm(pa_('hundido')-.4,pa_('posterior',0,'b'),t);return[JX[i]*620+(i%2?1:-1)*h*20,TY+JY[i]*lerp(1.2,78,h)*(.35+.65*Math.min(1,Math.abs(JX[i])*2.2)),1.4,lerp(.75,.55,h)]},
 lugares:(i,t)=>{const n=i%475,c=n%25-12,r=Math.floor(n/25)-9;return[c*CELL,r*CELL,1.9,.2]},
 ticks:(i,t)=>{const c=i%25-12;return[c*CELL,TY+JX[i]*(c%5?11:22),1.35,.8]},
 cara:(i,t)=>{if(i<A)return person(i,t,{});const p=SKY[i];return[p[0],p[1],1.1+1.5*(i%6===0),.3+.5*Math.max(0,Math.sin(t*1.2+PH[i]))]},
 arbol:(i,t)=>{if(i<A)return person(i,t,{x:PX});if(i<B){const q=TREE.tips[i%TREE.tips.length],a=PH[i]+t*.15,rr=(6+22*DEL[i]),g0=sm(co('pequeno')-.3+DEL[i]*.9,co('toco')+.4+DEL[i]*.7,t);return[q[0]+Math.cos(a)*rr+2*Math.sin(t*1.1+PH[i]),q[1]+Math.sin(a)*rr,1.5*g0,.8*g0]}const p=SKY[i];return[p[0],p[1],1.1+1.5*(i%6===0),.3+.4*Math.max(0,Math.sin(t*1.2+PH[i]))]},
};
const tS=co('una')-.25;
iniciar({ up:6, rotulo:'GOZOS', cita:'CONSIDERACIÓN DEL DÍA SEGUNDO',
 humo:[['Sapiencia',-1,0],['suma',1,.4],['soberano',-1,.8],['rebajado',1,1.2],['Infante',-1,1.6]],
 secciones:[[ci0-.4,'§ La cita'],[le('aquiescencia')-.2,'§ Vocabulario'],[pi('a')-.2,'§ Blaise Pascal'],[co('en')-.2,'§ Pensamiento Cósmico']],
 estados:[{t0:pu('narra')-.3,dur:2.3,f:F2.fuerza,arc:30},{t0:ci0-.8,dur:.7,f:'cita',a:0},{t0:ci1+.1,dur:.01,f:'cita',a:.85},{t0:ci1+.26,dur:1.5,f:F2.aq,arc:50},
  {t0:le('potestativo')-.35,dur:1.5,f:F2.camino,arc:40},{t0:le('frente')-.3,dur:1.9,f:F2.ola,arc:60},{t0:pi('nadie')-.5,dur:1.9,f:F2.plaza,arc:40},{t0:pa_('cuando')-.4,dur:1.9,f:F2.linea,arc:20},
  {t0:pa_('verme')-.45,dur:1.2,f:F2.lugares,arc:20},{t0:pa_('ni')-.3,dur:1.1,f:F2.ticks,arc:16},{t0:co('en')+.1,dur:2.2,f:F2.cara,arc:80},{t0:tS,dur:1.3,f:F2.arbol,arc:14}],
 punto(t){ const P=(a,b,t0,d)=>mix(a,b,io(cl((t-t0)/d)));
  if(t<ci0)return{p:P([0,0],[0,VERT?128:112],INTRO+.3,1.5),r:R0*(1+.5*beat(Math.max(0,t-pu('consentimiento'))*.9)*(t>pu('consentimiento'))),ring:t>pu('consentimiento')?cl((t-pu('consentimiento'))/1.3)%1:0};
  const e=toW(pen('cita',99)), w=[0,VERT?92:80];
  if(t<le('potestativo')-.3)return{p:P(e,w,ci1+.3,1.2),r:R0};
  if(t<le('frente')-.1){const a=io(cl((t-le('potestativo')+.3)/1.1)),b=io(cl((t-le('poder'))/1.2))*(1-io(cl((t-le('no',0,'b')-.05)/.9))),q=bez(BR(1),.36*b);return{p:b>0?q:mix(mix(w,STEM[0],Math.min(1,a*2)),STEM[1],cl(a*2-1)),r:R0*1.15}}
  if(t<pi('nadie')-.4)return{p:P(STEM[1],PCH,le('frente')-.1,1.3),r:R0*.95,ring:t>le('pregunta')?((t-le('pregunta'))*.8)%1*(t<le('toco',0,'b')+.2):0};
  const top=[HERE[0],VERT?-560:-330];
  if(t<pa_('cuando')-.3){const a=io(cl((t-pi('nadie')+.4)/.9)),b=cl((t-pi('permiso'))/(pi('aqui')-pi('permiso')+.1));return{p:mix(mix(PCH,top,a),HERE,b*b),r:R0*1.1,ring:t>pi('aqui')+.1?cl((t-pi('aqui')-.1)/1.2)%1:0}}
  if(t<pa_('verme')-.35)return{p:P(HERE,[0,TY],pa_('cuando')-.3,1.5),r:R0*(1+.9*Math.exp(-sq((t-pa_('espanto')-.2)*2.6))+.7*Math.exp(-sq((t-pa_('asombro')-.2)*2.6))),ring:t>pa_('espanto')?cl((t-pa_('espanto'))/1.1)%1:0};
  if(t<pa_('ni')-.3)return{p:P([0,TY],HERE,pa_('verme')-.35,.7),r:R0*1.1};
  if(t<co('en')+.2)return{p:P(HERE,[2*CELL,TY],pa_('ni')-.3,.9),r:R0*1.1};
  const c=[0,GY-236*FS];return{p:t<tS?P([2*CELL,TY],c,co('en')+.2,1.5):P(c,[PX,c[1]+hill(PX)-GY],tS,1.1),r:R0*1.15*(1+.9*Math.exp(-sq((t-co('decidimos')-.15)*2.4))),ring:t>co('decidimos')?cl((t-co('decidimos'))/1.1)%1:0}},
 antes(t){
  const wq=word('Aquiescencia',124,-40,t,ci1+1.55,le('potestativo')-.15);
  label('permiso, consentimiento',0,VERT?170:148,win(t,le('permiso')-.1,le('potestativo')-.15,.3),46);
  // the fork: two real ways
  const f=win(t,le('potestativo')-.3,le('frente')+.2,.35); if(f>0){line(STEM,io(cl((t-le('potestativo')+.2)/.8)),1.8,INK,f);
   label('sí',-215,FY-(VERT?312:262),f*sm(le('rehusar')-.2,le('rehusar')+.2,t),52);label('no',215,FY-(VERT?312:262),f*sm(le('poder'),le('poder')+.3,t),52,GARNET);
   label('potestativo: en su poder',0,GY+(VERT?62:46),f*sm(le('rehusar'),le('rehusar')+.4,t)*(1-sm(le('poder')+.2,le('poder')+.6,t)),34)}
  // the person asked, and the place that is hers
  const a=win(t,le('frente')+.5,pi('nadie')-.1,.5);horizon(t,io(cl((t-le('frente')-.2)/1.4)),a);
  const pl=win(t,le('lugar')-.1,pi('nadie')-.2,.3);if(pl>0)line(arcP(0,hill(0)+4,62,13,-Math.PI/2,1.5*Math.PI),io(cl((t-le('lugar')+.1)/.9)),2.2,GARNET,pl);
  // Pascal: a life on the line of time
  const l=win(t,pa_('cuando')+.3,pa_('verme')-.1,.4);if(l>0){const u=io(cl((t-pa_('cuando')-.2)/2.6)),k=1-.8*sm(pa_('hundido'),pa_('posterior'),t);for(const d of[-1,1])line([[0,TY],[d*560,TY]],u,1.6,INK,l*k);line([[0,TY-24],[0,TY+24]],sm(pa_('corto'),pa_('vida'),t),2.4,GARNET,l*k);
   label('antes',-330,TY-58,l*win(t,pa_('precedente')-.1,pa_('hundido')+.1,.3),38);label('después',330,TY-58,l*win(t,pa_('siguiente')-.1,pa_('hundido')+.1,.3),38);ring(0,TY,36,l*win(t,pa_('pequeno'),pa_('encuentra'),.3),GARNET,2)}
  // here, and not there
  const h=win(t,pa_('verme')-.2,pa_('ni')-.1,.3);if(h>0){label('aquí',HERE[0],HERE[1]+36,h*sm(pa_('aqui')-.1,pa_('aqui')+.2,t),42,GARNET);THERE.forEach((q,k)=>{const s=k?pa_('porque')+(k-1)*.62:pa_('alli')-.1,v=win(t,s,k?s+1.2:pa_('porque')+.3,.22);ring(q[0],q[1],13,h*v,INK,2);if(k<1)label('allí',q[0],q[1]+36,h*v,42,INK);if(k){g.setLineDash([5,8]);line([HERE,q],io(cl((t-s)/.5)),1.3,SEPIA,h*v*.8);g.setLineDash([])}})}
  // now, and not then
  const n=win(t,pa_('ni')-.1,co('en')+.35,.3);if(n>0){line([[-560,TY],[560,TY]],io(cl((t-pa_('ni')+.1)/.7)),1.6,INK,n);label('ahora',2*CELL,TY+56,n*sm(pa_('ahora')-.1,pa_('ahora')+.2,t),42,GARNET);const e=sm(pa_('entonces')-.1,pa_('entonces')+.2,t);ring(-7*CELL,TY,13,n*e,INK,2);label('entonces',-7*CELL,TY+56,n*e,42,INK)}
  // facing it: sky, ground, and a tree that grows from the decision
  const s=sm(co('asumimos')-.2,co('asumimos')+.3,t)*(1-sm(zz('dia')-.2,zz('dia')+.4,t));horizon(t,io(cl((t-co('asumimos')+.2)/1.5)),s);
  const gr=cl((t-co('decidimos')+.1)/(co('habitar',0,'b')-co('decidimos')+.2))*7.2;if(gr>0){for(const b of TREE.o){const u=io(cl(gr-b.t));line(b.P,u,Math.max(1.1,4.2-b.d*.62),b.d<1?INK:INK,s*(.95-.05*b.d))}line(arcP((PX+TX)/2,hill(10)+2,(TX-PX)/2,9,Math.PI,0),io(cl((t-co('aqui')+.1)/1)),2.2,GARNET,s)}
  return wq},
 despues(t){}
});
