document.addEventListener('click',function(e){
var b=e.target.closest('.stand');if(!b)return;e.preventDefault();
document.querySelectorAll('.stand').forEach(function(x){x.classList.toggle('on',x===b)});
var alt=(b.querySelector('img')||{}).alt||'';var y=b.dataset.year||alt.slice(0,4);var p=b.dataset.place||alt.slice(5);
var a=document.querySelector('.lgo-year'),c=document.querySelector('.lgo-place');if(a)a.textContent=y;if(c)c.textContent=p;
});
document.querySelectorAll('form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault()})});