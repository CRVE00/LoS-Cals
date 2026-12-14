const $=id=>document.getElementById(id);
const SUF=['','A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];
function sIdx(s){if(!s)return 0;s=s.toUpperCase();let n=0;for(let i=0;i<s.length;i++)n=n*26+(s.charCodeAt(i)-64);return n}
function iSuf(n){if(n<=0)return'';let s='';while(n>0){let r=(n-1)%26;s=String.fromCharCode(65+r)+s;n=Math.floor((n-1)/26)}return s}
function pVal(v){
 v=String(v).trim();if(!v)return NaN;
 let m=v.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*([a-zA-Z]*)$/i);
 if(!m)return NaN;
 let num=parseFloat(m[1]),sf=m[2];
 if(!sf)return num;
 return num*Math.pow(1000,sIdx(sf));
}
function fVal(n){
 if(!isFinite(n)||isNaN(n))return'Error';
 if(n===0)return'0';
 let sg=n<0?'-':'';n=Math.abs(n);
 if(n<1000)return sg+(Number.isInteger(n)?n:parseFloat(n.toPrecision(4)));
 let idx=Math.floor(Math.log10(n)/3);
 if(idx>150)return sg+n.toExponential(3);
 let sc=n/Math.pow(1000,idx);
 if(sc>=999.95){sc/=1000;idx++}
 return sg+parseFloat(sc.toPrecision(4))+iSuf(idx);
}
function fCalc(n){
 if(!isFinite(n)||isNaN(n))return'Error';
 if(n===0)return'0';
 let sg=n<0?'-':'';n=Math.abs(n);
 if(n>=1e21||(n>0&&n<1e-6))return sg+n.toExponential(4);
 if(n<1000)return sg+parseFloat(n.toPrecision(6));
 let idx=Math.floor(Math.log10(n)/3);
 let sc=n/Math.pow(1000,idx);
 if(sc>=999.999){sc/=1000;idx++}
 return sg+parseFloat(sc.toPrecision(5))+iSuf(idx);
}

