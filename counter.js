(function(){
var s=document.currentScript,slug=s&&s.getAttribute('data-slug');if(!slug)return;
try{if(localStorage.getItem('hav_skip')==='1')return;}catch(e){}
var B='https://abacus.jasoncameron.dev/hit/hav-edenvale-e17dc6bedd/';
function hit(k){try{fetch(B+k,{mode:'cors',keepalive:true}).catch(function(){});}catch(e){}}
try{
if(!sessionStorage.getItem('hav_v_'+slug)){sessionStorage.setItem('hav_v_'+slug,'1');hit(slug+'-visits');}
if(!localStorage.getItem('hav_u_'+slug)){localStorage.setItem('hav_u_'+slug,'1');hit(slug+'-devices');}
}catch(e){hit(slug+'-visits');}
})();
