const A_RAR=['コモン','アンコモン','レア','エピック','レジェンダリー','神話','超越','古代'],A_TYP=['森','村','空','魔王城'];
const A_SLIMES=[
['アーク','A','森',1],['イチ','A','魔王城',1],['スラッガー','A','村',1],['天桃','A','空',1],
['セルフィン','S','村',1],['アストリエ','S','空',1],['オルニス','S','村',1],['アンバー','S','魔王城',1],['サンタ','S','空',1],['農民','S','森',1],['ラブニャン','S','森',1],['ケトス','S','村',1],['ドラゴ','S','空',1],['カササギ','S','空',1],['ベルカ','S','森',1],['ボロちゃん','S','魔王城',1],['ブリニ','S','村',1],['ママ','S','森',1],['パパ','S','森',1],['レオン','S','村',1],['イエティ','S','魔王城',1],['ピザボーイ','S','村',1],['ピエロ','S','魔王城',1],
['赤兎','SS','魔王城',1],['パラディン','SS','空',1],['メリッサ','SS','森',1],['コバロス','SS','村',1],['クロービー','SS','魔王城',1],['デバ','SS','空',1],['オステオン','SS','魔王城',1],['ゴースト','SS','空',1],['メカ','SS','森',1],['ペンギン','SS','村',1],['イグニス','SS','空',1],['ヒーロー','SS','魔王城',1],['バニー','SS','空',1],['鉱夫','SS','魔王城',1],['紳士','SS','村',1],['ツバメ','SS','森',1],['ポセイドン','SS','魔王城',1],['ラボフ','SS','村',1],['月ウサギ','SS','空',1],['ゾンビスタイン','SS','魔王城',1],['アリ','SS','魔王城',1],['ルドルフ4世','SS','空',1],['タオ','SS','空',1],['豊作の王','SS','村',1],['ロビン','SS','森',1],['オオガ','SS','森',1],['ケロ','SS','森',1],['ブリキの木こり','SS','魔王城',1],['ゴードン','SS','村',1],['セイバー','SS','空',1],
['メロニ','SS','森',1],['トッケビ','SS','村',1],['モール','SS','魔王城',1],['ターキ','SS','森',1],['グレツキー','SS','村',1],['ヴァイパー','SS','森',1],['ユニ','SS','魔王城',1],['クロニャン','SS','森',1],['カポ','SS','村',1],['ゼロン','SS','空',1],['シャイン','SS','空',1],['スカー','SS','村',1],['ダッキー','SS','魔王城',1],['モリー','SS','空',1],['ヴラド','SS','魔王城',1],['カシム','SS','空',1],['ジンジェル','SS','村',1],['グラフィ','SS','村',1],['サクラ','SS','森',1],['スカーレット','SS','魔王城',1],['悟空','SS','空',1],['スウィーティー','SS','村',1],['ティンバー','SS','森',1],['シャーキー','SS','森',1],['メデューサ','SS','魔王城',1],['族長','SS','森',1],['ジョーカー','SS','魔王城',1],['カフェイン','SS','村',1],
['レオニダス','SSS','魔王城',1],['ラムセス','SSS','村',1],['クタン','SSS','空',1],['ゼウス','SSS','空',1],['ハデス','SSS','魔王城',1]
];
const A_SKILLS=[
['魔法の球体','コモン',8],['コインミサイル','コモン',7],['スライムプレス','コモン',6],
['憤怒','アンコモン',10],['エッグスロー','アンコモン',5],['雷','アンコモン',6],
['死神','レア',11],['ヒドラ召喚','レア',10],['ゴブリン突撃隊','レア',12],
['メテオ','エピック',9],['爆弾コウモリ','エピック',10],['爆弾スライム','エピック',12],
['発火','レジェンダリー',13],['悪霊召喚','レジェンダリー',14],['威嚇','レジェンダリー',10],
['バードアタック','神話',13],['雪嵐','神話',11],['黒雲','神話',15],
['輝く彗星','超越',14],['魔王降臨','超越',90],['勇士破壊者','超越',15],['鬼火','超越',16],['クジラの踊り','超越',55],
['邪悪な技巧','古代',6],['粘性アップ','古代',7],['強打','古代',20],['スーパースライム','古代',6],['アンデッドの王','古代',999]
];
const A_COMPS=[
['バーディー','コモン',['鳥類']],['チッキー','コモン',['鳥類','ニワトリ']],['ニャオ','コモン',['ネコ']],['ベティ','コモン',['コウモリ']],['ビッグバーディー','コモン',['鳥類','ワシ']],['ゴブリン','コモン',['ゴブリン']],
['ノロリ','アンコモン',['カタツムリ']],['クロギ','アンコモン',['虫']],['ドローシア','アンコモン',['ネコ']],['ブルー','アンコモン',['コウモリ']],['ノッス','アンコモン',['鳥類']],['プリンス','アンコモン',['カエル']],
['ミロギ','レア',['虫']],['アカサカナ','レア',['魚']],['シュロ','レア',['カタツムリ']],['ビートル','レア',['虫']],['プリッキー','レア',['ネコ']],['アルピ','レア',['鳥類','ニワトリ']],
['ニッキー','エピック',['カタツムリ']],['キンギョ','エピック',['魚']],['シマニャン','エピック',['ネコ']],['クリスピー','エピック',['鳥類','ニワトリ']],['青い鳥','エピック',['鳥類']],['コムリド','エピック',['ゴブリン']],
['スパイキー','レジェンダリー',['カタツムリ']],['シロッチ','レジェンダリー',['鳥類','ニワトリ']],['シンバ','レジェンダリー',['ネコ']],['ボルト','レジェンダリー',['コウモリ']],['ガマ','レジェンダリー',['カエル']],['ヘマー','レジェンダリー',['ゴブリン']],
['スノウ','神話',['鳥類']],['クロッチ','神話',['鳥類','ニワトリ']],['バーディーの兄貴','神話',['鳥類','ワシ']],['コイル','神話',['コウモリ']],['アイスロッグ','神話',['カエル']],['ジニ','神話',['オーク']],
['ボギー','超越',['鳥類','ワシ']],['鉄ガエル','超越',['カエル']],['イギニ','超越',['オーク']],['怪物魚','超越',['魚','怪物魚']],['ビッゴロギ','超越',['虫']],['ゲルド','超越',['鳥類']],
['ジョー','古代',['オーク']],['ジムグリガエル','古代',['カエル']],['ストライプ','古代',['鳥類']],['ゲール','古代',['オーク']],['骨魚','古代',['魚','怪物魚']],['鉄魚','古代',['魚','怪物魚']]
];
const A_CONSTS=[
{id:'newbie',name:'ニュービー座',bonus:'直接スキルDMG+500%',stars:[
  {s:'α',t:'slime',eff:'basic',max:1,req:{nm:'アーク'}},
  {s:'β',t:'skill',eff:'s_own',max:1,req:{nm:'魔法の球体'}}
]},
{id:'swift',name:'素早い鳥座',bonus:'鳥の仮面+50%',stars:[
  {s:'α',t:'slime',eff:'uniq',max:100,req:{nm:'オルニス',lv:100}},
  {s:'β',t:'comp',eff:'c_own',max:100,req:{rar:'コモン',tag:'鳥類',lv:100}},
  {s:'γ',t:'comp',eff:'c_own',max:100,req:{rar:'アンコモン',tag:'鳥類',lv:100}},
  {s:'δ',t:'comp',eff:'c_own',max:100,req:{rar:'レア',tag:'鳥類',lv:100}},
  {s:'ε',t:'comp',eff:'c_own',max:100,req:{rar:'超越',tag:'鳥類',lv:1}},
  {s:'ζ',t:'comp',eff:'tag_鳥類',max:1,req:{rar:'超越'}}
]},
{id:'worker',name:'疲れた労働者座',bonus:'ATK+300%, 仲間基本DMG+700%',stars:[
  {s:'α',t:'skill',eff:'s_own',max:100,req:{rar:'コモン',lv:100}},
  {s:'β',t:'skill',eff:'s_own',max:100,req:{rar:'アンコモン',lv:100}},
  {s:'γ',t:'skill',eff:'pick',max:100,req:{rar:'レア',lv:100}},
  {s:'δ',t:'skill',eff:'s_own',max:100,req:{rar:'エピック',lv:100}},
  {s:'ε',t:'skill',eff:'cd',max:100,req:{rar:'レジェンダリー',lv:100}},
  {s:'ζ',t:'slime',eff:'uniq',max:100,req:{nm:'鉱夫',lv:100}},
  {s:'η',t:'skill',eff:'s_dir',max:100,req:{rar:'超越',lv:1}}
]},
{id:'slime',name:'スライム座',bonus:'スライム基本DMG+3000%',stars:[
  {s:'α',t:'slime',eff:'basic',max:100,req:{typ:'森',lv:50}},
  {s:'β',t:'slime',eff:'basic',max:100,req:{typ:'村',lv:50}},
  {s:'γ',t:'skill',eff:'s_own',max:100,req:{nm:'スライムプレス',lv:50}},
  {s:'δ',t:'slime',eff:'basic',max:100,req:{typ:'空',lv:50}},
  {s:'ε',t:'skill',eff:'s_own',max:100,req:{nm:'爆弾スライム',lv:50}},
  {s:'ζ',t:'slime',eff:'basic',max:100,req:{lv:100}},
  {s:'η',t:'slime',eff:'basic',max:100,req:{typ:'魔王城',lv:50}}
]},
{id:'sgrade',name:'S座',bonus:'S等級固有スキルDMG+5000%',stars:[
  {s:'α',t:'slime',eff:'promo_s',max:50,req:{rar:'S',lv:100}},
  {s:'β',t:'slime',eff:'promo_s',max:50,req:{rar:'S',lv:100}},
  {s:'γ',t:'slime',eff:'promo_s',max:50,req:{rar:'S',lv:100}},
  {s:'δ',t:'slime',eff:'promo_s',max:50,req:{rar:'S',lv:100}},
  {s:'ε',t:'slime',eff:'promo_s',max:50,req:{rar:'S',lv:100}},
  {s:'ζ',t:'slime',eff:'promo_s',max:50,req:{rar:'S',lv:100}}
]},
{id:'gcat',name:'大人しいネコ座',bonus:'ネコ仲間1匹ごとにATK+50%',stars:[
  {s:'α',t:'comp',eff:'c_atk',max:100,req:{rar:'コモン',tag:'ネコ'}},
  {s:'β',t:'comp',eff:'c_atk',max:100,req:{rar:'アンコモン',tag:'ネコ'}},
  {s:'γ',t:'comp',eff:'c_atk',max:100,req:{rar:'レア',tag:'ネコ'}},
  {s:'δ',t:'comp',eff:'c_own',max:100,req:{rar:'エピック',tag:'ネコ'}},
  {s:'ε',t:'comp',eff:'c_own',max:100,req:{rar:'レジェンダリー',tag:'ネコ'}},
  {s:'ζ',t:'comp',eff:'tag_ネコ',max:1,req:{rar:'神話'}},
  {s:'η',t:'comp',eff:'tag_ネコ',max:1,req:{rar:'超越'}},
  {s:'θ',t:'slime',eff:'basic',max:100,req:{typ:'村',lv:100}}
]},
{id:'bbird',name:'青い鳥座',bonus:'鳥仲間1匹ごとにバードアタック+400%',stars:[
  {s:'α',t:'skill',eff:'cd',max:100,req:{nm:'バードアタック',lv:50}},
  {s:'β',t:'skill',eff:'s_own',max:100,req:{nm:'エッグスロー',lv:100}},
  {s:'γ',t:'comp',eff:'c_own',max:100,req:{tag:'鳥類',lv:100}},
  {s:'δ',t:'comp',eff:'c_own',max:100,req:{tag:'鳥類',lv:100}},
  {s:'ε',t:'comp',eff:'c_own',max:100,req:{tag:'鳥類',lv:100}},
  {s:'ζ',t:'comp',eff:'c_own',max:100,req:{tag:'鳥類',lv:100}}
]},
{id:'rainy',name:'雨の日座',bonus:'黒雲装着時カエルATK+300%',stars:[
  {s:'α',t:'comp',eff:'c_atk',max:100,req:{rar:'アンコモン',tag:'カエル'}},
  {s:'β',t:'comp',eff:'c_atk',max:100,req:{rar:'レジェンダリー',tag:'カエル'}},
  {s:'γ',t:'comp',eff:'c_own',max:100,req:{rar:'神話',tag:'カエル'}},
  {s:'δ',t:'comp',eff:'c_own',max:100,req:{rar:'超越',tag:'カエル'}},
  {s:'ε',t:'comp',eff:'tag_カエル',max:1,req:{tag:'カタツムリ',lv:100}},
  {s:'ζ',t:'skill',eff:'s_dir',max:100,req:{nm:'黒雲'}}
]},
{id:'fury',name:'怒り座',bonus:'全配置時ATK+1000%',stars:[
  {s:'α',t:'skill',eff:'s_dir',max:100,req:{nm:'雷',lv:100}},
  {s:'β',t:'skill',eff:'cd',max:100,req:{nm:'憤怒',lv:100}},
  {s:'γ',t:'skill',eff:'s_dir',max:100,req:{nm:'ゴブリン突撃隊',lv:100}},
  {s:'δ',t:'skill',eff:'s_dir',max:100,req:{rar:'レジェンダリー',lv:20}},
  {s:'ε',t:'skill',eff:'s_dir',max:100,req:{nm:'輝く彗星',lv:20}}
]},
{id:'mgnewbie',name:'お金に目がくらんだニュービー座',bonus:'ゴールド獲得+200%',stars:[
  {s:'α',t:'skill',eff:'s_own_sp',max:20,req:{rar:'コモン'}},
  {s:'β',t:'skill',eff:'s_own_sp',max:20,req:{rar:'アンコモン'}},
  {s:'γ',t:'comp',eff:'c_own_sp',max:20,req:{rar:'コモン'}},
  {s:'δ',t:'comp',eff:'c_own_sp',max:20,req:{rar:'アンコモン'}},
  {s:'ε',t:'slime',eff:'basic_sp',max:10,req:{nm:'豊作の王'}}
]},
{id:'dumbbells',name:'ダンベル座',bonus:'HP+20%',stars:[
  {s:'α',t:'skill',eff:'cd_sp',max:20,req:{rar:'エピック'}},
  {s:'β',t:'comp',eff:'c_atk_sp',max:20,req:{rar:'レジェンダリー'}},
  {s:'γ',t:'slime',eff:'promo_sp',max:10,req:{lv:50}},
  {s:'δ',t:'skill',eff:'cd_sp',max:20,req:{rar:'レジェンダリー'}},
  {s:'ε',t:'comp',eff:'c_atk_sp',max:20,req:{rar:'エピック'}},
  {s:'ζ',t:'slime',eff:'promo_sp',max:10,req:{lv:50}}
]},
{id:'gchicken',name:'偉大な鶏座',bonus:'オルニス装着時ニワトリATK+100%',stars:[
  {s:'α',t:'comp',eff:'c_own',max:100,req:{lv:100}},
  {s:'β',t:'comp',eff:'c_own',max:100,req:{lv:100}},
  {s:'γ',t:'comp',eff:'c_own_sp',max:20,req:{lv:100}},
  {s:'δ',t:'comp',eff:'c_atk_sp',max:20,req:{lv:100}},
  {s:'ε',t:'comp',eff:'c_atk_sp',max:20,req:{lv:100}}
]},
{id:'lovecat',name:'恋に落ちたネコ座',bonus:'ネコ所持効果+(ラブニャンLv×1%)',stars:[
  {s:'α',t:'comp',eff:'c_own',max:100,req:{lv:100}},
  {s:'β',t:'comp',eff:'c_own',max:100,req:{lv:100}},
  {s:'γ',t:'comp',eff:'c_own_sp',max:20,req:{lv:100}},
  {s:'δ',t:'comp',eff:'c_atk_sp',max:20,req:{lv:100}},
  {s:'ε',t:'comp',eff:'c_atk_sp',max:20,req:{lv:1}}
]},
{id:'flask',name:'三角フラスコ座',bonus:'研究時間減少+0.05',stars:[
  {s:'α',t:'skill',eff:'s_own',max:100,req:{lv:100}},
  {s:'β',t:'slime',eff:'basic',max:100,req:{rar:'SS'}},
  {s:'γ',t:'slime',eff:'basic',max:100,req:{rar:'SS'}},
  {s:'δ',t:'skill',eff:'s_own',max:100,req:{lv:100}},
  {s:'ε',t:'slime',eff:'basic',max:100,req:{lv:200}},
  {s:'ζ',t:'comp',eff:'c_own',max:100,req:{lv:100}}
]},
{id:'wheel',name:'馬車の車輪座',bonus:'略奪報酬+5%',stars:[
  {s:'α',t:'comp',eff:'c_own',max:100,req:{tag:'コウモリ',lv:100}},
  {s:'β',t:'slime',eff:'basic',max:100,req:{typ:'空'}},
  {s:'γ',t:'slime',eff:'promo',max:50,req:{typ:'森'}},
  {s:'δ',t:'slime',eff:'promo',max:50,req:{typ:'魔王城'}},
  {s:'ε',t:'comp',eff:'c_own',max:100,req:{lv:50}},
  {s:'ζ',t:'slime',eff:'basic',max:100,req:{typ:'空'}},
  {s:'η',t:'slime',eff:'basic_sp',max:10,req:{typ:'魔王城'}}
]},
{id:'funnel',name:'漏斗座',bonus:'エリクサー獲得+5%',stars:[
  {s:'α',t:'slime',eff:'promo',max:50,req:{lv:200}},
  {s:'β',t:'slime',eff:'promo',max:50,req:{lv:200}},
  {s:'γ',t:'slime',eff:'promo',max:50,req:{lv:200}},
  {s:'δ',t:'slime',eff:'promo_sp',max:10,req:{lv:200}},
  {s:'ε',t:'slime',eff:'promo_sp',max:10,req:{lv:100}}
]},
{id:'pebble',name:'石ころ座',bonus:'鉱石獲得+5%',stars:[
  {s:'α',t:'comp',eff:'c_own_s',max:50,req:{rar:'レア',lv:100}},
  {s:'β',t:'comp',eff:'c_own_s',max:50,req:{rar:'エピック',lv:100}},
  {s:'γ',t:'comp',eff:'c_own_s',max:50,req:{rar:'レジェンダリー',lv:100}}
]},
{id:'elder',name:'強力な老人座',bonus:'ATK+10%',stars:[
  {s:'α',t:'slime',eff:'promo',max:50,req:{typ:'魔王城',lv:200}},
  {s:'β',t:'slime',eff:'promo',max:50,req:{typ:'森',lv:200}},
  {s:'γ',t:'slime',eff:'promo',max:50,req:{typ:'空',lv:200}},
  {s:'δ',t:'slime',eff:'promo_sp',max:10,req:{typ:'村',lv:200}}
]},
{id:'sparkle',name:'煌めく力座',bonus:'古代スキル所持効果+20%',stars:[
  {s:'α',t:'skill',eff:'s_dir',max:100,req:{rar:'古代'}},
  {s:'β',t:'skill',eff:'s_own_h',max:100,req:{rar:'古代'}},
  {s:'γ',t:'skill',eff:'cd',max:100,req:{rar:'超越'}},
  {s:'δ',t:'skill',eff:'s_own_h',max:100,req:{rar:'超越'}},
  {s:'ε',t:'skill',eff:'s_own_h',max:100,req:{rar:'神話'}},
  {s:'ζ',t:'skill',eff:'s_own_h',max:100,req:{rar:'神話'}}
]},
{id:'hands',name:'握り合った手座',bonus:'古代仲間所持効果+20%',stars:[
  {s:'α',t:'comp',eff:'c_atk_h',max:100,req:{rar:'古代'}},
  {s:'β',t:'comp',eff:'c_own_h',max:100,req:{rar:'古代'}},
  {s:'γ',t:'comp',eff:'c_atk_h',max:100,req:{rar:'超越'}},
  {s:'δ',t:'comp',eff:'c_own_h',max:100,req:{rar:'超越'}},
  {s:'ε',t:'comp',eff:'c_own_h',max:100,req:{rar:'神話'}},
  {s:'ζ',t:'comp',eff:'c_own_h',max:100,req:{rar:'神話'}}
]},
{id:'jelly',name:'輝くゼリー座',bonus:'全スライム固有スキルDMG+1000%',stars:[
  {s:'α',t:'slime',eff:'uniq',max:100,req:{rar:'SSS',lv:300}},
  {s:'β',t:'slime',eff:'uniq',max:100,req:{rar:'SS',lv:300}},
  {s:'γ',t:'slime',eff:'promo_h',max:100,req:{rar:'SS',lv:300}},
  {s:'δ',t:'slime',eff:'promo_h',max:100,req:{rar:'S',lv:300}},
  {s:'ε',t:'slime',eff:'promo_h',max:100,req:{rar:'S',lv:300}},
  {s:'ζ',t:'slime',eff:'promo_h',max:100,req:{rar:'A',lv:300}},
  {s:'η',t:'slime',eff:'promo_h',max:100,req:{rar:'A',lv:300}}
]}
];
const starVal=(eff,lv)=>{if(lv<=0)return 0;const l=lv-1;return({
  basic:50+4.505*l, basic_sp:50+50*l, uniq:50+.505*l, s_own:10+2.899*l, s_own_sp:10+15*l, s_own_h:10+3.02*l,
  s_dir:10+9.899*l, c_own:10+4.899*l, c_own_sp:10+25*l, c_own_s:10+1.796*l, c_own_h:10+2.02*l,
  c_atk:20+1.798*l, c_atk_sp:20+9*l, c_atk_h:20+1.92*l, pick:1+.091*l, cd:1+.192*l, cd_sp:1+l,
  promo_s:10+1.796*l, promo:10+1.837*l, promo_sp:10+10*l, promo_h:10+1.505*l
}[eff]||0);};
const EFF_LBL={basic:'基本DMG',basic_sp:'基本DMG',uniq:'固有スキルDMG',s_own:'スキル所持効果',s_own_sp:'スキル所持効果',s_own_h:'スキル所持効果',s_dir:'直接スキルDMG',c_own:'仲間所持効果',c_own_sp:'仲間所持効果',c_own_s:'仲間所持効果',c_own_h:'仲間所持効果',c_atk:'仲間ATK',c_atk_sp:'仲間ATK',c_atk_h:'仲間ATK',pick:'ピッケル速度',cd:'スキルCT短縮',cd_sp:'スキルCT短縮',promo_s:'スライム昇級効果',promo:'スライム昇級効果',promo_sp:'スライム昇級効果',promo_h:'スライム昇級効果',tag_鳥類:'鳥類タグ追加',tag_ネコ:'ネコタグ追加',tag_カエル:'カエルタグ追加'};
const RAR_IDX=Object.fromEntries(A_RAR.map((r,i)=>[r,i]));
const getOwnMult=(rar,lv)=>{if(lv<=0)return 0;const ri=RAR_IDX[rar];if(ri>=6)return ri===6?2.3+0.03*(lv-1):3.0+0.06*(lv-1);const base=[5,22.5,101.24,455.58,2050.13,9225.59][ri],step=[0.486,5.682,25.57,115.07,517.77,2329.97][ri];return base+step*(lv-1);};
const getCompAtk=(rar,lv)=>{if(lv<=0)return 0;const ri=RAR_IDX[rar];const base=[21.3,48.99,112.68,259.16,596.06,1370.94,3153.16,12665.95][ri];return base*(1+0.2*(lv-1));};
const getSkillDmg=(rar,lv)=>{if(lv<=0)return 0;const ri=RAR_IDX[rar];const base=[70,120,260,650,2000,6600,55000,110000][ri];return base*(1+0.1*(lv-1));};
const getPromoEff=(rar,pr)=>{if(pr<=0)return 0;if(rar==='SSS')return 50*pr;const step={A:25,S:30,SS:35}[rar]||35;return step*pr;};

