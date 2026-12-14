const TR_UI={
 'スライム伝説 統合ツール':['Slime Legend Integrated Tool','史萊姆傳說 整合工具','슬라임 전설 통합 툴'],
 'マジック理論値':['Magic Item','魔法物品理論值','마법 아이템 이론치'],
 '武具理論値':['Divine Instrument','神器理論值','신기 이론치'],
 '水晶ラッシュ (426~)':['Crystal Rush (426+)','水晶衝刺 (426~)','수정 러시 (426~)'],
 'ボスHP推定':['Boss HP Estimator','首領HP推算','보스 HP 추정'],
 '黄金の錬金釜':['Gold Alchemy Cauldron','黃金煉金釜','황금 연금술 솥'],
 '占星術最適化':['Astrology Optimizer','占星術最佳化','점성술 최적화'],
 '計算機 (拡張付)':['Calculator (Adv.)','計算機 (擴充版)','계산기 (확장)'],
 'メモ帳':['Notepad','記事本','메모장'],
 '発行＆コピー':['Export & Copy','產生並複製','발행 및 복사'],
 'コード復元':['Restore Code','還原代碼','코드 복원'],
 '引き継ぎコード出力 / 貼り付けて復元':['Export / Paste transfer code to restore','匯出 / 貼上繼承碼還原','인계 코드 출력 / 붙여넣기 복원']
};