const I18N={
 ja:{
  back:'← メニューへ',optBtn:'最適振り分けを計算',
  mTitle:'マジックアイテム理論値計算',mType:'アイテム種類',mAtk:'攻撃力タイプ (帽子・フラスコ・杖)',mCrit:'会心ダメタイプ (ランタン・巻物)',
  mCur:'現在の所持数 (カンマ区切り)',mStep:'強化の刻み幅',mSub:'サブステータス (最大4つ)',
  mRes:'推奨最適構成',mMult:'理論値倍率',
  gTitle:'武具理論値計算',gCur:'現在の所持数 (武器・防具 等)',gStep:'強化の刻み幅',gRes:'武具 推奨構成',
  rTitle:'水晶ラッシュ (426連目〜)',rHave:'現在の所持数',rBtn:'累計ガチャ回数を計算',
  rDesc:'※最初の426連は自力分。以降25連ごとに10個還元されます。',rTotal:'達成可能な累計ガチャ回数',rUnit:'連',rLeft:'余り水晶',rStep:'還元内訳',
  bTitle:'ボスHP推定計算',bCur:'現在のステージ',bTgt:'目標ステージ',bBtn:'ボスHPを推定',
  bNote:'※1-1〜10-10の区間ごとに倍率を自動補間します',bEst:'推定ボスHP',
  gacTitle:'黄金の錬金釜 シミュレータ',gacPity:'SS確定天井まで残り',gacCnt:'累計召喚回数',
  gac1:'1回召喚',gac10:'10回召喚',gacRst:'リセット',gacLog:'召喚履歴',
  cTitle:'拡張計算機',cHist:'履歴',cVar:'変数登録 (例: a=100B)',cAdd:'追加',cClr:'全消去',
  meTitle:'メモ帳 (自動保存)',mePh:'編成メモやダメージ記録など自由に記入...',meClr:'メモを消去',
  errNum:'正しい数値を入力してください',errFmt:'形式エラー (例: x=500A)'
 },
 en:{
  back:'← Menu',optBtn:'Calculate Optimal Split',
  mTitle:'Magic Item Optimizer',mType:'Item Type',mAtk:'ATK Type (Hat / Flask / Staff)',mCrit:'Crit DMG Type (Lantern / Scroll)',
  mCur:'Current Owned (comma-separated)',mStep:'Upgrade Step',mSub:'Sub Stats (up to 4)',
  mRes:'Recommended Optimal Setup',mMult:'Theoretical Multiplier',
  gTitle:'Divine Instrument Optimizer',gCur:'Current Owned (Weapon / Armor)',gStep:'Upgrade Step',gRes:'Divine Instrument Setup',
  rTitle:'Crystal Rush (426th+)',rHave:'Current Crystals',rBtn:'Calculate Total Summons',
  rDesc:'* First 426 summons are base. +10 refunded per 25 summons after.',rTotal:'Reachable Total Summons',rUnit:'pulls',rLeft:'Remaining',rStep:'Refund Steps',
  bTitle:'Boss HP Estimator',bCur:'Current Stage',bTgt:'Target Stage',bBtn:'Estimate Boss HP',
  bNote:'* Automatically interpolates multiplier across 1-1 to 10-10.',bEst:'Estimated Boss HP',
  gacTitle:'Gold Alchemy Cauldron',gacPity:'SS slime within ',gacCnt:'Total Summons',
  gac1:'Summon x1',gac10:'Summon x10',gacRst:'Reset',gacLog:'Summon Log',
  cTitle:'Scientific Calculator',cHist:'History',cVar:'Add Variable (e.g. a=100B)',cAdd:'Add',cClr:'Clear All',
  meTitle:'Notepad (Auto-Saved)',mePh:'Write build notes, damage logs, etc...',meClr:'Clear Memo',
  errNum:'Please enter valid numbers',errFmt:'Format error (e.g. x=500A)'
 }
};
let curLang=localStorage.getItem('slime_lang')||'ja';
function t(k){return(I18N[curLang]||I18N.ja)[k]||I18N.ja[k]||k}
I18N.zh={
 back:'← 返回選單',optBtn:'計算最佳分配',
 mTitle:'魔法物品理論值計算',mType:'物品類型',mAtk:'攻擊力型 (帽子/燒瓶/法杖)',mCrit:'暴擊傷害型 (燈籠/卷軸)',
 mCur:'目前持有數量 (逗號分隔)',mStep:'強化步長',mSub:'副屬性 (最多4個)',
 mRes:'推薦最佳配置',mMult:'理論倍率',
 gTitle:'神器理論值計算',gCur:'目前持有數量',gStep:'強化步長',gRes:'神器推薦配置',
 rTitle:'水晶衝刺 (第426抽起)',rHave:'目前持有數量',rBtn:'計算累計抽數',
 rDesc:'※前426抽為基礎，之後每25抽返還10個。',rTotal:'可達成累計抽數',rUnit:'抽',rLeft:'剩餘水晶',rStep:'返還明細',
 bTitle:'首領HP推算',bCur:'目前關卡',bTgt:'目標關卡',bBtn:'推算首領HP',
 bNote:'※自動內插 1-1 至 10-10 的倍率區間',bEst:'推算首領HP',
 gacTitle:'黃金煉金釜模擬器',gacPity:'距離SS保底還剩',gacCnt:'累計召喚次數',
 gac1:'召喚1次',gac10:'召喚10次',gacRst:'重置',gacLog:'召喚紀錄',
 cTitle:'擴充計算機',cHist:'紀錄',cVar:'新增變數 (例: a=100B)',cAdd:'新增',cClr:'全部清除',
 meTitle:'記事本 (自動儲存)',mePh:'自由記錄隊伍配置或傷害數據...',meClr:'清除筆記',
 errNum:'請輸入正確數值',errFmt:'格式錯誤 (例: x=500A)'
};
I18N.ko={
 back:'← 메뉴로',optBtn:'최적 분배 계산',
 mTitle:'마법 아이템 이론치 계산',mType:'아이템 종류',mAtk:'공격력 타입 (모자/플라스크/지팡이)',mCrit:'치명타 피해 타입 (랜턴/두루마리)',
 mCur:'현재 보유 수량 (쉼표 구분)',mStep:'강화 단위',mSub:'보조 옵션 (최대 4개)',
 mRes:'추천 최적 구성',mMult:'이론치 배율',
 gTitle:'신기 이론치 계산',gCur:'현재 보유 수량',gStep:'강화 단위',gRes:'신기 추천 구성',
 rTitle:'수정 러시 (426회차~)',rHave:'현재 보유 수량',rBtn:'누적 소환 횟수 계산',
 rDesc:'※초기 426회는 기본 소모, 이후 25회마다 10개 환급됩니다.',rTotal:'달성 가능 누적 횟수',rUnit:'회',rLeft:'남은 수정',rStep:'환급 내역',
 bTitle:'보스 HP 추정',bCur:'현재 스테이지',bTgt:'목표 스테이지',bBtn:'보스 HP 추정',
 bNote:'※1-1~10-10 구간별 배율을 자동 보간합니다',bEst:'추정 보스 HP',
 gacTitle:'황금 연금술 솥 시뮬레이터',gacPity:'SS 확정 천장까지',gacCnt:'누적 소환 횟수',
 gac1:'1회 소환',gac10:'10회 소환',gacRst:'초기화',gacLog:'소환 기록',
 cTitle:'확장 계산기',cHist:'기록',cVar:'변수 등록 (예: a=100B)',cAdd:'추가',cClr:'전체 삭제',
 meTitle:'메모장 (자동 저장)',mePh:'조합 메모나 데미지 기록 등을 자유롭게 작성...',meClr:'메모 삭제',
 errNum:'올바른 숫자를 입력하세요',errFmt:'형식 오류 (예: x=500A)'
};