let aTab=0,aSt={axis:'thunder',main:'ゼウス',eqS:['雷','黒雲','バードアタック','憤怒','輝く彗星','鬼火'],eqC:['スノウ','クロッチ','バーディーの兄貴','ボギー','ゲルド'],sPr:{},sTyp:{},skLv:{},cpLv:{},stLv:{},subTab:'slime'};
const initADef=()=>{A_SLIMES.forEach(([n,r,t,f])=>{if(aSt.sPr[n]===undefined)aSt.sPr[n]=-1;if(!aSt.sTyp[n])aSt.sTyp[n]=t;});A_SKILLS.forEach(([n])=>{if(aSt.skLv[n]===undefined)aSt.skLv[n]=0;});A_COMPS.forEach(([n])=>{if(aSt.cpLv[n]===undefined)aSt.cpLv[n]=0;});A_CONSTS.forEach(c=>c.stars.forEach(st=>{const k=c.id+'_'+st.s;if(aSt.stLv[k]===undefined)aSt.stLv[k]=0;}));};
window.getAstroSt=()=>aSt;window.setAstroSt=s=>{if(s){aSt={...aSt,...s};initADef();}};
function setATab(t){aTab=t;for(let i=0;i<4;i++)$('atab-'+i).classList.toggle('act',i===t);renderAstro();}
function initAstro(){initADef();renderAstro();}
function renderAstro(){
  const b=$('astro-body');if(!b)return;
  if(aTab===0){
    b.innerHTML=`<div class="card"><div class="row"><span>ビルド軸</span><select onchange="aSt.axis=this.value;save()">
      <option value="bird" ${aSt.axis==='bird'?'selected':''}>鳥編成 (仲間メイン火力)</option>
      <option value="thunder" ${aSt.axis==='thunder'?'selected':''}>雷編成 (スキルメイン火力)</option>
      <option value="spirit" ${aSt.axis==='spirit'?'selected':''}>悪霊編成 (スキルメイン火力)</option>
      <option value="goblin" ${aSt.axis==='goblin'?'selected':''}>ゴブリン編成 (スキル＆仲間両方)</option>
    </select></div>
    <div class="row"><span>メインスライム</span><select onchange="aSt.main=this.value;save()">${A_SLIMES.map(([n,r])=>`<option value="${n}" ${aSt.main===n?'selected':''}>[${r}] ${n}</option>`).join('')}</select></div></div>
    <div class="card"><b style="font-size:13px">装備スキル (6枠)</b><div class="grid g2" style="margin-top:6px">${[0,1,2,3,4,5].map(i=>`<select onchange="aSt.eqS[${i}]=this.value;save()"><option value="">なし</option>${A_SKILLS.map(([n,r])=>`<option value="${n}" ${aSt.eqS[i]===n?'selected':''}>[${r[0]}] ${n}</option>`).join('')}</select>`).join('')}</div></div>
    <div class="card"><b style="font-size:13px">装備仲間 (5枠)</b><div class="grid g2" style="margin-top:6px">${[0,1,2,3,4].map(i=>`<select onchange="aSt.eqC[${i}]=this.value;save()"><option value="">なし</option>${A_COMPS.map(([n,r])=>`<option value="${n}" ${aSt.eqC[i]===n?'selected':''}>[${r[0]}] ${n}</option>`).join('')}</select>`).join('')}</div></div>`;
  }else if(aTab===1){
    b.innerHTML=`<div class="card" style="padding:10px"><div style="font-size:12px;color:#aaa;margin-bottom:6px">※Lv.0＝未所持。全星座を一括設定：</div><div class="grid g3"><button class="sub" onclick="setAllSt(0)">全てLv.0</button><button class="sub" onclick="setAllSt(1)">全てLv.1</button><button class="sub" onclick="setAllSt(999)">全てMAX</button></div></div>`+
    A_CONSTS.map(c=>`<div class="card" style="padding:10px"><div class="row" style="margin-bottom:4px"><b style="font-size:13px">${c.name}</b><div><button class="sub" style="padding:3px 6px;font-size:11px" onclick="setCSt('${c.id}',0)">0</button> <button class="sub" style="padding:3px 6px;font-size:11px" onclick="setCSt('${c.id}',999)">MAX</button></div></div><div style="font-size:11px;color:#81c784;margin-bottom:6px">${c.bonus}</div>`+
    c.stars.map(st=>{const k=c.id+'_'+st.s,rq=[st.req.nm,st.req.rar,st.req.typ,st.req.tag,st.req.lv?`Lv.${st.req.lv}↑`:''].filter(Boolean).join('/');return`<div class="arow"><span><b>${st.s}</b> (${EFF_LBL[st.eff]})<br><small style="color:#888">条件: ${rq||'なし'} / 最大Lv.${st.max}</small></span><input type="number" min="0" max="${st.max}" value="${aSt.stLv[k]||0}" style="width:68px" onchange="aSt.stLv['${k}']=Math.max(0,Math.min(${st.max},+this.value||0));save()"></div>`;}).join('')+`</div>`).join('');
  }else if(aTab===2){
    const sub=aSt.subTab||'slime';
    let h=`<div class="grid g3" style="margin-bottom:8px"><button class="sub ${sub==='slime'?'act':''}" onclick="aSt.subTab='slime';renderAstro()">スライム(昇級)</button><button class="sub ${sub==='skill'?'act':''}" onclick="aSt.subTab='skill';renderAstro()">スキル(Lv)</button><button class="sub ${sub==='comp'?'act':''}" onclick="aSt.subTab='comp';renderAstro()">仲間(Lv)</button></div>`;
    if(sub==='slime'){
      h+=`<div class="card" style="padding:10px"><div style="font-size:12px;color:#aaa;margin-bottom:6px">等級別 一括昇級設定：</div><div class="grid g4">${['A','S','SS','SSS'].map(r=>`<select onchange="if(this.value!=='')bulkSlime('${r}',+this.value)"><option value="">${r}一括</option><option value="-1">未所持</option>${Array.from({length:11},(_,i)=>`<option value="${i}">昇級${i}</option>`).join('')}</select>`).join('')}</div></div><div class="card" style="padding:10px">`+
      A_SLIMES.map(([n,r,t,f])=>`<div class="arow"><span><span class="rk-${r}">[${r}]</span> ${n}</span><div style="display:flex;gap:4px">${!f?`<select style="width:66px" onchange="aSt.sTyp['${n}']=this.value;save()">${A_TYP.map(tp=>`<option value="${tp}" ${aSt.sTyp[n]===tp?'selected':''}>${tp}</option>`).join('')}</select>`:`<span style="font-size:11px;color:#888;padding:6px 4px">${t}</span>`}<select style="width:82px" onchange="aSt.sPr['${n}']=+this.value;save()"><option value="-1" ${aSt.sPr[n]===-1?'selected':''}>未所持</option>${Array.from({length:11},(_,i)=>`<option value="${i}" ${aSt.sPr[n]===i?'selected':''}>昇級${i}(Lv${100+i*20})</option>`).join('')}</select></div></div>`).join('')+`</div>`;
    }else if(sub==='skill'){
      h+=`<div class="card" style="padding:10px"><div style="font-size:12px;color:#aaa;margin-bottom:6px">等級別 一括Lv設定 (0=未所持)：</div><div class="grid g4">${A_RAR.map(r=>`<select onchange="if(this.value!=='')bulkItem('sk','${r}',+this.value)"><option value="">${r.slice(0,3)}</option><option value="0">Lv.0</option><option value="1">Lv.1</option><option value="50">Lv.50</option><option value="100">Lv.100</option></select>`).join('')}</div></div><div class="card" style="padding:10px">`+
      A_SKILLS.map(([n,r])=>`<div class="arow"><span>[${r.slice(0,3)}] ${n}</span><input type="number" min="0" max="100" value="${aSt.skLv[n]||0}" style="width:68px" onchange="aSt.skLv['${n}']=Math.max(0,Math.min(100,+this.value||0));save()"></div>`).join('')+`</div>`;
    }else{
      h+=`<div class="card" style="padding:10px"><div style="font-size:12px;color:#aaa;margin-bottom:6px">等級別 一括Lv設定 (0=未所持)：</div><div class="grid g4">${A_RAR.map(r=>`<select onchange="if(this.value!=='')bulkItem('cp','${r}',+this.value)"><option value="">${r.slice(0,3)}</option><option value="0">Lv.0</option><option value="1">Lv.1</option><option value="50">Lv.50</option><option value="100">Lv.100</option></select>`).join('')}</div></div><div class="card" style="padding:10px">`+
      A_COMPS.map(([n,r,tg])=>`<div class="arow"><span>[${r.slice(0,3)}] ${n} <small style="color:#888">${tg.join('/')}</small></span><input type="number" min="0" max="100" value="${aSt.cpLv[n]||0}" style="width:68px" onchange="aSt.cpLv['${n}']=Math.max(0,Math.min(100,+this.value||0));save()"></div>`).join('')+`</div>`;
    }
    b.innerHTML=h;
  }else{
    b.innerHTML=`<div class="card"><button style="width:100%" onclick="runAstroOpt()">最適振り分けを計算する</button><div id="a-prog" class="hide" style="margin-top:10px"><div id="a-ptxt" style="font-size:13px;color:#81c784;text-align:center">準備中... 0%</div><div class="pbar"><div id="a-pfill" class="pfill"></div></div></div><div id="a-res" class="res hide"></div></div>`;
  }
}
const setAllSt=v=>{A_CONSTS.forEach(c=>c.stars.forEach(st=>{aSt.stLv[c.id+'_'+st.s]=v===999?st.max:v;}));save();renderAstro();};
const setCSt=(cid,v)=>{const c=A_CONSTS.find(x=>x.id===cid);if(c)c.stars.forEach(st=>{aSt.stLv[cid+'_'+st.s]=v===999?st.max:v;});save();renderAstro();};
const bulkSlime=(r,v)=>{A_SLIMES.forEach(([n,sr])=>{if(sr===r)aSt.sPr[n]=v;});save();renderAstro();};
const bulkItem=(k,r,v)=>{(k==='sk'?A_SKILLS:A_COMPS).forEach(([n,sr])=>{if(sr===r)(k==='sk'?aSt.skLv:aSt.cpLv)[n]=v;});save();renderAstro();};
function canFit(st,item){
  const rq=st.req;
  if(rq.nm&&item.nm!==rq.nm)return false;
  if(rq.rar&&item.rar!==rq.rar)return false;
  if(rq.typ&&item.typ!==rq.typ)return false;
  if(rq.tag&&!item.tags.includes(rq.tag))return false;
  if(rq.lv&&item.lv<rq.lv)return false;
  return true;
}
function itemScore(st,item,compDone){
  const v=starVal(st.eff,st.lv),ax=aSt.axis;
  const isSk=(ax==='thunder'||ax==='spirit'),isBd=(ax==='bird'),isGb=(ax==='goblin');
  const isEqS=aSt.eqS.includes(item.nm),isEqC=aSt.eqC.includes(item.nm),isMain=aSt.main===item.nm;
  if(st.t==='slime'){
    if(st.eff.startsWith('promo'))return getPromoEff(item.rar,item.pr)*(1+v/100)*1000+(isMain?500:0);
    return (isMain?10000:50)*v*(isGb?1.2:0.5);
  }
  if(st.t==='skill'){
    const om=getOwnMult(item.rar,item.lv),ri=RAR_IDX[item.rar];
    if(st.eff.startsWith('s_own'))return (ri>=6?om*8000:om*12)*(v/100)*(isSk?3.0:isGb?2.2:1.5);
    if(st.eff.startsWith('cd'))return (isEqS?5000:10)*v*(isSk?2.5:isGb?1.8:1.0);
    if(st.eff==='s_dir')return (isEqS?getSkillDmg(item.rar,item.lv)*0.5:10)*v*(isSk?2.8:isGb?2.0:0.5);
    return v*10;
  }
  if(st.t==='comp'){
    const om=getOwnMult(item.rar,item.lv),ri=RAR_IDX[item.rar];
    if(st.eff.startsWith('tag_')){
      const tg=st.eff.slice(4);
      let syn=isEqC?80000:5000;
      if(tg==='ネコ'&&compDone.gcat)syn+=60000;
      if(tg==='鳥類'&&compDone.bbird)syn+=(isBd?120000:60000);
      if(tg==='カエル'&&compDone.rainy)syn+=40000;
      return syn+om*(ri>=6?2000:5);
    }
    if(st.eff.startsWith('c_own')){
      let catB=(compDone.lovecat&&item.tags.includes('ネコ'))?(1+Math.max(0,(aSt.sPr['ラブニャン']||0)*20+100)/100):1;
      return (ri>=6?om*9000:om*15)*catB*(v/100)*(isSk?3.2:isGb?2.4:2.0);
    }
    if(st.eff.startsWith('c_atk')){
      return (isEqC?getCompAtk(item.rar,item.lv)*2:10)*(v/100)*(isBd?4.0:isGb?2.2:0.1);
    }
  }
  return v;
}
function solveMWM(slots,pool,compDone){
  const n=slots.length,m=pool.length;
  if(!n||!m)return{assign:{},score:0};
  const S=0,T=n+m+1,N=T+1,INF=1e18;
  let head=Array(N).fill(-1),to=[],cap=[],cost=[],nxt=[];
  const addE=(u,v,c,w)=>{to.push(v);cap.push(c);cost.push(w);nxt.push(head[u]);head[u]=to.length-1;to.push(u);cap.push(0);cost.push(-w);nxt.push(head[v]);head[v]=to.length-1;};
  for(let i=0;i<n;i++){
    addE(S,i+1,1,0);
    for(let j=0;j<m;j++){
      if(canFit(slots[i],pool[j])){
        const sc=itemScore(slots[i],pool[j],compDone);
        if(sc>0)addE(i+1,n+1+j,1,-sc);
      }
    }
  }
  for(let j=0;j<m;j++)addE(n+1+j,T,1,0);
  let totCost=0;
  while(true){
    let dist=Array(N).fill(INF),pe=Array(N).fill(-1),inQ=Array(N).fill(0),q=[S];
    dist[S]=0;inQ[S]=1;
    for(let qi=0;qi<q.length;qi++){
      const u=q[qi];inQ[u]=0;
      for(let e=head[u];e!==-1;e=nxt[e]){
        if(cap[e]>0&&dist[u]+cost[e]<dist[to[e]]-1e-9){
          dist[to[e]]=dist[u]+cost[e];pe[to[e]]=e;
          if(!inQ[to[e]]){q.push(to[e]);inQ[to[e]]=1;}
        }
      }
    }
    if(dist[T]>=-1e-9)break;
    totCost+=dist[T];
    for(let v=T;v!==S;v=to[pe[v]^1]){cap[pe[v]]--;cap[pe[v]^1]++;}
  }
  let assign={};
  for(let i=0;i<n;i++){
    for(let e=head[i+1];e!==-1;e=nxt[e]){
      if(to[e]>=n+1&&to[e]<=n+m&&cap[e]===0){
        assign[slots[i].cid+'_'+slots[i].s]=pool[to[e]-n-1].nm;
      }
    }
  }
  return{assign,score:-totCost};
}
async function runAstroOpt(){
  initADef();
  const pBox=$('a-prog'),pTxt=$('a-ptxt'),pFill=$('a-pfill'),rBox=$('a-res');
  pBox.classList.remove('hide');rBox.classList.add('hide');
  const updP=p=>{pTxt.textContent=`実数値最大化の最適配置を探索中... ${Math.round(p)}%`;pFill.style.width=Math.round(p)+'%';};
  updP(2);await new Promise(r=>setTimeout(r,30));

  const slPool=A_SLIMES.filter(([n])=>(aSt.sPr[n]??-1)>=0).map(([n,r])=>({nm:n,rar:r,typ:aSt.sTyp[n]||'森',pr:aSt.sPr[n],lv:100+(aSt.sPr[n]*20),tags:[]}));
  const skPool=A_SKILLS.filter(([n])=>(aSt.skLv[n]||0)>0).map(([n,r])=>({nm:n,rar:r,lv:aSt.skLv[n],tags:[]}));
  const cpPool=A_COMPS.filter(([n])=>(aSt.cpLv[n]||0)>0).map(([n,r,tg])=>({nm:n,rar:r,lv:aSt.cpLv[n],tags:[...tg]}));

  let slots=[],compDone={};
  A_CONSTS.forEach(c=>{
    let allOn=true;
    c.stars.forEach(st=>{
      const lv=aSt.stLv[c.id+'_'+st.s]||0;
      if(lv<=0)allOn=false;
      else slots.push({cid:c.id,cname:c.name,bonus:c.bonus,...st,lv,val:starVal(st.eff,lv)});
    });
    if(allOn&&c.stars.length)compDone[c.id]=true;
  });

  if(!slots.length){pBox.classList.add('hide');rBox.classList.remove('hide');rBox.innerHTML='解放されている星（Lv.1以上）がありません。「②星座・星Lv」でレベルを入力してください。';return;}

  const slSlots=slots.filter(s=>s.t==='slime'),skSlots=slots.filter(s=>s.t==='skill'),cpSlots=slots.filter(s=>s.t==='comp');
  const mSl=solveMWM(slSlots,slPool,compDone);updP(15);await new Promise(r=>setTimeout(r,20));
  const mSk=solveMWM(skSlots,skPool,compDone);updP(30);await new Promise(r=>setTimeout(r,20));
  const mCp=solveMWM(cpSlots,cpPool,compDone);

  let bestAssign={...mSl.assign,...mSk.assign,...mCp.assign};
  let bestTotal=mSl.score+mSk.score+mCp.score;

  const getPool=t=>t==='slime'?slPool:t==='skill'?skPool:cpPool;
  slots.forEach(s=>{s.cands=getPool(s.t).filter(it=>canFit(s,it));});

  const t0=Date.now(),DURATION=10000;
  let curAssign={...bestAssign},curTotal=bestTotal;
  while(Date.now()-t0<DURATION){
    const elapsed=Date.now()-t0;
    updP(30+(elapsed/DURATION)*68);
    await new Promise(r=>setTimeout(r,40));
    for(let step=0;step<400;step++){
      const s=slots[Math.floor(Math.random()*slots.length)];
      if(!s.cands.length)continue;
      const k=s.cid+'_'+s.s,oldNm=curAssign[k];
      const pick=Math.random()<0.15?null:s.cands[Math.floor(Math.random()*s.cands.length)];
      const newNm=pick?pick.nm:undefined;
      if(newNm===oldNm)continue;
      let conflictK=null;
      if(newNm){for(const o of slots){if(o.t===s.t&&curAssign[o.cid+'_'+o.s]===newNm){conflictK=o.cid+'_'+o.s;break;}}}
      const oldS1=oldNm?itemScore(s,s.cands.find(x=>x.nm===oldNm),compDone):0;
      const newS1=pick?itemScore(s,pick,compDone):0;
      let diff=newS1-oldS1;
      if(conflictK){
        const os=slots.find(x=>x.cid+'_'+x.s===conflictK);
        const oldIt=os.cands.find(x=>x.nm===newNm);
        diff-=itemScore(os,oldIt,compDone);
        if(oldNm&&canFit(os,s.cands.find(x=>x.nm===oldNm)))diff+=itemScore(os,s.cands.find(x=>x.nm===oldNm),compDone);
      }
      const temp=Math.max(1,bestTotal*0.001*(1-elapsed/DURATION));
      if(diff>0||Math.random()<Math.exp(diff/temp)){
        if(conflictK){
          const os=slots.find(x=>x.cid+'_'+x.s===conflictK);
          if(oldNm&&canFit(os,s.cands.find(x=>x.nm===oldNm)))curAssign[conflictK]=oldNm;
          else delete curAssign[conflictK];
        }
        if(newNm)curAssign[k]=newNm;else delete curAssign[k];
        curTotal+=diff;
        if(curTotal>bestTotal){bestTotal=curTotal;bestAssign={...curAssign};}
      }
    }
  }

  updP(100);await new Promise(r=>setTimeout(r,60));
  pBox.classList.add('hide');rBox.classList.remove('hide');

  const actConsts=Object.keys(compDone).map(id=>A_CONSTS.find(c=>c.id===id));
  let out=`<div><b>有効な星座完成ボーナス (${actConsts.length}個):</b><br><span style="font-size:12px;color:#81c784">${actConsts.length?actConsts.map(c=>`・${c.name}: ${c.bonus}`).join('<br>'):'なし'}</span><\/div>`;
  A_CONSTS.forEach(c=>{
    const active=c.stars.filter(st=>(aSt.stLv[c.id+'_'+st.s]||0)>0);
    if(!active.length)return;
    out+=`<div style="margin-top:8px;border-top:1px solid #353;padding-top:6px"><b>${c.name}</b> ${compDone[c.id]?'<span style="color:#ffd54f;font-size:11px">[完成]</span>':''}<br>`;
    active.forEach(st=>{
      const k=c.id+'_'+st.s,nm=bestAssign[k];
      out+=`<div style="font-size:12px;margin:2px 0">・<b>${st.s}</b> (Lv.${aSt.stLv[k]} / ${EFF_LBL[st.eff]}): ${nm?`<b style="color:#fff">${nm}</b>`:'<span style="color:#ff8a80">条件一致なし / 空欄最適</span>'}<\/div>`;
    });
    out+=`<\/div>`;
  });
  rBox.innerHTML=out;
}