const TR_CONSTS={
 'ニュービー座':['Novice','新手座','뉴비자리'],
 '素早い鳥座':['Swift Bird','迅捷鳥座','재빠른 새자리'],
 '疲れた労働者座':['Exhausted Worker','疲憊勞工座','피곤한 노동자자리'],
 'スライム座':['Slime','史萊姆座','슬라임자리'],
 'S座':['S','S座','S자리'],
 '大人しいネコ座':['Gentle Cat','溫馴貓咪座','얌전한 고양이자리'],
 '青い鳥座':['Blue Bird','青鳥座','파랑새자리'],
 '雨の日座':['Rainy Day','雨天座','비 오는 날자리'],
 '怒り座':['Fury','憤怒座','분노자리'],
 'お金に目がくらんだニュービー座':['Money-grubbing Newbie','見錢眼開新手座','돈에 눈이 먼 뉴비자리'],
 'ダンベル座':['Dumbbells','啞鈴座','아령자리'],
 '偉大な鶏座':['Greatest Chicken','偉大公雞座','위대한 닭자리'],
 '恋に落ちたネコ座':['Lovesick Cat','戀愛貓咪座','사랑에 빠진 고양이자리'],
 '三角フラスコ座':['Erlenmeyer','三角燒瓶座','삼각플라스크자리'],
 '馬車の車輪座':['Chariot Wheel','馬車車輪座','마차 바퀴자리'],
 '漏斗座':['Funnel','漏斗座','깔때기자리'],
 '石ころ座':['Pebble','小石子座','돌멩이자리'],
 '強力な老人座':['Powerful Elder','強力老人座','강력한 노인자리'],
 '煌めく力座':['Brilliant Power','閃耀之力座','반짝이는 힘자리'],
 '握り合った手座':['Joined Hands','緊握雙手座','맞잡은 손자리'],
 '輝くゼリー座':['Sparkling Jelly','閃耀果凍座','빛나는 젤리자리']
};
const TR_SLIMES={
 'ゼウス':['Zeus','宙斯','제우스'],
 'ハデス':['Hades','黑帝斯','하데스'],
 'ジョーカー':['Joker','小丑','조커'],
 'カフェイン':['Caffeine','咖啡因','카페인'],
 'イグニス':['Ignis','伊格尼斯','이그니스'],
 'ヒーロー':['Hero','英雄','히어로'],
 'バニー':['Bunny','邦妮','버니'],
 'ゴースト':['Ghost','幽靈','고스트'],
 'オルニス':['Ornis','奧尼斯','오르니스'],
 '鉱夫':['Miner','礦工','광부'],
 'メカ':['Mecha','機甲','메카'],
 'ペンギン':['Penguin','企鵝','펭귄'],
 'クロービー':['Crobi','克羅比','크로비'],
 'メリッサ':['Melissa','梅麗莎','멜리사'],
 'デバ':['Deva','提婆','데바'],
 'オステオン':['Osteon','奧斯特恩','오스테온'],
 'ピエロ':['Clown','小丑','피에로'],
 'ピザボーイ':['Pizza Boy','披薩男孩','피자보이'],
 'イエティ':['Yeti','雪人','예티'],
 'コバロス':['Kobalus','科巴洛斯','코바로스'],
 'ダッキー':['Ducky','達奇','더키'],
 'ママ':['Mama','媽媽','엄마'],
 'パパ':['Papa','爸爸','아빠'],
 'レオン':['Cowardly Lion','膽小獅','레온'],
 'ベルカ':['Belka','貝爾卡','벨카'],
 'スラッガー':['Slugger','強打者','슬러거'],
 'ブリニ':['Blini','布里尼','블리니'],
 'ボロちゃん':['Stitches','縫補怪','보로'],
 'ケトス':['Ketos','刻托斯','케토스'],
 'ドラゴ':['Drago','德拉戈','드라고'],
 'ラブニャン':['Lovecat','愛心貓','러브냥'],
 'カササギ':['Magpie','喜鵲','까치'],
 'ロビン':['Robin','羅賓','로빈'],
 'オオガ':['Ooga','烏加','우가'],
 '月ウサギ':['Moon Rabbit','月兔','달토끼'],
 'ゾンビスタイン':['Zombstein','殭屍斯坦','좀비스타인'],
 'アリ':['Ali','阿里','알리'],
 'ルドルフ4世':['Rudolph IV','魯道夫四世','루돌프 4세'],
 '紳士':['Gent','紳士','신사'],
 'ラボフ':['Labov','拉博夫','라보프'],
 'ポセイドン':['Poseidon','波塞頓','포세이돈'],
 'ツバメ':['Swallow','燕子','제비'],
 'メロニ':['Meloni','梅洛妮','멜로니'],
 'トッケビ':['Dokkaebi','鬼怪','도깨비'],
 'ケロ':['Croak','呱呱','케로'],
 'ターキ':['Tarki','塔基','터키'],
 'モール':['Mort','莫爾特','모르트'],
 'ブリキの木こり':['Woodman','錫樵夫','양철 나무꾼'],
 'ゴードン':['Gordon','戈登','고든'],
 'セイバー':['Saber','軍刀','세이버'],
 'タオ':['Tao','道','타오'],
 '豊作の王':['Harvest King','豐收之王','풍작의 왕'],
 'スカー':['Scar','刀疤','스카'],
 'モリー':['Molly','茉莉','몰리'],
 'ヴァイパー':['Viper','毒蛇','바이퍼'],
 'カポ':['Capo','卡波','카포'],
 'クロニャン':['Kuronyan','黑貓','쿠로냥'],
 'ユニ':['Uni','尤尼','유니'],
 'グレツキー':['Gretzky','格雷茨基','그레츠키'],
 'レオニダス':['Leonidas','列奧尼達','레오니다스'],
 'クタン':["C'Than, The Ineffable",'克坦','크탄'],
 'ラムセス':['Ramesses','拉美西斯','람세스'],
 'グラフィ':['Graffi','塗鴉','그래피'],
 '悟空':['Wukong','悟空','오공'],
 'スカーレット':['Scarlet','史嘉蕾','스칼렛'],
 'サクラ':['Sakura','櫻花','사쿠라'],
 'ヴラド':['Vlad','弗拉德','블라드'],
 'カシム':['Qasim','卡西姆','카심'],
 'ジンジェル':['Gingel','薑餅','진젤'],
 'シャイン':['Shine','閃耀','샤인'],
 'ゼロン':['Zeron','澤隆','제론'],
 '赤兎':['Red Hare','赤兔','적토'],
 'パラディン':['Paladin','聖騎士','팔라딘'],
 '族長':['Chieftain','族長','족장'],
 'スウィーティー':['Sweetie','甜心','스위티'],
 'ティンバー':['Timber','木材','팀버'],
 'シャーキー':['Sharky','鯊奇','샤키'],
 'メデューサ':['Medusa','梅杜莎','메두사'],
 '桃の仙人':['Celestial Peach','桃仙人','복숭아 신선'],
 'アストリー':['Astrie','阿斯特里','아스트리'],
 'サーパイン':['Serpine','瑟派因','서파인'],
 'アク':['Aku','阿庫','아쿠'],
 'アンバー':['Amber','琥珀','앰버'],
 'サンタ':['Santa','聖誕老人','산타'],
 '農夫':['Farmer','農夫','농부'],
 'イチ':['Happy','快樂','해피']
};
const TR_NAMES={
 // 仲間 (Companions)
 'アイアンフロッグ':['Steel Frog','鋼鐵青蛙','강철 개구리'],
 'ホーク':['Bogie','波吉','보기'],
 'コイル':['Coil','線圈','코일'],
 'アイスフロッグ':['Ice Frog','冰霜青蛙','얼음 개구리'],
 'ジニ':['Djini','精靈','지니'],
 'ボビー':['Buddy-Bro','巴迪兄弟','버디 브로'],
 'エボニー':['Ebony','烏木','에보니'],
 'スノー':['Snow','雪球','스노우'],
 'トード':['Toad','蟾蜍','두꺼비'],
 'ハンマー':['Hammer','鐵鎚','해머'],
 'ボルト':['Volt','伏特','볼트'],
 'スパイキー':['Spiky','尖刺','스파이키'],
 'ホワイト':['White','小白','화이트'],
 'シンバ':['Simba','辛巴','심바'],
 'カムレード':['Comrade','戰友','동지'],
 '青い鳥':['The Blue Bird','青鳥','파랑새'],
 'クリスピー':['Crisp','酥脆','크리스프'],
 'ニッキー':['Nicky','尼基','니키'],
 'ゴールドバーグ':['Goldberg','戈德堡','골드버그'],
 'ブチ':['Spot','斑點','점박이'],
 'アルパイン':['Alpine','阿爾卑斯','알파인'],
 'ピンキー':['Pinky','粉紅','핑키'],
 'カブトムシ':['Beetle','獨角仙','장수풍뎅이'],
 'バッタ':['Crink','蟋蟀','크링크'],
 'レッドフィン':['Redfin','紅鰭魚','레드핀'],
 'カタツムリ(R)':['Shroomy','蘑菇蝸牛','버섯 달팽이'],
 'プリンス':['Prince','王子','왕자'],
 'チャーピー':['Chirpy','啾啾','처피'],
 'サファイア':['Bluish','藍蝙蝠','블루이시'],
 'ドロシー':['Dorothea','桃樂絲','도로시'],
 'ゴキブリ':['Blink','布林크','블링크'],
 'カタツムリ(UC)':['Slowy','慢吞吞','슬로위'],
 'ゴブリン':['Goblin','哥布林','고블린'],
 'デカバディ':['Big-Buddy','大巴迪','빅 버디'],
 'ニワトリ':['Chicken','小雞','닭'],
 'ネコ':['Catty','小貓','캐티'],
 'コウモリ':['Batty','小蝙蝠','배티'],
 'バディ':['Buddy','巴迪','버디'],
 'アイアンフィッシュ':['Iron Fish','鋼鐵魚','아이언 피쉬'],
 'ボーンフィッシュ':['Bone Fish','骨頭魚','본 피쉬'],
 'ガエル':['Gael','蓋爾','가엘'],
 'ジョー':['Joe','喬','조'],
 'ストライプ':['Stripe','條紋','스트라이프'],
 'アマガエル':['Rain Frog','雨蛙','청개구리'],
 'モンスターフィッシュ':['Monster Fish','怪物魚','몬스터 피쉬'],
 'エルダー':['Elder','長老','엘더'],
 'ゲルド':['Gerd','格爾德','게르드'],
 'イギーニ':['Igini','伊吉尼','이기니'],
 // スキル (Skills)
 'オムニスライム':['Omnislime','全能史萊姆','옴니슬라임'],
 'アンデッドキング':['Undead King','不死之王','언데드 킹'],
 '邪悪な技巧':['Wicked Prowess','邪惡技巧','사악한 기교'],
 '粘液の体':['Viscous Body','黏液之軀','점액의 몸'],
 '天罰':['Smiting','天罰','천벌'],
 '狐火':['Foxfire','狐火','여우불'],
 'ウォリアーブレイカー':['Warrior Breaker','戰士破壞者','워리어 브레이커'],
 'クジラの舞':['Whale Dance','鯨魚之舞','고래의 춤'],
 '地獄の王':['Lord of Hell','地獄之王','지옥의 왕'],
 '輝く彗星':['Irradiating Comet','耀眼彗星','빛나는 혜성'],
 '黒雲':['Dark Clouds','黑雲','먹구름'],
 'ブリザード':['Blizzard','暴風雪','블리자드'],
 'バードストライク':['Bird Strike','飛鳥衝擊','버드 스트라이크'],
 '恐怖':['Terrify','恐懼','공포'],
 '爆弾スライム':['Detonative Slime','炸彈史萊姆','폭탄 슬라임'],
 'パイロキネシス':['Pyrokinesis','念力控火','파이로키네시스'],
 '悪霊召喚':['Summon Evil Spirit','召喚惡靈','악령 소환'],
 'コウモリ爆撃機':['Bat Bombardier','蝙蝠轟炸機','박쥐 폭격기'],
 'メテオスウォーム':['Meteor Swarm','流星群','메테오 스웜'],
 'ゴブリン軍団':['Goblin Troops','哥布林軍團','고블린 군단'],
 'ヒドラ召喚':['Summon Hydra','召喚九頭蛇','히드라 소환'],
 '死神':['Reaper','死神','사신'],
 '稲妻':['Lightning Strikes','閃電打擊','벼락'],
 'スライムプレス':['Slimy Press','史萊姆重壓','슬라임 프레스'],
 '激怒':['Rage','狂怒','격노'],
 '卵投げ':['Egg Throw','投擲雞蛋','달걀 던지기'],
 'マジックコイン':['Magic Coin','魔法硬幣','매직 코인'],
 'バトルスフィア':['Battlesphere','戰鬥球體','배틀 스피어']
};