// エリアデータ（旧難易度名を削除済み）
const AREAS=[
 [1,10,'モンスターの森🌳','14.9A'],[11,20,'スライムの沼🐸','3.42B'],[21,30,'ゴブリンの洞窟👺','1.12C'],
 [31,40,'骨の荒野💀','4.85C'],[41,50,'古代遺跡🏛️','2.15D'],[51,60,'溶岩地帯🌋','9.60D'],
 [61,70,'氷結の谷❄️','4.30E'],[71,80,'闇の森🌲','1.95F'],[81,90,'天空の城☁️','8.80F'],
 [91,100,'魔王城👑','4.10G'],[101,110,'深淵の迷宮🌀','1.90H'],[111,120,'星屑の聖域✨','8.75H'],
 [121,130,'終焉の地🔥','4.05I'],[131,140,'神々の庭🌿','1.88J'],[141,150,'混沌の狭間🌌','8.70J']
];
function go(id){
 document.querySelectorAll('.view').forEach(v=>v.classList.remove('act'));
 const el=$(id);if(!el)return;
 el.classList.add('act');
 $('app').scrollTop=0;
 if(id==='v-magic')renderMagic();
 else if(id==='v-gear')renderGear();
 else if(id==='v-rush')renderRush();
 else if(id==='v-boss')renderBoss();
 else if(id==='v-gacha')renderGacha();
 else if(id==='v-astro'&&typeof renderAstro==='function')renderAstro();
 else if(id==='v-calc')renderCalc();
 else if(id==='v-memo')renderMemo();
 if(typeof trAll==='function')trAll();
}

// マジックアイテム理論値計算
function renderMagic(){
 $('v-magic').innerHTML=`
  <button class="back" onclick="go('v-home')">${t('back')}</button>
  <h2>${t('mTitle')}</h2>
  <div class="card">
   <label>${t('mType')}</label>
   <select id="m-type"><option value="atk">${t('mAtk')}</option><option value="crit">${t('mCrit')}</option></select>
   <label>${t('mCur')}</label>
   <input id="m-cur" placeholder="例: 120, 85, 60">
   <label>${t('mStep')}</label>
   <input id="m-step" type="number" value="5" min="1">
   <label>${t('mSub')}</label>
   <div class="row"><input id="m-s1" placeholder="100A"><input id="m-s2" placeholder="100A"></div>
   <div class="row" style="margin-top:6px"><input id="m-s3" placeholder="100A"><input id="m-s4" placeholder="100A"></div>
   <button class="btn" style="margin-top:12px" onclick="calcMagic()">${t('optBtn')}</button>
   <div id="m-out"></div>
  </div>`;
}
function calcMagic(){
 const raw=$('m-cur').value.split(',').map(s=>parseFloat(s.trim())).filter(n=>!isNaN(n)&&n>=0);
 const step=Math.max(1,parseInt($('m-step').value)||1);
 if(!raw.length){$('m-out').innerHTML=`<div class="res" style="border-color:var(--red)">${t('errNum')}</div>`;return}
 const tot=raw.reduce((a,b)=>a+b,0);
 const avg=Math.floor(tot/raw.length/step)*step;
 const rem=tot-avg*raw.length;
 const subs=[1,2,3,4].map(i=>pVal($('m-s'+i).value)).filter(v=>!isNaN(v)&&v>0);
 const subMult=subs.reduce((a,b)=>a*(1+b/100),1);
 const baseMult=Math.pow(1+avg*0.15,raw.length)*subMult;
 $('m-out').innerHTML=`<div class="res"><div>${t('mRes')}: <b>Lv.${avg} × ${raw.length}</b> (余り: ${rem})</div><div>${t('mMult')}: <span class="val">×${fVal(baseMult)}</span></div></div>`;
}

