// On a phone, the player's controls would cover the labels on the cover picture, so they appear once it plays.
(function(){var v=document.querySelector('.vid video'),b=document.querySelector('.pv');if(!v||!b||!matchMedia('(max-width:700px)').matches)return;v.controls=false;b.style.display='block';b.addEventListener('click',function(){v.controls=true;b.style.display='none';v.play();v.focus()})})();
// The two clickable flows. A step shows its screenshot; once the prototype is open, a step takes it to that screen.
(function(){
  var small=matchMedia('(max-width:959px)');
  document.querySelectorAll('.fl').forEach(function(fl){
    var st=fl.querySelector('.stg'),view=st.querySelector('.vw'),img=st.querySelector('img'),steps=[].slice.call(fl.querySelectorAll('.stp button')),
        open=st.querySelector('.go'),full=st.querySelector('.fs'),shut=st.querySelector('.sx'),frame=null,ready=false,cur=0;
    function fit(){if(!frame)return;var w=view.clientWidth,h=view.clientHeight;if(!w)return;var big=st.classList.contains('full'),vw=big?Math.max(w,1280):1440,s=w/vw;
      frame.style.width=vw+'px';frame.style.height=Math.ceil(h/s)+'px';frame.style.transform='scale('+s+')'}
    function tell(){var g=steps[cur].dataset.go;if(frame&&ready&&g)frame.contentWindow.postMessage({go:g},'*')}
    function pick(i){cur=i;var b=steps[i];steps.forEach(function(x,k){k===i?x.setAttribute('aria-current','step'):x.removeAttribute('aria-current')});
      img.src=b.dataset.img;img.alt=b.dataset.alt;img.style.objectPosition=b.dataset.x||'';
      st.classList.toggle('still',!b.dataset.go);tell()}
    steps.forEach(function(b,i){b.addEventListener('click',function(){pick(i)})});
    function start(){if(small.matches)return;if(!steps[cur].dataset.go)pick(0);if(frame)return;
      frame=document.createElement('iframe');frame.title=fl.dataset.name+', clickable prototype';frame.setAttribute('sandbox','allow-scripts allow-forms allow-downloads');
      frame.src=fl.dataset.src;view.appendChild(frame);st.classList.add('wait');fit()}
    open.addEventListener('click',start);
    addEventListener('message',function(e){if(!frame||e.source!==frame.contentWindow||!e.data)return;if(e.data.esc&&st.classList.contains('full'))return max(false);if(!e.data.ready)return;ready=true;tell();setTimeout(function(){st.classList.remove('wait');st.classList.add('live')},350)});
    function others(on){for(var n=st;n!==document.body;n=n.parentNode)[].forEach.call(n.parentNode.children,function(x){if(x!==n&&x.tagName!=='SCRIPT')x.inert=on})}
    function max(on){st.classList.toggle('full',on);document.documentElement.style.overflow=on?'hidden':'';others(on);fit();(on?shut:full).focus({preventScroll:true})}
    full.addEventListener('click',function(){start();max(true)});shut.addEventListener('click',function(){max(false)});
    addEventListener('keydown',function(e){if(e.key==='Escape'&&st.classList.contains('full'))max(false)});
    new ResizeObserver(fit).observe(view);
    small.addEventListener('change',function(){if(small.matches&&st.classList.contains('full'))max(false)});
    // screenshots for the other steps, once this example is close
    new IntersectionObserver(function(en,o){if(en[0].isIntersecting){o.disconnect();steps.forEach(function(b){new Image().src=b.dataset.img})}},{rootMargin:'400px'}).observe(fl);
  });
})();
