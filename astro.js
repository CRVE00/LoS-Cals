const A_I18N={
 ja:{
  title:'占星術最適化',
  t1:'所持スライム',t2:'所持仲間',t3:'所持スキル',t4:'装備枠・編成',
  build:'使用ビルド軸',bBird:'鳥編成',bBolt:'雷編成',bEvil:'悪霊編成',bGob:'ゴブリン編成',
  slots:'開放済み星座スロット',calcBtn:'最適配置を計算する',
  selAll:'全選択',clrAll:'全解除',
  resTitle:'推奨最適配置',resMult:'総合理論倍率',noSlot:'開放済み星座を選択してください'
 },
 en:{
  title:'Astrology Optimizer',
  t1:'Slimes',t2:'Companions',t3:'Skills',t4:'Slots & Build',
  build:'Build Archetype',bBird:'Bird Build',bBolt:'Lightning Build',bEvil:'Evil Spirit Build',bGob:'Goblin Build',
  slots:'Unlocked Constellations',calcBtn:'Optimize Placement',
  selAll:'Select All',clrAll:'Clear All',
  resTitle:'Recommended Placement',resMult:'Total Theoretical Multiplier',noSlot:'Please select unlocked constellations'
 },
 zh:{
  title:'占星術最佳化',
  t1:'持有史萊姆',t2:'持有夥伴',t3:'持有技能',t4:'欄位與流派',
  build:'使用流派',bBird:'鳥流派',bBolt:'雷電流派',bEvil:'惡靈流派',bGob:'哥布林流派',
  slots:'已解鎖星座欄位',calcBtn:'計算最佳配置',
  selAll:'全選',clrAll:'全取消',
  resTitle:'推薦最佳配置',resMult:'綜合理論倍率',noSlot:'請選擇已解鎖的星座'
 },
 ko:{
  title:'점성술 최적화',
  t1:'보유 슬라임',t2:'보유 동료',t3:'보유 스킬',t4:'슬롯 및 빌드',
  build:'사용 빌드',bBird:'새 빌드',bBolt:'번개 빌드',bEvil:'악령 빌드',bGob:'고블린 빌드',
  slots:'해금된 별자리 슬롯',calcBtn:'최적 배치 계산',
  selAll:'전체 선택',clrAll:'전체 해제',
  resTitle:'추천 최적 배치',resMult:'종합 이론 배율',noSlot:'해금된 별자리를 선택하세요'
 }
};
function at(k){return(A_I18N[curLang]||A_I18N.ja)[k]||A_I18N.ja[k]||k}

