(()=>{
 const sky=document.querySelector('#sky'),c=sky.getContext('2d')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let w,h,stars,last=-100,id
 function resize(){
  w=innerWidth;h=innerHeight
  const d=Math.min(devicePixelRatio,1.5)
  sky.width=w*d;sky.height=h*d;c.scale(d,d)
  let seed=729
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  stars=Array.from({length:Math.round(w*h/3100)},()=>[rand()*w,rand()*h,.28+rand()**3*.96,rand()*6.28])
  last=-100
  draw(performance.now())
 }
 function draw(ms){
  cancelAnimationFrame(id)
  if(!motion.matches)id=requestAnimationFrame(draw)
  if(ms-last<40)return
  last=ms
  const t=motion.matches?0:ms*.001
  c.clearRect(0,0,w,h)
  c.fillStyle='#dfecff'
  for(const [x,y,r,p] of stars){
   c.globalAlpha=.45+.21*Math.sin(t*.72+p)
   c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
   if(r>1.19){c.fillRect(x-4,y-.3,8,.6);c.fillRect(x-.3,y-4,.6,8)}
  }
  // Two slowly drifting ribbons, with a transparent gap between crests.
  for(let k=0;k<2;k++){
   const height=Math.min(h,950)
   for(let j=0;j<30;j++){
    const f=j/29-.5
    c.beginPath()
    for(let x=-8;x<w+10;x+=8){
     const u=x/w
     const y=h*(.34+k*.43)+height*(.085*Math.sin(u*5.7+t*.18+k*3+f*1.6)+.047*Math.sin(u*3.2-t*.13+f*2)+f*.082)
     c.lineTo(x,y)
    }
    c.strokeStyle=k?'#ada0ef':'#8cbcff'
    c.lineWidth=.65;c.globalAlpha=.045+.099*(1-4*f*f);c.stroke()
    if(j%5===0){c.lineWidth=28;c.globalAlpha=.013;c.stroke()}
   }
  }
  const cycle=Math.floor((t+6)/13),p=((t+6)%13)/1.35
  if(p<1&&!motion.matches){
   const x=w*(.3+(cycle*.37)% .65)-p*130,y=h*(.08+(cycle*.27)% .56)+p*84
   const g=c.createLinearGradient(x,y,x+75,y-48)
   g.addColorStop(0,'#fff');g.addColorStop(1,'#a6cfff00')
   c.globalAlpha=.76*Math.sin(Math.PI*p);c.strokeStyle=g;c.lineWidth=1.2
   c.beginPath();c.moveTo(x,y);c.lineTo(x+75,y-48);c.stroke()
  }
 }
 addEventListener('resize',resize)
 motion.addEventListener('change',resize)
 resize()
})()
