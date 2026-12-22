// Day 3: what comes from the factory. A newborn, a disc full at once against one filled by hand,
// the human animal (the same person, crouched, with no layers), the layers we build over it, and the point
// that learns to lead it.
const le=(w,n,e)=>at('lectura',w,n,e), co=(w,n,e)=>at('cosmico',w,n,e), c2=(w,n,e)=>at('cosmico2',w,n,e), pu=(w,n,e)=>at('puente',w,n,e);
const r3=rng(57), RA=pts(N,()=>r3()), RB=pts(N,()=>r3()), GA=pts(N,()=>{const a=r3(),b=r3();return Math.sqrt(-2*Math.log(a+1e-6))*Math.cos(6.283*b)});
/* ── the newborn ── */
const BY=VERT?-40:-30, BK=VERT?1.3:1.12, bb=P=>P.map(([x,y])=>[x*BK,BY+y*BK]);
const HEADL=bb(arcP(0,-88,47,50,Math.PI*.62,Math.PI*2.38,60)), WRAP=bb(spl([[-22,-44],[-58,-26],[-74,22],[-60,84],[-24,136],[0,146],[24,136],[60,84],[74,22],[58,-26],[22,-44]])), FOLD=[bb(spl([[-60,-20],[-20,14],[34,62],[56,90]])),bb(spl([[60,-20],[34,6],[6,32]])),bb(spl([[-72,40],[-36,66],[8,100],[26,134]]))], FACE=[bb(arcP(-18,-88,8,5,.2,Math.PI-.2,12)),bb(arcP(18,-88,8,5,.2,Math.PI-.2,12)),bb(arcP(0,-70,7,4,.3,Math.PI-.3,12))];
const baby=(t,u,a)=>{if(u<=0||a<=0)return;line(HEADL,u,2.2,INK,a);line(WRAP,u,2.2,INK,a);FOLD.forEach((f,k)=>line(f,sm(.45+k*.12,.9+k*.05,u),1.4,SEPIA,a*.9));FACE.forEach(f=>line(f,sm(.75,1,u),1.8,INK,a))};
const inWrap=(()=>{const m=mask(400,500,x=>{x.beginPath();WRAP.forEach(([a,b],k)=>x[k?'lineTo':'moveTo'](a+200,b+250));x.closePath();x.fill()});return fill(m,400,500,1500,61).map(p=>[p[0]-200,p[1]-250])})();
/* ── the animal: one line ── legs swing from the hip, ph is the gait */
// where the animal is, and how it feels
const tA=co('fabrica')-.1, tL=c2('encima')-.15, tH=c2('por',1)-.15, tG=c2('gobernar');
const BIG={x:-8,y:VERT?-10:-22,s:VERT?1.52:1.5}, MIDW={x:-4,y:VERT?-36:-22,s:.72}, HS=VERT?4.1:3.7, HY=VERT?945:922, CHST={x:-2,y:HY-226*HS,s:.21*HS};
const mixW=(a,b,u)=>({x:lerp(a.x,b.x,u),y:lerp(a.y,b.y,u),s:lerp(a.s,b.s,u)});
const WP=t=>t<tH?mixW(BIG,MIDW,io(cl((t-tL)/1.5))):mixW(MIDW,CHST,io(cl((t-tH)/1.5)));
// gait phase: integral of speed, so the legs never jump
const SPD=t=>1.2+9*win(t,co('impulsos')-.3,co('hambre')-.2,.5)+6*win(t,tH+.8,tG+.5,.7), PHT=(()=>{const o=[0];for(let k=1;k<=T.total*30+2;k++)o.push(o[k-1]+SPD(k/30)/30);return o})(), PHF=t=>{const x=Math.max(0,t)*30,k=Math.floor(x);return lerp(PHT[k],PHT[Math.min(k+1,PHT.length-1)],x-k)};
const IN=(w,d=.45)=>t=>io(cl((t-co(w)+.28)/d)), POS=t=>{const b=Math.sin(t*2.2),wild=sm(tH+.5,tH+1.1,t)*(1-sm(tG+.1,tG+.5,t)),
 q=humanPose([['alerta',1],['panza',IN('panza',.55)(t)],[runPose(PHF(t)*1.15),IN('impulsos',.5)(t)],['hambre',IN('hambre',.5)(t)],['miedo',IN('miedo',.35)(t)],['alerta',io(cl((t-tL)/.9))],[runPose(PHF(t)*1.15),wild],['calma',io(cl((t-tG-.1)/1.1))]]);
 const fe=MOOD(t).fear,sh=fe>.1&&t<tL?1.5*Math.sin(t*47)*fe:0;q.c=[q.c[0]+sh,q.c[1]-1.6*b];q.n=[q.n[0]+sh,q.n[1]-2.2*b];q.k=[q.k[0]+sh*1.3,q.k[1]-2.4*b,q.k[2]+.02*b];return q};
