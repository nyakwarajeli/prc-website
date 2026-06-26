// Mobile nav
  var navToggle=document.getElementById('navToggle'),navLinks=document.getElementById('navLinks');
  navToggle.addEventListener('click',function(){navLinks.classList.toggle('open');});
  navLinks.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){navLinks.classList.remove('open');});});

  // Solutions tabs
  document.querySelectorAll('.tabbtn').forEach(function(btn){
    btn.addEventListener('click',function(){
      document.querySelectorAll('.tabbtn').forEach(function(b){b.classList.remove('active');});
      document.querySelectorAll('.tabpanel').forEach(function(p){p.classList.remove('active');});
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });

  // FAQ accordion
  document.querySelectorAll('.qa button').forEach(function(b){
    b.addEventListener('click',function(){
      var item=b.parentElement,ans=item.querySelector('.ans'),open=item.classList.contains('open');
      document.querySelectorAll('.qa').forEach(function(q){q.classList.remove('open');q.querySelector('.ans').style.maxHeight=null;});
      if(!open){item.classList.add('open');ans.style.maxHeight=ans.scrollHeight+'px';}
    });
  });

  // Form (demo handler — no data leaves the page)
  document.getElementById('enquiry').addEventListener('submit',function(e){
    e.preventDefault();
    document.getElementById('formOk').style.display='block';
    this.reset();
    document.getElementById('formOk').scrollIntoView({behavior:'smooth',block:'center'});
  });

  // Scroll reveal
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
