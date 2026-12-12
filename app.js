(function(){
  var root=document.documentElement;
  var btns=document.querySelectorAll('.langs button');
  function set(l){
    root.setAttribute('data-lang',l);
    root.setAttribute('lang',l);
    btns.forEach(function(b){b.setAttribute('aria-pressed', b.dataset.set===l ? 'true':'false');});
    try{localStorage.setItem('sd-lang',l);}catch(e){}
  }
  var saved=null;
  try{saved=localStorage.getItem('sd-lang');}catch(e){}
  if(!saved){saved=(navigator.language||'en').toLowerCase().indexOf('bg')===0?'bg':'en';}
  set(saved==='bg'?'bg':'en');
  btns.forEach(function(b){b.addEventListener('click',function(){set(b.dataset.set);});});
})();