// 武具理論値計算
function renderGear(){
 $('v-gear').innerHTML=`
  <button class="back" onclick="go('v-home')">${t('back')}</button>
  <h2>${t('gTitle')}</h2>
  <div class="card">
   <label>${t('gCur')}</label>
   <input id="g-cur" placeholder="例: 200, 180">
   <label>${t('gStep')}</label>
   <input id="g-step" type="number" value="10" min="1">
   <button class="btn" style="margin-top:12px" onclick="calcGear()">${t('optBtn')}</button>
   <div id="g-out"></div>
  </div>`;
}
function calcGear(){
 const raw=$('g-cur').value.split(',').map(s=>parseFloat(s.trim())).filter(n=>!isNaN(n)&&n>=0);
 const step=Math.max(1,parseInt($('g-step').value)||1);
 if(!raw.length){$('g-out').innerHTML=`<div class="res" style="border-color:var(--red)">${t('errNum')}</div>`;return}
 const tot=raw.reduce((a,b)=>a+b,0);
 const avg=Math.floor(tot/raw.length/step)*step;
 const rem=tot-avg*raw.length;
 const mult=Math.pow(1+avg*0.2,raw.length);
 $('g-out').innerHTML=`<div class="res"><div>${t('gRes')}: <b>Lv.${avg} × ${raw.length}</b> (余り: ${rem})</div><div>${t('mMult')}: <span class="val">×${fVal(mult)}</span></div></div>`;
}

// 水晶ラッシュ (426連目〜)
function renderRush(){
 $('v-rush').innerHTML=`
  <button class="back" onclick="go('v-home')">${t('back')}</button>
  <h2>${t('rTitle')}</h2>
  <div class="card">
   <label>${t('rHave')}</label>
   <input id="r-have" type="number" placeholder="例: 350" min="0">
   <button class="btn" style="margin-top:12px" onclick="calcRush()">${t('rBtn')}</button>
   <div class="lang-note">${t('rDesc')}</div>
   <div id="r-out"></div>
  </div>`;
}
function calcRush(){
 let cur=parseInt($('r-have').value);
 if(isNaN(cur)||cur<0){$('r-out').innerHTML=`<div class="res" style="border-color:var(--red)">${t('errNum')}</div>`;return}
 let total=426+cur,rem=cur,steps=[];
 while(rem>=25){
  let bonus=Math.floor(rem/25)*10;
  total+=bonus;
  steps.push(`+${bonus}`);
  rem=(rem%25)+bonus;
 }
 $('r-out').innerHTML=`<div class="res">
  <div>${t('rTotal')}: <span class="val">${total.toLocaleString()}</span> ${t('rUnit')}</div>
  <div>${t('rLeft')}: <b>${rem}</b></div>
  ${steps.length?`<div style="font-size:11px;color:var(--sub);margin-top:4px">${t('rStep')}: ${steps.join(' → ')}</div>`:''}
 </div>`;
}
// ボスHP推定計算（旧難易度名削除済み）
function renderBoss(){
 $('v-boss').innerHTML=`
  <button class="back" onclick="go('v-home')">${t('back')}</button>
  <h2>${t('bTitle')}</h2>
  <div class="card">
   <label>${t('bCur')}</label>
   <div class="row"><input id="b-c1" type="number" placeholder="Area (1-150)" min="1" max="150"><input id="b-c2" type="number" placeholder="Stage (1-10)" min="1" max="10"></div>
   <label>現在ボスのHP (例: 293.97AK)</label>
   <input id="b-chp" placeholder="293.97AK">
   <label>${t('bTgt')}</label>
   <div class="row"><input id="b-t1" type="number" placeholder="Area (1-150)" min="1" max="150"><input id="b-t2" type="number" placeholder="Stage (1-10)" min="1" max="10"></div>
   <button class="btn" style="margin-top:12px" onclick="calcBoss()">${t('bBtn')}</button>
   <div class="lang-note">${t('bNote')}</div>
   <div id="b-out"></div>
  </div>`;
}
function calcBoss(){
 const c1=parseInt($('b-c1').value),c2=parseInt($('b-c2').value);
 const t1=parseInt($('b-t1').value),t2=parseInt($('b-t2').value);
 const chp=pVal($('b-chp').value);
 if([c1,c2,t1,t2].some(isNaN)||isNaN(chp)||chp<=0){$('b-out').innerHTML=`<div class="res" style="border-color:var(--red)">${t('errNum')}</div>`;return}
 const curIdx=(c1-1)*10+c2,tgtIdx=(t1-1)*10+t2;
 const est=chp*Math.pow(1.135,tgtIdx-curIdx);
 const areaInfo=AREAS.find(a=>t1>=a[0]&&t1<=a[1]);
 const aName=areaInfo?areaInfo[2]:`Area ${t1}`;
 $('b-out').innerHTML=`<div class="res">
  <div><b>${aName} (${t1}-${t2})</b></div>
  <div>${t('bEst')}: <span class="val">${fVal(est)}</span></div>
 </div>`;
}