// 全21星座データ（公式英語名反映済み）
const A_CONSTS=[
 {id:'newbie',ja:'ニュービー座',en:'Novice',n:3,eff:'Companion ATK +150%',tag:'all',w:1.15},
 {id:'swift',ja:'素早い鳥座',en:'Swift Bird',n:3,eff:'Bird Companion ATK +200%',tag:'bird',w:1.35},
 {id:'worker',ja:'疲れた労働者座',en:'Exhausted Worker',n:4,eff:'ATK +250%',tag:'all',w:1.2},
 {id:'slime',ja:'スライム座',en:'Slime',n:4,eff:'Skill DMG +220%',tag:'skill',w:1.25},
 {id:'sgrade',ja:'S座',en:'S',n:4,eff:'Crit DMG +300%',tag:'all',w:1.22},
 {id:'gcat',ja:'大人しいネコ座',en:'Gentle Cat',n:4,eff:'Cat Companion ATK +250%',tag:'cat',w:1.15},
 {id:'bbird',ja:'青い鳥座',en:'Blue Bird',n:5,eff:'Bird ATK & ASPD +25%',tag:'bird',w:1.45},
 {id:'rainy',ja:'雨の日座',en:'Rainy Day',n:5,eff:'Frog Companion ATK +300%',tag:'frog',w:1.2},
 {id:'fury',ja:'怒り座',en:'Fury',n:5,eff:'Rage Effect +50%',tag:'all',w:1.28},
 {id:'mgnewbie',ja:'お金に目がくらんだニュービー座',en:'Money-grubbing Newbie',n:5,eff:'Boss DMG +180%',tag:'all',w:1.3},
 {id:'dumbbells',ja:'ダンベル座',en:'Dumbbells',n:5,eff:'Base ATK +350%',tag:'all',w:1.25},
 {id:'gchicken',ja:'偉大な鶏座',en:'Greatest Chicken',n:5,eff:'Chicken Companion DMG +350%',tag:'bird',w:1.42},
 {id:'lovecat',ja:'恋に落ちたネコ座',en:'Lovesick Cat',n:6,eff:'Companion Crit DMG +400%',tag:'all',w:1.32},
 {id:'flask',ja:'三角フラスコ座',en:'Erlenmeyer',n:6,eff:'Evil Spirit DMG +450%',tag:'evil',w:1.65},
 {id:'wheel',ja:'馬車の車輪座',en:'Chariot Wheel',n:6,eff:'Lightning Strikes DMG +450%',tag:'bolt',w:1.65},
 {id:'funnel',ja:'漏斗座',en:'Funnel',n:6,eff:'Skill Crit DMG +400%',tag:'skill',w:1.35},
 {id:'pebble',ja:'石ころ座',en:'Pebble',n:6,eff:'Orc & Snail ATK +350%',tag:'all',w:1.18},
 {id:'elder',ja:'強力な老人座',en:'Powerful Elder',n:6,eff:'All Companion DMG +320%',tag:'all',w:1.38},
 {id:'sparkle',ja:'煌めく力座',en:'Brilliant Power',n:7,eff:'Skill & Companion DMG +450%',tag:'all',w:1.5},
 {id:'hands',ja:'握り合った手座',en:'Joined Hands',n:7,eff:'Slime Promotion Bonus +35%',tag:'all',w:1.55},
 {id:'jelly',ja:'輝くゼリー座',en:'Sparkling Jelly',n:7,eff:'Goblin Companion DMG +550%',tag:'gob',w:1.75}
];
const A_SLIMES=[
 ['ゼウス','SSS','神殿',1.45],['ハデス','SSS','魔王城',1.45],['ジョーカー','SSS','サーカス',1.42],['カフェイン','SSS','街',1.42],
 ['イグニス','SS','火山',1.3],['ヒーロー','SS','街',1.28],['バニー','SS','森',1.26],['ゴースト','SS','墓地',1.26],
 ['オルニス','SS','天空',1.28],['鉱夫','SS','鉱山',1.25],['メカ','SS','工場',1.28],['ペンギン','SS','氷原',1.25],
 ['クロービー','SS','森',1.26],['メリッサ','SS','魔女の森',1.26],['デバ','SS','神殿',1.28],['オステオン','SS','荒野',1.25],
 ['ピエロ','SS','サーカス',1.26],['ピザボーイ','SS','街',1.25],['イエティ','SS','氷原',1.25],['コバロス','SS','鉱山',1.26],
 ['ダッキー','SS','沼',1.25],['ママ','SS','村',1.25],['パパ','SS','村',1.25],['レオン','SS','草原',1.26],
 ['ベルカ','SS','雪山',1.26],['スラッガー','SS','街',1.26],['ブリニ','SS','氷原',1.25],['ボロちゃん','SS','墓地',1.25],
 ['ケトス','SS','海',1.28],['ドラゴ','SS','火山',1.28],['ラブニャン','SS','村',1.27],['カササギ','SS','天空',1.26],
 ['ロビン','SS','森',1.26],['オオガ','SS','洞窟',1.26],['月ウサギ','SS','天空',1.27],['ゾンビスタイン','SS','研究所',1.26],
 ['アリ','SS','砂漠',1.26],['ルドルフ4世','SS','雪原',1.26],['紳士','SS','街',1.32],['ラボフ','SS','研究所',1.28],
 ['ポセイドン','SS','海',1.3],['ツバメ','SS','天空',1.28],['メロニ','SS','農園',1.27],['トッケビ','SS','山',1.28],
 ['ケロ','SS','沼',1.27],['ターキ','SS','農園',1.26],['モール','SS','墓地',1.29],['ブリキの木こり','SS','森',1.27],
 ['ゴードン','SS','街',1.28],['セイバー','SS','遺跡',1.29],['タオ','SS','神殿',1.29],['豊作の王','SS','農園',1.28],
 ['スカー','SS','荒野',1.28],['モリー','SS','森',1.27],['ヴァイパー','SS','沼',1.28],['カポ','SS','街',1.28],
 ['クロニャン','SS','街',1.29],['ユニ','SS','天空',1.29],['グレツキー','SS','氷原',1.28],['レオニダス','SS','神殿',1.32],
 ['クタン','SS','深淵',1.31],['ラムセス','SS','砂漠',1.3],['グラフィ','SS','街',1.29],['悟空','SS','山',1.31],
 ['スカーレット','SS','火山',1.3],['サクラ','SS','村',1.3],['ヴラド','SS','魔王城',1.31],['カシム','SS','砂漠',1.3],
 ['ジンジェル','SS','雪原',1.29],['シャイン','SS','神殿',1.3],['ゼロン','SS','工場',1.3],['赤兎','SS','草原',1.31],
 ['パラディン','SS','神殿',1.31],['族長','SS','森',1.3],['スウィーティー','SS','村',1.31],['ティンバー','SS','森',1.31],
 ['シャーキー','SS','海',1.3],['メデューサ','SS','遺跡',1.31],
 ['桃の仙人','S','山',1.18],['アストリー','S','星屑',1.18],['サーパイン','S','森',1.17],['アク','S','村',1.15],
 ['アンバー','S','鉱山',1.16],['サンタ','S','雪原',1.16],['農夫','S','農園',1.16],
 ['イチ','A','魔王城',1.1]
];

