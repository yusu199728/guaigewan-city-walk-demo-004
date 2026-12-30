'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const routes=[
 {name:'港邊吹風線',distance:'2.4 km',time:45,num:'01',art:'port',alt:'帆船與紅白燈塔映在橘色夕陽下',path:'M151 479H370V548H705V407',stops:[
 ['木棧橋','聽船身輕敲木樁，數一數海面的白帆。'],['潮汐碼頭','沿海堤走，找被潮水塗深的那一道線。'],['白浪燈塔','繞到塔後，回頭看整座港灣。']],
 title:'把黃昏留給港口',lead:'當風把帆推向外海，岸上就只剩下繩索與木樁的對話。',
 paragraphs:['走到木棧橋時，鞋底的聲音突然變了。水泥地上乾脆的腳步，換成一聲聲空心的咚。停下來聽，橋底下也有幾聲咚，是小船在回話。','潮汐碼頭邊有一道褐色的痕跡，濕漉漉的，像一本書留下的折角。水面一點一點往下退，一排小小的藤壺露出來。剛才還在水裡的世界，現在就在腳旁。','抵達白浪燈塔，我刻意走到背光的那側。遠處收帆的船變成一張薄紙，碼頭的窗戶一格一格亮起。我沿堤緩緩往回走，讓最後一點橘光留在身後。']},
 {name:'早市尋味線',distance:'1.6 km',time:35,num:'02',art:'market',alt:'紅白棚下的青果店，木箱堆著當季水果',path:'M101 162H243V318H555V239',stops:[
 ['日出街口','跟著第一班公車的聲音拐進街口。'],['青果早市','抬頭看看紅白棚下透出的果皮顏色。'],['小窗巷','從一格格氣窗望見老屋的日常。']],
 title:'清晨的顏色裝在木箱裡',lead:'九點以前，穿過早市的那條巷子，有一張每天重畫的色票。',
 paragraphs:['日出街口的公車一走，清晨的聲音又湊了回來。鐵門捲上去，掃把刷過騎樓，空木箱從貨車上滑下來。彎進市場，紅白相間的帆布棚下還留著一點昨夜的涼。','青果攤把顏色排得很有意思。先是一整列青綠，再來是黃中透粉的果子。最邊上一小堆熟透的橙子，把清晨染得亮起來。攤前的紙牌只用一個大大的「旬」字。','沿著小窗巷離開時，老屋的氣窗剛好框住對街的帆布棚。紅，白，紅，又一格白。原來市場的色票一路跟著我，走出了好幾個街口。']},
 {name:'山丘聽鐘線',distance:'3.1 km',time:60,num:'03',art:'hill',alt:'綠色坡道通往紅磚鐘樓，山下是成排的屋頂',path:'M370 240V162H705V76',stops:[
 ['緩坡小徑','穿過矮房子，留意路面漸漸抬高。'],['紅磚鐘樓','聽一聲鐘響，等它從對面山坡回來。'],['風丘公園','在樹蔭下，找一條可以望見海的縫。']],
 title:'在屋頂之上等一聲鐘響',lead:'走到坡頂，巷子折成細線，屋瓦拼成一幅紅色的圖。',
 paragraphs:['小徑開始往上時，先看見的是門牌，接著是二樓窗台，再來是屋簷底下的幾個燕巢。轉過最後一個彎，剛才抬頭才看得到的東西，全都來到腳下。','紅磚鐘樓的影子斜過草地。我站在影子的盡頭等。鐘聲穿過樹梢，短暫地停了一下，又從另一個方向折回來。兩次聲響之間，正好夠一隻鳥飛過廣場。','風丘公園有張朝著海的長椅。兩棵樹在正前方留出一條窄縫，遠看像一扇沒有玻璃的窗。我坐了一會兒，等一片帆從這邊的窗框，走到另一邊。']}
];
const dialog=$('dialog'),root=$('#view'),saved=new Set(),icon='<svg aria-hidden="true"><use href="#star"/></svg>';
let current=0,kind='all';
function saveControl(b,k){
 b.dataset.key=k;b.classList.add('star');
 b.onclick=()=>{const add=!saved.has(k);if(add)saved.add(k);else saved.delete(k);
  update();const msg=(add?'已收藏':'已取消收藏')+'，共 '+saved.size+' 項。';
  ($('#inside')||$('#status')).textContent=msg
 };
}
function update(){
 $('#quantity').textContent=saved.size;
 $$('.star').forEach(b=>{
  const k=b.dataset.key,active=saved.has(k),isRoute=k[0]==='r',r=routes[+k[1]];
  b.setAttribute('aria-pressed',String(active));
  b.setAttribute('aria-label',(active?'取消收藏':'收藏')+(isRoute?'路線'+r.name:'文章'+r.title));
  b.innerHTML=icon+(active?'已收藏':'收藏')+(isRoute?'路線':'文章');
 })
}
function station(i){
 const [title,desc]=routes[current].stops[i];
 $('#stopname').textContent=(i+1)+'　'+title;$('#tip').textContent=desc;
 $$('.points button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
}
function choose(i,jump=false){
 current=i;const r=routes[i];$('#map').dataset.route=i;
 $$('#tracks button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 $$('.points button').forEach((b,j)=>b.setAttribute('aria-label','第 '+(j+1)+' 站 '+r.stops[j][0]));
 for(const p of $$('.line path'))p.setAttribute('d',r.path);
 station(0);saveControl($('#favRoute'),'r'+current);update();
 if(jump){
  const map=$('.atlas').getBoundingClientRect(),selected=$$('#tracks button')[i].getBoundingClientRect();
  if(map.top<0&&selected.bottom-map.top<innerHeight)$('#map').scrollIntoView({block:'start'});
  else if(map.top<0&&matchMedia('(max-width:840px)').matches)window.scrollBy(0,selected.bottom-innerHeight+14);
 }
}
function show(html,mode){
 dialog.className=mode;root.innerHTML=html;
 if(!dialog.open)dialog.showModal();
 $('#close').focus({preventScroll:true});dialog.scrollTop=0;
}
function goMap(i){
 dialog.close();choose(i);$('#map').focus({preventScroll:true});$('#map').scrollIntoView();
}
function article(i,fromList=false){
 const r=routes[i];
 show('<img class="hero" src="assets/'+r.art+'.svg" alt="'+r.alt+'"><div class="body"><small>手記 '+r.num+'　／　'+r.name+'</small><h2 id="dialogTitle">'+r.title+'</h2><p class="lead">'+r.lead+'</p>'+r.paragraphs.map((t,j)=>'<h3>'+(j+1)+'　'+r.stops[j][0]+'</h3><p>'+t+'</p>').join('')+
 '<div class="buttons"><button id="saveText"></button><button id="compare">對照地圖 ↗</button></div><p role="status" id="inside"></p>'+(fromList?'<button id="back">← 回收藏夾</button>':'')+'</div>','reader');
 saveControl($('#saveText'),'a'+i);update();$('#compare').onclick=()=>goMap(i);
 if(fromList)$('#back').onclick=()=>collection(kind);
}
function collection(type='all',focusTo){
 kind=type;const keys=[...saved].filter(k=>kind==='all'||k[0]===kind);
 const groups=[['all','全部'],['r','路線'],['a','文章']];
 show('<div class="body"><h2 id="dialogTitle">我的收藏夾</h2><div id="types" role="group" aria-label="收藏類別">'+groups.map(([key,label])=>'<button aria-pressed="'+(key===type)+'">'+label+'</button>').join('')+'</div><div id="items"></div></div>','collection');
 $$('#types button').forEach((b,i)=>b.onclick=()=>collection(groups[i][0],i));
 if(!keys.length){
  $('#items').innerHTML='<p class="none" role="status">還沒有收藏'+(type==='r'?'路線':type==='a'?'文章':'內容')+'。<br>按下星號，留下想走的路或想讀的手記。</p><button id="browse">繼續逛逛</button>';
  $('#browse').onclick=()=>dialog.close()
 }
 keys.forEach((k,n)=>{
  const i=+k[1],isRoute=k[0]==='r',r=routes[i],title=isRoute?r.name:r.title,el=document.createElement('div');
  el.className='entry';el.innerHTML='<button class="visit"><small>'+(isRoute?'路線　'+r.distance:'手記　'+r.num)+'</small>'+title+' ↗</button><button class="delete" aria-label="移除'+title+'">移除</button>';
  el.firstChild.onclick=()=>isRoute?goMap(i):article(i,true);
  el.lastChild.onclick=()=>{saved.delete(k);update();collection(type);($$('.delete')[Math.min(keys.length-2,n)]||$('#browse')).focus()};
  $('#items').append(el)
 });
 if(focusTo!=null)$$('#types button')[focusTo].focus();
}
routes.forEach((r,i)=>{
 const b=document.createElement('button');
 b.innerHTML='<span>'+r.num+'</span><strong>'+r.name+'</strong><small>'+r.distance+'<b class="sep">　·　</b><em>約 '+r.time+' 分</em></small><i aria-hidden="true">↗</i>';
 b.onclick=()=>choose(i,true);$('#tracks').append(b);
 const card=document.createElement('article');
 card.innerHTML='<button class="story" aria-haspopup="dialog"><img src="assets/'+r.art+'.svg" alt=""><small>手記 '+r.num+'　／　'+r.name+'</small><h3>'+r.title+'</h3></button><p>'+r.lead+'</p><div><button class="read" aria-haspopup="dialog">讀全文 ↗</button><button></button></div>';
 card.firstChild.onclick=card.querySelector('.read').onclick=()=>article(i);
 saveControl(card.lastChild.lastChild,'a'+i);$('.stories').append(card);
});
$$('.points button').forEach((b,i)=>b.onclick=()=>station(i));
$('#openArticle').onclick=()=>article(current);$('#saved').onclick=()=>collection();$('#close').onclick=()=>dialog.close();
dialog.onkeydown=e=>{
 if(e.key!=='Tab')return;
 const all=$$('dialog button'),a=all[0],b=all.at(-1);
 if(e.shiftKey&&document.activeElement===a){e.preventDefault();b.focus()}
 if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus()}
};
choose(0);
