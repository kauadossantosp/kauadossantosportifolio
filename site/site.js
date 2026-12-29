{
const $=i=>document.getElementById(i),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* formas dos adesivos */
const pol=(n,f)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2,r=f(i);return (50+Math.cos(a)*r).toFixed(1)+' '+(50+Math.sin(a)*r).toFixed(1)}).join('L');
const F={
  burst:`<path d="M${pol(36,i=>i%2?34:50)}Z"/>`,
  estrela:'<path d="M50 0C54 34 66 46 100 50C66 54 54 66 50 100C46 66 34 54 0 50C34 46 46 34 50 0Z"/>',
  flor:`<path d="M${pol(120,i=>41+8*Math.cos(i/120*Math.PI*16))}Z"/>`,
  engrenagem:`<path stroke="currentColor" stroke-width="5" stroke-linejoin="round" d="M${pol(40,i=>i%4<2?47:35)}Z"/>`,
  trevo:'<circle cx="28" cy="28" r="26"/><circle cx="72" cy="28" r="26"/><circle cx="28" cy="72" r="26"/><circle cx="72" cy="72" r="26"/><path d="M28 28h44v44H28z"/>'
};
const forma=n=>`<svg class="forma" viewBox="0 0 100 100" aria-hidden="true">${F[n]}</svg>`;
$$('[data-f]').forEach(e=>e.innerHTML=forma(e.dataset.f));

/* faixas */
const palavras=['Ao vivo','Câmera','vMix','Direção técnica','Transmissão','Video maker','Sistemas','Sites'];
$$('.faixa div').forEach(d=>d.innerHTML=(palavras.map(p=>`${p}<i>${forma('estrela')}</i>`).join('')).repeat(4));

$$('.gente').forEach(g=>g.innerHTML='<i></i>'.repeat(g.dataset.g));

/* serviços */
const SV=[
  ['Direção técnica','Cuido da parte técnica do evento: estrutura, equipamentos e operação, da montagem ao encerramento.','burst','fone','50% 24%'],
  ['Transmissão ao vivo','Captação e transmissão profissional, com tudo montado e testado antes de abrir o sinal.','flor','natal-arte','60% 50%'],
  ['Operação de vMix','Controle de cenas, cortes ao vivo, overlays e artes na tela.','engrenagem','natal','20% 50%'],
  ['Câmera','Captação em eventos, com a câmera na mão ou no gimbal.','trevo','cam','50% 40%'],
  ['Video maker','Gravação de vídeos para o evento e para as redes, da captação à entrega.','estrela','sorriso','50% 24%'],
  ['Sistemas e sites','Desenvolvimento de sistemas web, landing pages e sites que funcionam bem no celular.','burst','oculos','50% 34%']
];
const abre=n=>$$('.sv').forEach((b,i)=>{b.classList.toggle('ab',i===n);b.setAttribute('aria-expanded',i===n)});
SV.forEach(([n,t,f,im,pos],i)=>{
  const b=document.createElement('button');b.type='button';b.className='sv';
  b.innerHTML=`<i>${forma(f)}</i><img src="midia/${im}.webp" alt="" loading="lazy" style="object-position:${pos}"><strong>${n}</strong><span>${t}</span>`;
  b.onclick=()=>abre(i);b.onpointerenter=e=>{if(e.pointerType==='mouse'&&innerWidth>820)abre(i)};
  $('sanfona').append(b);
  const l=document.createElement('label');l.innerHTML=`<input type="checkbox" id="s${i}" value="${n}"${i===1?' checked':''}><span>${n}</span>`;$('chips').append(l);
});
abre(0);

/* mensagem do WhatsApp */
const texto=()=>{
  const q=$$('#chips :checked').map(c=>c.value.replace(/^./,x=>x.toLowerCase()));
  const lista=q.length>1?q.slice(0,-1).join(', ')+' e '+q.at(-1):q[0];
  const t=$('tipo').value.trim(),d=$('data').value.split('-').reverse().join('/');
  return `Oi, Kauã! Vi seu portfólio e ${lista?'preciso de '+lista:'quero um orçamento'}${t?`. Evento: ${t}`:''}${d?`. Data: ${d}`:''}. Podemos conversar?`;
};
const mostra=()=>$('msg').textContent=texto();
$('pedido').addEventListener('input',mostra);mostra();
$('pedido').addEventListener('submit',e=>{e.preventDefault();window.open('https://wa.me/5562991598301?text='+encodeURIComponent(texto()),'_blank','noopener')});

