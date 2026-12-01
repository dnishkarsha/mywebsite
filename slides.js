document.querySelectorAll('.slideshow').forEach(function(ss){
  var slides=[].slice.call(ss.querySelectorAll('.slide')),dots=[].slice.call(ss.querySelectorAll('.dot'));
  var i=0,timer=null,paused=false,ms=+ss.dataset.interval||9000;
  function vid(k){return slides[k].querySelector('video');}
  function show(k){
    var v=vid(i); if(v){v.pause();}
    slides[i].classList.remove('on');dots[i].classList.remove('on');
    i=(k+slides.length)%slides.length;
    slides[i].classList.add('on');dots[i].classList.add('on');
    schedule();
  }
  function schedule(){
    clearTimeout(timer);
    var v=vid(i);
    if(v){v.currentTime=0;var p=v.play();if(p&&p.catch)p.catch(function(){});
      v.onended=function(){if(!paused)show(i+1);};
      timer=setTimeout(function(){if(!paused)show(i+1);},Math.max(ms,30000));
    } else {timer=setTimeout(function(){if(!paused)show(i+1);},ms);}
  }
  ss.querySelector('.prev').onclick=function(){show(i-1);};
  ss.querySelector('.next').onclick=function(){show(i+1);};
  dots.forEach(function(d,k){d.onclick=function(){show(k);};d.onmouseenter=function(){show(k);};});
  ss.addEventListener('mouseenter',function(){paused=true;});
  ss.addEventListener('mouseleave',function(){paused=false;schedule();});
  var x0=null;ss.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;},{passive:true});
  ss.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)show(i+(dx<0?1:-1));x0=null;});
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){var v=vid(i);if(!v)return;if(e.isIntersecting){v.play().catch(function(){});}else{v.pause();}});}).observe(ss);}
  schedule();
});
document.querySelectorAll('.mail-obf').forEach(function(a){
  var e=a.dataset.u+'@'+a.dataset.d;
  function set(){a.href='mailto:'+e;}
  a.addEventListener('mouseenter',set);a.addEventListener('focus',set);a.addEventListener('touchstart',set,{passive:true});
  a.addEventListener('click',function(ev){set();});
});
/* Google Analytics, loaded only after the visitor accepts the cookie notice */
(function(){
  var id=window.GA_ID,KEY='nd-analytics-consent',loaded=false;
  if(!id)return;
  function get(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
  function put(v){try{localStorage.setItem(KEY,v);}catch(e){}}
  function load(){
    if(loaded)return;loaded=true;
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};
    gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
    gtag('js',new Date());gtag('config',id,{anonymize_ip:true});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.appendChild(s);
  }
  function clearGA(){
    document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();
      if(n.indexOf('_ga')===0){var h=location.hostname.replace(/^www\./,'');
        ['', '; domain=.'+h, '; domain='+location.hostname].forEach(function(d){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d;});}});
  }
  function banner(){
    if(document.querySelector('.cookie-note'))return;
    var b=document.createElement('div');b.className='cookie-note';b.setAttribute('role','region');b.setAttribute('aria-label','Cookie notice');
    b.innerHTML='<p>This site uses Google Analytics cookies to count visits anonymously. No ads, no names.</p><div class="cookie-btns"><button type="button" class="cookie-no">No thanks</button><button type="button" class="cookie-yes">Accept</button></div>';
    document.body.appendChild(b);
    b.querySelector('.cookie-yes').onclick=function(){put('granted');b.remove();load();};
    b.querySelector('.cookie-no').onclick=function(){var was=get()==='granted';put('denied');b.remove();if(was){clearGA();location.reload();}};
  }
  var c=get();
  if(c==='granted')load();else if(c!=='denied')banner();
  document.querySelectorAll('.cookie-link').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();banner();});});
})();
