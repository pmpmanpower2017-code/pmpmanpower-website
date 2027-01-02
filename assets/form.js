(function(){
document.querySelectorAll('form.lf').forEach(function(f){
var err=f.querySelector('.ferr'),via='line';
function cp(m){var ta=document.createElement('textarea');ta.value=m;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(ta);ta.select();var ok=false;try{ok=document.execCommand('copy')}catch(x){}ta.remove();if(!ok&&navigator.clipboard)navigator.clipboard.writeText(m).catch(function(){})}
f.addEventListener('input',function(e){var t=e.target;(t.type=='checkbox'?t.parentNode:t).classList.remove('bad')});f.addEventListener('change',function(e){var t=e.target;(t.type=='checkbox'?t.parentNode:t).classList.remove('bad')});
var mob=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
f.querySelectorAll('.fbtn button').forEach(function(b){b.addEventListener('click',function(){via=b.value})});
f.addEventListener('submit',function(e){e.preventDefault();
var bad=[].filter.call(f.querySelectorAll('[required],input[type=number]'),function(i){if(i.type=='checkbox')return !i.checked;if(i.type=='number'&&i.value!=='')return !i.checkValidity();return i.required&&!i.value.trim()});
f.querySelectorAll('.bad').forEach(function(i){i.classList.remove('bad')});
if(bad.length){bad.forEach(function(i){(i.type=='checkbox'?i.parentNode:i).classList.add('bad')});err.classList.remove('okm');err.textContent=f.dataset.req;err.hidden=false;bad[0].focus();return}
err.hidden=true;
var L=[f.dataset.t,''];
f.querySelectorAll('.fg label,.fg .fsec').forEach(function(l){if(l.classList.contains('fsec')){L.push('','['+l.textContent+']');return}var i=l.querySelector('input,select,textarea');if(i.type=='checkbox'&&!i.checked)return;if(i.value.trim())L.push(l.querySelector('span').textContent.replace(' *','')+': '+i.value.trim())});
var m=L.join('\n'),u=encodeURIComponent(m),d=f.dataset;
if(via=='line'){if(mob)location.href='https://line.me/R/oaMessage/'+encodeURIComponent('@'+d.line)+'/?'+u;else{cp(m);err.textContent=d.cpl;err.classList.add('okm');err.hidden=false;window.open('https://line.me/R/ti/p/'+encodeURIComponent('@'+d.line),'_blank','noopener')}}
else if(via=='wa')window.open('https://wa.me/'+d.wa+'?text='+u,'_blank','noopener');
else if(via=='em'){var mt='mailto:'+d.em+'?subject='+encodeURIComponent(d.t)+'&body='+u;if(mob)location.href=mt;else{cp(m);err.textContent=d.cpe+' '+d.em;err.classList.add('okm');err.hidden=false;window.open('https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(d.em)+'&su='+encodeURIComponent(d.t)+'&body='+u,'_blank','noopener')}}
else{cp(m);err.textContent=d.cp;err.classList.add('okm');err.hidden=false;window.open('https://t.me/'+d.tg,'_blank','noopener')}
})})})();