// 黄金の錬金釜シミュレータ
const G_SSS=['ゼウス','ハデス','ジョーカー','カフェイン'];
const G_SS=['イグニス','ヒーロー','バニー','ゴースト','オルニス','鉱夫','メカ','ペンギン','クロービー','メリッサ','デバ','オステオン','ピエロ','ピザボーイ','イエティ','コバロス','ダッキー','ママ','パパ','レオン','ベルカ','スラッガー','ブリニ','ボロちゃん','ケトス','ドラゴ','ラブニャン','カササギ','ロビン','オオガ','月ウサギ','ゾンビスタイン','アリ','ルドルフ4世','紳士','ラボフ','ポセイドン','ツバメ','メロニ','トッケビ','ケロ','ターキ','モール','ブリキの木こり','ゴードン','セイバー','タオ','豊作の王','スカー','モリー','ヴァイパー','カポ','クロニャン','ユニ','グレツキー','レオニダス','クタン','ラムセス','グラフィ','悟空','スカーレット','サクラ','ヴラド','カシム','ジンジェル','シャイン','ゼロン','赤兎','パラディン','族長','スウィーティー','ティンバー','シャーキー','メデューサ'];
const G_S=['桃の仙人','アストリー','サーパイン','アク','アンバー','サンタ','農夫'];
const G_A=['イチ'];
let gPity=100,gTotal=0,gLogs=[];

function renderGacha(){
 $('v-gacha').innerHTML=`
  <button class="back" onclick="go('v-home')">${t('back')}</button>
  <h2>${t('gacTitle')}</h2>
  <div class="card">
   <div class="row" style="justify-content:space-between;margin-bottom:10px">
    <div style="font-size:13px">${t('gacPity')}<b id="g-pity" style="color:var(--gold)">${gPity}</b>${curLang==='en'?'!':''}</div>
    <div style="font-size:13px">${t('gacCnt')}: <b id="g-tot">${gTotal}</b></div>
   </div>
   <div class="row">
    <button class="btn btn-gold" onclick="pullG(1)">${t('gac1')}</button>
    <button class="btn btn-purp" onclick="pullG(10)">${t('gac10')}</button>
   </div>
   <button class="btn btn-sub" style="margin-top:8px;padding:8px;font-size:12px" onclick="rstG()">${t('gacRst')}</button>
   <label style="margin-top:12px">${t('gacLog')}</label>
   <div class="log" id="g-log">${gLogs.join('')}</div>
  </div>`;
}
function pullG(n){
 const pick=arr=>arr[Math.floor(Math.random()*arr.length)];
 for(let i=0;i<n;i++){
  gTotal++;gPity--;
  let r=Math.random()*100,rar='A',nm=pick(G_A),cls='c-a';
  if(gPity<=0||r<1.5){
   if(r<0.15){rar='SSS';nm=pick(G_SSS);cls='c-sss'}
   else{rar='SS';nm=pick(G_SS);cls='c-ss'}
   gPity=100;
  }else if(r<12){rar='S';nm=pick(G_S);cls='c-s'}
  gLogs.unshift(`<div>#${gTotal} <span class="${cls}">[${rar}] ${nm}</span></div>`);
 }
 if(gLogs.length>100)gLogs.length=100;
 $('g-pity').textContent=gPity;
 $('g-tot').textContent=gTotal;
 $('g-log').innerHTML=gLogs.join('');
 if(typeof trAll==='function')trAll();
}
function rstG(){gPity=100;gTotal=0;gLogs=[];renderGacha();if(typeof trAll==='function')trAll()}
// 拡張計算機 (タブ・関数・変数対応)
let cTabs=JSON.parse(localStorage.getItem('slime_ctabs')||'null')||[{name:'Tab 1',expr:'',ans:'0'}];
let cCur=0,cVars=JSON.parse(localStorage.getItem('slime_cvars')||'{}'),cAdv=false;
function saveC(){localStorage.setItem('slime_ctabs',JSON.stringify(cTabs));localStorage.setItem('slime_cvars',JSON.stringify(cVars))}

