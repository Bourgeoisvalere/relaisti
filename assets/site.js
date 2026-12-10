/* Relais TI : scripts partagés FR/EN. Chaque page définit window.RELAIS (textes du diagnostic et du formulaire) avant de charger ce fichier. */
(function(){
  var R=window.RELAIS;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* diagnostic interactif */
  (function(){
    var items=R.items.map(function(it){var c=Object.assign({},it);c.fixed=!!c.fixedAtStart;return c;});
    var list=document.getElementById('checks'),ring=document.getElementById('ring'),num=document.getElementById('scoreNum'),
        title=document.getElementById('scoreTitle'),sub=document.getElementById('scoreSub'),note=document.getElementById('bilanNote'),reset=document.getElementById('reset');
    title.setAttribute('aria-live','polite');title.setAttribute('aria-atomic','true');
    var cur=0,raf=0,first=false,started=false,last=R.base;
    function count(to){
      cancelAnimationFrame(raf);last=to;
      if(reduce||!started){num.textContent=to;cur=to;return;}
      var from=cur,t0=null,delay=first?300:0,dur=first?1300:700;first=false;
      num.textContent=from;
      function step(t){
        if(t0===null)t0=t+delay;
        if(t<t0){raf=requestAnimationFrame(step);return;}
        var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);
        cur=Math.round(from+(to-from)*e);num.textContent=cur;
        if(k<1)raf=requestAnimationFrame(step);
      }
      raf=requestAnimationFrame(step);
    }
    function render(){
      var score=R.base,left=0;
      list.innerHTML='';
      items.forEach(function(it){
        if(it.fixed) score+=it.g; else left++;
        var li=document.createElement('li');if(it.just){li.className='pop';it.just=false;}
        var d=document.createElement('div');d.innerHTML=it.t+'<small>'+it.s+'</small>';
        if(!it.fixed){
          var b=document.createElement('button');b.type='button';b.className='fix';b.textContent=R.ui.fix;b.setAttribute('aria-label',R.ui.fixLabel(it.t));
          b.addEventListener('click',function(){it.fixed=true;it.just=true;render();var nb=list.querySelector('.fix');if(nb)nb.focus();else reset.focus();});
          d.appendChild(b);
        }
        var p=document.createElement('span');p.className='st '+(it.fixed?'ok':'ko');p.textContent=it.fixed?it.ok:it.ko;
        li.appendChild(d);li.appendChild(p);list.appendChild(li);
      });
      ring.style.setProperty('--p',score);ring.classList.toggle('good',left===0);
      count(score);title.textContent=R.ui.score(score);
      sub.textContent=left===0?R.ui.subDone:R.ui.subLeft(left);
      note.innerHTML=left===0?R.ui.noteDone:R.ui.noteIdle;
      reset.hidden=left!==0;
    }
    window.__bilanPlay=function(){if(reduce)return;started=true;first=true;cur=0;count(last);};
    reset.addEventListener('click',function(){items.forEach(function(it){it.fixed=!!it.fixedAtStart;});render();var f=list.querySelector('.fix');if(f)f.focus();});
    render();
  })();

  /* onglets des pôles */
  (function(){
    var tabs=[].slice.call(document.querySelectorAll('.tab'));
    function pick(t,focus){
      tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});
      if(focus)t.focus();
    }
    tabs.forEach(function(t,i){
      t.addEventListener('click',function(){pick(t);});
      t.addEventListener('keydown',function(e){
        var n=null;
        if(e.key==='ArrowDown'||e.key==='ArrowRight')n=tabs[(i+1)%tabs.length];
        if(e.key==='ArrowUp'||e.key==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];
        if(e.key==='Home')n=tabs[0];
        if(e.key==='End')n=tabs[tabs.length-1];
        if(n){e.preventDefault();pick(n,true);}
      });
    });
  })();

  /* voyant du rail : suit la section visible */
  (function(){
    var links=[].slice.call(document.querySelectorAll('#railList a'));
    var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a;});
    var secs=Object.keys(map).map(function(id){return document.getElementById(id);}).filter(Boolean);
    if(!('IntersectionObserver' in window))return;
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting)return;
        links.forEach(function(a){a.removeAttribute('aria-current');});
        map[e.target.id].setAttribute('aria-current','location');
      });
    },{rootMargin:'-40% 0px -55% 0px'});
    secs.forEach(function(s){io.observe(s);});
  })();

  /* formulaire */
  (function(){
    var form=document.getElementById('contact-form'),sent=document.getElementById('sent'),topics=document.getElementById('topics');
    document.querySelectorAll('[data-topic]').forEach(function(a){
      a.addEventListener('click',function(){var r=form.querySelector('input[name=sujet][value="'+a.getAttribute('data-topic')+'"]');if(r)r.checked=true;});
    });
    topics.addEventListener('change',function(){topics.classList.remove('bad');});
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var bad=null;
      form.querySelectorAll('input[required]').forEach(function(el){var ok=el.checkValidity();el.setAttribute('aria-invalid',ok?'false':'true');if(!ok&&!bad)bad=el;});
      if(!form.querySelector('input[name=sujet]:checked')){topics.classList.add('bad');if(!bad)bad=form.querySelector('#t1');}
      sent.hidden=false;
      if(bad){sent.setAttribute('role','alert');sent.className='sent err';form.querySelectorAll('input[aria-invalid=true]').forEach(function(i){i.setAttribute('aria-describedby','sent');});sent.textContent=R.ui.formErr;bad.focus();return;}
      sent.setAttribute('role','status');sent.className='sent';
      sent.textContent=R.ui.formOk(document.getElementById('f-nom').value.split(' ')[0]);
      form.reset();
    });
  })();

  /* le bilan démarre quand il entre à l'écran */
  (function(){
    var rc=document.querySelector('.recu');
    if(reduce||!rc||!window.__bilanPlay||!('IntersectionObserver' in window))return;
    var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){rc.classList.add('go');window.__bilanPlay();io.disconnect();}},{threshold:.4});
    io.observe(rc);
  })();
})();
