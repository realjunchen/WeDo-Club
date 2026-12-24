/* ===== Jun 的挑戰進度 每次更新只改這裡 主頁和挑戰頁會一起變 ===== */
var WDC_PROGRESS={
  startDate:'2026-12-20',  // 挑戰第一天
  start:3979,              // 起點追蹤數
  now:4097,                // 目前追蹤數
  goal:10000,
  days:90
};
/* ================================================================ */
(function(){
  var p=WDC_PROGRESS,f=function(n){return n.toLocaleString('en-US')};
  var d=Math.floor((Date.now()-new Date(p.startDate+'T00:00:00+08:00'))/864e5)+1;
  var day=d<1?'即將開始':'Day '+Math.min(p.days,d)+' / '+p.days;
  var pct=Math.max(0,Math.min(1,(p.now-p.start)/(p.goal-p.start)))*100+'%';
  function set(sel,fn){document.querySelectorAll(sel).forEach(fn)}
  set('[data-p="day"]',function(e){e.textContent=day});
  set('[data-p="now"]',function(e){e.textContent=f(p.now)});
  set('[data-p="start"]',function(e){e.textContent='起點 '+f(p.start)});
  set('[data-p="goal"]',function(e){e.textContent='目標 '+f(p.goal)});
  set('[data-p="fill"]',function(e){e.style.width=pct});
})();
