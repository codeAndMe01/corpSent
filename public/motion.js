(() => {
  'use strict';
  const main=document.querySelector('main'), reduce=matchMedia('(prefers-reduced-motion: reduce)'), fine=matchMedia('(hover: hover) and (pointer: fine)'), desktop=matchMedia('(min-width: 900px)');
  let dispose=()=>{}, paused=false;
  try{paused=localStorage.getItem('sentcorp-motion')==='off'}catch{}
  const control=document.createElement('button');control.className='motion-toggle';control.type='button';document.querySelector('.footer-bottom').append(control);
  function syncControl(){document.body.classList.toggle('motion-paused',paused||reduce.matches);control.textContent=paused?'Enable animations':'Pause animations';control.setAttribute('aria-pressed',String(paused));}
  control.addEventListener('click',()=>{paused=!paused;try{localStorage.setItem('sentcorp-motion',paused?'off':'on')}catch{}syncControl();init()});syncControl();
  let cachedHandPromise=null;
  function loadHandFrames(){
    if(cachedHandPromise)return cachedHandPromise;
    const raw=(window.SENTCORP_HAND&&window.SENTCORP_HAND.assets)||[];
    const sources=raw.filter(a=>a&&typeof a.p==='string'&&a.p.startsWith('data:')).slice(0,62).map(a=>a.p);
    const load=src=>new Promise(resolve=>{const img=new Image();img.decoding='async';img.onload=()=>{if(img.decode)img.decode().catch(()=>{}).finally(()=>resolve(img));else resolve(img)};img.onerror=()=>resolve(null);img.src=src});
    cachedHandPromise=(async()=>{const out=[];for(let i=0;i<sources.length;i+=4){out.push(...await Promise.all(sources.slice(i,i+4).map(load)));await new Promise(r=>setTimeout(r,16))}return out.filter(Boolean)})();
    return cachedHandPromise;
  }
  function init(skipRoute){
    dispose();const cleanup=[], timers=[], frames=new Set();let dead=false;const enabled=!reduce.matches&&!paused;
    const on=(el,event,fn,opts)=>{el.addEventListener(event,fn,opts);cleanup.push(()=>el.removeEventListener(event,fn,opts))};
    const later=(fn,ms)=>{const id=setTimeout(fn,ms);timers.push(id)};
    const frame=fn=>{const id=requestAnimationFrame(t=>{frames.delete(id);if(!dead)fn(t)});frames.add(id);return id};
    if(skipRoute!==true){main.classList.remove('route-enter');if(enabled){void main.offsetWidth;main.classList.add('route-enter')}}
    // Odometer counters: digits roll into place the first time the figures scroll into view.
    const counters=[...main.querySelectorAll('.milestone-value')];
    counters.forEach(el=>{if(el.dataset.od)return;el.dataset.od='1';const text=el.textContent.trim();el.setAttribute('aria-label',text);el.textContent='';const wrap=document.createElement('span');wrap.setAttribute('aria-hidden','true');[...text].forEach((ch,i)=>{if(!/\d/.test(ch)){wrap.append(document.createTextNode(ch));return}const d=+ch,n=10+d,od=document.createElement('span'),col=document.createElement('span');od.className='od';col.className='od-col';for(let k=0;k<=n;k++){const s=document.createElement('span');s.textContent=k%10;col.append(s)}col.style.setProperty('--od-n',n);col.style.setProperty('--od-t',(1.5+i*.3)+'s');od.append(col);wrap.append(od)});el.append(wrap)});
    if(enabled){const co=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('od-on');co.unobserve(e.target)}}),{threshold:.6});counters.forEach(el=>{if(!el.classList.contains('od-on'))co.observe(el)});cleanup.push(()=>co.disconnect())}else counters.forEach(el=>{el.classList.add('od-on');el.querySelectorAll('.od-col').forEach(c=>c.style.transition='none')});
    const hero=main.querySelector('.hero');
    // Split individual words without breaking inline emphasis or explicit line breaks.
    const headings=[...main.querySelectorAll('h1,h2')];
    headings.forEach(h=>{if(h.dataset.split)return;h.dataset.split='true';h.classList.add('motion-heading');let i=0;const nodes=[];const walker=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);while(walker.nextNode())nodes.push(walker.currentNode);nodes.forEach(node=>{const frag=document.createDocumentFragment();node.textContent.split(/(\s+)/).forEach(word=>{if(!word.trim()){frag.append(document.createTextNode(word));return}const mask=document.createElement('span'),inner=document.createElement('span');mask.className='word-mask';inner.textContent=word;inner.style.setProperty('--word-delay',Math.min(i++*35,280)+'ms');mask.append(inner);frag.append(mask)});node.replaceWith(frag)})});
    const blocks=[...main.querySelectorAll('.intro,.about-lead,.pillar-card,.service-card,.advantages,.steps,.office-grid,.milestone-grid,.sector-grid,.process-grid,.articles-grid,.cta>p,.cta>.pill,.page-head>p,.projects>.project')];
    blocks.forEach((el,i)=>{el.classList.add('motion-reveal');el.style.setProperty('--reveal-delay',Math.min(i%3*70,140)+'ms')});
    if(enabled){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add(e.target.classList.contains('motion-heading')?'text-entered':'is-visible');observer.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -25px 0px'});[...headings,...blocks].forEach(el=>observer.observe(el));cleanup.push(()=>observer.disconnect());on(main,'focusin',e=>e.target.closest('.motion-reveal')?.classList.add('is-visible'))}else{headings.forEach(h=>h.classList.add('text-entered'));blocks.forEach(b=>b.classList.add('is-visible'))}
    if(hero){hero.classList.add('motion-ready');let stage=hero.querySelector('.hero-stage');if(!stage){stage=document.createElement('div');stage.className='hero-stage';const img=hero.querySelector('.hero-art');img.before(stage);stage.append(img)}const image=stage.querySelector('img');if(enabled&&hero.dataset.intro!=='done'){hero.dataset.intro='wait';hero.classList.add('hero-wait');later(()=>{hero.dataset.intro='done';hero.classList.remove('hero-wait');hero.classList.add('hero-entered')},2200)}else later(()=>hero.classList.add('hero-entered'),100);
      if(enabled&&window.SENTCORP_HAND){
        const holder=document.createElement('div');holder.className='hand-animation';holder.setAttribute('aria-hidden','true');
        const hCanvas=document.createElement('canvas');holder.append(hCanvas);stage.append(holder);
        const hCtx=hCanvas.getContext('2d');
        let seq=[],idx=0,dir=1,handVisible=true,lastDraw=0,handRaf=0,ptX=null,ptT=0,fidx=0,lastFi=-1;
        if(fine.matches)on(window,'pointermove',e=>{ptX=Math.min(1,Math.max(0,e.clientX/innerWidth));ptT=performance.now()},{passive:true});
        const stepMs=1000/24;
        let cw=1,chh=1,dprH=1,bmps=[],bmpGen=0;
        const measure=()=>{
          const r=holder.getBoundingClientRect();
          cw=Math.max(1,Math.round(r.width));chh=Math.max(1,Math.round(r.height));
          dprH=Math.min(devicePixelRatio||1,1.5);
          const W=Math.round(cw*dprH),H=Math.round(chh*dprH);
          if(hCanvas.width!==W||hCanvas.height!==H){hCanvas.width=W;hCanvas.height=H}
          hCtx.setTransform(dprH,0,0,dprH,0,0);
          buildBitmaps();
        };
        // Frames are scaled once to the canvas size so every redraw is a cheap 1:1 blit.
        const buildBitmaps=()=>{
          bmps=[];const gen=++bmpGen;if(!seq.length||!window.createImageBitmap)return;
          const s0=seq[0],sc=Math.min(cw/s0.naturalWidth,chh/s0.naturalHeight),dw=Math.round(s0.naturalWidth*sc),dh=Math.round(s0.naturalHeight*sc);
          let i=0;
          const step=async()=>{
            if(gen!==bmpGen||dead)return;
            for(let n=0;n<4&&i<seq.length;n++,i++){
              try{const bm=await createImageBitmap(seq[i],{resizeWidth:Math.round(dw*dprH),resizeHeight:Math.round(dh*dprH),resizeQuality:'high'});if(gen!==bmpGen){bm.close&&bm.close();return}bmps[i]={bm,dw,dh}}catch(e){return}
            }
            if(i<seq.length)setTimeout(step,0);
          };
          step();
        };
        const drawFrame=i=>{
          const bmp=seq[i];if(!bmp||!bmp.naturalWidth)return;
          hCtx.clearRect(0,0,cw,chh);
          const b=bmps[i];
          if(b)hCtx.drawImage(b.bm,(cw-b.dw)/2,(chh-b.dh)/2,b.dw,b.dh);
          else{const sc=Math.min(cw/bmp.naturalWidth,chh/bmp.naturalHeight),dw=bmp.naturalWidth*sc,dh=bmp.naturalHeight*sc;hCtx.drawImage(bmp,(cw-dw)/2,(chh-dh)/2,dw,dh)}
        };
        const loopHand=t=>{
          handRaf=0;
          if(dead||!enabled||!handVisible||document.hidden||!seq.length)return;
          if(ptX!==null&&t-ptT<2200){
            fidx+=(ptX*(seq.length-1)-fidx)*.16;
            const fi=Math.round(fidx);
            if(fi!==lastFi){drawFrame(fi);lastFi=fi}
            idx=fi;lastDraw=0;
            handRaf=frame(loopHand);return;
          }
          fidx=idx;
          if(!lastDraw||t-lastDraw>=stepMs){
            drawFrame(idx);
            lastDraw=t;
            idx+=dir;
            if(idx>=seq.length-1){idx=seq.length-1;dir=-1}
            else if(idx<=0){idx=0;dir=1}
          }
          handRaf=frame(loopHand);
        };
        const resumeHand=()=>{if(!handRaf&&!dead&&enabled&&handVisible&&!document.hidden&&seq.length)handRaf=frame(loopHand)};
        loadHandFrames().then(list=>{
          if(dead||!list.length)return;
          seq=list;
          measure();
          drawFrame(0);
          holder.classList.add('loaded');
          image.style.opacity='0';
          resumeHand();
        });
        const handObserver=new IntersectionObserver(entries=>{handVisible=entries[0].isIntersecting;resumeHand()});
        handObserver.observe(hero);
        let rsT=0;const handResize=new ResizeObserver(()=>{if(!seq.length)return;clearTimeout(rsT);rsT=setTimeout(()=>{measure();drawFrame(idx)},120)});
        handResize.observe(holder);
        on(document,'visibilitychange',resumeHand);
        cleanup.push(()=>{bmpGen++;handObserver.disconnect();handResize.disconnect();holder.remove();image.style.opacity=''});
      }
      const canvas=document.createElement('canvas');canvas.className='starfield';canvas.setAttribute('aria-hidden','true');hero.prepend(canvas);cleanup.push(()=>canvas.remove());const ctx=canvas.getContext('2d');let width=0,height=0,stars=[],x=0,y=0,tx=0,ty=0,active=true,raf=0,last=0;const start=performance.now();
      function resize(){const r=hero.getBoundingClientRect();width=r.width;height=r.height;const dpr=Math.min(devicePixelRatio,1.5);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);let seed=71;const random=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};stars=Array.from({length:Math.round(width*height/6500)},()=>({x:random()*width,y:random()*height,r:.3+random()**3*1.7,phase:random()*6.28,depth:.2+random()*.8}));paint(performance.now());}
      function paint(t){ctx.clearRect(0,0,width,height);const light=document.documentElement.dataset.theme==='light';stars.forEach(s=>{const sx=s.x+x*s.depth*12,sy=s.y+y*s.depth*9;const dist=Math.hypot(sx-(tx+1)*width/2,sy-(ty+1)*height/2),glow=enabled&&fine.matches?Math.max(0,1-dist/100):0;const twinkle=enabled?.55+Math.sin(t*.0007+s.phase)*.25:.55;ctx.fillStyle=light?`rgba(65,77,143,${.15+glow*.6})`:`rgba(190,205,255,${Math.min(1,twinkle+glow*.5)})`;ctx.beginPath();ctx.arc(sx,sy,s.r+glow*1.3,0,Math.PI*2);ctx.fill();if(glow>.55){ctx.strokeStyle=light?'#727cca':'#cdd9ff';ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(sx-6*glow,sy);ctx.lineTo(sx+6*glow,sy);ctx.moveTo(sx,sy-6*glow);ctx.lineTo(sx,sy+6*glow);ctx.stroke()}})}
      function tick(t){raf=0;if(!active||document.hidden||!enabled)return;if(t-last>40){x+=(tx-x)*.075;y+=(ty-y)*.075;const bob=Math.sin((t-start)*.00075)*5;stage.style.transform='none';paint(t);last=t}raf=frame(tick)}
      function run(){if(!raf&&active&&!document.hidden&&enabled)raf=frame(tick)}
      on(hero,'pointermove',e=>{if(!fine.matches||!enabled)return;const r=hero.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1;run()},{passive:true});on(hero,'pointerleave',()=>{tx=ty=0},{passive:true});const visibility=new IntersectionObserver(es=>{active=es[0].isIntersecting;run()});visibility.observe(hero);cleanup.push(()=>visibility.disconnect());on(document,'visibilitychange',run);const ro=new ResizeObserver(resize);ro.observe(hero);cleanup.push(()=>{ro.disconnect();stage.style.transform=''});const themeObserver=new MutationObserver(()=>paint(performance.now()));themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});cleanup.push(()=>themeObserver.disconnect());resize();run();
    }
    // One preview follows the pointer over service links, like the reference.
    if(enabled&&fine.matches){const peek=document.createElement('div');peek.className='service-peek';peek.setAttribute('aria-hidden','true');const image=document.createElement('img');image.alt='';image.src='/assets/Software-development.avif';peek.append(image);document.body.append(peek);const cursor=document.createElement('div');cursor.className='project-cursor';cursor.setAttribute('aria-hidden','true');cursor.innerHTML='View<br>concept';document.body.append(cursor);cleanup.push(()=>{peek.remove();cursor.remove()});let target=null,px=0,py=0,cx=0,cy=0,followId=0;
      const previews=['Software-development.avif','Web-development.avif','ui-ux-service-img.avif','CMS-development.avif','Landing-page-design.avif','web-design-img.avif','Branding.avif','Mobile-app-design.avif','Mobile-development.avif','Software-development.avif'];
      function follow(){followId=0;cx+=(px-cx)*.2;cy+=(py-cy)*.2;peek.style.transform=`translate3d(${Math.max(8,Math.min(innerWidth-248,cx-120))}px,${Math.max(8,Math.min(innerHeight-188,cy-105))}px,0)`;cursor.style.transform=`translate3d(${cx-48}px,${cy-48}px,0)`;if(target&&(Math.abs(px-cx)+Math.abs(py-cy)>.2))followId=frame(follow)}
      function move(e){px=e.clientX;py=e.clientY;if(!target){cx=px;cy=py}if(!followId)followId=frame(follow)}
      main.querySelectorAll('.service-card .row').forEach((el,i)=>{on(el,'pointerenter',e=>{move(e);target=el;const src='/assets/'+previews[i%previews.length];peek.classList.remove('active');image.onload=()=>{if(target===el)peek.classList.add('active')};image.onerror=()=>peek.classList.remove('active');image.src=src;if(image.complete&&image.naturalWidth)peek.classList.add('active');follow()});on(el,'pointermove',move,{passive:true});on(el,'pointerleave',()=>{target=null;peek.classList.remove('active')})});
      main.querySelectorAll('.project-art').forEach(el=>{on(el,'pointerenter',e=>{move(e);target=el;cursor.classList.add('active');follow()});on(el,'pointermove',e=>{move(e);const r=el.getBoundingClientRect();const nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--shine-x',(nx+.5)*100+'%');el.style.setProperty('--shine-y',(ny+.5)*100+'%');const mock=el.querySelector('.mock,.phone');if(mock)mock.style.transform=`perspective(900px) rotateX(${-ny*7}deg) rotateY(${nx*9}deg) rotate(${nx*3}deg) translate(${nx*10}px,${ny*10}px)`},{passive:true});on(el,'pointerleave',()=>{target=null;cursor.classList.remove('active');const mock=el.querySelector('.mock,.phone');if(mock)mock.style.transform=''})});
      on(window,'scroll',()=>{peek.classList.remove('active');cursor.classList.remove('active');target=null},{passive:true});on(window,'blur',()=>{peek.classList.remove('active');cursor.classList.remove('active')});
    }
    // Desktop case-study sequence: a sticky stage with scroll-scrubbed crossfades.
    const grid=hero?main.querySelector('.projects'):null;
    if(grid&&desktop.matches&&enabled){const shell=document.createElement('div'),stage=document.createElement('div'),dots=document.createElement('div');shell.className='showcase-shell';stage.className='showcase-stage';dots.className='showcase-dots';dots.setAttribute('aria-label','Choose concept project');const cards=[...grid.children];grid.before(shell);shell.append(stage);cards.forEach((card,i)=>{card.classList.remove('motion-reveal');const info=document.createElement('div');info.className='project-info';[...card.children].filter(n=>!n.classList.contains('project-art')).forEach(n=>info.append(n));card.append(info);stage.append(card);const dot=document.createElement('button');dot.type='button';dot.setAttribute('aria-label','Show '+works[i].name+' concept');dots.append(dot);on(dot,'click',()=>{const top=scrollY+shell.getBoundingClientRect().top;window.scrollTo({top:top+(shell.offsetHeight-stage.offsetHeight)*i/(cards.length-1),behavior:'smooth'})})});stage.append(dots);grid.hidden=true;
      let pending=false;
      function update(){pending=false;const r=shell.getBoundingClientRect();const distance=shell.offsetHeight-stage.offsetHeight;const progress=Math.max(0,Math.min(cards.length-1,(-r.top+40)/distance*(cards.length-1)));const index=Math.min(cards.length-1,Math.floor(progress+.5));stage.style.setProperty('--stage-scale',String(.94+Math.min(1,Math.max(0,(innerHeight-r.top)/innerHeight))*.06));cards.forEach((card,i)=>{const delta=i-progress;card.style.opacity=String(Math.max(0,Math.min(1,1.45-Math.abs(delta)*4)));card.style.transform=`translateY(${delta*55}px) scale(${1-Math.min(1,Math.abs(delta))*.035})`;card.classList.toggle('active',i===index);card.inert=i!==index;card.setAttribute('aria-hidden',String(i!==index));dots.children[i].classList.toggle('active',i===index);dots.children[i].setAttribute('aria-pressed',String(i===index))})}
      on(window,'scroll',()=>{if(!pending){pending=true;frame(update)}},{passive:true});update();cleanup.push(()=>{cards.forEach(card=>{const info=card.querySelector('.project-info');if(info){[...info.children].forEach(n=>card.append(n));info.remove()}card.style.opacity='';card.style.transform='';card.inert=false;card.removeAttribute('aria-hidden');card.classList.remove('active');grid.append(card)});grid.hidden=false;shell.remove()});
    }
    dispose=()=>{dead=true;cleanup.reverse().forEach(fn=>fn());timers.forEach(clearTimeout);frames.forEach(cancelAnimationFrame);main.querySelectorAll('.motion-reveal').forEach(el=>el.classList.add('is-visible'));main.querySelectorAll('.motion-heading').forEach(el=>el.classList.add('text-entered'))};
  }
  // Main content is replaced only by the router; descendants are not observed.
  const routeObserver=new MutationObserver(()=>init());routeObserver.observe(main,{childList:true});
  // The 4.6 MB hand animation loads after the page is idle, then joins the hero.
  window.addEventListener('sentcorp-hand-ready',()=>{cachedHandPromise=null;init(true)});
  reduce.addEventListener('change',()=>{syncControl();init()});fine.addEventListener('change',init);desktop.addEventListener('change',init);init();
  document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.tabIndex=-1;main.focus();main.scrollIntoView()});
})();


