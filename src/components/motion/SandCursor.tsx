import { useEffect, useRef } from 'react';

/** Accessible, non-blocking sand trail inspired by desert interaction. */
export function SandCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    let width = 0, height = 0, frame = 0, last = 0, running = true;
    let lastX = -100, lastY = -100, pointerX = -100, pointerY = -100;
    let down = false;
    type Particle = { x:number;y:number;vx:number;vy:number;life:number;max:number;size:number;shade:number };
    const particles: Particle[] = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth; height = window.innerHeight;
      canvas.width = Math.round(width*dpr);canvas.height=Math.round(height*dpr);
      canvas.style.width=width+'px';canvas.style.height=height+'px';
      context.setTransform(dpr,0,0,dpr,0,0);
    };
    const add = (x:number,y:number,dx:number,dy:number,n:number) => {
      for(let i=0;i<n && particles.length<240;i++){
        const angle=Math.random()*Math.PI*2;
        const scatter=Math.random()*1.45+0.15;
        const max=480+Math.random()*640;
        particles.push({
          x:x+(Math.random()-.5)*11,y:y+(Math.random()-.5)*11,
          vx:-dx*.018+Math.cos(angle)*scatter,vy:-dy*.018+Math.sin(angle)*scatter-.18,
          life:max,max,size:.65+Math.random()*1.7,shade:Math.random()
        });
      }
    };
    const onMove=(e:PointerEvent)=>{
      if(e.pointerType==='touch')return;
      pointerX=e.clientX;pointerY=e.clientY;
      const dx=pointerX-lastX,dy=pointerY-lastY;
      const distance=Math.hypot(dx,dy);
      if(lastX>=0 && distance<350){
        const steps=Math.min(8,Math.ceil(distance/9));
        for(let j=1;j<=steps;j++)add(lastX+dx*j/steps,lastY+dy*j/steps,dx,dy,down?5:3);
      }else add(pointerX,pointerY,0,0,8);
      lastX=pointerX;lastY=pointerY;
    };
    const draw=(time:number)=>{
      if(!running)return;
      const delta=Math.min(last?time-last:16,40);last=time;
      context.clearRect(0,0,width,height);
      for(let i=particles.length-1;i>=0;i--){
        const p=particles[i];p.life-=delta;
        if(p.life<=0){particles.splice(i,1);continue;}
        const t=delta/16.67;p.x+=p.vx*t;p.y+=p.vy*t;
        p.vx*=Math.pow(.985,t);p.vy*=Math.pow(.985,t);p.vy+=.008*t;
        const alpha=Math.min(1,(p.max-p.life)/85)*Math.min(1,p.life/390)*.84;
        context.beginPath();
        context.fillStyle=p.shade>.55?'rgba(184,137,65,'+alpha+')':'rgba(119,79,36,'+(alpha*.75)+')';
        context.arc(p.x,p.y,p.size,0,Math.PI*2);context.fill();
      }
      frame=requestAnimationFrame(draw);
    };
    const onHide=()=>{running=!document.hidden;cancelAnimationFrame(frame);last=0;if(running)frame=requestAnimationFrame(draw);};
    const onDown=()=>{down=true;};const onUp=()=>{down=false;};
    resize();frame=requestAnimationFrame(draw);
    window.addEventListener('resize',resize,{passive:true});
    window.addEventListener('pointermove',onMove,{passive:true});
    window.addEventListener('pointerdown',onDown,{passive:true});
    window.addEventListener('pointerup',onUp,{passive:true});
    document.addEventListener('visibilitychange',onHide);
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',resize);window.removeEventListener('pointermove',onMove);window.removeEventListener('pointerdown',onDown);window.removeEventListener('pointerup',onUp);document.removeEventListener('visibilitychange',onHide);};
  },[]);
  return <canvas ref={canvasRef} aria-hidden="true" className="lbk-sand-cursor"/>;
}
