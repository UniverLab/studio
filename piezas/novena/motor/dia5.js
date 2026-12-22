// Day 5: the wait, a light that comes down from the sky and turns out to be a face, and two faces
// made of the same stars: not a copy, not a hive, another instance of the same world.
const le=(w,n,e)=>at('lectura',w,n,e), co=(w,n,e)=>at('cosmico',w,n,e), c2=(w,n,e)=>at('cosmico2',w,n,e), pu=(w,n,e)=>at('puente',w,n,e);
const r5=rng(97), RA=pts(N,()=>r5()), RB=pts(N,()=>r5()), GA=pts(N,()=>{const a=r5(),b=r5();return Math.sqrt(-2*Math.log(a+1e-6))*Math.cos(6.283*b)});
const inside=(P,n,seed)=>{const m=mask(1000,1000,x=>{x.beginPath();P.forEach(([a,b],k)=>x[k?'lineTo':'moveTo'](a+500,b+500));x.closePath();x.fill()});return fill(m,1000,1000,n,seed).map(p=>[p[0]-500,p[1]-500])};
/* ── María, waiting ── */
const MX=0, MK=VERT?1.12:1, mm=P=>P.map(([x,y])=>[MX+x*MK,GY+(y-190)*MK]);
const MAR=mm(spl([[-104,190],[-86,96],[-66,6],[-52,-56],[-54,-104],[-36,-138],[0,-152],[26,-142],[37,-122],[35,-112],[44,-99],[36,-94],[38,-86],[26,-76],[22,-62],[29,-40],[33,-14],[50,14],[66,44],[64,74],[51,100],[50,140],[58,190]])), VEL=mm(spl([[20,-144],[4,-104],[9,-62],[-8,8],[-20,96],[-28,188]])), ARM=mm(spl([[2,-50],[-10,-18],[-12,20],[2,40,1],[26,36],[46,40],[60,36]])), INM=inside([...MAR],1900,71), WOMB=[MX+42*MK,GY-126*MK];
const moons=(t,a)=>{if(a<=0)return;const t0=pu('espera')-.55;for(let k=0;k<9;k++){const an=Math.PI*(1.14+.72*k/8),R=VERT?360:305,x=Math.cos(an)*R*1.12,y=GY-95+Math.sin(an)*R,u=sm(t0+k*.13,t0+.35+k*.13,t)*a;if(u<=.01)continue;ring(x,y,15,u,INK,1.7);const f=(k+1)/9,P=[];for(let j=0;j<=20;j++){const b=-Math.PI/2+j/20*Math.PI;P.push([x+Math.cos(b)*15,y+Math.sin(b)*15])}for(let j=20;j>=0;j--){const b=-Math.PI/2+j/20*Math.PI;P.push([x+Math.cos(b)*15*(1-2*f),y+Math.sin(b)*15])}
 g.globalAlpha=u*.85;g.fillStyle=k===8?GARNET:SEPIA;g.beginPath();P.forEach((p,j)=>g[j?'lineTo':'moveTo'](X(p[0]),Y(p[1])));g.closePath();g.fill();g.globalAlpha=1}};