const A_COMPS=[
 ['アイアンフロッグ','Exotic','frog',1.35],['ホーク','Exotic','bird',1.38],['コイル','Mythic','bat',1.28],
 ['アイスフロッグ','Mythic','frog',1.28],['ジニ','Mythic','orc',1.26],['ボビー','Mythic','bird',1.3],
 ['エボニー','Mythic','bird',1.3],['スノー','Mythic','bird',1.28],['トード','Legendary','frog',1.2],
 ['ハンマー','Legendary','gob',1.24],['ボルト','Legendary','bat',1.18],['スパイキー','Legendary','snail',1.18],
 ['ホワイト','Legendary','bird',1.22],['シンバ','Legendary','cat',1.18],['カムレード','Epic','gob',1.16],
 ['青い鳥','Epic','bird',1.18],['クリスピー','Epic','bird',1.16],['ニッキー','Epic','snail',1.12],
 ['ゴールドバーグ','Epic','fish',1.12],['ブチ','Epic','cat',1.12],['アルパイン','Rare','bird',1.1],
 ['ピンキー','Rare','cat',1.08],['カブトムシ','Rare','insect',1.08],['バッタ','Rare','insect',1.08],
 ['レッドフィン','Rare','fish',1.08],['カタツムリ(R)','Rare','snail',1.08],['プリンス','Uncommon','frog',1.06],
 ['チャーピー','Uncommon','bird',1.06],['サファイア','Uncommon','bat',1.05],['ドロシー','Uncommon','cat',1.05],
 ['ゴキブリ','Uncommon','insect',1.05],['カタツムリ(UC)','Uncommon','snail',1.05],['ゴブリン','Common','gob',1.04],
 ['デカバディ','Common','bird',1.04],['ニワトリ','Common','bird',1.04],['ネコ','Common','cat',1.03],
 ['コウモリ','Common','bat',1.03],['バディ','Common','bird',1.03],
 ['アイアンフィッシュ','Mythic','fish',1.25],['ボーンフィッシュ','Legendary','fish',1.18],
 ['ガエル','Legendary','orc',1.18],['ジョー','Epic','orc',1.14],['ストライプ','Rare','bird',1.1],
 ['アマガエル','Rare','frog',1.1],['モンスターフィッシュ','Uncommon','fish',1.06],
 ['エルダー','Mythic','insect',1.25],['ゲルド','Legendary','bird',1.2],['イギーニ','Mythic','orc',1.26]
];

const A_SKILLS=[
 ['オムニスライム','Ancient','all',1.4],['アンデッドキング','Ancient','all',1.4],['邪悪な技巧','Ancient','all',1.38],
 ['粘液の体','Ancient','all',1.35],['天罰','Ancient','all',1.38],
 ['狐火','Exotic','all',1.3],['ウォリアーブレイカー','Exotic','all',1.28],['クジラの舞','Exotic','all',1.28],
 ['地獄の王','Exotic','all',1.32],['輝く彗星','Exotic','all',1.3],
 ['黒雲','Mythic','bolt',1.25],['ブリザード','Mythic','all',1.22],['バードストライク','Mythic','bird',1.26],
 ['恐怖','Legendary','all',1.18],['爆弾スライム','Epic','all',1.15],['パイロキネシス','Legendary','all',1.18],
 ['悪霊召喚','Legendary','evil',1.28],['コウモリ爆撃機','Epic','all',1.14],['メテオスウォーム','Epic','all',1.14],
 ['ゴブリン軍団','Rare','gob',1.15],['ヒドラ召喚','Rare','all',1.1],['死神','Rare','all',1.12],
 ['稲妻','Uncommon','bolt',1.14],['スライムプレス','Common','all',1.08],['激怒','Uncommon','all',1.15],
 ['卵投げ','Uncommon','bird',1.12],['マジックコイン','Common','all',1.06],['バトルスフィア','Common','all',1.06]
];
let aState=JSON.parse(localStorage.getItem('slime_astro')||'null')||{
 tab:0,build:'bird',
 slimes:A_SLIMES.map(x=>x[0]),
 comps:A_COMPS.map(x=>x[0]),
 skills:A_SKILLS.map(x=>x[0]),
 slots:['newbie','swift','worker','slime','sgrade','bbird']
};
function saveA(){localStorage.setItem('slime_astro',JSON.stringify(aState))}