const TR_AREAS={
 'モンスターの森':['Forest of Monsters','怪物森林','몬스터의 숲'],
 'スライムの沼':['Swamp of Slimes','史萊姆沼澤','슬라임의 늪'],
 'ゴブリンの洞窟':['Goblin Cave','哥布林洞穴','고블린 동굴'],
 '骨の荒野':['Bone Wasteland','白骨荒野','뼈의 황무지'],
 '古代遺跡':['Ancient Ruins','古代遺跡','고대 유적'],
 '溶岩地帯':['Lava Zone','熔岩地帶','용암 지대'],
 '氷結の谷':['Frozen Valley','冰封山谷','빙결의 계곡'],
 '闇の森':['Dark Forest','黑暗森林','어둠의 숲'],
 '天空の城':['Sky Castle','天空之城','천공의 성'],
 '魔王城':['Demon King Castle','魔王城','마왕성'],
 '深淵の迷宮':['Abyss Labyrinth','深淵迷宮','심연의 미궁'],
 '星屑の聖域':['Stardust Sanctuary','星塵聖域','별부스러기 성역'],
 '終焉の地':['Land of Demise','終焉之地','종언의 땅'],
 '神々の庭':['Garden of Gods','諸神庭園','신들의 정원'],
 '混沌の狭間':['Chaos Rift','混沌狹縫','혼돈의 틈새']
};

