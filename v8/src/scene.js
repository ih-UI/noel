function background(t){
 for(let i=0;i<dust.length;i++){
  let p=dust[i],near=i<9,x=p.x*w+sin(t*.17+p.p)*12,y=((p.y+t*(near?.027:.0018)*(.5+p.d))%1.12-.06)*h,k=.58+.4*sin(t*(.42+p.d)+p.p);
  if(near)dot(ctx,mist,x,y,9+p.d*23,k*.115);
  else if(i%4===0)glint(ctx,x,y,1.5+p.d*3.6,k*.77);
  else dot(ctx,white,x,y,1.1+p.d*2.2,k*.7)
 }
}
function ribbon(t,opacity){
 if(opacity<.002)return;
 let count=batch?(slow?760:phone?1460:2350):510,frontier=clamp((opening-.8)/2.47);for(let i=0;i<count*frontier;i++){
  let u=i/count,v=.061+.932*u,a=u*TAU*3.36+angle*1.4+1.85,depth=sin(a),r=.386*pow(v,1.19)+.012,
  x=cx+S*r*cos(a),y=cy+S*((v-.5)*.95+.19*r*depth),front=.095+.905*pow(.5+.5*depth,2),
  alpha=2350/count*front*opacity*(.35+.65*v)*(.7+.3*sin(t*1.7+u*18));
  if(opening<3.28&&i+1>=count*frontier){glint(ctx,x,y,S*.029,opacity);dot(ctx,sun,x,y,S*.109,opacity)}
  dot(ctx,sun,x,y,S*.033,alpha*.23);
  dot(ctx,gold,x,y,S*(batch?.006:.0078),alpha*.66);
  if(i%3===0)dot(ctx,white,x+sin(i*72.71)*S*.01,y+sin(i*18.23)*S*.012,1+1.4*depth*depth,alpha*.92)
 }
}
function draw(t){
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';
 background(t);winter(t);skyTrail(t);
 let C=cos(angle),A=sin(angle),tree=clamp(1-spread-heart),breathe=(portrait?.88:1)*(1+.018*sin(t*1.8)),scale=S/565;
 for(let j=0;j<12;j++){
  let u=(j+.5)/12;dot(ctx,halo,cx,cy+S*(u-.5)*.93,S*(.115+.47*u),.263*tree*smooth(opening,.91+2.22*u,1.48+2.22*u))
 }
 let speed=sin(t*.5)*.007;if(heart>.002)for(let j=0;j<340;j+=batch?1:4){let q=j/340*TAU,[x,yy]=heartPoint(q),y=yy-.085*x;dot(ctx,halo,cx+x*S*breathe,cy+y*S*breathe,S*.082,heart*(batch?.17:.65)*(.16+abs(sin(q))*.84))}
 const total=batch?(slow?floor(N*.63):N):min(2450,N);for(let i=0;i<total;i++){
  let p=parts[i],X=(p.x*C-p.z*A),Z=p.z*C+p.x*A,dx=p.sx+(reduced?0:.039*sin(t*.36+p.phase)),dz=p.szp;
  let xf=tree*X+heart*p.hx*breathe+spread*dx, yf=tree*(p.y+.17*Z)+heart*p.hy*breathe+spread*(p.sy+.12*dz+(reduced?0:.035*cos(t*.43+p.phase))),
  z=Z*tree+heart*p.hz+dz*spread,pr=1/(1-z*.38),swirl=spread*tree+heart*tree+heart*spread,
  x=cx+S*pr*(xf+.23*swirl*sin(p.phase+6*spread+4*heart)+speed*Z),y=cy+S*pr*(yf+.29*swirl*cos(p.phase+3*heart-5*spread)+.003*sin(t*p.rate+p.phase));
  let reveal=1;
  if(opening<lengthIntro){
   reveal=smooth(opening,.52+2.24*p.t+.19*p.phase/TAU,1.51+2.24*p.t+.19*p.phase/TAU);
   let dist=1-reveal,phi=p.phase+dist*2.75;
   x+=S*dist*.39*cos(phi);y+=S*dist*(.21*sin(phi)+.04);
  }
  if(x<0||x>w||y<0||y>h)continue;
  let blink=.5+.5*sin(p.phase+t*p.rate),spark=blink**8,
  a=p.bright*(.47+.49*blink+.54*spark)*(1-.36*spread)*(.95+z*.65)*(1+heart*.14),
  r=(batch?.98:1)*sqrt(N/total)*(.35+1.09*scale)*pr*p.sz*(1+.36*spark);
  if(opening<lengthIntro)a*=.12+.88*reveal;
  dot(ctx,p.col,x,y,r,a);
  if(i%(slow?6:3)===0)dot(ctx,halo,x,y,r*(5+heart*2),a*(.54+heart*.15));
  if(i%113===0&&spark>.2)glint(ctx,x,y,r*3,a*spark)
 }
 ribbon(t,tree);
 let Y=cy-.49*S;
 let crown=tree*smooth(opening,.64,.95);dot(ctx,halo,cx,Y,S*.13,crown*.64);dot(ctx,sun,cx,Y,S*.093,crown*.78);
 glint(ctx,cx,Y,S*(.022+.003*sin(3*t)),crown);
 batch?.flush();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';drawOrnaments(t,tree);orbit(t,tree);lights(t);decorations(t)
}
// Miniature landscapes for the empty album.
function printScene(n){
 let c=cv(480,400),g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,340);
 let colors=[['#6f3263','#f2afc7'],['#654c74','#feb4a2'],['#182857','#8f99de'],['#547c94','#ffd7ae'],['#69325a','#ef9eb1'],['#693e52','#eb8c67']][n];
 gr.addColorStop(0,colors[0]);gr.addColorStop(1,colors[1]);g.fillStyle=gr;g.fillRect(0,0,480,400);
 let mx=90+rnd()*300,my=82+rnd()*100;dot(g,sun,mx,my,112,.83);g.globalAlpha=1;g.fillStyle='#fff2d3';g.beginPath();g.arc(mx,my,25+n*2,0,TAU);g.fill();
 for(let j=0;j<4;j++){
  g.fillStyle=['#d3d8e8','#9eacc9','#556887','#233954'][j];g.beginPath();g.moveTo(0,400);
  for(let x=0;x<=480;x+=3)g.lineTo(x,145+54*j+noise(x/113,n+j*4)*85+gauss()*4);g.lineTo(480,400);g.fill()
 }
 g.fillStyle='#e7eef9';g.beginPath();g.ellipse(240,422,415,99,n%2?.13:-.13,0,TAU);g.fill();
 for(let j=0;j<28;j++){
  let x=rnd()*480,y=322+rnd()*78,size=22+(y-310)*rnd()*2.35;g.fillStyle=j%2?'#11283c':'#1e3a4c';
  for(let k=0;k<5;k++){let d=size*(.089+k*.032),f=y-size+k*size*.15;g.beginPath();g.moveTo(x,f);g.lineTo(x+d,f+size*.4);g.lineTo(x-d,f+size*.4);g.fill()}
 }
 for(let j=0;j<160;j++)dot(g,white,rnd()*480,rnd()*400,rnd()*4,.9);return c
}
const demo=Array.from({length:6},(_,i)=>printScene(i));
photos=demo;
