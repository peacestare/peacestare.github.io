(function(){var cache={};
function load(el){var u=el.getAttribute('data-asset');if(!u||el.dataset.loaded)return;el.dataset.loaded=1;
 if(!cache[u])cache[u]=fetch(u).then(function(r){return r.text()}).then(function(t){return 'data:'+el.getAttribute('data-mime')+';base64,'+t.replace(/\s+/g,'')});
 cache[u].then(function(d){if(el.tagName==='IMG')el.src=d;else el.href=d}).catch(function(){});}
function init(){var els=document.querySelectorAll('img[data-asset],link[data-asset]');
 if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){load(e.target);io.unobserve(e.target)}})},{rootMargin:'600px'});
  els.forEach(function(el){if(el.tagName==='IMG'&&el.loading==='lazy')io.observe(el);else load(el)});}
 else els.forEach(load);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
