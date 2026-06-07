window.addEventListener('load',()=>{setTimeout(()=>document.querySelector('.preloader')?.classList.add('hide'),450)});

const io=new IntersectionObserver((entries)=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')}),{threshold:.13});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const burger=document.querySelector('.burger');
const mobile=document.querySelector('.mobile-menu');
document.querySelector('.menu-close')?.addEventListener('click',()=>mobile?.classList.remove('open'));
burger?.addEventListener('click',()=>mobile?.classList.add('open'));
mobile?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobile.classList.remove('open')));

const topBtn=document.querySelector('.to-top');
window.addEventListener('scroll',()=>{topBtn?.classList.toggle('show',window.scrollY>700)});
topBtn?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

document.querySelectorAll('[data-tilt]').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const r=card.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5;
    const y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`perspective(1200px) rotateY(${x*5}deg) rotateX(${-y*5}deg) translateY(-4px)`;
  },{passive:true});
  card.addEventListener('mouseleave',()=>card.style.transform='');
});

if(window.gsap && window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray('[data-parallax]').forEach(el=>{
    gsap.to(el,{yPercent:-8,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}})
  });
  gsap.utils.toArray('.hero-title').forEach(title=>{
    gsap.to(title,{y:-26,ease:'none',scrollTrigger:{trigger:title.closest('.hero'),start:'top top',end:'bottom top',scrub:true}})
  });
  const rows=gsap.utils.toArray('.schedule-row');
  rows.forEach((row,i)=>gsap.fromTo(row,{opacity:.35,x:30},{opacity:1,x:0,scrollTrigger:{trigger:row,start:'top 85%',end:'top 45%',scrub:true}}));
  const news=document.querySelector('.news-scroll');
  if(news && window.innerWidth>900){
    const track=news.querySelector('.news-track');
    if(track){
      gsap.to(track,{x:()=>-(track.scrollWidth-news.clientWidth),ease:'none',scrollTrigger:{trigger:news,start:'top top',end:()=>'+='+(track.scrollWidth-news.clientWidth),pin:true,scrub:1,invalidateOnRefresh:true}})
    }
  }
}
