const $=id=>document.getElementById(id),FB_URL=atob('aHR0cHM6Ly9sb3MtY2Fscy1kZWZhdWx0LXJ0ZGIuZmlyZWJhc2Vpby5jb20='),ADM_KEY='蒼穹Slime#星詠み9x★슬라임7vΩ煉金術2m';
const I18N={
  ja:{title:'スライム伝説 統合ツール',magic:'マジック理論値',gear:'武具理論値',crystal:'水晶ラッシュ (426~)',stage:'ボスHP推定',gacha:'黄金の錬金釜',astro:'占星術最適化',calc:'計算機 (拡張付)',memo:'メモ帳',chat:'チャット / 掲示板',inq:'お問い合わせ',ver:'バージョン情報・更新履歴',back:'← ホーム',mcore:'総核数 (A-Z可)',gcore:'総ハンマー数 (A-Z可)',cin:'426以降の所持水晶',sin:'ステージ数 (1~)',mcalc:'理論値を計算',gcalc:'理論値を計算',ext:'拡張機能',vname:'変数名',vval:'値 (例:10A)',vadd:'追加',mtitle:'題名',mtxt:'メモ（自動保存）',cph:'式を入力',exp:'発行＆コピー',imp:'コード復元',cph2:'引き継ぎコード出力 / 貼り付けて復元',expOk:'コピーしました',impOk:'復元しました',impErr:'無効なコード',mItems:['スタッフ','スクロール','バッグ','フラスコ','ランタン'],gItems:['月','星'],optHdr:'【最適投資】 残り:',optLv:'Lv.',optAdd:'+',optTotal:'総合火力倍率: ',cryMsg:(t,r,rem)=>`最大抽選回数: <b>${t}回</b><br>（還元合計: <b>+${r}個</b> / 最終余り: <b>${rem}個</b>）`,stgMsg:(area,hp,boss)=>`エリア: <b>${area}</b><br>このステージの推定ボスHP: <b>${hp}</b><br>エリアラスボスHP: <b>${boss}</b>`,jel:'所持金ゼリー',pity:'SS確定天井まであと',pityHit:'次回SS以上確定！',pu:'ピックアップ設定 (なし / SS 3体選択)',puNone:'なし (均等)',g1:'1回召喚 (1)',g10:'10回召喚 (10)',gss:'SS出るまで',grst:'履歴リセット',gNoJel:'金ゼリーが不足しています（毎日UTC 0:00に100個補充）',gCur:'【今回の召喚結果】',gBag:'【累計獲得リスト】総召喚:',gTab0:'累計獲得リスト',gTab1:'スライム図鑑',gDex:'図鑑達成率:',gRstOk:'履歴をリセットしました'},
  en:{title:'Slime Legend Integrated Tool',magic:'Magic Item',gear:'Divine Instrument',crystal:'Crystal Rush (426+)',stage:'Boss HP Est.',gacha:'Gold Alchemy Cauldron',astro:'Astrology Optimizer',calc:'Calculator',memo:'Memo',chat:'Chat / Board',inq:'Contact / Feedback',ver:'Version & Updates',back:'← Home',mcore:'Total Cores (A-Z)',gcore:'Total Hammers (A-Z)',cin:'Crystals after 426',sin:'Stage (1+)',mcalc:'Calculate',gcalc:'Calculate',ext:'Ext',vname:'Var',vval:'Val (e.g. 10A)',vadd:'Add',mtitle:'Title',mtxt:'Memo (Auto-saved)',cph:'Enter expression',exp:'Export & Copy',imp:'Import',cph2:'Export / Paste code to restore',expOk:'Copied!',impOk:'Restored!',impErr:'Invalid code',mItems:['Staff','Scroll','Bag','Flask','Lantern'],gItems:['Moon','Star'],optHdr:'[Optimal] Rem:',optLv:'Lv.',optAdd:'+',optTotal:'Total DMG Mult: ',cryMsg:(t,r,rem)=>`Max Pulls: <b>${t}</b><br>(Refunded: <b>+${r}</b> / Rem: <b>${rem}</b>)`,stgMsg:(area,hp,boss)=>`Area: <b>${area}</b><br>Est. Stage Boss HP: <b>${hp}</b><br>Area Final Boss HP: <b>${boss}</b>`,jel:'Gold Jelly',pity:'SS slime within',pityHit:'Next pull guaranteed SS+!',pu:'Pick-Up (None / 3 SS)',puNone:'None',g1:'Summon x1 (1)',g10:'Summon x10 (10)',gss:'Until SS',grst:'Reset History',gNoJel:'Not enough Gold Jelly (Refills 100 at UTC 0:00)',gCur:'[Summon Result]',gBag:'[Total Obtained] Pulls:',gTab0:'Obtained List',gTab1:'Slime Dex',gDex:'Dex Completion:',gRstOk:'History reset'},
  zh:{title:'史萊姆傳說 整合工具',magic:'魔法物品理論值',gear:'裝備理論值',crystal:'水晶衝刺 (426~)',stage:'首領HP推算',gacha:'黃金煉金釜',astro:'占星術最佳化',calc:'計算機 (含擴充)',memo:'記事本',chat:'聊天 / 討論區',inq:'意見回饋 / 聯絡',ver:'版本資訊・更新紀錄',back:'← 首頁',mcore:'總核心數 (可用A-Z)',gcore:'總鐵鎚數 (可用A-Z)',cin:'426以後持有水晶',sin:'關卡數 (1~)',mcalc:'計算理論值',gcalc:'計算理論值',ext:'擴充功能',vname:'變數名',vval:'值 (例:10A)',vadd:'新增',mtitle:'標題',mtxt:'備忘錄（自動儲存）',cph:'輸入算式',exp:'匯出並複製',imp:'匯入代碼',cph2:'匯出 / 貼上代碼以還原',expOk:'已複製',impOk:'已還原',impErr:'無效代碼',mItems:['法杖','卷軸','背包','燒瓶','燈籠'],gItems:['月亮','星星'],optHdr:'【最佳投資】 剩餘:',optLv:'Lv.',optAdd:'+',optTotal:'總火力倍率: ',cryMsg:(t,r,rem)=>`最大抽選次數: <b>${t}次</b><br>（回饋總計: <b>+${r}個</b> / 剩餘: <b>${rem}個</b>）`,stgMsg:(area,hp,boss)=>`區域: <b>${area}</b><br>本關推算首領HP: <b>${hp}</b><br>區域最終首領HP: <b>${boss}</b>`,jel:'持有金果凍',pity:'距離SS保底還剩',pityHit:'下次必出SS以上！',pu:'精選設定 (無 / 自選3隻SS)',puNone:'無 (均等)',g1:'召喚1次 (1)',g10:'召喚10次 (10)',gss:'抽到SS為止',grst:'重置紀錄',gNoJel:'金果凍不足（每日UTC 0:00補充100個）',gCur:'【本次召喚結果】',gBag:'【累計獲得清單】總召喚:',gTab0:'累計獲得',gTab1:'史萊姆圖鑑',gDex:'圖鑑達成率:',gRstOk:'紀錄已重置'},
  ko:{title:'슬라임 전설 통합 툴',magic:'마법 아이템 이론치',gear:'장비 이론치',crystal:'수정 러시 (426~)',stage:'보스 HP 추정',gacha:'황금 연금솥',astro:'점성술 최적화',calc:'계산기 (확장)',memo:'메모장',chat:'채팅 / 게시판',inq:'문의 / 제보',ver:'버전 정보・업데이트 내역',back:'← 홈',mcore:'총 코어 수 (A-Z 가능)',gcore:'총 망치 수 (A-Z 가능)',cin:'426 이후 보유 수정',sin:'스테이지 수 (1~)',mcalc:'이론치 계산',gcalc:'이론치 계산',ext:'확장 기능',vname:'변수명',vval:'값 (예:10A)',vadd:'추가',mtitle:'제목',mtxt:'메모 (자동 저장)',cph:'수식 입력',exp:'발행 및 복사',imp:'코드 복원',cph2:'인계 코드 출력 / 붙여넣기 복원',expOk:'복사되었습니다',impOk:'복원되었습니다',impErr:'잘못된 코드',mItems:['지팡이','스크롤','가방','플라스크','랜턴'],gItems:['달','별'],optHdr:'【최적 투자】 남은 수량:',optLv:'Lv.',optAdd:'+',optTotal:'종합 화력 배율: ',cryMsg:(t,r,rem)=>`최대 뽑기 횟수: <b>${t}회</b><br>（환급 합계: <b>+${r}개</b> / 최종 잔여: <b>${rem}개</b>）`,stgMsg:(area,hp,boss)=>`지역: <b>${area}</b><br>현재 스테이지 추정 보스 HP: <b>${hp}</b><br>지역 최종 보스 HP: <b>${boss}</b>`,jel:'보유 황금 젤리',pity:'SS 확정 천장까지',pityHit:'다음 소환 SS 이상 확정!',pu:'픽업 설정 (없음 / SS 3종 선택)',puNone:'없음 (균등)',g1:'1회 소환 (1)',g10:'10회 소환 (10)',gss:'SS 나올 때까지',grst:'기록 초기화',gNoJel:'황금 젤리가 부족합니다 (매일 UTC 0:00에 100개 충전)',gCur:'【이번 소환 결과】',gBag:'【누적 획득 목록】총 소환:',gTab0:'누적 획득',gTab1:'슬라임 도감',gDex:'도감 달성률:',gRstOk:'기록이 초기화되었습니다'}
};let lang='ja';const T=k=>I18N[lang][k];
const HELP_TXT={
  magic:['マジックアイテム理論値','所持している「総核数（10Aなどの単位入力可）」と各アイテムの等級・現在Lvを入力すると、総合火力倍率が最大になる最適な強化配分を自動計算します。'],
  gear:['武具理論値','所持している「総ハンマー数（A-Z単位可）」と月・星の等級・現在Lvを入力すると、最も効率よく火力が伸びる強化配分を計算します。'],
  crystal:['水晶ラッシュ (426個以降)','水晶ラッシュ426個目以降の「25個消費ごとに10個還元」のループを含め、手持ちの水晶で最大何回抽選できるかを自動計算します。'],
  stage:['ボスHP推定','ステージ番号を入力すると、該当エリア名・そのステージの推定ボスHP・エリア最終ボスのHPを指数補間で算出します。'],
  gacha:['黄金の錬金釜','毎日UTC 0:00に100個補充される金ゼリーを使って召喚シミュレーションができます。SS3体ピックアップ設定や100連天井、獲得図鑑も完備しています。'],
  astro:['占星術最適化','①ビルド軸と装備枠、②各星座の星Lv、③所持スライム/スキル/仲間を入力し、④で約10秒間の超精密探索（焼きなまし法＋全交換収束）を実行して最大倍率の配置を導きます。'],
  calc:['計算機 (拡張付)','A-Z単位（10A, 2.5Bなど）や × / ÷ 記号、関数（sin, log, √, ^, !）、カスタム変数登録、複数タブ切り替えに対応した関数電卓です。'],
  memo:['メモ帳','10個のメモを自動保存できます。「+ 大見出し」「+ 中見出し」「+ 小見出し」で階層を作り、「閲覧 (折りたたみ)」タブに切り替えると見出しごとに開閉できます。'],
  chat:['チャット / 掲示板','ログイン不要のリアルタイム掲示板です。名前は自動保存され、外国語の投稿は「[翻訳]」ボタンで現在の言語に翻訳できます。'],
  inq:['お問い合わせ','ツールの要望やバグ報告を送信できます。送信後に発行される受付番号が自動保存され、管理者からの返信もこの画面で確認できます。'],
  ver:['バージョン情報・更新履歴','ツールの最新バージョンと更新内容を確認できます。ホーム画面で管理者キーを認証している場合は、ここからバージョン表記の変更や履歴の追加・編集・削除が可能です。']
};
const showHelp=k=>{const d=HELP_TXT[k];if(!d)return;$('help-title').textContent=d[0];$('help-body').textContent=d[1];$('help-modal').classList.remove('hide');};
let isAdm=false,admRawKey='';
const chkAdmin=v=>{
  const clean=String(v||'').normalize('NFC').replace(/\s+/g,'');
  if(!clean){isAdm=false;admRawKey='';if($('adm-stat'))$('adm-stat').textContent='';return;}
  if(clean===ADM_KEY){
    isAdm=true;admRawKey=ADM_KEY;
    if($('adm-stat'))$('adm-stat').innerHTML='<span style="color:#34d399;font-weight:700">✔ 管理者認証中 (ADMIN MODE)</span> <button class="sub" style="padding:1px 6px;font-size:10px;margin-left:6px" onclick="clrAdmin()">ログアウト</button>';
    save();
  }else{
    isAdm=false;admRawKey='';
    if($('adm-stat'))$('adm-stat').innerHTML='<span style="color:#f87171">キーが一致しません</span>';
  }
};
const clrAdmin=()=>{isAdm=false;admRawKey='';if($('adm-key'))$('adm-key').value='';if($('adm-stat'))$('adm-stat').textContent='';save();};
const trText=async(txt,btn)=>{
  if(!txt)return;
  if(btn){if(btn.dataset.orig){const el=$(btn.dataset.tid);if(el)el.textContent=btn.dataset.orig;delete btn.dataset.orig;btn.textContent='翻訳';return;}btn.dataset.orig=txt;btn.textContent='...';}
  try{
    const tl={ja:'ja',en:'en',zh:'zh-TW',ko:'ko'}[lang]||'ja';
    const hasJa=/[\u3040-\u30ff\u4e00-\u9faf]/.test(txt),hasKo=/[\uac00-\ud7af]/.test(txt);
    const sl=hasKo?'ko':hasJa?'ja':'en';
    if(sl===tl){if(btn)btn.textContent='原文';return txt;}
    const api=atob('aHR0cHM6Ly9hcGkubXltZW1vcnkudHJhbnNsYXRlZC5uZXQvZ2V0');
    const r=await fetch(`${api}?q=${encodeURIComponent(txt)}&langpair=${sl}|${tl}`);
    const d=await r.json();
    const res=d?.responseData?.translatedText||txt;
    if(btn&&btn.dataset.tid){const el=$(btn.dataset.tid);if(el)el.textContent=res;btn.textContent='原文';}
    return res;
  }catch(e){if(btn)btn.textContent='Err';}
};
const G_PU=['赤兎','パラディン','メリッサ'],G_SS=['メロニ','トッケビ','モール','ターキ','グレツキー','ヴァイパー','ユニ','クロニャン','カポ','ゼロン','シャイン','スカー','ダッキー','モリー','ヴラド','カシム','ジンジェル','グラフィ','サクラ','スカーレット','悟空','スウィーティー','ティンバー','シャーキー','メデューサ','族長','ジョーカー','コバロス','クロービー','デバ','オステオン','ゴースト','メカ','ペンギン','イグニス','ヒーロー','バニー','鉱夫','紳士','ツバメ','ポセイドン','ラボフ','月ウサギ','ゾンビスタイン','アリ','ルドルフ4世','タオ','豊作の王','ロビン','オオガ','ケロ','ブリキの木こり','ゴードン','セイバー'],G_SS_ALL=[...G_PU,...G_SS];
const G_S=['セルフィン','アストリエ','オルニス','アンバー','サンタ','農民','ラブニャン','ケトス','ドラゴ','カササギ','ベルカ','ボロちゃん','ブリニ','ママ','パパ','レオン','イエティ','ピザボーイ','ピエロ'],G_A=['アーク','イチ','スラッガー','天桃'],G_F=['ニュービー','オヤジ'],G_SSS=['レオニダス','ラムセス','クタン','ゼウス','ハデス'],G_SH=['魔王城の欠片','空の欠片','森の欠片','村の欠片'];
const G_ALL_SLIMES=[...G_SSS,...G_SS_ALL,...G_S,...G_A,...G_F];
const G_RK=Object.fromEntries([...G_SSS.map(x=>[x,'SSS']),...G_PU.map(x=>[x,'PU']),...G_SS.map(x=>[x,'SS']),...G_S.map(x=>[x,'S']),...G_A.map(x=>[x,'A']),...G_F.map(x=>[x,'F']),...G_SH.map(x=>[x,'SH'])]);
let gCnt=0,gBag={},gJel=100,gDay='',gPity=100,gPu=['','',''],gTab=0;
const utcDay=()=>new Date().toISOString().slice(0,10),chkUtc=()=>{const d=utcDay();if(gDay!==d){gDay=d;gJel=100;save();}if($('g-utc'))$('g-utc').textContent='UTC: '+d;};
const pk=a=>a[Math.floor(Math.random()*a.length)],rollSS=()=>gPu[0]?(Math.random()<.5?[pk(gPu),'PU']:[pk(G_SS_ALL.filter(x=>!gPu.includes(x))),'SS']):[pk(G_SS_ALL),'SS'],roll1=c=>{if(gPity<=1)return rollSS();let r=Math.random();if(c%10===0)return r<.978?[pk(G_S),'S']:r<.998?rollSS():[pk(G_SSS),'SSS'];return r<.8?[pk(G_SH),'SH']:r<.808?[pk(G_F),'F']:r<.918?[pk(G_A),'A']:r<.978?[pk(G_S),'S']:r<.998?rollSS():[pk(G_SSS),'SSS'];};
const setPu=()=>{gPu=[0,1,2].map(i=>$('pu'+i).value);if(gPu[0]&&(!gPu[1]||!gPu[2]||new Set(gPu).size<3)){const pool=G_SS_ALL.filter(x=>x!==gPu[0]);if(!gPu[1]||gPu[1]===gPu[0])gPu[1]=pool[0];if(!gPu[2]||gPu[2]===gPu[0]||gPu[2]===gPu[1])gPu[2]=pool.find(x=>x!==gPu[1]);[0,1,2].forEach(i=>$('pu'+i).value=gPu[i]);}if(!gPu[0]){gPu=['','',''];[0,1,2].forEach(i=>$('pu'+i).value='');}save();};
const renderPu=()=>[0,1,2].forEach(i=>{const s=$('pu'+i);if(!s)return;s.innerHTML=`<option value="">${i?'-':T('puNone')}</option>`+G_SS_ALL.map(x=>`<option value="${x}" ${gPu[i]===x?'selected':''}>${x}</option>`).join('');});
const setGTab=t=>{gTab=t;[0,1].forEach(i=>$('gtab-'+i)?.classList.toggle('act',i===t));renderG();};
const pullG=n=>{chkUtc();if(gJel<=0)return alert(T('gNoJel'));let cur={},used=0;if(n>0){const m=Math.min(n,gJel);for(let i=0;i<m;i++){gCnt++;used++;const[nm,rk]=roll1(gCnt);gPity=(rk==='SS'||rk==='PU'||rk==='SSS')?100:gPity-1;const add=rk==='SH'?10:1;cur[nm]=(cur[nm]||0)+add;gBag[nm]=(gBag[nm]||0)+add;}}else{while(gJel-used>0){gCnt++;used++;const[nm,rk]=roll1(gCnt);gPity=(rk==='SS'||rk==='PU'||rk==='SSS')?100:gPity-1;const add=rk==='SH'?10:1;cur[nm]=(cur[nm]||0)+add;gBag[nm]=(gBag[nm]||0)+add;if(rk==='SS'||rk==='PU'||rk==='SSS')break;}}gJel-=used;save();renderG(cur);};
const fmtG=o=>{const ord={SSS:0,PU:1,SS:2,S:3,A:4,F:5,SH:6};return Object.entries(o).sort((a,b)=>(ord[G_RK[a[0]]]??9)-(ord[G_RK[b[0]]]??9)||b[1]-a[1]).map(([k,v])=>`<span class="rk-${G_RK[k]}">[${G_RK[k]==='SH'?'欠片':G_RK[k]}] ${k} ×${v}</span>`).join('<br>')||'なし';};
const renderDex=()=>{const own=G_ALL_SLIMES.filter(x=>(gBag[x]||0)>0).length,tot=G_ALL_SLIMES.length,pct=(own/tot*100).toFixed(1);const secs=[['SSS',G_SSS],['SS',G_SS_ALL],['S',G_S],['A',G_A],['F',G_F]];return`<b>${T('gDex')} ${own} / ${tot} (${pct}%)</b>`+secs.map(([rk,arr])=>{const c=arr.filter(x=>(gBag[x]||0)>0).length;return`<div style="margin-top:6px"><span class="rk-${rk}">[${rk}] (${c}/${arr.length})</span><div class="dex-grid">`+arr.map(x=>{const n=gBag[x]||0;return`<span class="dex-it ${n?'':'un'} rk-${rk}">${x}${n>1?`×${n}`:''}</span>`;}).join('')+`</div></div>`;}).join('');};
const renderG=cur=>{chkUtc();$('g-jel').textContent=`${T('jel')}: ${gJel}`;$('g-pity').textContent=gPity<=1?T('pityHit'):`${T('pity')} ${gPity}`;renderPu();if(cur){$('g-cur').classList.remove('hide');$('g-cur').innerHTML=`<b>${T('gCur')}</b><br>${fmtG(cur)}`;}else $('g-cur').classList.add('hide');$('g-bag').innerHTML=gTab===0?`<b>${T('gBag')} ${gCnt}回</b><br>${fmtG(gBag)}`:renderDex();};
const rstG=()=>{gCnt=0;gBag={};gPity=100;save();renderG();alert(T('gRstOk'));};
const EXT_SFX=['','A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];
for(let a=0;a<26;a++)for(let b=0;b<26;b++)EXT_SFX.push(String.fromCharCode(65+a)+String.fromCharCode(65+b));
const pNum=s=>{s=String(s).trim().toUpperCase().replace(/,/g,'');const m=s.match(/^([+-]?\d*\.?\d+(?:E[+-]?\d+)?)([A-Z]*)$/);if(!m)return NaN;const idx=EXT_SFX.indexOf(m[2]);return parseFloat(m[1])*Math.pow(1000,idx>=0?idx:0);};
const fNum=(n,m=0)=>{if(!isFinite(n))return'Error';if(n===0)return'0';if(m===1)return n.toExponential(4);if(m===2)return n.toLocaleString('en-US',{maximumFractionDigits:4});const a=Math.abs(n);if(a<1000)return Number(n.toFixed(4)).toString();const i=Math.min(Math.floor(Math.log10(a)/3),EXT_SFX.length-1);return Number((n/Math.pow(1000,i)).toFixed(3))+EXT_SFX[i];};
const UP_COST=[0,10,15,20,25,30,40,50,60,70,80,95,110,125,140,155,175,195,215,235,255,280,305,330,355,380,410,440,470,500,530,565,600,635,670,705,745,785,825,865,905,950,995,1040,1085,1130,1180,1230,1280,1330,1380,1435,1490,1545,1600,1655,1715,1775,1835,1895,1955,2020,2085,2150,2215,2280,2350,2420,2490,2560,2630,2705,2780,2855,2930];
const RANKS=[{n:'コモン',m:5,mb:35,gb:50},{n:'アンコモン',m:10,mb:50,gb:75},{n:'レア',m:15,mb:60,gb:102},{n:'エピック1',m:20,mb:134,gb:294},{n:'エピック2',m:25,mb:342,gb:959},{n:'エピック3',m:30,mb:524,gb:1788},{n:'レジェンダリー1',m:35,mb:829,gb:3436},{n:'レジェンダリー2',m:40,mb:1283,gb:6437},{n:'レジェンダリー3',m:45,mb:1959,gb:11866},{n:'神話1',m:50,mb:3132,gb:22877},{n:'神話2',m:55,mb:4974,gb:43733},{n:'神話3',m:60,mb:7865,gb:83165},{n:'超越1',m:65,mb:15362,gb:195270},{n:'超越2',m:70,mb:29914,gb:456745},{n:'超越3',m:75,mb:58163,gb:1066300}];
const getVal=(t,rk,lv)=>{if(lv<=0)return 0;const r=RANKS[rk];if(t==='m')return Math.round(r.mb*Math.pow(1.03425,lv-1));return Math.round(r.gb*Math.pow(1.041379,lv-1));};
const bldIn=()=>{['m','g'].forEach(t=>{const ns=T(t+'Items');$(t+'-inputs').innerHTML=ns.map((n,i)=>`<div class="row"><span style="width:34%">${n}</span><select id="${t}-rk${i}" style="width:40%" onchange="save()">${RANKS.map((r,ri)=>`<option value="${ri}" ${ri===14?'selected':''}>${r.n}(最大${r.m})</option>`).join('')}</select><input id="${t}-r${i}" type="number" min="1" max="75" value="1" style="width:22%" oninput="save()"></div>`).join('');});};
const calcOpt=t=>{let rem=pNum($(t+'-core').value);if(isNaN(rem)||rem<0)return;const ns=T(t+'Items'),rks=ns.map((_,i)=>+($(t+'-rk'+i)?.value??14)),lvs=ns.map((_,i)=>Math.max(1,Math.min(RANKS[rks[i]].m,parseInt($(t+'-r'+i).value)||1))),add=Array(ns.length).fill(0);const itemMult=(i,lv)=>1+getVal(t,rks[i],lv)/100;const totMult=a=>ns.reduce((p,_,i)=>p*itemMult(i,lvs[i]+a[i]),1);while(true){let bi=-1,br=0;for(let i=0;i<ns.length;i++){const l=lvs[i]+add[i];if(l>=RANKS[rks[i]].m)continue;const c=UP_COST[l];if(c<=rem){const r=(itemMult(i,l+1)/itemMult(i,l)-1)/c;if(r>br){br=r;bi=i;}}}if(bi<0)break;rem-=UP_COST[lvs[bi]+add[bi]];add[bi]++;}const res=$(t+'-res');res.classList.remove('hide');res.innerHTML=`<b>${T('optHdr')} ${fNum(rem)}</b><br>`+ns.map((n,i)=>`${n}: ${T('optLv')}${lvs[i]} → <b>${T('optLv')}${lvs[i]+add[i]}</b> (${T('optAdd')}${add[i]} / ${fNum(itemMult(i,lvs[i]+add[i]))}x)`).join('<br>')+`<br><br>${T('optTotal')}<b>${fNum(totMult(add))}x</b>`;};
const calcCry=()=>{let cur=Math.max(0,Math.floor(pNum($('c-in').value)||0)),tot=0,ref=0;while(cur>=25){const n=Math.floor(cur/25),use=n*25,bk=n*10;tot+=use;ref+=bk;cur=cur-use+bk;}tot+=cur;$('c-res').innerHTML=T('cryMsg')(tot.toLocaleString(),ref.toLocaleString(),cur.toLocaleString());};
const AREAS=[
[1,10,'モンスターの森🌳','14.9A'],[11,20,'人間の村🏘️','1.54B'],[21,30,'狼の縄張り🐺','159B'],[31,40,'ドワーフ鉱山⛏️','975B'],[41,50,'城🏰','3.44C'],[51,60,'燃える村🔥🏘️','56.3C'],[61,80,'夕焼け🌇','2.24D'],[81,100,'狼の夜🌃','274D'],
[101,130,'氷の村🧊🏘️','146E'],[131,160,'人間の巣🙎‍♂️','47.2F'],[161,200,'ニンジン畑🥕','24.4G'],
[201,250,'忘れられた洞窟💭⛏️',''],[251,300,'地獄の入口🔥🚪','1.2J'],
[301,350,'地獄🔥','15.4K'],[351,400,'天国の入口☁️🚪',''],[401,500,'天国☁',''],[501,600,'サクサクタウン🍪',''],
[601,700,'結婚式場💒',''],[701,800,'静寂の平原🤫',''],[801,900,'雪に覆われた墓❄️',''],
[901,1000,'森の村🌳🏘️','7.16AA'],[1001,1100,'岩山⛰','49.3AC'],[1101,1200,'竜の墓🐲','68.5AE'],
[1201,1300,'宴会場😆','56.7AG'],[1301,1400,'凍てついた城🧊🏰','57.6AI'],[1401,1500,'聖なる平原✝️','22.3AK'],
[1501,1600,'ジャングル🌴','17.5AM'],[1601,1700,'茂った森🌳🌳','8.21AO'],[1701,1800,'月光の村🌙🏘️','6.71AQ'],
[1801,1900,'霧の峡谷🌁','2.32AS'],[1901,2000,'星明かりの湖🌊','1.8AU'],[2001,2100,'西部🤠','1.81AW'],
[2101,2200,'幽霊屋敷👻','1.81AY'],[2201,2300,'血色の城🩸','1.82BA'],[2301,2400,'夢の中🐑','1.83BC'],
[2401,2500,'おもちゃの家🧸','1.83BE'],[2501,2600,'灰色の街◻️','1.84BG'],[2601,2700,'トッケビの村👹','1.84BI'],
[2701,2800,'幻想💭','1.85BK'],[2801,2900,'砂漠🏜','1.85BM'],[2901,3000,'星の墓🌟','1.86BO'],
[3001,3100,'戦場⚔️','1.87BQ'],[3101,3200,'魔界😈','1.87BS'],[3201,3300,'英雄神殿🏛','1.88BU'],
[3301,3400,'宇宙ステーション🚀','1.88BW'],[3401,3500,'月の国🌙','1.89BY'],[3501,3600,'異星🪐','1.9CA'],
[3601,3700,'大昔🦖','1.9CC'],[3701,3800,'月明かり葦森🎑','1.91CE'],[3801,3900,'スイカ畑🍉','1.91CG'],[3901,4000,'プール🛟','1.92CI'],[4001,4100,'遊園地🎡','1.92CK'],
[4101,4200,'パフォーマンスステージ🎤',''],[4201,4300,'都市🏢',''],[4301,4400,'実験室⚗️','']
];
const EST_BOSS=s=>{if(s>4100)return 1.92e153*Math.pow(1000003.08,(s-4100)/100);let prev=[0,1],next=null;for(const a of AREAS){if(a[3]){const v=pNum(a[3]);if(s<=a[1]){next=[a[1],v];break;}prev=[a[1],v];}}if(!next)return prev[1];const t=(s-prev[0])/(next[0]-prev[0]);return prev[1]*Math.pow(next[1]/prev[1],t);};
const calcStg=()=>{const s=Math.max(1,parseInt($('s-in').value)||1);let ai=AREAS.findIndex(a=>s>=a[0]&&s<=a[1]),aName='',bEnd=0;if(ai>=0){const a=AREAS[ai];aName=`${ai+1}. ${a[2]} (${a[0]}~${a[1]})`;bEnd=a[1];}else{const idx=Math.floor((s-1)/100)+1,st=(idx-1)*100+1,ed=idx*100;aName=`${idx}. 未知エリア (${st}~${ed})`;bEnd=ed;}const hp=EST_BOSS(s),boss=EST_BOSS(bEnd);$('s-res').innerHTML=T('stgMsg')(aName,fNum(hp),fNum(boss));};
let cTabs=[{name:'タブ1',disp:'',ans:'0',vars:{},isDeg:false,fmtMode:0}],curTab=0,isExt=false,memos=Array.from({length:10},(_,i)=>({t:`メモ${i+1}`,c:'',folds:{}})),curMemo=0,memoMode='edit';
const curC=()=>cTabs[curTab],syncTab=()=>{const c=curC();if(!c)return;c.disp=$('disp').value;c.ans=$('ans').textContent;};
const renderTabs=()=>{const el=$('calc-tabs');if(!el)return;el.innerHTML=cTabs.map((t,i)=>`<button class="sub ${i===curTab?'act':''}" style="padding:5px 10px;font-size:12px;white-space:nowrap" onclick="selTab(${i})">${t.name}${cTabs.length>1?` <b style="color:#ff8a80" onclick="event.stopPropagation();delTab(${i})">×</b>`:''}</button>`).join('')+`<button class="sub" style="padding:5px 10px;font-size:12px" onclick="addTab()">+</button>`;};
const loadTab=i=>{curTab=i;const c=curC();$('disp').value=c.disp;$('ans').textContent=c.ans;$('btn-deg').textContent=c.isDeg?'DEG':'RAD';$('btn-fmt').textContent=['表記: A-Z','表記: 指数','表記: 通常'][c.fmtMode];renderVars();renderTabs();};
const selTab=i=>{syncTab();loadTab(i);save();},addTab=()=>{syncTab();cTabs.push({name:`タブ${cTabs.length+1}`,disp:'',ans:'0',vars:{},isDeg:false,fmtMode:0});loadTab(cTabs.length-1);save();},delTab=i=>{if(cTabs.length<=1)return;cTabs.splice(i,1);loadTab(Math.min(curTab,cTabs.length-1));save();};
const renderMemos=()=>{const s=$('memo-sel');if(!s)return;s.innerHTML=memos.map((m,i)=>`<option value="${i}" ${i===curMemo?'selected':''}>${i+1}. ${m.t||`メモ${i+1}`}</option>`).join('');};
const selMemo=i=>{curMemo=i;if(!memos[i].folds)memos[i].folds={};$('memo-title').value=memos[i].t;$('memo-txt').value=memos[i].c;renderMemos();if(memoMode==='view')renderMemoView();save();};
const updMemo=()=>{memos[curMemo].t=$('memo-title').value;memos[curMemo].c=$('memo-txt').value;renderMemos();save();};
const setMemoMode=m=>{memoMode=m;$('m-mode-edit').classList.toggle('act',m==='edit');$('m-mode-view').classList.toggle('act',m==='view');$('memo-edit-box').classList.toggle('hide',m!=='edit');$('memo-view-box').classList.toggle('hide',m!=='view');if(m==='view')renderMemoView();};
const insHead=lv=>{const ta=$('memo-txt'),pfx='#'.repeat(lv)+' ';const st=ta.selectionStart??ta.value.length,v=ta.value;const needNl=st>0&&v[st-1]!=='\n'?'\n':'';ta.value=v.slice(0,st)+needNl+pfx+v.slice(st);ta.focus();ta.selectionStart=ta.selectionEnd=st+needNl.length+pfx.length;updMemo();};
const toggleMemoSec=idx=>{const f=memos[curMemo].folds||(memos[curMemo].folds={});f[idx]=!f[idx];renderMemoView();save();};
const foldAllMemo=close=>{const f=(memos[curMemo].folds={});if(close){const lines=($('memo-txt').value||'').split('\n');let s=0;lines.forEach(l=>{if(/^#{1,3}\s+/.test(l))f[s++]=true;});}renderMemoView();save();};
const escH=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const renderMemoView=()=>{
  const lines=($('memo-txt').value||'').split('\n'),secs=[];
  let cur={lv:0,title:'',body:[]};
  lines.forEach(l=>{
    const m=l.match(/^(#{1,3})\s+(.*)$/);
    if(m){if(cur.lv>0||cur.body.length)secs.push(cur);cur={lv:m[1].length,title:m[2],body:[]};}
    else cur.body.push(l);
  });
  if(cur.lv>0||cur.body.length)secs.push(cur);
  const f=memos[curMemo].folds||(memos[curMemo].folds={});
  $('memo-render').innerHTML=secs.map((s,i)=>{
    if(s.lv===0)return`<div class="m-sec"><div class="m-body">${escH(s.body.join('\n'))}</div></div>`;
    const cl=!!f[i],bTxt=s.body.join('\n').trim();
    return`<div class="m-sec"><div class="m-hdr lv${s.lv}" onclick="toggleMemoSec(${i})"><span>${cl?'▶':'▼'}</span><span>${escH(s.title)}</span></div>${cl?'':`<div class="m-body">${bTxt?escH(bTxt):'<span style="color:#64748b">(内容なし)</span>'}</div>`}</div>`;
  }).join('')||'<div style="color:#94a3b8;font-size:13px">メモが空です</div>';
};
const STD=['7','8','9','/','4','5','6','*','1','2','3','-','0','.','C','+','(',')','⌫','='];
const EXT=['sin(','cos(','tan(','log(','ln(','√(','^','π','e','!','asin(','acos(','atan(','abs(','Ans'];
$('std-btns').innerHTML=STD.map(k=>`<button class="${'/*-+='.includes(k)?'':'sub'}" onclick="press('${k}')">${k}</button>`).join('');
$('ext-btns').innerHTML=EXT.map(k=>`<button class="sub" style="padding:6px;font-size:12px" onclick="press('${k}')">${k}</button>`).join('');
const toggleExt=()=>{isExt=!isExt;$('ext-panel').classList.toggle('hide',!isExt);};
const toggleDeg=()=>{const c=curC();c.isDeg=!c.isDeg;$('btn-deg').textContent=c.isDeg?'DEG':'RAD';save();};
const toggleFmt=()=>{const c=curC();c.fmtMode=(c.fmtMode+1)%3;$('btn-fmt').textContent=['表記: A-Z','表記: 指数','表記: 通常'][c.fmtMode];if(c.ans!=='Error')$('ans').textContent=fNum(pNum(c.ans),c.fmtMode);save();};
const addVar=()=>{const k=$('v-name').value.trim(),v=pNum($('v-val').value);if(!k||isNaN(v))return;curC().vars[k]=v;$('v-name').value=$('v-val').value='';renderVars();save();};
const renderVars=()=>{$('var-list').innerHTML=Object.entries(curC().vars).map(([k,v])=>`<span class="tag" onclick="press('${k}')">${k}=${fNum(v)}<b onclick="event.stopPropagation();delete curC().vars['${k}'];renderVars();save()">×</b></span>`).join('');};
const fact=n=>n<0||n>170?NaN:n<=1?1:n*fact(n-1);
const evalExp=raw=>{try{const c=curC(),d2r=x=>c.isDeg?x*Math.PI/180:x,r2d=x=>c.isDeg?x*180/Math.PI:x;let s=raw.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/＋/g,'+').replace(/π/g,'Math.PI').replace(/\be\b/g,'Math.E').replace(/Ans/g,`(${pNum(c.ans)||0})`).replace(/√\(/g,'Math.sqrt(').replace(/ln\(/g,'Math.log(').replace(/log\(/g,'Math.log10(').replace(/asin\(/g,'r2d(Math.asin(').replace(/acos\(/g,'r2d(Math.acos(').replace(/atan\(/g,'r2d(Math.atan(').replace(/sin\(/g,'Math.sin(d2r(').replace(/cos\(/g,'Math.cos(d2r(').replace(/tan\(/g,'Math.tan(d2r(').replace(/abs\(/g,'Math.abs(').replace(/\^/g,'**').replace(/(\d+(?:\.\d+)?)!/g,'fact($1)');s=s.replace(/\b(\d*\.?\d+[A-Z]+)\b/gi,m=>pNum(m));for(const[k,v]of Object.entries(c.vars))s=s.replace(new RegExp(`\\b${k}\\b`,'g'),`(${v})`);const open=(s.match(/\(/g)||[]).length,close=(s.match(/\)/g)||[]).length;if(open>close)s+=')'.repeat(open-close);const r=Function('d2r','r2d','fact',`"use strict";return(${s})`)(d2r,r2d,fact);return fNum(r,c.fmtMode);}catch(e){return'Error';}};
const press=k=>{const d=$('disp');if(k==='C')d.value='';else if(k==='⌫')d.value=d.value.slice(0,-1);else if(k==='='){$('ans').textContent=evalExp(d.value);syncTab();}else d.value+=k;save();};
let verData={curVer:'version α',logs:[{id:'init',v:'version α',d:'2026/12/09',t:'初回公開',c:'マジック・武具理論値 / 水晶ラッシュ / ボスHP推定 / 黄金の錬金釜 / 占星術最適化 / 拡張計算機 / メモ帳を公開'}]},myInqs=[],lastChatTs=0;
const applyVerUI=()=>{const v=verData.curVer||'version α';if($('sp-ver-badge'))$('sp-ver-badge').textContent=v;if($('b-ver-top'))$('b-ver-top').textContent=v;};
const syncVerFromFB=async()=>{try{const r=await fetch(`${FB_URL}/ver_data.json`);if(!r.ok)return;const d=await r.json();if(d&&d.curVer){verData={curVer:d.curVer,logs:Array.isArray(d.logs)?d.logs:Object.values(d.logs||{})};applyVerUI();save();}}catch(e){}};
const pushVerToFB=async()=>{if(!isAdm)return;try{const r=await fetch(`${FB_URL}/ver_data.json`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(verData)});if(!r.ok)throw new Error(r.status);applyVerUI();renderVer();save();alert('保存＆全体反映しました！');}catch(e){alert('通信エラー: '+e.message);}};
const trVer=async(idx,btn)=>{const x=verData.logs[idx];if(!x)return;btn.dataset.tid='vc-'+idx;await trText(x.c||'',btn);if(btn.textContent==='原文'){const r2=await trText(x.t||'',null);if(r2&&$('vt-'+idx))$('vt-'+idx).textContent=r2;}else if($('vt-'+idx))$('vt-'+idx).textContent=x.t||'';};
const renderVer=()=>{
  const adm=$('ver-adm');
  if(isAdm){
    adm.classList.remove('hide');
    adm.innerHTML=`<b style="color:#34d399;font-size:13px">管理者パネル (全体リアルタイム反映)</b>
    <div style="display:flex;gap:6px;margin:6px 0"><input id="v-top-in" value="${escH(verData.curVer)}" style="flex:1;padding:6px 8px"><button style="padding:6px 10px" onclick="verData.curVer=$('v-top-in').value.trim()||'version α';pushVerToFB()">表記変更</button></div>
    <div style="border-top:1px solid rgba(255,255,255,.08);padding-top:8px;margin-top:6px">
      <div style="display:flex;gap:6px;margin-bottom:6px"><input id="v-new-v" placeholder="バージョン (例: version β)" style="width:48%;padding:6px 8px"><input id="v-new-t" placeholder="タイトル" style="width:52%;padding:6px 8px"></div>
      <textarea id="v-new-c" rows="3" style="width:100%;margin-bottom:6px" placeholder="更新内容"></textarea>
      <button style="width:100%" onclick="addVerLog()">新規履歴を追加</button>
    </div>`;
  }else adm.classList.add('hide');
  const list=(verData.logs||[]).filter(x=>x&&!x.deleted);
  $('ver-list').innerHTML=list.map((x,idx)=>`<div style="margin-bottom:10px;border-bottom:1px solid rgba(255,255,255,.08);padding-bottom:8px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:4px"><b style="color:#34d399;font-size:14px">${escH(x.v)} - <span id="vt-${idx}">${escH(x.t||'')}</span></b><div style="white-space:nowrap"><button class="sub" style="padding:2px 6px;font-size:11px" onclick="trVer(${idx},this)">翻訳</button> <small style="color:#94a3b8">${escH(x.d||'')}</small></div></div>
    <div id="vc-${idx}" style="margin-top:5px;font-size:13px;line-height:1.55;white-space:pre-wrap">${escH(x.c||'')}</div>
    ${isAdm?`<div style="margin-top:6px;display:flex;gap:6px"><button class="sub" style="padding:3px 8px;font-size:11px" onclick="editVerLog(${idx})">編集</button><button class="sub" style="padding:3px 8px;font-size:11px;color:#f87171" onclick="delVerLog(${idx})">削除</button></div>`:''}
  </div>`).join('')||'履歴なし';
};
const addVerLog=()=>{const v=$('v-new-v').value.trim()||verData.curVer,t=$('v-new-t').value.trim(),c=$('v-new-c').value.trim();if(!t&&!c)return;const d=new Date().toISOString().slice(0,10).replace(/-/g,'/');verData.logs.unshift({id:'v'+Date.now(),v,d,t,c});if($('v-new-v').value.trim())verData.curVer=v;pushVerToFB();};
const editVerLog=idx=>{const x=verData.logs[idx];if(!x)return;const nt=prompt('タイトルを編集',x.t||'');if(nt===null)return;const nc=prompt('内容を編集',x.c||'');if(nc===null)return;x.t=nt;x.c=nc;pushVerToFB();};
const delVerLog=idx=>{if(!confirm('削除しますか？'))return;verData.logs.splice(idx,1);pushVerToFB();};
const trEl=btn=>{const el=$(btn.dataset.tid);if(el)trText(btn.dataset.orig||el.textContent,btn);};
const loadChat=async()=>{
  const box=$('chat-list');if(!box)return;
  box.innerHTML='<div style="color:#94a3b8;font-size:12px">読み込み中...</div>';
  try{
    const r=await fetch(`${FB_URL}/chat.json`);
    if(!r.ok)throw new Error(r.status);
    const d=await r.json()||{};
    const arr=Object.entries(d).filter(([,v])=>v&&!v.deleted&&v.txt).sort((a,b)=>(b[1].ts||0)-(a[1].ts||0)).slice(0,40);
    box.innerHTML=arr.map(([id,m],i)=>`<div class="c-item">
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:#94a3b8;margin-bottom:3px">
        <span><b style="color:${m.adm?'#fbbf24':'#34d399'}">${m.adm?'[ADMIN] ':''}${escH(m.nm||'名無しスライム')}</b> ・ ${escH(m.tm||'')}</span>
        <div><button class="sub" style="padding:1px 6px;font-size:10px" data-tid="cm-${i}" onclick="trEl(this)">翻訳</button>${isAdm?` <button class="sub" style="padding:1px 6px;font-size:10px;color:#f87171" onclick="delChat('${id}')">削除</button>`:''}</div>
      </div>
      <div id="cm-${i}" style="font-size:13px;white-space:pre-wrap">${escH(m.txt)}</div>
    </div>`).join('')||'<div style="color:#94a3b8;font-size:12px">まだ投稿がありません</div>';
  }catch(e){box.innerHTML='<div style="color:#f87171;font-size:12px">読み込み失敗: '+e.message+'</div>';}
};
const sendChat=async()=>{
  const inp=$('chat-in'),txt=inp.value.trim();if(!txt)return;
  if(Date.now()-lastChatTs<4000)return alert('連投防止のため数秒お待ちください');
  const nm=($('chat-name').value.trim()||'名無しスライム').slice(0,20);
  const tm=new Date().toLocaleString('ja-JP',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
  const id='c'+Date.now()+'_'+Math.random().toString(36).slice(2,6);
  try{
    const r=await fetch(`${FB_URL}/chat/${id}.json`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({nm,txt:txt.slice(0,150),tm,ts:Date.now(),adm:isAdm})});
    if(!r.ok)throw new Error(r.status);
    lastChatTs=Date.now();inp.value='';save();loadChat();
  }catch(e){alert('送信失敗: '+e.message);}
};
const delChat=async id=>{if(!isAdm||!confirm('削除しますか？'))return;await fetch(`${FB_URL}/chat/${id}.json`,{method:'DELETE'});loadChat();};
const sendInq=async()=>{
  const type=$('inq-type').value,detail=$('inq-detail').value.trim();if(!detail)return alert('詳細を入力してください');
  const id='Q'+Math.random().toString(36).slice(2,6).toUpperCase();
  const tm=new Date().toLocaleString('ja-JP',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
  try{
    const r=await fetch(`${FB_URL}/inquiries/${id}.json`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({type,detail:detail.slice(0,1000),tm,ts:Date.now(),ver:verData.curVer})});
    if(!r.ok)throw new Error(r.status);
    myInqs.unshift(id);$('inq-detail').value='';save();alert(`送信しました！受付番号: #${id}`);loadInq();
  }catch(e){alert('送信失敗: '+e.message);}
};
const loadInq=async()=>{
  try{
    const r=await fetch(`${FB_URL}/inquiries.json`);
    if(!r.ok)throw new Error(r.status);
    const d=await r.json()||{};
    const myBox=$('inq-my');
    const myList=myInqs.map(id=>[id,d[id]]).filter(([,v])=>v&&!v.deleted);
    myBox.innerHTML=myList.length?`<div class="card"><b style="font-size:13px;color:#34d399">あなたの送信履歴・返信確認</b>`+myList.map(([id,q],i)=>`<div class="c-item" style="margin-top:6px">
      <div style="font-size:11px;color:#94a3b8">#${id} [${escH(q.type)}] ${escH(q.tm||'')}</div>
      <div style="font-size:13px;margin:4px 0">${escH(q.detail)}</div>
      ${q.reply?`<div style="background:rgba(52,211,153,.12);border-left:2px solid #34d399;padding:6px 8px;border-radius:4px;font-size:12.5px"><b style="color:#34d399">管理者返信:</b> <span id="ir-${i}">${escH(q.reply)}</span> <button class="sub" style="padding:1px 6px;font-size:10px" data-tid="ir-${i}" onclick="trEl(this)">翻訳</button></div>`:'<div style="font-size:11px;color:#64748b">返信待ち</div>'}
    </div>`).join('')+`</div>`:'';
    const admBox=$('inq-adm');
    if(isAdm){
      admBox.classList.remove('hide');
      const all=Object.entries(d).filter(([,v])=>v&&!v.deleted&&v.detail).sort((a,b)=>(b[1].ts||0)-(a[1].ts||0));
      admBox.innerHTML=`<div class="card"><b style="font-size:13px;color:#fbbf24">管理者受信ボックス (${all.length}件)</b>`+all.map(([id,q],i)=>`<div class="c-item" style="margin-top:6px">
        <div style="display:flex;justify-content:space-between;font-size:11px;color:#94a3b8"><span>#${id} [${escH(q.type)}] (${escH(q.ver||'')}) ${escH(q.tm||'')}</span><button class="sub" style="padding:1px 6px;font-size:10px" data-tid="iq-${i}" onclick="trEl(this)">翻訳</button></div>
        <div id="iq-${i}" style="font-size:13px;margin:4px 0;white-space:pre-wrap">${escH(q.detail)}</div>
        ${q.reply?`<div style="font-size:12px;color:#34d399;margin-bottom:4px">返信済: ${escH(q.reply)}</div>`:''}
        <div style="display:flex;gap:4px"><input id="rep-${id}" placeholder="返信を入力" style="flex:1;padding:5px 8px;font-size:12px"><button style="padding:5px 8px;font-size:12px" onclick="replyInq('${id}')">返信</button><button class="sub" style="padding:5px 8px;font-size:12px;color:#f87171" onclick="delInq('${id}')">削除</button></div>
      </div>`).join('')+`</div>`;
    }else admBox.classList.add('hide');
  }catch(e){if($('inq-my'))$('inq-my').innerHTML='<div class="card" style="color:#f87171;font-size:12px">読み込み失敗: '+e.message+'</div>';}
};
const replyInq=async id=>{if(!isAdm)return;const rep=$('rep-'+id)?.value.trim();if(!rep)return;const r=await fetch(`${FB_URL}/inquiries/${id}.json`);const cur=await r.json();if(!cur)return;await fetch(`${FB_URL}/inquiries/${id}.json`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({...cur,reply:rep})});loadInq();};
const delInq=async id=>{if(!isAdm||!confirm('削除しますか？'))return;await fetch(`${FB_URL}/inquiries/${id}.json`,{method:'DELETE'});loadInq();};
const setLang=(l,skip)=>{
  lang=l;$('sel-lang').value=l;
  if($('lang-note'))$('lang-note').textContent={ja:'',en:'* English names follow the global version.',zh:'※繁體中文為參考翻譯',ko:'※한국어는 참고 번역입니다'}[l]||'';
  ['title','magic','gear','crystal','stage','gacha','astro','calc','memo','chat','inq','ver'].forEach(k=>{if($('b-'+k))$('b-'+k).textContent=T(k);if($('t-'+k))$('t-'+k).textContent=T(k);});
  document.querySelectorAll('.b-back').forEach(e=>e.textContent=T('back'));
  ['mcore','gcore','cin','sin'].forEach(k=>{$('l-'+k).textContent=T(k);});
  ['mcalc','gcalc','vadd','exp','imp','g1','g10','gss','grst'].forEach(k=>{if($('b-'+k))$('b-'+k).textContent=T(k);});
  if($('gtab-0'))$('gtab-0').textContent=T('gTab0');if($('gtab-1'))$('gtab-1').textContent=T('gTab1');
  $('btn-ext').textContent=T('ext');$('v-name').placeholder=T('vname');$('v-val').placeholder=T('vval');
  $('memo-title').placeholder=T('mtitle');$('memo-txt').placeholder=T('mtxt');$('disp').placeholder=T('cph');$('code-io').placeholder=T('cph2');$('l-pu').textContent=T('pu');
  const oldM=T('mItems').map((_,i)=>[$('m-rk'+i)?.value,$('m-r'+i)?.value]),oldG=T('gItems').map((_,i)=>[$('g-rk'+i)?.value,$('g-r'+i)?.value]);
  bldIn();
  oldM.forEach(([rk,v],i)=>{if(rk!==undefined)$('m-rk'+i).value=rk;if(v!==undefined)$('m-r'+i).value=v;});
  oldG.forEach(([rk,v],i)=>{if(rk!==undefined)$('g-rk'+i).value=rk;if(v!==undefined)$('g-r'+i).value=v;});
  renderG();applyVerUI();
  if(window.updateAstroLang)updateAstroLang();
  if(!skip)save();
};
const go=v=>{
  const ld=$('loader');
  const run=()=>{
    ['home','magic','gear','crystal','stage','gacha','astro','calc','memo','chat','inq','ver'].forEach(id=>{const el=$('v-'+id);if(el)el.classList.toggle('hide',id!==v);});
    if(v==='crystal')calcCry();
    if(v==='stage')calcStg();
    if(v==='gacha')renderG();
    if(v==='astro'&&window.initAstro)initAstro();
    if(v==='chat')loadChat();
    if(v==='inq')loadInq();
    if(v==='ver'){renderVer();syncVerFromFB().then(renderVer);}
  };
  if(!ld){run();return;}
  ld.classList.add('show');
  setTimeout(()=>{run();requestAnimationFrame(()=>ld.classList.remove('show'));},180);
};
const getSt=()=>{
  try{syncTab();}catch(e){}
  return{lang,mc:$('m-core')?.value,mr:T('mItems').map((_,i)=>[$('m-rk'+i)?.value,$('m-r'+i)?.value]),gc:$('g-core')?.value,gr:T('gItems').map((_,i)=>[$('g-rk'+i)?.value,$('g-r'+i)?.value]),ci:$('c-in')?.value,si:$('s-in')?.value,gCnt,gBag,gJel,gDay,gPity,gPu,cTabs,curTab,memos,curMemo,chatNm:$('chat-name')?.value,myInqs,verData,admRawKey:isAdm?admRawKey:'',astro:window.getAstroSt?getAstroSt():null};
};
const setSt=s=>{
  if(!s)return;
  if(s.lang)lang=s.lang;
  if(s.mc!==undefined)$('m-core').value=s.mc;
  if(s.mr)s.mr.forEach((v,i)=>{if(Array.isArray(v)){if($('m-rk'+i))$('m-rk'+i).value=v[0];if($('m-r'+i))$('m-r'+i).value=v[1];}else if($('m-r'+i))$('m-r'+i).value=v[1];});
  if(s.gc!==undefined)$('g-core').value=s.gc;
  if(s.gr)s.gr.forEach((v,i)=>{if(Array.isArray(v)){if($('g-rk'+i))$('g-rk'+i).value=v[0];if($('g-r'+i))$('g-r'+i).value=v[1];}else if($('g-r'+i))$('g-r'+i).value=v[1];});
  if(s.ci!==undefined)$('c-in').value=s.ci;
  if(s.si!==undefined)$('s-in').value=s.si;
  if(s.gCnt!==undefined)gCnt=s.gCnt;if(s.gBag)gBag=s.gBag;if(s.gJel!==undefined)gJel=s.gJel;if(s.gDay!==undefined)gDay=s.gDay;if(s.gPity!==undefined)gPity=s.gPity;if(s.gPu)gPu=s.gPu;
  if(s.cTabs&&s.cTabs.length){cTabs=s.cTabs;loadTab(Math.min(s.curTab||0,cTabs.length-1));}else{cTabs=[{name:'タブ1',disp:s.disp||'',ans:'0',vars:s.vars||{},isDeg:!!s.isDeg,fmtMode:s.fmtMode||0}];loadTab(0);}
  if(s.memos&&s.memos.length)memos=s.memos;else if(s.memo!==undefined)memos[0].c=s.memo;
  selMemo(Math.min(s.curMemo||0,9));
  if(s.chatNm&&$('chat-name'))$('chat-name').value=s.chatNm;
  if(Array.isArray(s.myInqs))myInqs=s.myInqs;
  if(s.verData&&s.verData.curVer)verData=s.verData;
  if(s.admRawKey&&$('adm-key')){$('adm-key').value=s.admRawKey;chkAdmin(s.admRawKey);}
  if(s.astro&&window.setAstroSt)setAstroSt(s.astro);
};
const KEY='slime_tool_v2',save=()=>{try{localStorage.setItem(KEY,JSON.stringify(getSt()));}catch(e){}},expData=()=>{const c=btoa(encodeURIComponent(JSON.stringify(getSt())));$('code-io').value=c;navigator.clipboard?.writeText(c);alert(T('expOk'));},impData=()=>{try{const c=$('code-io').value.trim();if(c){setSt(JSON.parse(decodeURIComponent(atob(c))));setLang(lang,1);save();alert(T('impOk'));}}catch(e){alert(T('impErr'));}};
window.onload=()=>{try{let s=JSON.parse(localStorage.getItem(KEY));if(s&&s.gJel===undefined)s.gJel=0;setSt(s);}catch(e){}setLang(lang,1);renderTabs();chkUtc();syncVerFromFB();};
/* === 外伝計算 (Gaiden Calculator) === */
const GAI_S_BASE = 411.24444444444447, GAI_S_STEP = 1232 / 15;
const GAI_SS_BASE = 1969.5216666666668, GAI_SS_STEP = 5908.75 / 15;
const gaiCompAtk = (rk, lv) => {
  const l = Math.max(1, Math.min(100, parseInt(lv) || 1));
  if (rk === 'S') return GAI_S_BASE + GAI_S_STEP * (l - 1);
  if (rk === 'SS') return GAI_SS_BASE + GAI_SS_STEP * (l - 1);
  return 0;
};
let gaiSt = {
  slimes: [
    { rk: 'SS', lv: 100 },
    { rk: 'SS', lv: 100 },
    { rk: 'SS', lv: 100 },
    { rk: 'SS', lv: 100 },
    { rk: 'SS', lv: 100 }
  ],
  skillSum: '14900',
  ownEffs: [{ type: 'atk', val: '0' }],
  stat: '0',
  relOwn: '0',
  relStatue: '0',
  relMask: '0',
  relBook: '0',
  bonuses: [{ val: '0' }]
};
const renderGai = () => {
  const sBox = $('gai-slimes');
  if (!sBox) return;
  sBox.innerHTML = gaiSt.slimes.map((s, i) => `
    <div class="row" style="margin-bottom:6px">
      <span style="width:24%;font-size:13px">${i + 1}体目</span>
      <select style="width:42%" onchange="gaiSt.slimes[${i}].rk=this.value;calcGai()">
        <option value="SS" ${s.rk === 'SS' ? 'selected' : ''}>SS (ジニ/コムリド)</option>
        <option value="S" ${s.rk === 'S' ? 'selected' : ''}>S (ヘマー)</option>
        <option value="NONE" ${s.rk === 'NONE' ? 'selected' : ''}>なし</option>
      </select>
      <input type="number" min="1" max="100" value="${s.lv}" style="width:30%" placeholder="Lv" oninput="gaiSt.slimes[${i}].lv=this.value;calcGai()">
    </div>
  `).join('');

  const oBox = $('gai-own-list');
  if (oBox) {
    oBox.innerHTML = gaiSt.ownEffs.map((o, i) => `
      <div class="row" style="margin-bottom:6px">
        <select style="width:40%" onchange="gaiSt.ownEffs[${i}].type=this.value;calcGai()">
          <option value="atk" ${o.type === 'atk' ? 'selected' : ''}>攻撃力 (%)</option>
          <option value="crit" ${o.type === 'crit' ? 'selected' : ''}>クリダメ (%)</option>
        </select>
        <input value="${escH(o.val)}" style="width:44%" placeholder="n (%)" oninput="gaiSt.ownEffs[${i}].val=this.value;calcGai()">
        <button class="sub" style="width:12%;padding:8px 0;color:#f87171" onclick="delGaiOwn(${i})">×</button>
      </div>
    `).join('');
  }

  const bBox = $('gai-bonus-list');
  if (bBox) {
    bBox.innerHTML = gaiSt.bonuses.map((b, i) => `
      <div class="row" style="margin-bottom:6px">
        <span style="width:36%;font-size:13px">ボーナス ${i + 1}</span>
        <input value="${escH(b.val)}" style="width:48%" placeholder="n (%)" oninput="gaiSt.bonuses[${i}].val=this.value;calcGai()">
        <button class="sub" style="width:12%;padding:8px 0;color:#f87171" onclick="delGaiBonus(${i})">×</button>
      </div>
    `).join('');
  }
};
const addGaiOwn = () => {
  gaiSt.ownEffs.push({ type: 'atk', val: '0' });
  renderGai();
  calcGai();
};
const delGaiOwn = i => {
  if (gaiSt.ownEffs.length <= 1) gaiSt.ownEffs[0] = { type: 'atk', val: '0' };
  else gaiSt.ownEffs.splice(i, 1);
  renderGai();
  calcGai();
};
const addGaiBonus = () => {
  gaiSt.bonuses.push({ val: '0' });
  renderGai();
  calcGai();
};
const delGaiBonus = i => {
  if (gaiSt.bonuses.length <= 1) gaiSt.bonuses[0] = { val: '0' };
  else gaiSt.bonuses.splice(i, 1);
  renderGai();
  calcGai();
};
const syncGaiInputs = () => {
  if ($('gai-skill')) gaiSt.skillSum = $('gai-skill').value;
  if ($('gai-stat')) gaiSt.stat = $('gai-stat').value;
  if ($('gai-rel-own')) gaiSt.relOwn = $('gai-rel-own').value;
  if ($('gai-rel-statue')) gaiSt.relStatue = $('gai-rel-statue').value;
  if ($('gai-rel-mask')) gaiSt.relMask = $('gai-rel-mask').value;
  if ($('gai-rel-book')) gaiSt.relBook = $('gai-rel-book').value;
};
const loadGaiInputs = () => {
  if ($('gai-skill')) $('gai-skill').value = gaiSt.skillSum ?? '14900';
  if ($('gai-stat')) $('gai-stat').value = gaiSt.stat ?? '0';
  if ($('gai-rel-own')) $('gai-rel-own').value = gaiSt.relOwn ?? '0';
  if ($('gai-rel-statue')) $('gai-rel-statue').value = gaiSt.relStatue ?? '0';
  if ($('gai-rel-mask')) $('gai-rel-mask').value = gaiSt.relMask ?? '0';
  if ($('gai-rel-book')) $('gai-rel-book').value = gaiSt.relBook ?? '0';
};

const calcGai = () => {
  syncGaiInputs();
  const resEl = $('gai-res');
  if (!resEl) return;

  const pct = v => {
    const n = pNum(v);
    return isNaN(n) ? 0 : n;
  };
  const mult1p = v => 1 + pct(v) / 100;

  // 1. 全ての仲間の攻撃力の合計 (%) × スライムの彫刻像 (1+n%)
  const compList = gaiSt.slimes.map(s => gaiCompAtk(s.rk, s.lv));
  const compBaseSum = compList.reduce((a, b) => a + b, 0);
  const statueMult = mult1p(gaiSt.relStatue);
  const compTotalMult = (compBaseSum / 100) * statueMult;

  // 2. 全てのスライムのスキル倍率の合計 (%)
  const skillSumPct = pct(gaiSt.skillSum);
  const skillMult = skillSumPct / 100;

  // 3. 所持効果 (攻撃力・クリダメすべて ×(1+n%) の積)
  let ownAtkMult = 1, ownCritMult = 1;
  gaiSt.ownEffs.forEach(o => {
    const m = mult1p(o.val);
    if (o.type === 'crit') ownCritMult *= m;
    else ownAtkMult *= m;
  });
  const ownTotalMult = ownAtkMult * ownCritMult;

  // 4. ステータス (1+n%)
  const statMult = mult1p(gaiSt.stat);

  // 5. 遺物の所持効果 (1+n%) & 遺物効果 (キツネの仮面・怪しい本)
  const relOwnMult = mult1p(gaiSt.relOwn);
  const maskMult = mult1p(gaiSt.relMask);
  const bookMult = mult1p(gaiSt.relBook);

  // 6. ボーナスの積 (すべて攻撃力 ×(1+n%) の積)
  let bonusMult = 1;
  gaiSt.bonuses.forEach(b => { bonusMult *= mult1p(b.val); });

  const totalMult = compTotalMult * skillMult * ownTotalMult * statMult * relOwnMult * maskMult * bookMult * bonusMult;

  resEl.innerHTML =
    `<b>【外伝 総合火力倍率】</b><br>` +
    `<span style="font-size:18px;color:#34d399;font-weight:800">${fNum(totalMult)}x</span><br><br>` +
    `仲間攻撃力合計: <b>${compBaseSum.toFixed(2)}%</b> (彫刻像込: <b>${fNum(compTotalMult)}x</b>)<br>` +
    `固有スキル合計: <b>${fNum(skillSumPct)}%</b> (<b>${fNum(skillMult)}x</b>)<br>` +
    `所持効果積: <b>${fNum(ownTotalMult)}x</b> (攻撃:${fNum(ownAtkMult)}x / クリ:${fNum(ownCritMult)}x)<br>` +
    `ステータス: <b>${fNum(statMult)}x</b> / 遺物所持: <b>${fNum(relOwnMult)}x</b><br>` +
    `キツネの仮面: <b>${fNum(maskMult)}x</b> / 怪しい本: <b>${fNum(bookMult)}x</b><br>` +
    `ボーナス積: <b>${fNum(bonusMult)}x</b>`;
  save();
};

const initGaiden = () => {
  loadGaiInputs();
  renderGai();
  calcGai();
};

// 多言語・ヘルプ・画面遷移・保存/復元のフック拡張
I18N.ja.gaiden = '外伝計算';
I18N.en.gaiden = 'Gaiden Calc';
I18N.zh.gaiden = '外傳計算';
I18N.ko.gaiden = '외전 계산';
HELP_TXT.gaiden = [
  '外伝計算',
  '1〜5体目のスライムランク(S/SS)とLvから仲間の攻撃力合計を算出し、固有スキル合計・所持効果(攻撃/クリダメ)・ステータス・遺物所持効果・遺物効果(彫刻像/キツネの仮面/怪しい本)・ボーナスの積をすべて掛け合わせて外伝の総合火力倍率を計算します。'
];

const _origSetLang = setLang;
setLang = (l, skip) => {
  _origSetLang(l, true);
  if ($('b-gaiden')) $('b-gaiden').textContent = T('gaiden');
  if ($('t-gaiden')) $('t-gaiden').textContent = T('gaiden');
  if (!skip) save();
};

const _origGo = go;
go = v => {
  if (v === 'gaiden') {
    ['home','magic','gear','crystal','stage','gacha','astro','calc','memo','chat','inq','ver','gaiden'].forEach(id => {
      const el = $('v-' + id);
      if (el) el.classList.toggle('hide', id !== 'gaiden');
    });
    initGaiden();
    return;
  }
  const gv = $('v-gaiden');
  if (gv) gv.classList.add('hide');
  _origGo(v);
};


const _origGetSt = getSt;
getSt = () => {
  syncGaiInputs();
  const base = _origGetSt();
  base.gaiSt = gaiSt;
  return base;
};

const _origSetSt = setSt;
setSt = s => {
  _origSetSt(s);
  if (s && s.gaiSt) {
    gaiSt = Object.assign({
      slimes: [
        { rk: 'SS', lv: 100 }, { rk: 'SS', lv: 100 }, { rk: 'SS', lv: 100 },
        { rk: 'SS', lv: 100 }, { rk: 'SS', lv: 100 }
      ],
      skillSum: '14900',
      ownEffs: [{ type: 'atk', val: '0' }],
      stat: '0', relOwn: '0', relStatue: '0', relMask: '0', relBook: '0',
      bonuses: [{ val: '0' }]
    }, s.gaiSt);
    loadGaiInputs();
    renderGai();
  }
};
