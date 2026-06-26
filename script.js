const nav = document.getElementById('nav');
  const onScroll = () => {
    nav.classList.toggle('stuck', window.scrollY > 40);
    const tl = document.querySelector('.tl-wrap');
    const fill = document.getElementById('tlfill');
    if(tl && fill){
      const r = tl.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = r.height + vh*0.4;
      const passed = Math.min(Math.max(vh*0.6 - r.top, 0), total);
      fill.style.height = (passed/total*100) + '%';
    }
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  }, {threshold:.12, rootMargin:'0px 0px -6% 0px'});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  const tio = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('in'); });
  }, {threshold:.5});
  document.querySelectorAll('.tl-item').forEach(el=>tio.observe(el));