if(calmo)$('fundo').pause();else $('fundo').play().catch(()=>{});

/* nome em letras soltas */
$$('#nome>span').forEach(s=>{
  s.setAttribute('aria-hidden','true');
  [...s.childNodes].forEach(n=>{
    if(n.nodeType===3)n.replaceWith(...[...n.textContent].map(c=>{const l=document.createElement('b');l.className='l';l.style.fontWeight='400';l.textContent=c;return l}));
    else n.classList.add('l');
  });
});

if(window.gsap&&window.ScrollTrigger&&!calmo){
  gsap.registerPlugin(ScrollTrigger,Draggable,InertiaPlugin);
  const letras=$$('.l');

  /* entrada */
  gsap.timeline({delay:1.15})
    .from(letras,{yPercent:130,rotation:()=>gsap.utils.random(-50,50),scale:.3,duration:1.1,ease:'elastic.out(1,.6)',stagger:.045})
    .from('.hero-pe>*',{y:50,opacity:0,duration:.7,ease:'back.out(2)',stagger:.1},'-=.8')
    .from('.adesivo',{scale:0,rotation:-200,duration:.9,ease:'back.out(2)',stagger:.12},'-=.7')
    .from('.topo>*',{y:-90,duration:.7,ease:'back.out(1.6)',stagger:.08},'<');
  letras.forEach(l=>l.addEventListener('pointerenter',()=>{
    if(gsap.isTweening(l))return;
    gsap.timeline().to(l,{y:'-.16em',rotation:gsap.utils.random(-16,16),scaleY:1.12,duration:.16,ease:'power2.out'}).to(l,{y:0,rotation:0,scaleY:1,duration:.8,ease:'elastic.out(1.2,.35)'});
  }));

  /* crachá: pêndulo */
  const cr=$('cracha');let ang=-38,vel=0,pego=false,ux=0,visto=true;
  cr.addEventListener('pointerdown',e=>{pego=true;cr.setPointerCapture(e.pointerId)});
  const solta=()=>pego=false;cr.addEventListener('pointerup',solta);cr.addEventListener('pointercancel',solta);
  cr.addEventListener('pointermove',e=>{
    if(!pego)return;
    const h=$('inicio').getBoundingClientRect(),cx=cr.offsetLeft+cr.offsetWidth/2;
    const a=gsap.utils.clamp(-70,70,-Math.atan2(e.clientX-h.left-cx,Math.max(60,e.clientY-h.top))*57.3);
    vel=(a-ang)*.5;ang=a;
  });
  $('inicio').addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!pego)vel-=gsap.utils.clamp(-.25,.25,(e.clientX-ux)*.006);ux=e.clientX});
  ScrollTrigger.create({trigger:'.hero',start:'top bottom',end:'bottom top',onToggle:s=>visto=s.isActive,onUpdate:s=>{vel+=gsap.utils.clamp(-.8,.8,s.getVelocity()/2500)}});
  gsap.ticker.add((t,dt)=>{
    if(!visto)return;
    const k=Math.min(dt/16.7,2);
    if(!pego){vel+=-ang*.006*k;vel*=.982**k;ang+=vel*k}
    cr.style.transform=`rotate(${ang.toFixed(2)}deg)`;
  });

  /* adesivos que arrastam */
  $$('.adesivo').forEach(a=>Draggable.create(a,{bounds:'.hero',inertia:true,edgeResistance:.7,onPress(){gsap.to(a,{scale:1.18,duration:.2})},onRelease(){gsap.to(a,{scale:1,duration:.7,ease:'elastic.out(1,.4)'})}}));

  gsap.to('.hero-txt',{yPercent:-28,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

  /* faixas: correm e aceleram com o scroll */
  const fx=$$('.faixa div').map((d,i)=>gsap.fromTo(d,{xPercent:i?-50:0},{xPercent:i?0:-50,duration:34,ease:'none',repeat:-1}));
  ScrollTrigger.create({trigger:'.fitas',start:'top bottom',end:'bottom top',onToggle:s=>fx.forEach(t=>t.paused(!s.isActive)),onUpdate:s=>{
    const v=1+Math.min(Math.abs(s.getVelocity())/350,7);
    fx.forEach(t=>gsap.fromTo(t,{timeScale:v},{timeScale:1,duration:1.2,overwrite:true}));
  }});

  /* blocos */
  ScrollTrigger.batch('.bloco',{start:'top 92%',once:true,onEnter:b=>gsap.from(b,{y:110,scale:.8,rotation:()=>gsap.utils.random(-7,7),opacity:0,duration:.95,ease:'back.out(1.7)',stagger:.09,clearProps:'transform,opacity'})});
  gsap.fromTo('.foto img',{rotation:-9,y:40},{rotation:4,y:-24,ease:'none',scrollTrigger:{trigger:'.foto',start:'top bottom',end:'bottom top',scrub:.6}});
  const n={v:0};gsap.to(n,{v:4,duration:1.3,ease:'power2.out',onUpdate:()=>$('conta').textContent=Math.round(n.v),scrollTrigger:{trigger:'.num',start:'top 85%'}});
  const ix=gsap.quickTo('.iris','x',{duration:.35}),iy=gsap.quickTo('.iris','y',{duration:.35});
  addEventListener('pointermove',e=>{
    const r=$('olho').getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
    const dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,d=Math.hypot(dx,dy)||1,m=Math.min(d/12,r.width*.065);
    ix(dx/d*m);iy(dy/d*m);
  });

  /* público */
  $$('.pub').forEach((p,i)=>{
    const st={trigger:p,start:'top 84%'},s=p.querySelector('[data-n]'),alvo=+s.dataset.n,o={v:0};
    gsap.from(p,{y:120,rotation:i%2?6:-5,scale:.85,opacity:0,duration:.9,ease:'back.out(1.6)',scrollTrigger:st});
    gsap.to(o,{v:alvo,duration:1.8,ease:'power2.out',onUpdate:()=>s.textContent=alvo%1?o.v.toFixed(1).replace('.',','):Math.round(o.v),scrollTrigger:st});
    gsap.from($$('.gente i',p),{scale:0,y:-60,duration:.7,ease:'back.out(2.4)',stagger:.022,delay:.35,scrollTrigger:st});
  });

  /* eventos na horizontal */
  const mm=gsap.matchMedia();
  mm.add('(min-width:821px)',()=>{
    const tr=$('trilho'),anda=gsap.to(tr,{x:()=>-(tr.scrollWidth-document.documentElement.clientWidth),ease:'none',scrollTrigger:{trigger:'.eventos',pin:true,start:'top top',end:()=>'+='+(tr.scrollWidth-innerWidth),scrub:.7,invalidateOnRefresh:true}});
    $$('.ev').forEach((c,i)=>{
      gsap.from(c,{rotation:i%2?9:-9,y:i%2?90:-90,scale:.82,ease:'none',scrollTrigger:{trigger:c,containerAnimation:anda,start:'left 102%',end:'left 58%',scrub:true}});
      const im=c.querySelector('.ev:not(.arte-natal) img');if(im)gsap.fromTo(im,{xPercent:0},{xPercent:-15,ease:'none',scrollTrigger:{trigger:c,containerAnimation:anda,start:'left right',end:'right left',scrub:true}});
    });
  });

  /* leque de fotos */
  const lq=$$('.leque figure');
  mm.add('(min-width:821px)',()=>{
    gsap.fromTo(lq,{x:i=>(2-i)*innerWidth*.17,rotation:i=>(i-2)*3,y:80},{x:0,rotation:i=>[-7,4,-2,5,-5][i],y:i=>[26,-6,12,-14,24][i],ease:'none',scrollTrigger:{trigger:'.leque',start:'top 95%',end:'top 32%',scrub:.6,invalidateOnRefresh:true}});
    const d=lq.map(f=>Draggable.create(f.querySelector('img').parentNode,{type:'left,top',bounds:'.bast',zIndexBoost:true})[0]);
    lq.forEach(f=>{f.onpointerenter=()=>gsap.to(f,{scale:1.08,duration:.35,ease:'back.out(3)'});f.onpointerleave=()=>gsap.to(f,{scale:1,duration:.4})});
    return()=>{d.forEach(x=>x.kill());lq.forEach(f=>f.onpointerenter=f.onpointerleave=null)};
  });
  mm.add('(max-width:820px)',()=>{gsap.from(lq,{y:120,rotation:i=>i%2?12:-12,opacity:0,duration:.9,ease:'back.out(1.6)',stagger:.1,scrollTrigger:{trigger:'.leque',start:'top 85%'}})});
  gsap.from('.web-eu img',{scale:0,rotation:-90,duration:1.1,ease:'back.out(1.8)',scrollTrigger:{trigger:'.web-cab',start:'top 82%'}});

  /* títulos por palavra */
  $$('.fala h2,.bast h2,.web h2,.servicos h2,.contato h2').forEach(h=>{
    [...h.childNodes].forEach(c=>{
      if(c.nodeType===3)c.replaceWith(...c.textContent.split(/(\s+)/).filter(Boolean).map(w=>{if(!w.trim())return document.createTextNode(' ');const s=document.createElement('span');s.className='pal';s.textContent=w;return s}));
      else c.classList.add('pal');
    });
    const p=$$('.pal',h);gsap.set(p,{display:'inline-block'});
    gsap.from(p,{y:70,rotation:()=>gsap.utils.random(-22,22),scale:.5,opacity:0,duration:.9,ease:'back.out(2.2)',stagger:.06,scrollTrigger:{trigger:h,start:'top 86%'}});
  });
  gsap.from('.jan',{y:160,rotation:i=>[-8,5,9][i],opacity:0,duration:1,ease:'back.out(1.5)',stagger:.12,scrollTrigger:{trigger:'.web-grade',start:'top 84%'}});
  $$('.jan').forEach(c=>{
    c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=c.getBoundingClientRect();gsap.to(c,{rotationY:((e.clientX-r.left)/r.width-.5)*14,rotationX:-((e.clientY-r.top)/r.height-.5)*10,duration:.4})});
    c.addEventListener('pointerleave',()=>gsap.to(c,{rotationX:0,rotationY:0,duration:.9,ease:'elastic.out(1,.5)'}));
  });
  gsap.from('.sv',{y:180,rotation:i=>i%2?8:-8,opacity:0,duration:.9,ease:'back.out(1.5)',stagger:.09,clearProps:'transform,opacity',scrollTrigger:{trigger:'.sanfona',start:'top 84%'}});
  gsap.from('#pedido',{y:140,rotation:7,duration:1.1,ease:'back.out(1.5)',scrollTrigger:{trigger:'#pedido',start:'top 92%'}});

  /* estrelas no clique */
  addEventListener('pointerdown',e=>{
    for(let i=0;i<7;i++){
      const s=document.createElement('i');s.className='faisca';s.innerHTML=forma('estrela');s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';if(i%2)s.style.color='#1b1b1b';
      document.body.append(s);const a=i/7*6.28+Math.random();
      gsap.fromTo(s,{scale:.2},{x:Math.cos(a)*gsap.utils.random(50,110),y:Math.sin(a)*gsap.utils.random(50,110),rotation:200,scale:gsap.utils.random(.6,1.4),duration:.45,ease:'power3.out',onComplete:()=>gsap.to(s,{scale:0,duration:.25,onComplete:()=>s.remove()})});
    }
  });
  document.fonts.ready.then(()=>ScrollTrigger.refresh());
  addEventListener('load',()=>ScrollTrigger.refresh());
}

/* links internos com rolagem suave */
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
  const d=document.querySelector(a.getAttribute('href'));if(!d)return;e.preventDefault();
  const alvo=d.closest('.pin-spacer')||d;
  scrollTo({top:alvo.getBoundingClientRect().top+scrollY,behavior:calmo?'auto':'smooth'});
}));
}