function renderAstro(){
 $('v-astro').innerHTML=`
  <button class="back" onclick="go('v-home')">${t('back')}</button>
  <h2>${at('title')}</h2>
  <div class="card">
   <div class="a-tabs">
    <div class="a-tab ${aState.tab===0?'act':''}" onclick="aState.tab=0;renderAstro()">${at('t1')}</div>
    <div class="a-tab ${aState.tab===1?'act':''}" onclick="aState.tab=1;renderAstro()">${at('t2')}</div>
    <div class="a-tab ${aState.tab===2?'act':''}" onclick="aState.tab=2;renderAstro()">${at('t3')}</div>
    <div class="a-tab ${aState.tab===3?'act':''}" onclick="aState.tab=3;renderAstro()">${at('t4')}</div>
   </div>
   <div id="a-body"></div>
  </div>`;
 renderABody();
 if(typeof trAll==='function')trAll();
}
function renderABody(){
 const b=$('a-body');if(!b)return;
 if(aState.tab===0){
  b.innerHTML=`
   <div class="row" style="margin-bottom:8px">
    <button class="btn btn-sub" style="padding:6px;font-size:11px" onclick="aState.slimes=A_SLIMES.map(x=>x[0]);saveA();renderABody()">${at('selAll')}</button>
    <button class="btn btn-sub" style="padding:6px;font-size:11px" onclick="aState.slimes=[];saveA();renderABody()">${at('clrAll')}</button>
   </div>
   <div class="a-grid">${A_SLIMES.map(x=>{
    const on=aState.slimes.includes(x[0]);
    return`<label class="a-chk ${on?'on':''}"><input type="checkbox" ${on?'checked':''} onchange="togA('slimes','${x[0]}')"><span class="a-badge b-${x[1]}">${x[1]}</span>${x[0]}</label>`;
   }).join('')}</div>`;
 }else if(aState.tab===1){
  b.innerHTML=`
   <div class="row" style="margin-bottom:8px">
    <button class="btn btn-sub" style="padding:6px;font-size:11px" onclick="aState.comps=A_COMPS.map(x=>x[0]);saveA();renderABody()">${at('selAll')}</button>
    <button class="btn btn-sub" style="padding:6px;font-size:11px" onclick="aState.comps=[];saveA();renderABody()">${at('clrAll')}</button>
   </div>
   <div class="a-grid">${A_COMPS.map(x=>{
    const on=aState.comps.includes(x[0]);
    return`<label class="a-chk ${on?'on':''}"><input type="checkbox" ${on?'checked':''} onchange="togA('comps','${x[0]}')">${x[0]}</label>`;
   }).join('')}</div>`;
 }else if(aState.tab===2){
  b.innerHTML=`
   <div class="row" style="margin-bottom:8px">
    <button class="btn btn-sub" style="padding:6px;font-size:11px" onclick="aState.skills=A_SKILLS.map(x=>x[0]);saveA();renderABody()">${at('selAll')}</button>
    <button class="btn btn-sub" style="padding:6px;font-size:11px" onclick="aState.skills=[];saveA();renderABody()">${at('clrAll')}</button>
   </div>
   <div class="a-grid">${A_SKILLS.map(x=>{
    const on=aState.skills.includes(x[0]);
    return`<label class="a-chk ${on?'on':''}"><input type="checkbox" ${on?'checked':''} onchange="togA('skills','${x[0]}')">${x[0]}</label>`;
   }).join('')}</div>`;
 }else{
  b.innerHTML=`
   <label>${at('build')}</label>
   <select id="a-bld" onchange="aState.build=this.value;saveA()">
    <option value="bird" ${aState.build==='bird'?'selected':''}>${at('bBird')}</option>
    <option value="bolt" ${aState.build==='bolt'?'selected':''}>${at('bBolt')}</option>
    <option value="evil" ${aState.build==='evil'?'selected':''}>${at('bEvil')}</option>
    <option value="gob" ${aState.build==='gob'?'selected':''}>${at('bGob')}</option>
   </select>
   <label style="margin-top:10px">${at('slots')}</label>
   <div class="a-grid">${A_CONSTS.map(c=>{
    const on=aState.slots.includes(c.id);
    const nm=curLang==='en'?c.en:c.ja;
    return`<label class="a-chk ${on?'on':''}"><input type="checkbox" ${on?'checked':''} onchange="togA('slots','${c.id}')">${nm} (${c.n})</label>`;
   }).join('')}</div>
   <button class="btn btn-purp" style="margin-top:12px" onclick="calcAstro()">${at('calcBtn')}</button>
   <div id="a-out"></div>`;
 }
 if(typeof trAll==='function')trAll();
}
function togA(k,v){
 const i=aState[k].indexOf(v);
 if(i>=0)aState[k].splice(i,1);else aState[k].push(v);
 saveA();renderABody();
}
function solveHungarianMatrix(cost){
 const n=cost.length,m=cost[0].length;
 const u=Array(n+1).fill(0),v=Array(m+1).fill(0),p=Array(m+1).fill(0),way=Array(m+1).fill(0);
 for(let i=1;i<=n;i++){
  p[0]=i;let j0=0;
  const minv=Array(m+1).fill(Infinity),used=Array(m+1).fill(false);
  do{
   used[j0]=true;const i0=p[j0];let delta=Infinity,j1=0;
   for(let j=1;j<=m;j++){
    if(!used[j]){
     const cur=cost[i0-1][j-1]-u[i0]-v[j];
     if(cur<minv[j]){minv[j]=cur;way[j]=j0}
     if(minv[j]<delta){delta=minv[j];j1=j}
    }
   }
   for(let j=0;j<=m;j++){
    if(used[j]){u[p[j]]+=delta;v[j]-=delta}
    else minv[j]-=delta;
   }
   j0=j1;
  }while(p[j0]!==0);
  do{const j1=way[j0];p[j0]=p[j1];j0=j1}while(j0);
 }
 const ans=Array(n).fill(-1);
 for(let j=1;j<=m;j++)if(p[j]>0)ans[p[j]-1]=j-1;
 return ans;
}

