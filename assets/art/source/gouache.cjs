// Paint engine. The shape masks define colour regions, ink and alpha.
// Brush fields and pencil grain are evaluated in local paper coordinates.
const {PNG}=require('pngjs')
let seed=42933
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const tile=Float32Array.from({length:512**2},()=>rnd()*2-1)
function n(x,y){
 const i=Math.floor(x),j=Math.floor(y),a=i&511,b=(i+1)&511,c=(j&511)<<9,d=((j+1)&511)<<9
 let u=x-i,v=y-j
 u*=u*(3-2*u);v*=v*(3-2*v)
 return (tile[c+a]*(1-u)+tile[c+b]*u)*(1-v)+(tile[d+a]*(1-u)+tile[d+b]*u)*v
}
const sat=x=>x>1?1:x<0?0:x
const byte=x=>x>255?255:x<0?0:Math.round(x)
function strokes(w,h,s){
 const paint=new Float32Array(w*h)
 for(const [len,diam,opacity] of [[132,41,.42],[90,18,.34],[52,7,.18],[45,2,.14]]){
  const length=len*s, thick=diam*s
  for(let k=0;k<w*h*2.4/length/thick;k++){
   const x=rnd()*w,y=rnd()*h,angle=-.52+.82*n(x/(120*s),y/(134*s))+rnd()*.82-.41,
    u=Math.cos(angle),v=Math.sin(angle),curve=(rnd()-.5)*thick*.4,
    value=(rnd()*2-1)*opacity, size=length*(.56+rnd()*.78)
   for(let j=-thick*.5;j<=thick*.5;j+=.68){
    const fade=1-Math.pow(2*j/thick,4)
    const bristle=value*(.4+rnd()*.75)*fade
    const start=-size*(.5+rnd()*.13),end=size*(.46+rnd()*.19)
    for(let i=start;i<end;i+=.72){
     const yb=j+curve*(i/size)**2*4
     const px=Math.round(x+i*u-yb*v),py=Math.round(y+i*v+yb*u)
     if(px<0||px>=w||py<0||py>=h)continue
     const key=py*w+px,weight=.42*sat((i-start)/(size*.1))*sat((end-i)/(size*.09))
     paint[key]+=weight*(bristle-.32*paint[key])
    }
   }
  }
 }
 return paint
}
function paint(name,mask){
 seed=41789
 const {width:w,height:h,data:region}=mask
 const out=new PNG({width:w,height:h}),data=out.data
 const hero=name.startsWith('hero-')||name==='cover', scene=name.startsWith('scene-')
 const scale=hero?1:scene?.57:w===512?.68:.43
 const warp=scene?.57:scale, brush=strokes(w,h,scale)
 // Ink separation lets the paper absorb more pigment near the outlines.
 const ink=new Float32Array(w*h)
 for(let k=0;k<w*h;k++)ink[k]=(region[k*4]+region[k*4+1]<160&&region[k*4+3]>128)?0:255
 for(let k=w+1;k<w*h;k++)ink[k]=Math.min(ink[k],ink[k-1]+1,ink[k-w]+1,ink[k-w-1]+1.414)
 for(let k=w*h-w-2;k>=0;k--)ink[k]=Math.min(ink[k],ink[k+1]+1,ink[k+w]+1,ink[k+w+1]+1.414)
 for(let y=3;y<h-3;y++)for(let x=3;x<w-3;x++){
  const z=x+y*w,idx=4*z,X=x/scale,Y=y/scale
  const j=n(X/6,Y/6),f=n(X/1.8,Y/1.8)
  const dx=warp*(2.7*n(X/43,Y/43)+1.5*n(X/15,Y/15)+1.04*j+.65*f)
  const dy=warp*(2.8*n(X/36+70,Y/37)+1.5*n(X/14+4,Y/14)+n(X/6+34,Y/6)+.63*n(X/1.9+6,Y/1.9))
  const xx=Math.floor(x+dx),yy=Math.floor(y+dy)
  if(xx<0||yy<0||xx>=w-1||yy>=h-1)continue
  const u=x+dx-xx,v=y+dy-yy,k=xx+yy*w,t=k*4,b=t+w*4
  const m0=region[t+3]*(1-u)*(1-v),m1=region[t+7]*u*(1-v),m2=region[b+3]*(1-u)*v,m3=region[b+7]*u*v
  const alpha=m0+m1+m2+m3
  if(alpha<1)continue
  let red=(region[t]*m0+region[t+4]*m1+region[b]*m2+region[b+4]*m3)/alpha
  let green=(region[t+1]*m0+region[t+5]*m1+region[b+1]*m2+region[b+5]*m3)/alpha
  let blue=(region[t+2]*m0+region[t+6]*m1+region[b+2]*m2+region[b+6]*m3)/alpha
  const dark=red+green<134,white=red+green+blue>680
  const dist=ink[k]/scale, edge=sat(1-dist/36)**2
  const paper=(rnd()-.5)*31+f*11+j*6+n(x*.47,y*1.14)*9
  const wax=(n(X/2.1+1,Y/2.1-3)+.7*(rnd()-.5))
  const curl=n(X/144,Y/132),flow=n(X/70+12,Y/72)
  const broad=brush[z]+.28*curl+.18*flow+.12*n(X/23,Y/22)
  const bleach=sat(broad*.85+.08+wax*.14)
  const grit=sat((wax-.84)*1.5)
  const hue=n(X/82+1,Y/64-54)+.26*flow
  let tr,tg,tb
  if(dark){
   const dust=paper*.56+grit*60+brush[z]*34+flow*7+sat((f-.8)*2)*16
   tr=red+dust+9+hue*9;tg=green+dust+1;tb=blue+dust-4-hue*8
  }else{
   const deep=sat(-broad*.54+.19*edge+.04)
   const grain=paper*(white?.45:.8)+grit*49
   const light=bleach*(white?.26:.57)
   tr=red+(255-red)*light+grain-((255-red)*.39+18)*deep+10*hue
   tg=green+(248-green)*light+grain-((255-green)*.2+42)*deep-11*edge-8*hue
   tb=blue+(222-blue)*light+grain-((255-blue)*.17+24)*deep-16*hue
   // Warm the upper planes and cool the shaded contours.
   tr-=edge*(red>green?2:30);tb+=edge*(blue>red?15:-8)
   if(white){tr+=4;tg+=4;tb+=4}
   if(hero&&red>230&&green>187&&green<239&&blue<215){
     const px=name==='cover'?(x-112)/.78:x,py=name==='cover'?(y-173)/.78:y
     const shift=name==='hero-worried'?-.11:name==='hero-sick'||name==='cover'?.07:0
     const q=(Math.abs(px-512)-172)/126,r=(py-514-shift*(px-512))/84
     const blush=sat(1-q*q-r*r+.2*flow)
     tg-=58*blush;tb-=35*blush
   }
  }
  data[idx]=byte(tr);data[idx+1]=byte(tg);data[idx+2]=byte(tb);data[idx+3]=byte(alpha)
 }
 return PNG.sync.write(out)
}
module.exports=paint