const ALL_DICT=Object.assign({},TR_UI,TR_CONSTS,TR_SLIMES,TR_NAMES,TR_AREAS);
const SORTED_KEYS=Object.keys(ALL_DICT).sort((a,b)=>b.length-a.length);

function trText(str,lang){
 if(lang==='ja'||!str)return str;
 const idx=lang==='en'?0:lang==='zh'?1:2;
 let out=str;
 for(const k of SORTED_KEYS){
  if(out.includes(k)){
   const rep=ALL_DICT[k][idx];
   if(rep)out=out.split(k).join(rep);
  }
 }
 return out;
}

let trLock=false;
function trAll(){
 if(trLock)return;
 trLock=true;
 try{
  const lang=curLang||'ja';
  const sel=$('lang-sel');
  if(sel&&sel.value!==lang)sel.value=lang;
  const io=$('io-txt');
  if(io){
   const phJa='引き継ぎコード出力 / 貼り付けて復元';
   io.placeholder=lang==='ja'?phJa:trText(phJa,lang);
  }
  const app=$('app');
  if(!app)return;
  const w=document.createTreeWalker(app,NodeFilter.SHOW_TEXT,null,false);
  let nd;
  while((nd=w.nextNode())){
   if(!nd._ja)nd._ja=nd.nodeValue;
   if(nd._ja.trim()){
    const next=lang==='ja'?nd._ja:trText(nd._ja,lang);
    if(nd.nodeValue!==next)nd.nodeValue=next;
   }
  }
 }finally{trLock=false}
}

function setLang(l){
 curLang=l;
 localStorage.setItem('slime_lang',l);
 const act=document.querySelector('.view.act');
 if(act&&act.id!=='v-home')go(act.id);
 else trAll();
}

window.addEventListener('DOMContentLoaded',()=>{
 const sel=$('lang-sel');
 if(sel)sel.value=curLang;
 trAll();
 const obs=new MutationObserver(()=>{if(!trLock)trAll()});
 const app=$('app');
 if(app)obs.observe(app,{childList:true,subtree:true});
});
