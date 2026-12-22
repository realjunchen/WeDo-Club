/* 手機版：最後一行只剩一個字時 把那一段字稍微縮小 讓它併回上一行 */
(function(){
  var SEL='h1,h2,h3,p,li,summary,figcaption,small,span,b,strong';
  function eligible(el){
    if(el.closest('.top,footer,.bar,.tag3,svg,video,.go,.badge,.rot'))return false;
    var t='';for(var i=0;i<el.childNodes.length;i++){var n=el.childNodes[i];if(n.nodeType===3)t+=n.textContent;}
    return t.replace(/\s/g,'').length>=4;
  }
  function count(el){
    var items=[],w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),n,r=document.createRange();
    while(n=w.nextNode()){var s=n.textContent;for(var i=0;i<s.length;i++){if(/[\s。，、．.!?！？：:；;「」…—\-]/.test(s[i]))continue;r.setStart(n,i);r.setEnd(n,i+1);var b=r.getBoundingClientRect();if(b.width)items.push(b.top)}}
    if(!items.length)return null;
    var tol=parseFloat(getComputedStyle(el).fontSize)*0.6,last=Math.max.apply(null,items),first=Math.min.apply(null,items);
    if(last-first<tol)return null;
    return items.filter(function(t){return last-t<tol}).length;
  }
  function fix(){
    var els=[].slice.call(document.querySelectorAll(SEL)).filter(eligible);
    els.forEach(function(el){el.style.fontSize=''});
    els.forEach(function(el){
      var c=count(el);if(c===null||c>1)return;
      var base=parseFloat(getComputedStyle(el).fontSize),fs=base;
      while(c!==null&&c<=1&&fs>base*0.82){fs-=0.5;el.style.fontSize=fs+'px';c=count(el)}
      if(c!==null&&c<=1)el.style.fontSize='';
    });
  }
  var t;function later(){clearTimeout(t);t=setTimeout(fix,150)}
  window.addEventListener('load',function(){fix();setTimeout(fix,600);setTimeout(fix,2000)});window.addEventListener('resize',later);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fix);
})();
