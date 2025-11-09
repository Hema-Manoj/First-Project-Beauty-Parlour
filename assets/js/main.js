// Shared JS for nav toggling, form validation, year update
(function(){
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  if(menuBtn && navLinks) menuBtn.addEventListener('click', ()=> navLinks.classList.toggle('show'));

  // update year in footer
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Highlight active nav link
  (function highlightActiveNav(){
    try{
      const links = document.querySelectorAll('.nav-links a');
      links.forEach(link => {
        const linkHref = link.getAttribute('href');
        if(!linkHref) return;
        const current = window.location.pathname.split('/').pop() || 'index.html';
        if(linkHref === current || (linkHref === 'index.html' && current === '')){
          link.classList.add('active');
        }
      });
    }catch(e){/* no-op */}
  })();

  // Contact form validation (only on contact page)
  const form = document.getElementById('contactForm');
  if(form){
    const formMsg = document.getElementById('formMsg');

    // Prefill name/email from localStorage if available
    try{
      const savedName = localStorage.getItem('bp_user_name');
      const savedEmail = localStorage.getItem('bp_user_email');
      if(savedName) form.name.value = savedName;
      if(savedEmail) form.email.value = savedEmail;
    }catch(e){/* storage might be disabled */}

    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      if(formMsg){ formMsg.textContent = ''; formMsg.style.color = ''; }
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if(name.length < 2){ if(formMsg){ formMsg.textContent = 'Please enter your name.'; } form.name.focus(); return; }
      if(!email || email.indexOf('@') === -1 || email.indexOf('.') === -1){ if(formMsg){ formMsg.textContent = 'Please enter a valid email.'; } form.email.focus(); return; }
      if(message.length < 10){ if(formMsg){ formMsg.textContent = 'Message seems too short.'; } form.message.focus(); return; }

      // Save name/email for next time
      try{ localStorage.setItem('bp_user_name', name); localStorage.setItem('bp_user_email', email); }catch(e){/*ignore*/}

      if(formMsg){ formMsg.style.color = 'green'; formMsg.textContent = 'Thanks! Your message was sent (simulated). We will contact you soon.'; }
      form.reset();
      setTimeout(()=>{ if(formMsg){ formMsg.textContent = ''; formMsg.style.color = ''; } },5000);
    });
  }

  // Service search/filter (services.html)
  (function serviceSearch(){
    const searchInput = document.getElementById('serviceSearch');
    if(!searchInput) return;
    searchInput.addEventListener('input', ()=>{
      const query = searchInput.value.trim().toLowerCase();
      document.querySelectorAll('.service').forEach(card => {
        const text = (card.innerText || '').toLowerCase();
        card.style.display = query === '' || text.includes(query) ? 'flex' : 'none';
      });
    });
  })();

  // Currency toggle for pricing page (pricing.html)
  (function pricingCurrency(){
    const btn = document.getElementById('currencyToggle');
    if(!btn) return;
    // Basic sample rate — in real app fetch live rate
    const rate = 0.012; // 1 INR ~= 0.012 USD (approx)
    let showingINR = true;
    // store original INR numeric values on elements
    document.querySelectorAll('.price').forEach(el => {
      const txt = el.textContent || '';
      const numMatch = txt.replace(/,/g,'').match(/(\d+[\d+]*)/);
      if(numMatch){ el.dataset.inr = numMatch[0]; }
    });

    btn.addEventListener('click', ()=>{
      showingINR = !showingINR;
      document.querySelectorAll('.price').forEach(el => {
        const raw = el.dataset.inr;
        if(!raw) return;
        if(showingINR){
          el.textContent = '₹' + Number(raw).toLocaleString('en-IN');
        } else {
          const usd = (Number(raw) * rate).toFixed(2);
          el.textContent = '$' + Number(usd).toLocaleString('en-US');
        }
      });
      btn.textContent = showingINR ? 'Switch to USD' : 'Switch to INR';
    });
  })();

  // IntersectionObserver reveal for simple scroll animations
  (function revealOnScroll(){
    const revealElems = document.querySelectorAll('.card, .service, .price-card');
    if(!revealElems.length) return;
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting) entry.target.classList.add('reveal');
      });
    },{threshold:0.12});
    revealElems.forEach(el=> io.observe(el));
  })();

  // Smooth scroll for in-page anchors (if any)
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const target = document.querySelector(a.getAttribute('href'));
      if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); if(navLinks && navLinks.classList.contains('show')) navLinks.classList.remove('show'); }
    });
  });

})();