function getConstWeight(c,bld){
 let w=c.w;
 if(c.tag===bld)w*=1.35;
 else if(c.tag==='bird'&&bld!=='bird')w*=0.72;
 else if(c.tag==='bolt'&&bld!=='bolt')w*=0.68;
 else if(c.tag==='evil'&&bld!=='evil')w*=0.68;
 else if(c.tag==='gob'&&bld!=='gob')w*=0.72;
 return w;
}
function calcAstro(){
 const activeConsts=A_CONSTS.filter(c=>aState.slots.includes(c.id));
 if(!activeConsts.length){$('a-out').innerHTML=`<div class="res purp">${at('noSlot')}</div>`;return}

 const pool=[
  ...A_SLIMES.filter(x=>aState.slimes.includes(x[0])).map(x=>({name:x[0],type:'Slime',val:x[3]})),
  ...A_COMPS.filter(x=>aState.comps.includes(x[0])).map(x=>({name:x[0],type:'Comp',val:x[3]})),
  ...A_SKILLS.filter(x=>aState.skills.includes(x[0])).map(x=>({name:x[0],type:'Skill',val:x[3]}))
 ];
 if(!pool.length){$('a-out').innerHTML=`<div class="res purp">${at('noSlot')}</div>`;return}

 const slots=[];
 activeConsts.forEach(c=>{
  const cw=getConstWeight(c,aState.build);
  for(let k=0;k<c.n;k++)slots.push({cid:c.id,cw});
 });

 const n=Math.min(slots.length,pool.length);
 const m=pool.length;
 const cost=Array.from({length:n},(_,i)=>Array.from({length:m},(__,j)=>-(slots[i].cw*pool[j].val)));
 const match=solveHungarianMatrix(cost);

 const grouped={};
 activeConsts.forEach(c=>grouped[c.id]=[]);
 let totalMult=1;
 for(let i=0;i<n;i++){
  const item=pool[match[i]];
  if(item){
   grouped[slots[i].cid].push(item);
   totalMult*=1+(item.val-1)*slots[i].cw;
  }
 }

 let html=`<div class="res purp" style="margin-bottom:10px"><div>${at('resMult')}: <span class="val purp">×${fVal(totalMult)}</span></div></div>`;
 activeConsts.forEach(c=>{
  const cName=curLang==='en'?c.en:c.ja;
  const list=grouped[c.id].map(x=>x.name).join(', ')||'-';
  html+=`<div class="a-res-card">
   <div style="font-weight:bold;color:#fff">${cName} (${grouped[c.id].length}/${c.n})</div>
   <div style="color:#d8b4fe;margin-top:2px">${list}</div>
   <div class="a-eff">${c.eff}</div>
  </div>`;
 });
 $('a-out').innerHTML=html;
 if(typeof trAll==='function')trAll();
}
