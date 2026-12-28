/* 夢想板直接做在挑戰頁裡：高度跟著內容走 做完在同一頁接到 0 到 3,000 的步驟 */
(function(){
var $=function(i){return document.getElementById(i)},f=$('dreamf'),box=$('dream');
var FIX={'不知道要拍什麼':['你擔心不知道要拍什麼','從練完拍一段開始 健身 跑步 吃飯 睡覺 都是你的內容'],'沒有時間':['你擔心沒有時間','先守住你排好的那個時段 真的很忙 拍 4 到 7 秒也算'],'做了沒反應':['你擔心做了沒反應','看數字 一次只調一個地方 每週回社群報到'],'一個人撐不下去':['你擔心一個人撐不下去','我也在裡面 跟你一起挑戰'],'':['第一步 你已經做完了','接下來 每天拍 4 到 7 秒 把它做出來']};
function echo(g,a){if(!g||!a)return;$('eg').textContent=g;$('ea').textContent=a;$('echo').hidden=false}
function to(y){window.scrollTo({top:y,behavior:'instant'})}
function top(){to(box.getBoundingClientRect().top+pageYOffset-60)}
addEventListener('message',function(e){var d=e.data;if(e.source!==f.contentWindow||!d||!d.dream)return;
 if(d.dream==='size'){f.style.height=d.h+'px';return}
 if(d.dream==='step'){to(f.getBoundingClientRect().top+pageYOffset-90);return}
 if(d.dream!=='done')return;
 $('ask').hidden=true;$('mine').hidden=false;$('mi').src=d.img;$('mg').textContent=d.goal;$('mw').textContent='你決定 '+d.when;$('ma').textContent=d.act;var x=FIX[d.stuck]||FIX[''];$('mh').textContent=x[0];$('mp').textContent=x[1];echo(d.goal,d.act);top();$('dream-title').focus({preventScroll:true})});
$('redo').onclick=function(){$('mine').hidden=true;$('ask').hidden=false;top()};
try{var s=JSON.parse(localStorage.getItem('wedo2027v1')||'null');if(s&&s.goal&&s.act)echo(s.goal,s.act)}catch(e){}
})();
