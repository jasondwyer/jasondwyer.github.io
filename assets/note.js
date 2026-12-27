(function(){
  var bar=document.querySelector('.progress');
  var links=[].slice.call(document.querySelectorAll('nav.toc a'));
  var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a;});
  var heads=[].slice.call(document.querySelectorAll('.content h2[id],.content h3[id]'));
  var ticking=false,cur=null;
  function update(){
    ticking=false;
    var d=document.documentElement,max=d.scrollHeight-d.clientHeight;
    if(bar)bar.style.width=(max>0?Math.min(100,d.scrollTop/max*100):0)+'%';
    var id=null;
    for(var i=0;i<heads.length;i++){if(heads[i].getBoundingClientRect().top<=140)id=heads[i].id;else break;}
    if(id!==cur){
      cur=id;
      links.forEach(function(a){a.classList.remove('on');});
      if(id&&map[id]){
        map[id].classList.add('on');
        var t=map[id].closest('.toc');
        if(t){var r=map[id].getBoundingClientRect(),tr=t.getBoundingClientRect();
          if(r.top<tr.top||r.bottom>tr.bottom)t.scrollTop+=r.top-tr.top-tr.height/3;}
      }
    }
  }
  addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(update);}},{passive:true});
  addEventListener('resize',update);update();
  var lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-label','Enlarged figure');
  lb.innerHTML='<img alt="">';document.body.appendChild(lb);
  var lbi=lb.querySelector('img');
  [].forEach.call(document.querySelectorAll('.research-figure img'),function(im){
    im.addEventListener('click',function(){lbi.src=im.currentSrc||im.src;lbi.alt=im.alt;lb.classList.add('open');});
  });
  lb.addEventListener('click',function(){lb.classList.remove('open');});
  addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('open');});
  [].forEach.call(document.querySelectorAll('.toc-m a'),function(a){
    a.addEventListener('click',function(){var d=a.closest('details');if(d)d.removeAttribute('open');});
  });
  var cal=document.querySelector('.callout'),cb=cal&&cal.querySelector('.callout-body');
  if(cal&&cb){
    var btn=document.createElement('button');btn.type='button';btn.className='callout-toggle';
    btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls','correction-body');
    var lab=document.createElement('span');lab.textContent='Read the full correction';btn.appendChild(lab);cal.appendChild(btn);
    var timer=null;
    btn.addEventListener('click',function(){
      clearTimeout(timer);
      var opening=!cal.classList.contains('open');
      if(opening){
        cb.style.maxHeight=cb.scrollHeight+'px';cal.classList.add('open');
        timer=setTimeout(function(){cb.style.maxHeight='none';},420);
        lab.textContent='Show less';
      }else{
        cb.style.maxHeight=cb.scrollHeight+'px';void cb.offsetHeight;
        cal.classList.remove('open');cb.style.maxHeight='';
        lab.textContent='Read the full correction';
        var top=cal.getBoundingClientRect().top;if(top<0)window.scrollBy(0,top-24);
      }
      btn.setAttribute('aria-expanded',opening?'true':'false');
    });
  }
})();
