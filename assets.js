(function(){var cache={};
function load(el){var u=el.getAttribute('data-asset');if(!u)return;
 if(!cache[u])cache[u]=fetch(u).then(function(r){return r.text()}).then(function(t){return 'data:'+el.getAttribute('data-mime')+';base64,'+t.replace(/\s+/g,'')});
 cache[u].then(function(d){if(el.tagName==='IMG')el.src=d;else el.href=d}).catch(function(){});}
function init(){document.querySelectorAll('img[data-asset],link[data-asset]').forEach(load);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