/* ── two faces ── different people, drawn in one line each */
const FA=[[32,190],[22,134],[32,113],[62,106],[82,94],[86,78],[77,63],[89,53],[85,45],[77,42,1],[91,33],[86,23],[81,15],[100,11],[109,0],[98,-20],[82,-46],[75,-60],[83,-76],[80,-104],[64,-138],[26,-162],[-24,-168],[-70,-150],[-97,-108],[-100,-58],[-86,-14],[-67,22],[-62,62],[-72,112],[-96,190]];
const FB=[[20,190],[14,140],[26,120],[54,114],[72,104],[78,90],[72,76],[70,66],[84,58],[81,49],[72,46,1],[86,37],[82,28],[78,21],[90,18],[97,9],[86,-12],[74,-38],[70,-52],[76,-66],[78,-92],[70,-122],[46,-146],[30,-158],[-6,-172],[-58,-166],[-100,-134],[-116,-84],[-108,-30],[-118,20],[-108,74],[-112,124],[-128,190]];
const FK=VERT?1.32:1.2, FX=VERT?208:212, FCY=GY-178*FK+7, put2=(P,s)=>P.map(([x,y])=>[s*(-FX+x*FK),FCY+y*FK]), PA=put2(spl(FA,8),1), PB=put2(spl(FB,8),-1), PG=put2(spl(FA,8),-1);
const EYA=put2([[72,-42],[60,-47],[46,-41]],1), EYB=put2([[66,-34],[54,-39],[41,-33]],-1), IRA=put2([[63,-41]],1)[0], IRB=put2([[57,-33]],-1)[0], EARA=put2(spl([[-14,-40],[-26,-30],[-22,-8],[-10,4],[-4,-6]]),1), HAIR=put2(spl([[70,-122],[28,-112],[-8,-76],[-34,-30],[-44,30],[-64,70]]),-1);
const INA=inside(PA,1500,73), INB=inside(PB,1500,79), GAZE=[(IRA[0]+IRB[0])/2,(IRA[1]+IRB[1])/2];
const face=(t,ua,ub,a,w=2.6)=>{if(a<=0)return;line(PA,ua,w,INK,a);line(EYA,sm(.5,.8,ua),2.2,INK,a);dot(IRA[0],IRA[1],5,INK,a*sm(.6,.9,ua));line(EARA,sm(.7,1,ua),1.5,SEPIA,a);line(PB,ub,w,INK,a);line(EYB,sm(.5,.8,ub),2.2,INK,a);dot(IRB[0],IRB[1],5,INK,a*sm(.6,.9,ub));line(HAIR,sm(.6,1,ub),1.5,SEPIA,a)};
const HC=[-FX-8*FK,FCY-62*FK], HD=[FX+14*FK,FCY-62*FK]; // centres of the two heads
const GX=spiral(900,66*FK,83);
/* ── the light ── up in the sky, then down here */
const SUN=[0,VERT?-285:-206], SR=VERT?88:64, sun=(t,x,y,R,a)=>{if(a<=0)return;ring(x,y,R,a,INK,1.8);ring(x,y,R*.82,a*.6,SEPIA,1.2);for(let k=0;k<36;k++){const an=k/36*6.283+t*.05,l=R*(k%2?.28:.5)*(.85+.15*Math.sin(t*2+k*1.7));line([[x+Math.cos(an)*R*1.12,y+Math.sin(an)*R*1.12],[x+Math.cos(an)*(R*1.12+l),y+Math.sin(an)*(R*1.12+l)]],1,1.4,SEPIA,a*.8)}};
const F5={
 maria:(i,t)=>{if(i<1900){const p=INM[i%INM.length];return[p[0],p[1],1.4,.55]}const p=SKY[i];return[p[0],p[1],1.1+1.3*(i%6===0),i%3?0:.25+.35*Math.max(0,Math.sin(t*1.2+PH[i]))]},
 cielo:(i,t)=>{if(i<A)return person(i,t,{s:.62,r:1.3,y:GY+8});if(i<B){const a=RA[i]*6.283+t*.08,q=Math.sqrt(RB[i])*SR*.8;const d=io(cl((t-tS)/1.4)),R=lerp(1,.6,d);return[SUN[0]+Math.cos(a)*q*R,lerp(SUN[1],FCY+10,d)+Math.sin(a)*q*R,1.4,.75]}const p=SKY[i];return[p[0],p[1],1.1+1.3*(i%6===0),.35]},
 caras:(i,t)=>{const h=i>>1;if(h>1499){const p=FIELD[i];return[p[0],p[1],1.3,.25]}
  // the same stars, crossing from one head to the other while «el otro es nosotros» is said
  const ex=win(t,co('el')-.2,co('todos',0,'b')+.5,.7),p=(i%2?INB:INA)[h],q=(i%2?INA:INB)[(h*7)%1500];let x=p[0],y=p[1];if(ex>0&&DEL[i]<.45){const u=((t*.34+PH[i]/6.283)%1),v=io(u);x=lerp(p[0],q[0],v*ex);y=lerp(p[1],q[1],v*ex)-Math.sin(Math.PI*v)*46*ex*(i%2?1:-1)}return[x,y,1.5,.62]},
 cosmos:(i,t)=>{const s=i%2,h=i>>1;if(h>1499){const p=FIELD[i];return[p[0],p[1],1.3,.3]}const c=s?HD:HC;if(h<900){const k=GX[h],a=k[1]+(k[2]?-.22*t:0)*(s?-1:1);return[c[0]+Math.cos(a)*k[0],c[1]+Math.sin(a)*k[0]*.86,1.5,.85]}const p=(s?INB:INA)[h];return[p[0],p[1],1.4,p[1]>FCY+18?.5:.12]},
};
const tS=le('terrestre')-.15, tF=le('faz')-.1, tC=le('cara')-.25;
iniciar({ up:8, rotulo:'GOZOS', cita:'CONSIDERACIÓN DEL DÍA QUINTO',
 humo:[['lumbre',-1,0],['Oriente',1,.4],['tinieblas',-1,.8],['esplendor',1,1.2],['dicha',-1,1.6]],
 secciones:[[ci0-.4,'§ La cita'],[le('vision')-.2,'§ Vocabulario'],[co('en')-.2,'§ Pensamiento Cósmico']],
 estados:[{t0:pu('momento')-.5,dur:1.7,f:F5.maria,arc:50},{t0:ci0-.8,dur:.7,f:'cita',a:0},{t0:ci1+.1,dur:.01,f:'cita',a:.85},{t0:ci1+.26,dur:1.7,f:F5.cielo,arc:60},{t0:tF,dur:2.1,f:F5.caras,arc:70},{t0:c2('universo')-.5,dur:1.7,f:F5.cosmos,arc:50}],
 punto(t){ const P=(a,b,t0,d)=>mix(a,b,io(cl((t-t0)/d))), HB=1+.45*beat(Math.max(0,t)*.95);
  if(t<ci0)return{p:P([0,0],WOMB,INTRO+.3,1.6),r:R0*(t>pu('espera')?HB:1)*1.1,ring:t>pu('espera')?((t-pu('espera'))*.8)%1:0};
  const e=toW(pen('cita',99)), DN=[0,FCY+10];
  if(t<tS)return{p:P(e,SUN,ci1+.3,1.3),r:R0*1.4};
  if(t<co('en'))return{p:P(P(SUN,DN,tS,1.4),GAZE,tF,1),r:R0*1.4*(1+.7*Math.exp(-sq((t-le('cara',1)-.1)*2.6))),ring:t>le('cara',1)?cl((t-le('cara',1))/1.1)%1:0};
  const g1=win(t,co('otro')-.2,co('no')-.1,.5),s=Math.sin((t-co('otro'))*1.5);
  const bea=sm(c2('instante')-.2,c2('vision')+.3,t);
  return{p:[GAZE[0]+s*g1*(IRB[0]-IRA[0])*.42,GAZE[1]-Math.abs(Math.cos((t-co('otro'))*1.5))*18*g1],r:R0*lerp(1.2,1.5,bea)*(1+.6*Math.exp(-sq((t-c2('asombro')-.1)*2.4))),f:bea,rays:1,ring:t>c2('asombro')&&t<c2('instante')-.2?cl((t-c2('asombro'))/1.1)%1:0}},
 antes(t){
  const m=win(t,pu('momento')-.4,ci0-.3,.35);if(m>0){const u=io(cl((t-pu('momento')+.4)/2));line(MAR,u,2.3,INK,m);line(VEL,sm(.4,1,u),1.5,SEPIA,m);line(ARM,sm(.6,1,u),1.8,INK,m);horizon(t,u,m);moons(t,m)}
  // up there
  const c=win(t,ci1+.9,tF+.3,.4);if(c>0){const d=io(cl((t-tS)/1.4));sun(t,lerp(SUN[0],0,d),lerp(SUN[1],FCY+10,d),SR*lerp(1,.6,d),c*(1-sm(.7,1,d)*.6));horizon(t,io(cl((t-ci1-.9)/1.3)),c);label('en el cielo',VERT?232:200,SUN[1]+6,c*win(t,le('en')-.1,tS+.1,.3),42);label('en la Tierra',VERT?190:200,FCY+16,c*sm(tS+.6,tS+1,t),42,GARNET)}
  // face to face
  const out=1-sm(zz('dia')-.25,zz('dia')+.35,t), ub=io(cl((t-tF)/2)), ua=io(cl((t-tC)/1.5)), dm=1;face(t,ua,ub,out*dm);
  const gz=Math.max(win(t,le('cara',1)-.1,co('en')+.5,.3),win(t,c2('mirar')-.1,zz('dia')-.1,.4));if(gz>0){g.setLineDash([4,9]);line([IRA,IRB],1,1.6,GARNET,gz*.8);g.setLineDash([])}
  // a copy? no
  const cp=win(t,co('copia')-.25,co('ni')+.15,.25);if(cp>0){g.setLineDash([7,8]);line(PG,io(cl((t-co('copia')+.25)/.6)),2,GARNET,cp);g.setLineDash([])}
  // a hive? no
  const hv=win(t,co('mente')-.2,co('sino')+.35,.35);if(hv>0){const s=VERT?58:52;for(let r=-5;r<=5;r++)for(let q=-6;q<=6;q++){const x=(q+(r&1?.5:0))*s*1.732,y=FCY+r*s*1.5,d=Math.hypot(x,y-FCY);if(Math.hypot(x/440,(y-FCY)/(VERT?330:215))>1)continue;line(pts(7,k=>[x+Math.cos(Math.PI/6+k*Math.PI/3)*s,y+Math.sin(Math.PI/6+k*Math.PI/3)*s]),io(cl((t-co('mente')+.2-d*.0012)/.5)),1.2,SEPIA,hv*.6)}}
  // the same world around both

  // an animal in each
  const an=win(t,c2('animal')-.3,c2('universo')-.1,.4);if(an>0){const o=humanPose([['alerta',1],['calma',.18+.18*Math.sin(t*2)]]);drawHumano(o,{x:HC[0],y:HC[1]+4,s:.46*FK},io(cl((t-c2('animal')+.3)/.9)),an,3.4);g.save();g.translate(W,0);g.scale(-1,1);drawHumano(o,{x:-HD[0],y:HC[1]+4,s:.46*FK},io(cl((t-c2('animal')+.3)/.9)),an,3.4);g.restore()}
  return .7*an},
 despues(t){ // the ground both faces stand on; it covers the cut of the necks
  const w=sm(co('otra')-.1,co('otra')+.5,t)*(1-sm(zz('dia')-.25,zz('dia')+.35,t));if(w<=0)return;g.globalAlpha=w;g.fillStyle=PARCH;g.beginPath();for(let k=0;k<=40;k++){const x=-520+k*26;g[k?'lineTo':'moveTo'](X(x),Y(hill(x)+3))}g.lineTo(X(520),Y(GY+95));g.lineTo(X(-520),Y(GY+95));g.closePath();g.fill();g.globalAlpha=1;horizon(t,io(cl((t-co('otra')+.1)/1.6)),w)}
});