const MOOD=t=>{const hu=win(t,co('hambre')-.15,co('miedo')-.1,.3),fe=sm(co('miedo')-.15,co('miedo')+.25,t)*(1-sm(tL,tL+.8,t)),wild=win(t,tH+.8,tG+.5,.6),run=win(t,co('impulsos')-.2,co('hambre')-.2,.4);return{jaw:Math.max(hu*(.75+.25*Math.sin(t*11)),.35*fe,wild*.6,run*.3),fear:Math.max(fe,.45*wild,.25*run),ang:run+.6*wild}};
let PC_=[-1,0];const PNOW=t=>{if(PC_[0]!==t)PC_=[t,POS(t)];return PC_[1]};
/* ── the layers ── */
const GAPS=[.5,.72,.28,.64,.36].map(x=>x*Math.PI);
const LAY=[['ética','etica'],['leyes','leyes'],['creencias','creencias'],['religión','religion'],['experiencias','experiencias']], LX=k=>192+k*54, LY=k=>(VERT?150:116)+k*(VERT?62:35);
const lay=(k,a,t)=>{const c=Math.cos(a),s=Math.sin(a),e=.82,w=1+.012*Math.sin(a*3+k*2+t*.7);return[MIDW.x+Math.sign(c)*Math.pow(Math.abs(c),e)*LX(k)*w,MIDW.y+Math.sign(s)*Math.pow(Math.abs(s),e)*LY(k)*w]};
/* ── the two discs ── a spiral of grains, so the hand that fills it has a path */
const DX=VERT?215:218, DY=VERT?-70:-50, DR=VERT?178:150, TURN=11, NH=N/2, spi=(u,R)=>{const q=Math.sqrt(u),a=q*TURN*6.283;return[Math.cos(a)*R*q,Math.sin(a)*R*q]};
const tAd=le('adquisicion')-.1, tAe=le('pulso',0,'b')+.1, FILLU=t=>cl((t-tAd-.5)/(tAe-tAd-.5));
const ONE=VERT?235:205, OY=VERT?-110:-70;
const F3={
 recien:(i,t)=>{if(i<1000){const a=RA[i]*6.283+t*.16*(i%2?1:-1),r=(56+150*Math.pow(RB[i],1.5))*BK,g0=sm(pu('mente')-.3+DEL[i]*.6,pu('mente')+.4+DEL[i]*.6,t);return[Math.cos(a)*r,BY-88*BK+Math.sin(a)*r*.9,1.5,.8*g0*(1-.6*RB[i])]}
  if(i<2500){const p=inWrap[i-1000],g0=sm(pu('cuerpo')-.2+DEL[i]*.6,pu('cuerpo')+.3+DEL[i]*.6,t);return[p[0]*.97,p[1],1.5,.6*g0]}const p=FIELD[i];return[p[0],p[1],1.3,.3]},
 discos:(i,t)=>{const u=((i>>1)+.5)/NH,p=spi(u,DR);if(i%2===0)return[-DX+p[0],DY+p[1],1.75,.9];const f=FILLU(t),on=sm(0,.012,f-u);return[DX+p[0],DY+p[1],1.75,.9*on]},
 uno:(i,t)=>{const u=(i+.5)/N,q=Math.sqrt(u),a=q*TURN*1.4*6.283+t*.1,b=1+.02*Math.sin(t*1.4-q*6);return[Math.cos(a)*ONE*q*b,OY+Math.sin(a)*ONE*q*b,1.75,.9]},
 vacio:(i,t)=>{const p=FIELD[i],d=drift(i,t,2),q=sm(90,200,Math.hypot(p[0],p[1]-BY));return[p[0]+d[0],p[1]+d[1],1.4,i%4?0:.5*q]},
 animal:(i,t)=>{if(i<1800){const w=WP(t),p=bodyPt(PNOW(t),DEL[i],RB[i],RA[i]*2-1);return[w.x+p[0]*w.s,w.y+p[1]*w.s,1.4,.5]}const p=FIELD[i],d=drift(i,t,2);return[p[0]+d[0],p[1]+d[1],1.3,i%4?0:.35]},
 capas:(i,t)=>{if(i<900){const w=WP(t),p=bodyPt(PNOW(t),DEL[i],RB[i],RA[i]*2-1);return[w.x+p[0]*w.s,w.y+p[1]*w.s,1.3,.5]}const k=i%5,s=c2(LAY[k][1]),a=RA[i]*6.283+t*.02*(k%2?1:-1),p=lay(k,a,t),g0=sm(s-.2+DEL[i]*.5,s+.2+DEL[i]*.5,t),th=sm(c2('borran')-.4,c2('base'),t);const da=Math.abs(Math.atan2(Math.sin(a+GAPS[k]),Math.cos(a+GAPS[k]))),free=sm(.8,1.15,da/((LAY[k][0].length*9.5+16)/LX(k)*(VERT?1.15:1)*.95));return[p[0]*(1+GA[i]*.011),p[1]+GA[i]*(VERT?9:5),1.45,free*g0*lerp(.8,.22,th)]},
 humano:(i,t)=>{const p=human(i,N),x=p[0]*HS,y=HY+p[1]*HS*(1+.0012*Math.sin(t*1.5)),w=CHST,d=Math.hypot((x-w.x)/(250*w.s),(y-w.y)/(165*w.s));return[x,y,1.75,.95*lerp(.16,1,sm(.75,1.15,d))]},
};
iniciar({ up:7, rotulo:'GOZOS', cita:'CONSIDERACIÓN DEL DÍA TERCERO',
 humo:[['Adonaí',-1,0],['Moisés',1,.4],['mandatos',-1,.8],['prontamente',1,1.2],['rescatarnos',-1,1.6]],
 secciones:[[ci0-.4,'§ La cita'],[le('por')-.2,'§ Vocabulario'],[co('nosotros')-.2,'§ Pensamiento Cósmico'],[c2('por',1)-.2,'§ Metacognición']],
 estados:[{t0:pu('reflexiona')-.5,dur:1.6,f:F3.recien,arc:50},{t0:ci0-.8,dur:.7,f:'cita',a:0},{t0:ci1+.1,dur:.01,f:'cita',a:.85},{t0:ci1+.26,dur:1.6,f:F3.discos,arc:50},
  {t0:le('el')-.2,dur:1.7,f:F3.uno,arc:70},{t0:co('nosotros')-.2,dur:1.7,f:F3.vacio,arc:60},{t0:tA+.9,dur:1.8,f:F3.animal,arc:30},{t0:tL+.1,dur:1.5,f:F3.capas,arc:20},{t0:tH,dur:1.9,f:F3.humano,arc:50}],
 punto(t){ const P=(a,b,t0,d)=>mix(a,b,io(cl((t-t0)/d))), HRT=[0,BY-2*BK], on=(x,y)=>{const w=WP(t);return[w.x+x*w.s,w.y+y*w.s]}, HB=1+.45*beat(Math.max(0,t)*.95);
  if(t<ci0)return{p:P([0,0],HRT,INTRO+.3,1.5),r:R0*(t>pu('nino')?HB:1),ring:t>pu('recien')?cl((t-pu('recien'))/1.3)%1:0};
  const e=toW(pen('cita',99)), LC=[-DX,DY], RC=[DX,DY];
  if(t<tAd+.5)return{p:P(P(e,LC,ci1+.3,1.2),RC,tAd-.5,1),r:R0*1.1,ring:t>le('cargado')?cl((t-le('cargado'))/1.2)%1:0};
  if(t<le('el')-.1){const q=spi(FILLU(t),DR);return{p:[DX+q[0],DY+q[1]],r:R0*.95}}
  if(t<co('nosotros'))return{p:P([DX+spi(1,DR)[0],DY+spi(1,DR)[1]],[0,OY],le('el')-.1,1.3),r:R0*1.2*(1+.9*Math.exp(-sq((t-le('cero')-.1)*2.6))),ring:t>le('cero')?cl((t-le('cero'))/1.1)%1:0};
  if(t<tA)return{p:P([0,OY],HRT,co('nosotros'),1.3),r:R0*(co('reconocemos')<t?HB:1)};
  const J=PNOW(t), heart=on(J.c[0]+4,J.c[1]+6), stops=[[tA,heart],[co('panza')-.3,on(J.w[0]+20,J.w[1]+14)],[co('impulsos')-.3,on(J.nk[0],J.nk[1])],[co('hambre')-.3,on(J.nw[0]+6,J.nw[1]-16)],[co('miedo')-.3,heart],[tL+.2,heart]];
  if(t<tH){let p=HRT;for(const[s,q]of stops)if(t>=s)p=mix(p,q,io(cl((t-s)/.6)));const b=t>tL?1+.5*beat(t*.95):1;return{p,r:R0*lerp(1.15,1,sm(tL,tL+1,t))*b,ring:t>c2('animal')?cl((t-c2('animal'))/1.2)%1:0}}
  const hd=[0,HY-309*HS];return{p:P(heart,hd,tH,1.5),r:R0*1.25*(1+.8*Math.exp(-sq((t-tG-.1)*2.4))),ring:t>tG?cl((t-tG)/1.1)%1:0}},
 antes(t){
  baby(t,io(cl((t-pu('reflexiona')+.3)/1.9)),win(t,pu('reflexiona')-.3,ci0-.25,.35));
  // from the factory / by hand
  const f=win(t,ci1+.7,le('el')-.1,.35);if(f>0){for(const s of[-1,1])line(arcP(s*DX,DY,DR+13,DR+13,-Math.PI/2,1.5*Math.PI),io(cl((t-(s<0?ci1+.7:tAd-.5))/1)),1.8,INK,f);
   label('de fábrica',-DX,DY+DR+(VERT?62:48),f*sm(le('cargado'),le('cargado')+.3,t),46);label('a pulso',DX,DY+DR+(VERT?62:48),f*sm(le('despues'),le('despues')+.3,t),46,GARNET)}
  // second zero
  const z=win(t,le('imagina')-.1,co('nosotros')+.1,.35);if(z>0){const y=OY+ONE+(VERT?78:52);line([[-430,y],[430,y]],io(cl((t-le('sabia'))/1.1)),1.7,INK,z);for(let k=0;k<11;k++)line([[-430+k*86,y-(k?8:17)],[-430+k*86,y+(k?8:17)]],sm(le('todo')+k*.05,le('todo')+.3+k*.05,t),k?1.4:2.6,k?SEPIA:GARNET,z);
   const c=sm(le('segundo')-.1,le('segundo')+.3,t);label('segundo cero',-345,y+(VERT?50:38),z*c,38,GARNET);line(spl([[-430,y-22],[-380,y-70],[-ONE*.86,OY+ONE*.62]]),io(cl((t-le('segundo'))/.7)),1.8,GARNET,z)}
  // born without knowing
  baby(t,io(cl((t-co('nosotros'))/1.4)),win(t,co('nosotros')-.1,tA+.7,.5));
  // the animal, one line
  const out=1-sm(zz('dia')-.25,zz('dia')+.35,t);if(t>tA){const m=MOOD(t);drawHumano(PNOW(t),WP(t),cl((t-tA)/2.2),out,lerp(2.6,3.4,sm(c2('borran')-.3,c2('base'),t)),m)}
  // layers
  const l=out*(1-sm(tH-.1,tH+.6,t));if(l>0&&t>tL){const th=sm(c2('borran')-.4,c2('base'),t);LAY.forEach(([s,w],k)=>{const t0=c2(w)-.15,u=io(cl((t-t0)/.95)),gap=GAPS[k],hw=(s.length*9.5+16)/LX(k)*(VERT?1.15:1)*.78;for(const d of[-1,1])line(pts(80,j=>lay(k,-gap+d*lerp(hw,Math.PI,j/79),t)),u,1.8,INK,l*lerp(.95,.3,th));const p=lay(k,-gap,t);label(s,p[0],p[1],l*sm(t0+.1,t0+.4,t)*lerp(1,.45,th),34,SEPIA)})}
  // the thread from the one who watches to the one who runs
  if(t>tG-.2){const w=WP(t),a=[0,HY-309*HS],b=[w.x+PNOW(t).k[0]*w.s,w.y+(PNOW(t).k[1]-44)*w.s],k=14*(1-sm(tG+.3,tG+1.2,t))*Math.sin(t*11);line(spl([a,[lerp(a[0],b[0],.35)+k,lerp(a[1],b[1],.5)],b],20),io(cl((t-tG+.2)/.7)),2.4,GARNET,out)}
  return 0},
 despues(t){}
});
