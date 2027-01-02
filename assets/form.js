(function(){
document.querySelectorAll('form.lf').forEach(function(f){
var err=f.querySelector('.ferr'),via='line';
f.querySelectorAll('.fbtn button').forEach(function(b){b.addEventListener('click',function(){via=b.value})});
f.addEventListener('submit',function(e){e.preventDefault();
var bad=[].filter.call(f.querySelectorAll('[required]'),function(i){return i.type=='checkbox'?!i.checked:!i.value.trim()});
f.querySelectorAll('.bad').forEach(function(i){i.classList.remove('bad')});
if(bad.length){bad.forEach(function(i){(i.type=='checkbox'?i.parentNode:i).classList.add('bad')});err.textContent=f.dataset.req;err.hidden=false;bad[0].focus();return}
err.hidden=true;
var L=[f.dataset.t,''];
f.querySelectorAll('.fg label').forEach(function(l){var i=l.querySelector('input,select,textarea');if(i.value.trim())L.push(l.querySelector('span').textContent.replace(' *','')+': '+i.value.trim())});
var m=L.join('\n'),u=encodeURIComponent(m),d=f.dataset;
if(via=='line')location.href='https://line.me/R/oaMessage/'+encodeURIComponent('@'+d.line)+'/?'+u;
else if(via=='wa')window.open('https://wa.me/'+d.wa+'?text='+u,'_blank','noopener');
else if(via=='em')location.href='mailto:'+d.em+'?subject='+encodeURIComponent(d.t)+'&body='+u;
else{var go=function(){window.open('https://t.me/'+d.tg,'_blank','noopener')};
 if(navigator.clipboard)navigator.clipboard.writeText(m).then(function(){err.textContent=d.cp;err.hidden=false;err.classList.add('okm');go()},go);else go()}
})})})();
