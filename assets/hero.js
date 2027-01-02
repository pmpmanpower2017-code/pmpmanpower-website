(function(){
var s=document.querySelector('.hx');if(!s)return;
var red=matchMedia('(prefers-reduced-motion: reduce)').matches;
// sliding headline
var it=s.querySelectorAll('.rw>b'),i=0;
if(it.length>1&&!red)setInterval(function(){var o=it[i];o.classList.remove('on');o.classList.add('out');setTimeout(function(){o.classList.remove('out')},700);i=(i+1)%it.length;it[i].classList.add('on')},2800);
var rs=s.querySelector('.routes');if(red&&rs&&rs.pauseAnimations)rs.pauseAnimations();
})();
