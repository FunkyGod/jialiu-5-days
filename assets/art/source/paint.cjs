// Original painted artwork for 甲流 5 天闯关. Run with Node + @resvg/resvg-js + pngjs.
const fs=require("node:fs"),path=require("node:path"),{Resvg}=require("@resvg/resvg-js"),{PNG}=require("pngjs")
const root=path.resolve(__dirname,'..')
const I='#2E2A4A',W='#fff',N='none',Y='#FFD93D',O='#FF9F43',P='#FF8FB5',R='#FF6267',S='#FFE3C8',D='#FFB797',B='#8ED1FC',L='#4D96FF',V='#9B5DE5',G='#7BD389',F='#FFF7E8'
const stroke=(f,w,c)=>`fill="${f}" stroke="${w?c:N}" stroke-width="${w}"`
const p=(d,f=N,w=0,c=I)=>`<path d="${d}" ${stroke(f,w,c)}/>`
const l=(d,w=15,c=I)=>p(d,N,w,c)
const e=(x,y,a,b,f=I,w=0,c=I)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${stroke(f,w,c)}/>`
const o=(x,y,a,f=I,w=0,c=I)=>e(x,y,a,a,f,w,c)
const r=(x,y,a,b,rx,f,w=0,c=I)=>`<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${rx}" ${stroke(f,w,c)}/>`
const g=(t,s)=>`<g transform="${t}">${s}</g>`
const at=(x,y,s,a,el)=>g(`translate(${x} ${y}) rotate(${a}) scale(${s})`,el)
const pair=el=>el+g('translate(1024 0) scale(-1 1)',el)
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const label=(x,y,str,size,col=I)=>`<text x="${x}" y="${y}" font-family="Microsoft YaHei" font-weight="700" font-size="${size}" fill="${col}" text-anchor="middle">${str}</text>`
const svg=(w,h,inner)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`
const opts={font:{loadSystemFonts:false,fontFiles:[process.env.ART_FONT||'C:/Windows/Fonts/msyhbd.ttc']}}
const draw=(w,h,el)=>new Resvg(svg(w,h,el),opts).render().asPng()
const gouache=require('./gouache.cjs')
const files=[]
function save(name,w,h,el){
 const data=gouache(name,PNG.sync.read(draw(w,h,el))),pix=PNG.sync.read(data)
 let a=w,b=h,c=0,d=0,count=0
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(pix.data[(y*w+x)*4+3]){
   a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y);count++
 }
 if(!count||pix.width!==w||pix.height!==h||Math.min(a,b,w-c-1,h-d-1)<2)throw Error('Check edges '+name+' '+[a,b,c,d])
 console.log(name,w,h,'margins',a,b,w-1-c,h-1-d)
 fs.writeFileSync(path.join(root,name+'.png'),data)
 files.push({name,w,h,el:'<image width="'+w+'" height="'+h+'" href="data:image/png;base64,'+data.toString("base64")+'"/>'})
}
const star=(x,y,s,a=0,w=12,fill=Y)=>at(x,y,s,a,p('M-12-78 Q0-102 13-78 L34-37 79-30 Q106-26 87-5 L54 27 61 72 Q66 98 41 86 L0 65 -41 86 Q-66 98-61 72 L-54 27 -87-5 Q-106-26-79-30 L-34-37Z',fill,w))
const spark=(x,y,s,a=0,col=Y)=>at(x,y,s,a,p('M0-75 Q10-10 57 0 Q10 12 0 74 Q-10 12-57 0 Q-10-10 0-75Z',col,12))
const drop=(x,y,s,a=0)=>at(x,y,s,a,p('M0-66C-19-30-45-4-45 21A45 45 0 0 0 45 21C45-4 19-30 0-66Z','#5EDCFF',12)+l('M-23 14q-3 13 8 22',11,W))
const ground=e(512,925,235,40,'#DCC2AB')
function slippers(jump){
 const foot=p('M391 826 Q362 841 365 902 Q366 938 435 934 Q488 932 484 893 Q487 821 450 819Z',F,17)+p('M371 889Q399 917 477 894L478 911Q433 942 375 911Z','#FFBE58')+
  o(389,854,15,O,8)+o(453,853,15,O,8)+e(421,878,59,42,Y,13)+pairEye()
 function pairEye(){return o(399,878,6)+o(443,878,6)+e(421,890,15,10,F)+e(421,886,7,5)}
 const leg=p('M365 761Q341 828 368 868 Q429 887 486 867L512 804L543 868Q615 887 664 863L646 757Z',L,19)+pair(l('M370 842Q420 858 489 839',15,B))
 return jump?g('translate(0 -49)',leg+g('rotate(24 438 802)',foot)+g('translate(1024 0) scale(-1 1) rotate(24 438 802)',foot)):leg+pair(foot)
}
function shirt(){
 return p('M395 550Q346 595 326 766Q321 807 374 815Q512 840 650 815Q699 811 695 766Q679 595 626 550Z',B,19)+
 p('M363 674Q390 802 687 750L685 799Q510 845 338 796Z','#62ADF6')+
 l('M345 780Q510 814 678 780',12,W)+l('M512 638V795',10)+
 pair(p('M401 590L427 685L477 663L512 686L512 609Z',W,12))+
 o(536,710,9,W,7)+o(536,763,9,W,7)+star(430,741,.33,-16,16)+star(612,708,.29,18,15)
}
function fist(x,y,s,a){
 return at(x,y,s,a,p('M-43 35 Q-73 20-56-25 Q-45-66-8-66 Q27-66 39-30 C71-26 71 19 42 36 L31 58 H-28Z',S,16)+l('M39-30Q17-31 14-7',10)+l('M-40-31L-34-18M-14-42L-8-28',8,D))
}
function sleeve(x,y,a){
 return at(x,y,1,a,p('M-60 17 Q-57 113-36 150 Q2 201 61 162 Q86 140 62 17 Z',B,17)+r(-69,-10,138,48,18,L,14)+l('M-43 13H38',9,W)+star(3,96,.32,8,16))
}
function armsUp(){
 return pair(p('M393 599Q283 555 220 436L112 505 Q168 669 321 724 Q365 732 388 694Z',B,19)+p('M152 562Q235 667 352 666L336 715Q229 692 152 562Z',L)+star(254,610,.34,-20,15)+fist(131,422,1,-30)+g('rotate(-32 159 486)',r(87,457,144,57,18,L,15)+l('M114 485H208',10,W)))
}
function head(m){
 const sick=m==='sick',ok=m==='ok',happy=m==='happy',worried=m==='worried'
 const hair='M215 411C149 385 163 290 205 240Q175 243 144 210Q208 210 253 153Q315 78 443 96Q432 68 385 56Q476 19 524 85Q565 26 617 48Q590 65 581 98Q750 96 805 237Q840 243 865 219Q876 269 837 303Q875 407 800 446L721 364L680 266Q672 306 702 349Q634 357 565 278Q585 324 611 333Q501 354 420 259Q403 322 327 348L338 306Q301 348 290 431Z'
 const face='M221 390 Q213 102 512 118Q811 102 803 390 L802 478 C801 590 666 640 512 640C358 640 223 590 222 478Z'
 const back=p('M202 447Q140 309 274 178Q501 3 755 184Q886 315 820 460 L850 486Q815 510 762 505H254Q208 518 171 479Z','#5B3E36',19)
 const ear=pair(e(231,465,63,62,S,17)+l('M207 459Q225 430 241 475',13,'#F29779'))
 const skin=p(face,S,19)+p('M233 485Q278 604 512 604Q748 604 791 485Q770 624 512 630Q248 624 233 485Z',D)
 const fringe=p(hair,'#704932',19)+p('M188 356Q207 404 276 398Q267 345 358 275L346 328Q418 285 413 210Q489 313 573 324L535 224Q650 343 680 335Q644 251 688 224Q720 355 810 415L798 434L729 357L680 266Q672 306 702 349Q634 357 565 278Q585 324 611 333Q501 354 420 259Q403 322 327 348L338 306Q301 348 290 431L215 411Z','#543832')+p(hair,N,19)+
 p('M229 267Q308 100 472 124Q454 144 458 165Q355 151 296 244L295 206Z','#98603C')+
 p('M528 121Q691 99 758 225Q710 193 655 191L673 172Q625 144 528 121Z','#98603C')+
 l('M311 199Q342 159 393 153M426 148L431 149',18,'#E7A66B')+l('M626 151L652 160',14,'#E7A66B')
 const hairMarks='<g opacity=".64">'+
 l('M226 306Q241 264 276 238 M241 310Q256 274 278 262 M279 296Q294 274 298 272 M364 243Q389 208 419 194 M633 194Q690 210 725 257 M747 258L751 269 M689 210L714 223',7,'#BF7841')+
 l('M310 253L317 243 M332 246Q356 213 396 201 M388 275Q402 258 404 235 M476 186Q482 224 510 244 M582 178Q600 214 622 223 M742 283L756 296',5,'#BF7841')+
 l('M425 195Q445 242 491 264 M460 203Q467 225 488 241 M590 227Q614 259 640 271 M260 343Q263 323 280 312 M540 140L553 119',8,'#542F26')+
 l('M439 207Q450 229 476 245 M523 244L537 254 M600 223Q618 243 638 251 M287 319L294 315 M540 145L568 112 M738 310L780 360',4,'#532B21')+
 l('M325 199Q352 175 374 170 M413 153L417 155 M638 164L655 168 M222 271L242 246',5,'#FFE4AC')+'</g>'
 const cheeks=pair(e(340,516,sick?78:56,sick?47:32,sick?'#FF8881':'#FFA797')+l('M308 526l12-19 M334 526l12-19 M360 526l12-19',8,'#ED6564')+o(294,497,8,'#FFF3E6')+o(279,502,4,W))
 const shine=(x,y)=>e(x,y,33,47)+e(x,y+23,21,12,'#704841')+o(x-9,y-20,11,W)+o(x+10,y-5,5,W)
 const eyes=sick?pair(l('M332 414L409 448L335 480',25)+l('M316 389Q344 393 371 367',14)):
 happy?pair(l('M331 458Q377 379 421 458',24)+l('M328 388Q359 361 392 376',13)):
 worried?pair(l('M323 388Q371 398 408 355',16))+shine(397,448)+shine(675,448):
 pair(l('M328 380Q371 365 402 385',14)+shine(384,452)+l('M347 413L421 413',15)+l('M374 520Q392 525 405 518',8,'#E99883'))
 const mouth=sick?l('M444 555Q459 533 477 546Q495 559 512 546Q529 533 547 546Q565 559 580 537',18):
 happy?p('M438 514Q512 528 586 514Q576 607 512 607Q448 607 438 514Z',I,14)+p('M467 573Q509 532 558 570Q511 631 467 573Z','#FF7584'):
 worried?e(532,550,28,22,'#F38080',14):l('M463 537Q512 581 561 537',17)
 const patch=g('rotate(-6 515 299)',r(380,249,270,94,20,'#EDFEFF',14)+r(401,270,228,53,11,'#9BEBFF')+l('M430 298H500M525 298H539',12,W))
 return back+ear+skin+fringe+hairMarks+cheeks+eyes+mouth+(sick?patch+drop(790,344,.94,-11)+drop(255,426,.51,8):worried?drop(249,347,.91,9):'')
}
function hero(m){
 const sick=m==='sick',happy=m==='happy',worried=m==='worried'
 let body=shirt(),front='',extra=''
 if(sick){
 front=star(512,758,1.18,-4,13,'#FFCF39')+o(474,753,9)+o(550,753,9)+l('M498 773q14 15 28 0',8)+
 pair(g('rotate(-10 356 752)',p('M329 626Q255 676 290 765Q311 814 395 772L372 680',B,17)+star(320,712,.26,-20,15)+fist(416,709,.78,28)+g('rotate(-24 374 750)',r(325,726,99,55,15,L,13)+l('M347 753H399',9,W))))
 extra=pair(l('M144 606l-37 51 37-1 -28 57M220 680l-22 27 17 1 -13 27',14,'#7764BD'))+l('M100 379Q61 343 94 300M888 457Q930 413 904 367',16,R)
 }else if(happy){
 body=armsUp()+body
 extra=star(96,175,.59,-19,18)+star(908,136,.6,20,18)+spark(856,732,.67,6)+spark(134,761,.51,-7)+
 pair(l('M100 306l-28 -27M200 152l-1-33M240 819l-30 33',18,'#FF7B61')+o(90,683,12,L))
 }else if(worried){
 front=fist(325,810,.8,-164)+sleeve(336,782,193)+sleeve(622,696,-25)+fist(579,643,.88,-16)
 extra=g('translate(29 -23) rotate(7 864 160)',l('M818 133 C819 55 949 62 932 138 C925 171 870 167 870 204',50)+l('M818 133 C819 55 949 62 932 138 C925 171 870 167 870 204',24,Y)+o(870,262,25,Y,12))+l('M106 401Q84 371 103 340M69 421Q31 370 67 320',13,'#8D80C2')
 }else{
 front=pair(p('M336 621Q249 675 290 773Q321 835 437 777L417 677',B,18)+star(336,729,.31,-14,16))+
 r(409,658,206,148,39,'#FFAF44',17)+l('M433 689H591',13,W)+star(512,750,.38,4,18,W)+
 pair(g('rotate(-12 390 751)',r(349,694,60,113,15,L,13)+l('M378 713V786',9,W)+fist(421,736,.73,77)))
 extra=spark(98,173,.65,-12)+spark(901,537,.7,10)+spark(922,442,.33,6)+l('M125 657q-35-33-5-69',13,B)
 }
 return ground+slippers(happy)+g(happy?'translate(0 -46)':'',body)+g(`rotate(${sick?4:worried?-6:happy?-3:0} 512 440)${happy?' translate(0 4)':''}`,head(m))+front+extra
}
for(let mood of ['sick','ok','worried','happy'])save('hero-'+mood,1024,1024,hero(mood))
function proof(){
 let s=r(0,0,1280,1360,0,F)
 function place(n,x,y,size){
  let f=files.find(k=>k.name===n)
  if(!f)return
  s+=at(x,y,size/f.w,0,f.el)
 }
 ;['sick','ok','worried','happy'].forEach((m,i)=>place('hero-'+m,i*320,6,320))
 place('cover',20,331,405)
 place('virus',462,372,289)
 place('bacteria',776,345,287)
 place('capsule',969,612,282)
 files.filter(f=>f.name.startsWith('icon-')).forEach((f,i)=>place(f.name,12+105*i,763,101))
 ;['window48','ingredient','antibiotic'].forEach((m,i)=>place('scene-'+m,4+i*424,900,420))
 fs.writeFileSync(path.join(root,'preview.png'),draw(1280,1230,s))
}

function virus(){
 const spike=p('M-17-147L-22-182C-57-193-50-229-20-229H20C51-229 57-191 22-182L17-147Z','#BC8BFF',16)+l('M-22-209H-12',8,W)
 const eye=p('M-118-68Q-64-70-19-21Q-5 13-47 15Q-110 19-118-68Z',W,12)+e(-55,-12,17,24)+o(-61,-18,5,W)
 return times(9,i=>g('rotate('+i*40+')',spike))+o(0,0,163,V,18)+
 p('M-148-37Q-113-174 24-150Q92-142 132-73Q20-155-148-37Z','#C194FF')+
 p('M-144 47Q0 205 148 41Q125 143 2 154Q-114 152-144 47Z','#793DCF')+
 o(-34,-92,16,'#CC9FFF')+o(6,-108,9,'#CC9FFF')+o(124,20,14,'#7437CE')+o(-128,8,9,'#7437CE')+
 eye+g('scale(-1 1)',eye)+p('M-92 42Q-9 69 92 32Q66 113 4 115Q-61 116-92 42Z',I,8)+p('M-61 53L-41 80L-24 58M29 53L52 76L68 43',W)+p('M-29 96Q-4 71 33 94Q10 114-29 96Z',P)+l('M-102 52l16-23M86 22l17 19',11)
}
function bacteria(hit=false){
 const tail='M95-18C186-27 136-134 197-140 Q231-144 214-190M114 23Q188 80 216 4M-127 54C-224 58-154 204-220 179M-132 17Q-197 18-206-56'
 const eye=hit?l('M-81-38L-40 4M-40-38L-81 4',15):o(-61,-21,39,W,12)+o(-48,-14,18)+o(-46,-20,5,W)
 return l(tail,24)+l(tail,9,'#85E184')+r(-164,-116,328,232,113,G,18)+
 p('M-153 11Q-116 61-46 63H61Q128 61 152 9Q146 99 58 106H-64Q-146 94-153 11Z','#38B988')+
 l('M-107-65Q-84-86-38-85M-10-85H4',13,'#EAFFBA')+o(116,31,13,'#34B57E')+o(-132,1,10,'#34B57E')+
 eye+g('scale(-1 1)',eye)+(hit?e(0,38,35,25,'#FA8D92',13):l('M-35 30Q-16 58 0 36 Q16 58 35 30',13))+
 e(-89,32,21,10,'#FFAA9A')+e(89,32,21,10,'#FFAA9A')
}
function capsule(){
 return r(-226,-95,452,190,95,W,19)+p('M0-95H131A95 95 0 0 1 131 95H0Z',O,18)+
 p('M-213 15Q-208 83-130 85H-10V56H-130Q-180 56-213 15Z','#C7E4FF')+
 p('M213 15Q208 83 130 85H10V56H130Q180 56 213 15Z','#F87C43')+
 l('M44-58H125Q151-58 164-44',14,'#FFF0B3')+label(-108,30,'头孢',79)
}
save('virus',512,512,at(256,256,1,-9,virus()))
save('bacteria',512,512,at(256,256,1,-11,bacteria()))
save('capsule',512,256,at(256,128,1,0,capsule()))
function flyer(x,y,s,a){
 return at(x,y,s,a,g('translate(0 -14)',p('M-185-47Q-365-240-306-61Q-345 28-247 9Q-278 87-147 64M185-47Q365-240 306-61Q345 28 247 9Q278 87 147 64',W,18))+virus())
}
const burst=p('M105 298L289 306L271 78L439 224L539 41L608 235L834 110L764 316L942 310L815 495L981 598L774 675L874 838L664 819L616 971L494 870L358 975L314 821L99 875L221 676L43 632L193 492Z','#FFDC52')
save('cover',1024,1024,burst+o(512,522,355,'#FFB854')+o(512,522,335,'#FFEAA4')+
 at(112,173,.78,0,hero('sick'))+flyer(188,212,.442,-18)+flyer(835,156,.44,17)+
 l('M74 443l-16 38M124 451l-10 27M892 359l29 48M943 328l18 27',18,V)+spark(769,867,.73,11,W)+spark(158,782,.58,-4,W))
const icons={
 temp:g('rotate(27 128 128)',p('M95 139V61A33 33 0 0 1 161 61V139A53 53 0 1 1 95 139Z',W,19)+o(128,181,31,R)+l('M128 94V180',22,R)+l('M147 64h12M147 104h12',11)+o(118,172,7,W)),
 energy:p('M145 19L41 145H109L90 235L217 93H142L172 19Z',Y,20)+p('M117 177L184 103L158 103Z',O)+l('M94 112l44-55',11,W),
 virus:times(8,i=>g('rotate('+45*i+' 128 128)',l('M128 57V32M115 32H141',21)))+o(128,128,79,V,19)+l('M87 105l17 11M169 105l-17 11M98 153q30 24 60 0',16,W),
 clock:o(128,128,103,O,19)+o(128,128,77,W,10)+l('M128 82V129L163 150',19)+o(128,128,13)+l('M62 52l16-11',10,W),
 pill:g('rotate(-45 128 128)',r(13,75,230,106,53,W,20)+p('M128 75H190A53 53 0 0 1 190 181H128Z',O,19)+l('M157 103H192',11,W)),
 shield:p('M128 23L220 59V116Q220 186 128 234Q36 186 36 116V59Z',B,19)+p('M128 46L199 74V116Q197 169 128 208Z',L)+l('M83 122l33 33 56-63',24)+l('M83 122l33 33 56-63',13,W),
 cup:r(133,103,98,80,33,W,18)+p('M27 83H179V168Q179 226 119 226H87Q27 226 27 168Z',B,19)+l('M66 52q-10-14 1-26M107 52q-10-14 1-26M148 52q-10-14 1-26',16)+star(103,152,.49,6,17),
 vaccine:g('translate(1 20) scale(.91) rotate(45 128 128)',l('M128 -2V258M95-1H161',19)+r(89,43,78,145,16,W,18)+r(98,101,60,78,8,B)+l('M65 43H191M93 86H118M93 126H118M116 202H140',16)),
 star:star(128,128,1.12,0,17)+l('M110 109L123 84',14,W),
 warn:p('M109 43Q128 9 147 43L233 194Q247 223 218 223H38Q9 223 23 194Z',Y,18)+l('M128 91V144',24)+o(128,181,14),
 arrow:p('M25 90H126V35L234 128L126 221V166H25Z',O,19)+l('M56 116H115',11,W),
 restart:l('M219 134A91 91 0 1 1 184 56',33)+p('M207 24L216 102L137 92Z',G,18)
}
for(let [name,el] of Object.entries(icons))save('icon-'+name,256,256,el)

const centered=(x,y,s,el,a=0)=>at(x,y,s,a,g('translate(-128 -128)',el))
function cell(x,many){
 const pink='#FFAAA1',peach='#FFD8BE'
 const rim=times(11,i=>at(-165+i*33,-137+Math.pow(i-5,2)*1.75,1,-15+i*3,l('M0 14Q-15-23-2-48',22)+l('M0 14Q-15-23-2-48',7,pink)))
 const wall='M-201-63C-200-165 198-179 201-63L184 117Q176 194 72 198H-52Q-176 196-185 119Z'
 const nucleus=e(-41,121,84,47,'#F78486',11,'#C65470')+e(-65,111,25,14,'#FFBBB2')+o(0,131,12,'#C65470')
 return at(x,515,1,0,rim+p(wall,pink,15)+p('M-178-56C-179-137 177-155 177-56L159 113Q148 172 68 174H-48Q-153 174-161 113Z',peach)+nucleus+
 o(119,112,14,'#FFA794')+o(92,137,8,'#FFA794')+o(-125,65,10,'#FFA794')+
 (many?at(-83,-30,.318,-11,virus())+at(77,-14,.315,9,virus())+at(-8,-126,.23,4,virus())+at(155,-147,.192,17,virus()):at(-4,-23,.37,-9,virus())))
}
const topLine=l('M189 133H902',21)+p('M885 91L962 133 885 175Z',Y,14)+times(6,i=>o(587+i*49,133,6,W))+
 r(166,65,392,135,58,Y,14)+label(385,159,'48 小时',78)+centered(148,131,.82,icons.clock)
const window48=r(24,23,976,722,85,'#DCF6FF')+topLine+
 o(121,297,22,W)+o(154,250,11,W)+o(936,338,31,W)+o(586,268,17,W)+
 cell(267,false)+cell(750,true)+centered(506,496,.48,icons.arrow)+
 g('rotate(-22 705 282)',l('M640 285L670 250M662 303L697 268',13,V))+
 centered(808,273,.7,icons.shield,10)+spark(936,233,.42,7)+spark(675,253,.44,5)
save('scene-window48',1024,768,window48)
function pack(x,top,bottom,col,dark,angle){
 return at(x,270,1,angle,
 p('M-200-162L-159-200H221V157L179 198H-200Z',dark,14)+p('M-200-162L-159-200H221L179-162Z',F,13)+
 r(-200,-162,380,360,16,W,14)+p('M-193-144Q-193-155-182-155H161Q172-155 172-144V-7H-193Z',col)+
 label(-10,-94,top,56)+label(-10,-27,bottom,56)+
 r(-180,16,340,78,13,Y)+label(-10,74,'对乙酰氨基酚',50)+l('M-161 124H53M-161 161H-16',15,'#B9B1BC')+o(121,143,21,col))
}
const lens=at(492,550,1,0,g('rotate(-61)',r(-32,108,64,208,26,O,15)+l('M-8 193V271',11,'#FFDF7D'))+
 o(0,0,157,L,15)+o(0,0,124,'#D6F5FF',13)+l('M-80-53Q-58-91-12-93',18,W)+l('M-62 61L-13 13M67 59L21 14',11,W))
const ingredient=r(24,23,976,722,85,'#FFEDD1')+pack(253,'复方氨酚','烷胺胶囊',B,L,-4)+pack(755,'复方感冒','颗粒','#FFAF76','#F68050',4)+
 lens+r(207,499,574,112,43,Y,14)+label(494,584,'对乙酰氨基酚',80)+spark(135,581,.69,-7)+spark(897,584,.75,15)+spark(838,662,.36,7,W)
save('scene-ingredient',1024,768,ingredient)
function trail(x,y){
 return at(x,y,1,0,l('M-209-22H-111M-226 20H-91',14,'#F59B46')+at(0,0,.55,0,capsule()))
}
function badge(x,y,yes){
 return o(x,y,78,yes?'#61D689':R,16)+at(x,y,1,0,l(yes?'M-39 0L-12 29L41-32':'M-29-29L29 29M-29 29L29-29',25,W))
}
const antibiotic=r(24,26,976,339,74,'#F0E4FF')+r(24,401,976,339,74,'#DBF8E2')+
 trail(283,187)+g('translate(436 184)',l('M-14-72Q7 5-14 72',14,V)+l('M-47-114Q93-15-51 103',17)+p('M-38 58L-92 121L-20 124Z',V,11))+
 at(632,192,.64,8,virus())+spark(756,78,.4,-17)+badge(887,190,false)+
 trail(283,571)+p('M442 571L403 499L469 522L480 439L533 527L587 476L558 577L602 632L518 615L490 698L455 623L400 644Z',Y,13)+
 at(651,571,.60,17,bacteria(true))+badge(887,572,true)+star(581,456,.32,-22,22)+star(691,451,.34,6,22)
save('scene-antibiotic',1024,768,antibiotic)
proof()
