const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
menuToggle?.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
navLinks?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{navLinks.classList.remove("open");menuToggle?.setAttribute("aria-expanded","false");}));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
const progress=document.getElementById("progress");
window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+"%";},{passive:true});
document.getElementById("year").textContent=new Date().getFullYear();
const role=document.getElementById("typedRole");
const phrases=["data into insights","questions into discoveries","ideas into solutions"];
let phraseIndex=0;
if(role&&!matchMedia("(prefers-reduced-motion: reduce)").matches){setInterval(()=>{phraseIndex=(phraseIndex+1)%phrases.length;role.animate([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(7px)"}],{duration:180}).onfinish=()=>{role.textContent=phrases[phraseIndex];role.animate([{opacity:0,transform:"translateY(-7px)"},{opacity:1,transform:"translateY(0)"}],{duration:220});};},2800);}
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));button.classList.add("active");const filter=button.dataset.filter;document.querySelectorAll(".project-card").forEach(card=>{const categories=card.dataset.category||"";card.hidden=filter!=="all"&&!categories.split(" ").includes(filter);});}));
const projectInfo={
 azure:{eyebrow:"POWER BI · CLOUD RELIABILITY",title:"Microsoft Azure Incident Analysis Dashboard",description:"A Power BI analysis of a user-provided Azure Storage incident dataset. The dashboard explores incident impact, technical investigation findings, recovery milestones and recovery performance, including elapsed time and recovery-related measures.",tags:["Power BI","Data Visualization","Incident Analytics","Operational Insights"]},
 market:{eyebrow:"TEAM PROJECT · ENTREPRENEURSHIP",title:"Market Pricing Evaluation & Analysis Tool",description:"A collaborative concept developed for the Startup Today competition at KDU. The team explored a market pricing evaluation tool for vehicles, electrical equipment and land, with potential to expand into additional markets.",tags:["Market Research","Business Analysis","Teamwork","Presentation"]},
 clothing:{eyebrow:"BUSINESS INTELLIGENCE · PRACTICAL WORK",title:"Clothing Manufacturing Data Analysis",description:"A practical analysis of clothing production and sales information, including production loading, good output, damaged and missing percentages, performance scores and plant rankings.",tags:["Python","SQL","Power BI","Business Intelligence"]}
};
const dialog=document.getElementById("projectDialog");
document.querySelectorAll(".details-button").forEach(button=>button.addEventListener("click",()=>{const data=projectInfo[button.dataset.project];if(!data)return;document.getElementById("dialogEyebrow").textContent=data.eyebrow;document.getElementById("dialogTitle").textContent=data.title;document.getElementById("dialogDescription").textContent=data.description;document.getElementById("dialogTags").innerHTML=data.tags.map(tag=>`<span>${tag}</span>`).join("");dialog.showModal();}));
document.getElementById("dialogClose")?.addEventListener("click",()=>dialog.close());
dialog?.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});