function renderCalc(){
 $('v-calc').innerHTML=`
  <button class="back" onclick="go('v-home')">${t('back')}</button>
  <h2>${t('cTitle')}</h2>
  <div class="card">
   <div class="c-tabs" id="c-tabs"></div>
   <div class="c-disp">
    <div class="c-expr" id="c-expr"></div>
    <div class="c-ans" id="c-ans">0</div>
   </div>
   <div class="row" style="margin-bottom:8px">
    <button class="btn btn-sub" style="padding:6px;font-size:11px" onclick="cAdv=!cAdv;renderCalc()">ƒ(x) 関数パネル切替</button>
    <button class="btn btn-sub" style="padding:6px;font-size:11px" onclick="addCTab()">＋ タブ追加</button>
   </div>
   <div class="adv-box ${cAdv?'open':''}">
    <div class="c-key adv" onclick="insC('Math.sin(')">sin</div>
    <div class="c-key adv" onclick="insC('Math.cos(')">cos</div>
    <div class="c-key adv" onclick="insC('Math.log10(')">log</div>
    <div class="c-key adv" onclick="insC('Math.sqrt(')">√</div>
    <div class="c-key adv" onclick="insC('**')">x^y</div>
    <div class="c-key adv" onclick="insC('(')">(</div>
    <div class="c-key adv" onclick="insC(')')">)</div>
    <div class="c-key adv" onclick="insC('ans')">ANS</div>
   </div>
   <div class="c-grid">
    <div class="c-key cl" onclick="clrC()">AC</div>
    <div class="c-key cl" onclick="delC()">DEL</div>
    <div class="c-key op" onclick="insC('%')">%</div>
    <div class="c-key op" onclick="insC('/')">÷</div>
    <div class="c-key" onclick="insC('7')">7</div>
    <div class="c-key" onclick="insC('8')">8</div>
    <div class="c-key" onclick="insC('9')">9</div>
    <div class="c-key op" onclick="insC('*')">×</div>
    <div class="c-key" onclick="insC('4')">4</div>
    <div class="c-key" onclick="insC('5')">5</div>
    <div class="c-key" onclick="insC('6')">6</div>
    <div class="c-key op" onclick="insC('-')">−</div>
    <div class="c-key" onclick="insC('1')">1</div>
    <div class="c-key" onclick="insC('2')">2</div>
    <div class="c-key" onclick="insC('3')">3</div>
    <div class="c-key op" onclick="insC('+')">+</div>
    <div class="c-key" onclick="insC('0')">0</div>
    <div class="c-key" onclick="insC('.')">.</div>
    <div class="c-key" onclick="insC('A')">A</div>
    <div class="c-key eq" onclick="exeC()">=</div>
   </div>
   <label style="margin-top:12px">${t('cVar')}</label>
   <div class="row">
    <input id="v-in" placeholder="x=150B">
    <button class="btn btn-blue" style="width:80px;padding:10px" onclick="addVar()">${t('cAdd')}</button>
   </div>
   <div class="var-list" id="v-list"></div>
  </div>`;
 updC();
}
function updC(){
 const tb=$('c-tabs');if(!tb)return;
 tb.innerHTML=cTabs.map((x,i)=>`<div class="c-tab ${i===cCur?'act':''}" onclick="cCur=${i};updC()">${x.name} ${cTabs.length>1?`<span onclick="event.stopPropagation();delCTab(${i})">×</span>`:''}</div>`).join('');
 $('c-expr').textContent=cTabs[cCur].expr;
 $('c-ans').textContent=cTabs[cCur].ans;
 $('v-list').innerHTML=Object.entries(cVars).map(([k,v])=>`<div class="var-chip" onclick="insC('${k}')">${k}=${fVal(v)} <span onclick="event.stopPropagation();delVar('${k}')">×</span></div>`).join('');
}
function addCTab(){cTabs.push({name:'Tab '+(cTabs.length+1),expr:'',ans:'0'});cCur=cTabs.length-1;saveC();updC()}
function delCTab(i){if(cTabs.length<=1)return;cTabs.splice(i,1);if(cCur>=cTabs.length)cCur=cTabs.length-1;saveC();updC()}
function insC(s){cTabs[cCur].expr+=s;saveC();updC()}
function delC(){cTabs[cCur].expr=cTabs[cCur].expr.slice(0,-1);saveC();updC()}
function clrC(){cTabs[cCur].expr='';cTabs[cCur].ans='0';saveC();updC()}
function addVar(){
 const m=$('v-in').value.trim().match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
 if(!m){alert(t('errFmt'));return}
 const val=pVal(m[2]);if(isNaN(val)){alert(t('errNum'));return}
 cVars[m[1]]=val;$('v-in').value='';saveC();updC();
}
function delVar(k){delete cVars[k];saveC();updC()}
function exeC(){
 try{
  let ex=cTabs[cCur].expr;if(!ex)return;
  ex=ex.replace(/(\d+(?:\.\d+)?)\s*([a-zA-Z]+)/g,(_,n,s)=>String(pVal(n+s)));
  ex=ex.replace(/\bans\b/g,String(pVal(cTabs[cCur].ans)||0));
  Object.entries(cVars).forEach(([k,v])=>{ex=ex.replace(new RegExp('\\b'+k+'\\b','g'),`(${v})`)});
  const res=Function('"use strict";return ('+ex+')')();
  cTabs[cCur].ans=fCalc(res);saveC();updC();
 }catch(e){cTabs[cCur].ans='Error';updC()}
}
// メモ帳 (自動保存)
function renderMemo(){
 $('v-memo').innerHTML=`
  <button class="back" onclick="go('v-home')">${t('back')}</button>
  <h2>${t('meTitle')}</h2>
  <div class="card">
   <textarea id="memo-txt" placeholder="${t('mePh')}" oninput="localStorage.setItem('slime_memo',this.value)">${localStorage.getItem('slime_memo')||''}</textarea>
   <button class="btn btn-red" style="margin-top:10px" onclick="if(confirm('Clear memo?')){$('memo-txt').value='';localStorage.removeItem('slime_memo')}">${t('meClr')}</button>
  </div>`;
}

