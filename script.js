// Main script for DJTOX911: nav toggle, smooth scroll, header shadow, wishlist demo
document.addEventListener('DOMContentLoaded', function(){
  // nav toggle
  document.querySelectorAll('.nav-toggle').forEach(btn=> btn.addEventListener('click', ()=> document.querySelector('.site-nav').classList.toggle('open')));

  // Smooth scroll for same-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=> a.addEventListener('click', function(e){ e.preventDefault(); document.querySelector(this.getAttribute('href')).scrollIntoView({behavior:'smooth'}); }));

  // header shadow
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', ()=> header.style.boxShadow = (window.scrollY>20 ? '0 8px 40px rgba(0,0,0,0.7)' : 'none'));

  // wishlist demo (localStorage)
  document.addEventListener('click', function(e){
    if(e.target.matches('.btn.small')){
      const id = e.target.dataset.id;
      let w = JSON.parse(localStorage.getItem('dj_wishlist')||'[]');
      if(!w.includes(id)) w.push(id), localStorage.setItem('dj_wishlist', JSON.stringify(w)), alert('Added to wishlist');
      else alert('Already in wishlist');
    }
  });
});

// lightbox init (separate)
(function(){ function init(){ document.querySelectorAll('.gallery-grid a').forEach(a=> a.addEventListener('click', function(e){ e.preventDefault(); const overlay=document.createElement('div'); overlay.style.position='fixed'; overlay.style.top=0; overlay.style.left=0; overlay.style.width='100%'; overlay.style.height='100%'; overlay.style.background='rgba(0,0,0,0.9)'; overlay.style.display='flex'; overlay.style.alignItems='center'; overlay.style.justifyContent='center'; overlay.style.zIndex=9999; const img=document.createElement('img'); img.src=this.href; img.style.maxWidth='95%'; img.style.maxHeight='95%'; img.style.boxShadow='0 20px 60px rgba(0,0,0,0.8)'; img.style.borderRadius='8px'; overlay.appendChild(img); overlay.addEventListener('click', ()=> overlay.remove()); document.body.appendChild(overlay); })); } if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init(); })();