// Animated AI / robotics backdrop: matrix streams, connected data nodes and small floating bots.
const canvas=document.getElementById("techCanvas");
if(canvas){
  const ctx=canvas.getContext("2d");
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w=0,h=0,points=[],streams=[],raf=0,last=0;
  const glyphs="01アイ<>/{}[]+-";
  const resize=()=>{
    const dpr=Math.min(window.devicePixelRatio||1,2);
    w=window.innerWidth;h=window.innerHeight;
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    canvas.style.width=w+"px";canvas.style.height=h+"px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.min(68,Math.max(30,Math.round(w/24)));
    points=Array.from({length:count},(_,i)=>({
      x:Math.random()*w,y:Math.random()*h,
      vx:(Math.random()-.5)*.27,vy:(Math.random()-.5)*.27,
      r:Math.random()*1.5+.65,phase:Math.random()*6.28,signal:i%6===0
    }));
    streams=Array.from({length:Math.max(12,Math.round(w/105))},()=>({
      x:Math.random()*w,y:Math.random()*h,speed:.25+Math.random()*.55,
      length:5+Math.floor(Math.random()*8),alpha:.08+Math.random()*.12,
      chars:Array.from({length:14},()=>glyphs[Math.floor(Math.random()*glyphs.length)])
    }));
  };
  const drawBot=(x,y,s,t,flip=1)=>{
    ctx.save();ctx.translate(x,y);ctx.scale(s*flip,s);
    const bob=Math.sin(t*1.7+x*.01)*3;
    ctx.translate(0,bob);
    // soft thruster
    ctx.fillStyle="rgba(94,229,232,.13)";
    ctx.beginPath();ctx.ellipse(0,35,19,7,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="rgba(94,229,232,.55)";
    ctx.beginPath();ctx.moveTo(-5,25);ctx.lineTo(0,39+Math.sin(t*8)*4);ctx.lineTo(5,25);ctx.fill();
    // antenna
    ctx.strokeStyle="rgba(94,229,232,.85)";ctx.lineWidth=1.8;
    ctx.beginPath();ctx.moveTo(0,-22);ctx.lineTo(0,-31);ctx.stroke();
    ctx.fillStyle="#b28aff";ctx.beginPath();ctx.arc(0,-34,3,0,Math.PI*2);ctx.fill();
    // head shell
    const grad=ctx.createLinearGradient(-22,-24,22,20);
    grad.addColorStop(0,"#1b526d");grad.addColorStop(.55,"#17314f");grad.addColorStop(1,"#42356c");
    ctx.fillStyle=grad;ctx.strokeStyle="rgba(94,229,232,.9)";ctx.lineWidth=1.5;
    ctx.beginPath();ctx.roundRect(-22,-22,44,39,11);ctx.fill();ctx.stroke();
    // side ears
    ctx.fillStyle="#203b5b";ctx.strokeStyle="rgba(124,156,255,.8)";
    ctx.beginPath();ctx.roundRect(-29,-12,7,17,3);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.roundRect(22,-12,7,17,3);ctx.fill();ctx.stroke();
    // eyes and smile
    ctx.fillStyle="#72f5ed";
    ctx.shadowColor="#5ee5e8";ctx.shadowBlur=8;
    ctx.beginPath();ctx.arc(-9,-5,3.1,0,Math.PI*2);ctx.arc(9,-5,3.1,0,Math.PI*2);ctx.fill();
    ctx.shadowBlur=0;ctx.strokeStyle="rgba(210,229,255,.85)";
    ctx.beginPath();ctx.arc(0,3,7,.15,Math.PI-.15);ctx.stroke();
    // compact body
    ctx.fillStyle="#162a47";ctx.strokeStyle="rgba(124,156,255,.75)";
    ctx.beginPath();ctx.roundRect(-15,18,30,17,6);ctx.fill();ctx.stroke();
    ctx.fillStyle="#b28aff";ctx.fillRect(-4,24,8,3);
    ctx.restore();
  };
  const draw=(time=0)=>{
    if(!reduced&&time-last<32){raf=requestAnimationFrame(draw);return;}
    last=time;const t=time*.001;
    ctx.clearRect(0,0,w,h);
    // faint vertical digital rain
    for(const st of streams){
      if(!reduced)st.y+=st.speed;
      if(st.y>h+180){st.y=-150;st.x=Math.random()*w;}
      ctx.font="11px monospace";ctx.fillStyle=`rgba(71,185,220,${st.alpha})`;
      for(let k=0;k<st.length;k++){
        const ch=st.chars[(k+Math.floor(t*2))%st.chars.length];
        ctx.fillText(ch,st.x,st.y-k*17);
      }
    }
    // connected intelligence network
    for(let i=0;i<points.length;i++){
      const p=points[i];
      if(!reduced){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;}
      const glow=.55+.45*Math.sin(t*1.7+p.phase);
      ctx.beginPath();ctx.arc(p.x,p.y,p.r+(p.signal?glow:0),0,Math.PI*2);
      ctx.fillStyle=p.signal?`rgba(94,229,232,${.55+.35*glow})`:"rgba(143,166,236,.55)";ctx.fill();
      for(let j=i+1;j<points.length;j++){
        const q=points[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);
        if(d<145){
          ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
          ctx.strokeStyle=`rgba(86,153,218,${(1-d/145)*.2})`;ctx.lineWidth=.7;ctx.stroke();
          if(p.signal&&q.signal&&d<115){
            const a=(Math.sin(t*2.2+p.phase)+1)/2;
            ctx.beginPath();ctx.arc(p.x+dx*a,p.y+dy*a,2,0,Math.PI*2);
            ctx.fillStyle="#5ee5e8";ctx.fill();
          }
        }
      }
    }
    // two small friendly AI helper robots drifting around the outer edges
    if(w>650){
      drawBot(w*.085+Math.sin(t*.42)*22,h*.38+Math.sin(t*.9)*18,.72,t,1);
      drawBot(w*.91+Math.sin(t*.34+2)*20,h*.69+Math.cos(t*.8)*20,.62,t,-1);
    }
    if(!reduced)raf=requestAnimationFrame(draw);
  };
  resize();draw();
  window.addEventListener("resize",()=>{cancelAnimationFrame(raf);resize();draw();},{passive:true});
}