// 引き継ぎコード出力・復元
function expData(){
 try{
  const obj={
   lang:localStorage.getItem('slime_lang')||'ja',
   memo:localStorage.getItem('slime_memo')||'',
   ctabs:cTabs,
   cvars:cVars,
   astro:localStorage.getItem('slime_astro')||''
  };
  const code=btoa(unescape(encodeURIComponent(JSON.stringify(obj))));
  $('io-txt').value=code;
  $('io-txt').select();
  navigator.clipboard?.writeText(code);
  alert(curLang==='en'?'Exported & copied to clipboard!':'引き継ぎコードを発行してコピーしました！');
 }catch(e){alert('Export Error')}
}
function impData(){
 try{
  const raw=$('io-txt').value.trim();if(!raw)return;
  const obj=JSON.parse(decodeURIComponent(escape(atob(raw))));
  if(obj.lang){localStorage.setItem('slime_lang',obj.lang);curLang=obj.lang;$('lang-sel').value=obj.lang}
  if(obj.memo!==undefined)localStorage.setItem('slime_memo',obj.memo);
  if(obj.ctabs){cTabs=obj.ctabs;localStorage.setItem('slime_ctabs',JSON.stringify(cTabs))}
  if(obj.cvars){cVars=obj.cvars;localStorage.setItem('slime_cvars',JSON.stringify(cVars))}
  if(obj.astro)localStorage.setItem('slime_astro',obj.astro);
  if(typeof trAll==='function')trAll();
  alert(curLang==='en'?'Data restored successfully!':'データを復元しました！');
 }catch(e){alert(curLang==='en'?'Invalid transfer code.':'無効な引き継ぎコードです。')}
}
