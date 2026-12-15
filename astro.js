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
]}
];
A_CONSTS.push(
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
  {s:'ε',t:'comp',eff:'c_own',max:100,req:{tag:'コウモリ',lv:50}},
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
  {s:'δ',t:'slime',eff:'promo',max:50,req:{typ:'村',lv:200}}
]},
{id:'sparkle',name:'煌めく力座',bonus:'古代スキル所持効果+20%',stars:[
  {s:'α',t:'skill',eff:'sp_a',max:100,req:{rar:'古代'}},
  {s:'β',t:'skill',eff:'sp_b',max:100,req:{rar:'古代'}},
  {s:'γ',t:'skill',eff:'sp_c',max:100,req:{rar:'超越'}},
  {s:'δ',t:'skill',eff:'sp_d',max:100,req:{rar:'超越'}},
  {s:'ε',t:'skill',eff:'sp_e',max:100,req:{rar:'神話'}},
  {s:'ζ',t:'skill',eff:'sp_e',max:100,req:{rar:'神話'}}
]},
{id:'hands',name:'握り合った手座',bonus:'古代仲間所持効果+20%',stars:[
  {s:'α',t:'comp',eff:'hd_a',max:100,req:{rar:'古代'}},
  {s:'β',t:'comp',eff:'hd_b',max:100,req:{rar:'古代'}},
  {s:'γ',t:'comp',eff:'hd_c',max:100,req:{rar:'超越'}},
  {s:'δ',t:'comp',eff:'hd_d',max:100,req:{rar:'超越'}},
  {s:'ε',t:'comp',eff:'hd_e',max:100,req:{rar:'神話'}},
  {s:'ζ',t:'comp',eff:'hd_e',max:100,req:{rar:'神話'}}
]},
{id:'jelly',name:'輝くゼリー座',bonus:'全スライム固有スキルDMG+1000%',stars:[
  {s:'α',t:'slime',eff:'jl_a',max:100,req:{rar:'SSS',lv:300}},
  {s:'β',t:'slime',eff:'jl_b',max:100,req:{rar:'SS',lv:300}},
  {s:'γ',t:'slime',eff:'jl_c',max:100,req:{rar:'SS',lv:300}},
  {s:'δ',t:'slime',eff:'jl_d',max:100,req:{rar:'S',lv:300}},
  {s:'ε',t:'slime',eff:'jl_d',max:100,req:{rar:'S',lv:300}},
  {s:'ζ',t:'slime',eff:'jl_e',max:100,req:{rar:'A',lv:300}},
  {s:'η',t:'slime',eff:'jl_e',max:100,req:{rar:'A',lv:300}}
]}
);
const starVal=(eff,lv)=>{if(lv<=0)return 0;const l=lv-1;return({
  basic:50+4.505*l, basic_sp:50+50*l, uniq:50+.505*l, s_own:10+2.899*l, s_own_sp:10+15*l,
  s_dir:10+9.899*l, c_own:10+4.899*l, c_own_sp:10+25*l, c_own_s:10+1.796*l,
  c_atk:20+1.798*l, c_atk_sp:20+9*l, pick:1+.091*l, cd:1+.192*l, cd_sp:1+l,
  promo_s:10+1.796*l, promo:10+1.837*l, promo_sp:10+10*l,
  sp_a:15+10*l, sp_b:15+5*l, sp_c:1+(20/99)*l, sp_d:15+(347/99)*l, sp_e:12+3*l,
  hd_a:30+15*l, hd_b:10+2*l, hd_c:20+9*l, hd_d:15+(218/99)*l, hd_e:12+2*l,
  jl_a:30+(20/99)*l, jl_b:25+(10/99)*l, jl_c:20+3*l, jl_d:15+2*l, jl_e:10+(149/99)*l
}[eff]||0);};
const EFF_LBL={basic:'基本DMG',basic_sp:'基本DMG',uniq:'固有スキルDMG',jl_a:'固有スキルDMG',jl_b:'固有スキルDMG',s_own:'スキル所持効果',s_own_sp:'スキル所持効果',sp_b:'スキル所持効果',sp_d:'スキル所持効果',sp_e:'スキル所持効果',s_dir:'直接スキルDMG',sp_a:'直接スキルDMG',c_own:'仲間所持効果',c_own_sp:'仲間所持効果',c_own_s:'仲間所持効果',hd_b:'仲間所持効果',hd_d:'仲間所持効果',hd_e:'仲間所持効果',c_atk:'仲間ATK',c_atk_sp:'仲間ATK',hd_a:'仲間ATK',hd_c:'仲間ATK',pick:'ピッケル速度',cd:'スキルCT短縮',cd_sp:'スキルCT短縮',sp_c:'スキルCT短縮',promo_s:'スライム昇級効果',promo:'スライム昇級効果',promo_sp:'スライム昇級効果',jl_c:'スライム昇級効果',jl_d:'スライム昇級効果',jl_e:'スライム昇級効果',tag_鳥類:'鳥類タグ追加',tag_ネコ:'ネコタグ追加',tag_カエル:'カエルタグ追加'};
const isEff=(e,t)=>({s_own:['s_own','s_own_sp','sp_b','sp_d','sp_e'],s_dir:['s_dir','sp_a'],c_own:['c_own','c_own_sp','c_own_s','hd_b','hd_d','hd_e'],c_atk:['c_atk','c_atk_sp','hd_a','hd_c'],promo:['promo','promo_s','promo_sp','jl_c','jl_d','jl_e'],uniq:['uniq','jl_a','jl_b']}[t]||[]).includes(e);
const RAR_IDX=Object.fromEntries(A_RAR.map((r,i)=>[r,i]));
const getOwnMult=(rar,lv)=>{if(lv<=0)return 0;const ri=RAR_IDX[rar];if(ri>=6)return ri===6?2.3+0.03*(lv-1):3.0+0.06*(lv-1);const base=[5,22.5,101.24,455.58,2050.13,9225.59][ri],step=[0.486,5.682,25.57,115.07,517.77,2329.97][ri];return base+step*(lv-1);};
const getCompAtk=(rar,lv)=>{if(lv<=0)return 0;const ri=RAR_IDX[rar];const base=[21.3,48.99,112.68,259.16,596.06,1370.94,3153.16,12665.95][ri];return base*(1+0.2*(lv-1));};
const getSkillDmg=(rar,lv)=>{if(lv<=0)return 0;const ri=RAR_IDX[rar];const base=[70,120,260,650,2000,6600,55000,110000][ri];return base*(1+0.1*(lv-1));};
const getPromoEff=(rar,pr)=>{if(pr<=0)return 0;if(rar==='SSS')return 50*pr;const step={A:25,S:30,SS:35}[rar]||35;return step*pr;};
const A_I18N={
  ja:{tabs:['①編成・軸','②星座・星Lv','③所持育成','④最適計算'],note:'',axis:'ビルド軸',axes:['鳥編成 (エッグスロー＆鳥火力)','雷編成 (スキルダメージ特化)','悪霊編成 (スキルダメージ特化)','ゴブリン編成 (固有スキル＆仲間火力)'],main:'メインスライム',bmask:'遺物「鳥の仮面」',fcel:'宝物「カエルの青磁」',yes:'あり',no:'なし',eqS:'装備スキル (6枠)',eqC:'装備仲間 (5枠)',none:'なし',stHelp:'※Lv.0＝未所持。全星座を一括設定：',all0:'全てLv.0',all1:'全てLv.1',allM:'全てMAX',req:'条件',maxLv:'最大Lv.',subs:['スライム(昇級)','スキル(Lv)','仲間(Lv)'],bulkSl:'等級別 一括昇級設定：',bulkLv:'等級別 一括Lv設定 (0=未所持)：',unowned:'未所持',promo:'昇級',run:'最適振り分けを計算する (約10秒精密探索)',prog:'超精密探索中...',noStar:'解放されている星（Lv.1以上）がありません。「②星座・星Lv」でレベルを入力してください。',compBonus:'有効な星座完成ボーナス',compTag:'[完成]',empty:'条件一致なし / 空欄最適',rar:['コモン','アンコモン','レア','エピック','レジェンダリー','神話','超越','古代'],typ:{森:'森',村:'村',空:'空',魔王城:'魔王城'},tag:{鳥類:'鳥類',ニワトリ:'ニワトリ',ネコ:'ネコ',コウモリ:'コウモリ',ワシ:'ワシ',ゴブリン:'ゴブリン',カタツムリ:'カタツムリ',虫:'虫',カエル:'カエル',魚:'魚',オーク:'オーク',怪物魚:'怪物魚'}},
  en:{tabs:['①Setup','②Constellation','③Owned','④Optimize'],note:'',axis:'Build Axis',axes:['Bird Build (Egg Throw & Bird)','Lightning Build (Skill DMG)','Evil Spirit Build (Skill DMG)','Goblin Build (Unique & Comp)'],main:'Main Slime',bmask:'Relic: Bird Mask',fcel:'Treasure: Frog Celadon',yes:'Yes',no:'No',eqS:'Equipped Skills (6)',eqC:'Equipped Comps (5)',none:'None',stHelp:'* Lv.0 = Unowned. Bulk set all stars:',all0:'All Lv.0',all1:'All Lv.1',allM:'All MAX',req:'Req',maxLv:'Max Lv.',subs:['Slimes','Skills','Comps'],bulkSl:'Bulk Promotion by Rank:',bulkLv:'Bulk Lv by Rank (0=Unowned):',unowned:'Unowned',promo:'Promo ',run:'Calculate Optimal Astro (~10s Deep Search)',prog:'Deep Searching...',noStar:'No unlocked stars (Lv.1+). Set levels in ②Constellation.',compBonus:'Active Constellation Bonuses',compTag:'[Done]',empty:'No match / Best Empty',rar:['Common','Uncommon','Rare','Epic','Legendary','Mythic','Exotic','Ancient'],typ:{森:'Forest',村:'Village',空:'Sky',魔王城:'Demon Castle'},tag:{鳥類:'Bird',ニワトリ:'Chicken',ネコ:'Cat',コウモリ:'Bat',ワシ:'Eagle',ゴブリン:'Goblin',カタツムリ:'Snail',虫:'Insect',カエル:'Frog',魚:'Fish',オーク:'Orc',怪物魚:'Monster Fish'}},
  zh:{tabs:['①編隊・核心','②星座・星級','③持有育成','④最佳計算'],note:'',axis:'流派核心',axes:['鳥類流 (擲蛋＆鳥火力)','閃電流 (技能傷害特化)','惡靈流 (技能傷害特化)','哥布林流 (固有技能＆夥伴)'],main:'主戰史萊姆',bmask:'遺物「鳥面具」',fcel:'寶物「青瓷蛙」',yes:'有',no:'無',eqS:'裝備技能 (6格)',eqC:'裝備夥伴 (5格)',none:'無',stHelp:'※Lv.0＝未持有。全星座一括設定：',all0:'全部Lv.0',all1:'全部Lv.1',allM:'全部MAX',req:'條件',maxLv:'最大Lv.',subs:['史萊姆(晉升)','技能(Lv)','夥伴(Lv)'],bulkSl:'依等級一括設定晉升：',bulkLv:'依等級一括設定Lv (0=未持有)：',unowned:'未持有',promo:'晉升',run:'計算最佳分配 (約10秒精密搜尋)',prog:'精密搜尋中...',noStar:'沒有已解鎖的星星（Lv.1以上）。請在「②星座・星級」輸入等級。',compBonus:'生效的星座完成加成',compTag:'[完成]',empty:'無符合條件 / 留空最佳',rar:['普通','高級','稀有','史詩','傳說','神話','超越','古代'],typ:{森:'森林',村:'村莊',空:'天空',魔王城:'魔王城'},tag:{鳥類:'鳥類',ニワトリ:'雞',ネコ:'貓',コウモリ:'蝙蝠',ワシ:'老鷹',ゴブリン:'哥布林',カタツムリ:'蝸牛',虫:'蟲',カエル:'青蛙',魚:'魚',オーク:'獸人',怪物魚:'怪物魚'}},
  ko:{tabs:['①편성・축','②별자리・성Lv','③보유육성','④최적계산'],note:'',axis:'빌드 축',axes:['새 편성 (달걀던지기&새 화력)','번개 편성 (스킬 데미지 특화)','악령 편성 (스킬 데미지 특화)','고블린 편성 (고유스킬&동료)'],main:'메인 슬라임',bmask:'유물 「새의 가면」',fcel:'보물 「개구리 청자」',yes:'있음',no:'없음',eqS:'장착 스킬 (6칸)',eqC:'장착 동료 (5칸)',none:'없음',stHelp:'※Lv.0＝미보유. 전체 별자리 일괄 설정:',all0:'모두 Lv.0',all1:'모두 Lv.1',allM:'모두 MAX',req:'조건',maxLv:'최대Lv.',subs:['슬라임(승급)','스킬(Lv)','동료(Lv)'],bulkSl:'등급별 일괄 승급 설정:',bulkLv:'등급별 일괄 Lv 설정 (0=미보유):',unowned:'미보유',promo:'승급',run:'최적 분배 계산하기 (약 10초 정밀 탐색)',prog:'정밀 탐색 중...',noStar:'해금된 별(Lv.1 이상)이 없습니다. 「②별자리・성Lv」에서 레벨을 입력하세요.',compBonus:'활성화된 별자리 완성 보너스',compTag:'[완성]',empty:'조건 일치 없음 / 빈칸 최적',rar:['일반','고급','희귀','영웅','전설','신화','초월','고대'],typ:{森:'숲',村:'마을',空:'하늘',魔王城:'마왕성'},tag:{鳥類:'조류',ニワトリ:'닭',ネコ:'고양이',コウモリ:'박쥐',ワシ:'독수리',ゴ블린:'고블린',カタツムリ:'달팽이',虫:'벌레',カエル:'개구리',魚:'물고기',オーク:'오크',怪物魚:'괴물 물고기'}}
};
const AT=k=>(A_I18N[lang]||A_I18N.ja)[k];
const trRar=r=>AT('rar')[A_RAR.indexOf(r)]||r,trTyp=t=>AT('typ')[t]||t,trTag=g=>AT('tag')[g]||g;
const EFF_TR={
  en:{basic:'Basic DMG',basic_sp:'Basic DMG',uniq:'Unique Skill DMG',jl_a:'Unique Skill DMG',jl_b:'Unique Skill DMG',s_own:'Skill Owned Eff',s_own_sp:'Skill Owned Eff',sp_b:'Skill Owned Eff',sp_d:'Skill Owned Eff',sp_e:'Skill Owned Eff',s_dir:'Direct Skill DMG',sp_a:'Direct Skill DMG',c_own:'Comp Owned Eff',c_own_sp:'Comp Owned Eff',c_own_s:'Comp Owned Eff',hd_b:'Comp Owned Eff',hd_d:'Comp Owned Eff',hd_e:'Comp Owned Eff',c_atk:'Comp ATK',c_atk_sp:'Comp ATK',hd_a:'Comp ATK',hd_c:'Comp ATK',pick:'Pickaxe Speed',cd:'Skill CD Red.',cd_sp:'Skill CD Red.',sp_c:'Skill CD Red.',promo_s:'Slime Promo Eff',promo:'Slime Promo Eff',promo_sp:'Slime Promo Eff',jl_c:'Slime Promo Eff',jl_d:'Slime Promo Eff',jl_e:'Slime Promo Eff',tag_鳥類:'Add Bird Tag',tag_ネコ:'Add Cat Tag',tag_カエル:'Add Frog Tag'},
  zh:{basic:'基本傷害',basic_sp:'基本傷害',uniq:'固有技能傷害',jl_a:'固有技能傷害',jl_b:'固有技能傷害',s_own:'技能持有效果',s_own_sp:'技能持有效果',sp_b:'技能持有效果',sp_d:'技能持有效果',sp_e:'技能持有效果',s_dir:'直接技能傷害',sp_a:'直接技能傷害',c_own:'夥伴持有效果',c_own_sp:'夥伴持有效果',c_own_s:'夥伴持有效果',hd_b:'夥伴持有效果',hd_d:'夥伴持有效果',hd_e:'夥伴持有效果',c_atk:'夥伴攻擊力',c_atk_sp:'夥伴攻擊力',hd_a:'夥伴攻擊力',hd_c:'夥伴攻擊力',pick:'十字鎬速度',cd:'技能冷卻縮減',cd_sp:'技能冷卻縮減',sp_c:'技能冷卻縮減',promo_s:'史萊姆晉升效果',promo:'史萊姆晉升效果',promo_sp:'史萊姆晉升效果',jl_c:'史萊姆晉升效果',jl_d:'史萊姆晉升效果',jl_e:'史萊姆晉升效果',tag_鳥類:'追加鳥類標籤',tag_ネコ:'追加貓標籤',tag_カエル:'追加青蛙標籤'},
  ko:{basic:'기본 데미지',basic_sp:'기본 데미지',uniq:'고유 스킬 데미지',jl_a:'고유 스킬 데미지',jl_b:'고유 스킬 데미지',s_own:'스킬 보유 효과',s_own_sp:'스킬 보유 효과',sp_b:'스킬 보유 효과',sp_d:'스킬 보유 효과',sp_e:'스킬 보유 효과',s_dir:'직접 스킬 데미지',sp_a:'직접 스킬 데미지',c_own:'동료 보유 효과',c_own_sp:'동료 보유 효과',c_own_s:'동료 보유 효과',hd_b:'동료 보유 효과',hd_d:'동료 보유 효과',hd_e:'동료 보유 효과',c_atk:'동료 공격력',c_atk_sp:'동료 공격력',hd_a:'동료 공격력',hd_c:'동료 공격력',pick:'곡괭이 속도',cd:'스킬 쿨타임 감소',cd_sp:'스킬 쿨타임 감소',sp_c:'스킬 쿨타임 감소',promo_s:'슬라임 승급 효과',promo:'슬라임 승급 효과',promo_sp:'슬라임 승급 효과',jl_c:'슬라임 승급 효과',jl_d:'슬라임 승급 효과',jl_e:'슬라임 승급 효과',tag_鳥類:'조류 태그 추가',tag_ネコ:'고양이 태그 추가',tag_カエル:'개구리 태그 추가'}
};
const trEff=e=>(EFF_TR[lang]&&EFF_TR[lang][e])||EFF_LBL[e];
window.updateAstroLang=()=>{const ts=AT('tabs');for(let i=0;i<4;i++)if($('atab-'+i))$('atab-'+i).textContent=ts[i];if(!$('v-astro').classList.contains('hide'))renderAstro();};
let aTab=0,aSt={axis:'thunder',main:'ゼウス',birdMask:1,frogCeladon:1,eqS:['雷','黒雲','バードアタック','憤怒','輝く彗星','鬼火'],eqC:['スノウ','クロッチ','バーディーの兄貴','ボギー','ゲルド'],sPr:{},sTyp:{},skLv:{},cpLv:{},stLv:{},subTab:'slime'};
const initADef=()=>{if(aSt.birdMask===undefined)aSt.birdMask=1;if(aSt.frogCeladon===undefined)aSt.frogCeladon=1;A_SLIMES.forEach(([n,r,t,f])=>{if(aSt.sPr[n]===undefined)aSt.sPr[n]=-1;if(!aSt.sTyp[n])aSt.sTyp[n]=t;});A_SKILLS.forEach(([n])=>{if(aSt.skLv[n]===undefined)aSt.skLv[n]=0;});A_COMPS.forEach(([n])=>{if(aSt.cpLv[n]===undefined)aSt.cpLv[n]=0;});A_CONSTS.forEach(c=>c.stars.forEach(st=>{const k=c.id+'_'+st.s;if(aSt.stLv[k]===undefined)aSt.stLv[k]=0;}));};
window.getAstroSt=()=>aSt;window.setAstroSt=s=>{if(s){aSt={...aSt,...s};initADef();}};
function setATab(t){aTab=t;for(let i=0;i<4;i++)$('atab-'+i).classList.toggle('act',i===t);renderAstro();}
function initAstro(){initADef();updateAstroLang();renderAstro();}
function renderAstro(){
  const b=$('astro-body');if(!b)return;
  const note=AT('note')?`<div style="font-size:11px;color:#fb7185;margin-bottom:6px">${AT('note')}</div>`:'';
  if(aTab===0){
    const axVals=['bird','thunder','spirit','goblin'],axLbls=AT('axes');
    b.innerHTML=note+`<div class="card"><div class="row"><span>${AT('axis')}</span><select onchange="aSt.axis=this.value;save()">${axVals.map((v,i)=>`<option value="${v}" ${aSt.axis===v?'selected':''}>${axLbls[i]}</option>`).join('')}</select></div>
    <div class="row"><span>${AT('main')}</span><select onchange="aSt.main=this.value;save()">${A_SLIMES.map(([n,r])=>`<option value="${n}" ${aSt.main===n?'selected':''}>[${r}] ${n}</option>`).join('')}</select></div>
    <div class="row"><span>${AT('bmask')}</span><select onchange="aSt.birdMask=+this.value;save()"><option value="1" ${aSt.birdMask?'selected':''}>${AT('yes')}</option><option value="0" ${!aSt.birdMask?'selected':''}>${AT('no')}</option></select></div>
    <div class="row"><span>${AT('fcel')}</span><select onchange="aSt.frogCeladon=+this.value;save()"><option value="1" ${aSt.frogCeladon?'selected':''}>${AT('yes')}</option><option value="0" ${!aSt.frogCeladon?'selected':''}>${AT('no')}</option></select></div></div>
    <div class="card"><b style="font-size:13px">${AT('eqS')}</b><div class="grid g2" style="margin-top:6px">${[0,1,2,3,4,5].map(i=>`<select onchange="aSt.eqS[${i}]=this.value;save()"><option value="">${AT('none')}</option>${A_SKILLS.map(([n,r])=>`<option value="${n}" ${aSt.eqS[i]===n?'selected':''}>[${trRar(r)[0]}] ${n}</option>`).join('')}</select>`).join('')}</div></div>
    <div class="card"><b style="font-size:13px">${AT('eqC')}</b><div class="grid g2" style="margin-top:6px">${[0,1,2,3,4].map(i=>`<select onchange="aSt.eqC[${i}]=this.value;save()"><option value="">${AT('none')}</option>${A_COMPS.map(([n,r])=>`<option value="${n}" ${aSt.eqC[i]===n?'selected':''}>[${trRar(r)[0]}] ${n}</option>`).join('')}</select>`).join('')}</div></div>`;
  }else if(aTab===1){
    b.innerHTML=note+`<div class="card" style="padding:10px"><div style="font-size:12px;color:#94a3b8;margin-bottom:6px">${AT('stHelp')}</div><div class="grid g3"><button class="sub" onclick="setAllSt(0)">${AT('all0')}</button><button class="sub" onclick="setAllSt(1)">${AT('all1')}</button><button class="sub" onclick="setAllSt(999)">${AT('allM')}</button></div></div>`+
    A_CONSTS.map(c=>`<div class="card" style="padding:10px"><div class="row" style="margin-bottom:4px"><b style="font-size:13px">${c.name}</b><div><button class="sub" style="padding:3px 6px;font-size:11px" onclick="setCSt('${c.id}',0)">0</button> <button class="sub" style="padding:3px 6px;font-size:11px" onclick="setCSt('${c.id}',999)">MAX</button></div></div><div style="font-size:11px;color:#34d399;margin-bottom:6px">${c.bonus}</div>`+
    c.stars.map(st=>{const k=c.id+'_'+st.s,rq=[st.req.nm,st.req.rar?trRar(st.req.rar):'',st.req.typ?trTyp(st.req.typ):'',st.req.tag?trTag(st.req.tag):'',st.req.lv?`Lv.${st.req.lv}↑`:''].filter(Boolean).join('/');return`<div class="arow"><span><b>${st.s}</b> (${trEff(st.eff)})<br><small style="color:#94a3b8">${AT('req')}: ${rq||AT('none')} / ${AT('maxLv')}${st.max}</small></span><input type="number" min="0" max="${st.max}" value="${aSt.stLv[k]||0}" style="width:68px" onchange="aSt.stLv['${k}']=Math.max(0,Math.min(${st.max},+this.value||0));save()"></div>`;}).join('')+`</div>`).join('');
  }else if(aTab===2){
    const sub=aSt.subTab||'slime',sbs=AT('subs');
    let h=note+`<div class="grid g3" style="margin-bottom:8px"><button class="sub ${sub==='slime'?'act':''}" onclick="aSt.subTab='slime';renderAstro()">${sbs[0]}</button><button class="sub ${sub==='skill'?'act':''}" onclick="aSt.subTab='skill';renderAstro()">${sbs[1]}</button><button class="sub ${sub==='comp'?'act':''}" onclick="aSt.subTab='comp';renderAstro()">${sbs[2]}</button></div>`;
    if(sub==='slime'){
      h+=`<div class="card" style="padding:10px"><div style="font-size:12px;color:#94a3b8;margin-bottom:6px">${AT('bulkSl')}</div><div class="grid g4">${['A','S','SS','SSS'].map(r=>`<select onchange="if(this.value!=='')bulkSlime('${r}',+this.value)"><option value="">${r}</option><option value="-1">${AT('unowned')}</option>${Array.from({length:11},(_,i)=>`<option value="${i}">${AT('promo')}${i}</option>`).join('')}</select>`).join('')}</div></div><div class="card" style="padding:10px">`+
      A_SLIMES.map(([n,r,t,f])=>`<div class="arow"><span><span class="rk-${r}">[${r}]</span> ${n}</span><div style="display:flex;gap:4px">${!f?`<select style="width:66px" onchange="aSt.sTyp['${n}']=this.value;save()">${A_TYP.map(tp=>`<option value="${tp}" ${aSt.sTyp[n]===tp?'selected':''}>${trTyp(tp)}</option>`).join('')}</select>`:`<span style="font-size:11px;color:#94a3b8;padding:6px 4px">${trTyp(t)}</span>`}<select style="width:86px" onchange="aSt.sPr['${n}']=+this.value;save()"><option value="-1" ${aSt.sPr[n]===-1?'selected':''}>${AT('unowned')}</option>${Array.from({length:11},(_,i)=>`<option value="${i}" ${aSt.sPr[n]===i?'selected':''}>${AT('promo')}${i}(Lv${100+i*20})</option>`).join('')}</select></div></div>`).join('')+`</div>`;
    }else if(sub==='skill'){
      h+=`<div class="card" style="padding:10px"><div style="font-size:12px;color:#94a3b8;margin-bottom:6px">${AT('bulkLv')}</div><div class="grid g4">${A_RAR.map(r=>`<select onchange="if(this.value!=='')bulkItem('sk','${r}',+this.value)"><option value="">${trRar(r).slice(0,3)}</option><option value="0">Lv.0</option><option value="1">Lv.1</option><option value="50">Lv.50</option><option value="100">Lv.100</option></select>`).join('')}</div></div><div class="card" style="padding:10px">`+
      A_SKILLS.map(([n,r])=>`<div class="arow"><span>[${trRar(r).slice(0,3)}] ${n}</span><input type="number" min="0" max="100" value="${aSt.skLv[n]||0}" style="width:68px" onchange="aSt.skLv['${n}']=Math.max(0,Math.min(100,+this.value||0));save()"></div>`).join('')+`</div>`;
    }else{
      h+=`<div class="card" style="padding:10px"><div style="font-size:12px;color:#94a3b8;margin-bottom:6px">${AT('bulkLv')}</div><div class="grid g4">${A_RAR.map(r=>`<select onchange="if(this.value!=='')bulkItem('cp','${r}',+this.value)"><option value="">${trRar(r).slice(0,3)}</option><option value="0">Lv.0</option><option value="1">Lv.1</option><option value="50">Lv.50</option><option value="100">Lv.100</option></select>`).join('')}</div></div><div class="card" style="padding:10px">`+
      A_COMPS.map(([n,r,tg])=>`<div class="arow"><span>[${trRar(r).slice(0,3)}] ${n} <small style="color:#94a3b8">${tg.map(trTag).join('/')}</small></span><input type="number" min="0" max="100" value="${aSt.cpLv[n]||0}" style="width:68px" onchange="aSt.cpLv['${n}']=Math.max(0,Math.min(100,+this.value||0));save()"></div>`).join('')+`</div>`;
    }
    b.innerHTML=h;
  }else{
    b.innerHTML=note+`<div class="card"><button style="width:100%" onclick="runAstroOpt()">${AT('run')}</button><div id="a-prog" class="hide" style="margin-top:10px"><div id="a-ptxt" style="font-size:13px;color:#34d399;text-align:center">0%</div><div class="pbar"><div id="a-pfill" class="pfill"></div></div></div><div id="a-res" class="res hide"></div></div>`;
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
function calcTotalPower(assign,slPool,skPool,cpPool,slots){
  const ax=aSt.axis,isTh=(ax==='thunder'),isSp=(ax==='spirit'),isBd=(ax==='bird'),isGb=(ax==='goblin');
  const starMap={};
  for(const[k,nm]of Object.entries(assign))starMap[nm]=slots.find(s=>s.cid+'_'+s.s===k);
  const compDone={};
  A_CONSTS.forEach(c=>{
    if(!c.stars.length)return;
    const allOwned=c.stars.every(st=>(aSt.stLv[c.id+'_'+st.s]||0)>0);
    if(!allOwned)return;
    if(c.id==='fury'){if(c.stars.every(st=>assign[c.id+'_'+st.s]))compDone[c.id]=true;}
    else compDone[c.id]=true;
  });
  let cpAdd=1,cpMul=1;
  const ancCpB=compDone.hands?1.2:1;
  const lovecatLv=Math.max(0,(aSt.sPr['ラブニャン']??-1)>=0?100+aSt.sPr['ラブニャン']*20:0);
  cpPool.forEach(it=>{
    const st=starMap[it.nm],ri=RAR_IDX[it.rar];
    let base=getOwnMult(it.rar,it.lv);
    if(compDone.lovecat&&it.tags.includes('ネコ'))base*=(1+lovecatLv*0.01);
    if(ri>=6)base*=ancCpB;
    const bonus=(st&&isEff(st.eff,'c_own'))?(1+st.val/100):1;
    const eff=base*bonus;
    if(ri>=6)cpMul*=(1+eff/100);else cpAdd+=eff/100;
  });
  let skAdd=1,skMul=1;
  const ancSkB=compDone.sparkle?1.2:1;
  skPool.forEach(it=>{
    const st=starMap[it.nm],ri=RAR_IDX[it.rar];
    let base=getOwnMult(it.rar,it.lv);
    if(ri>=6)base*=ancSkB;
    const bonus=(st&&isEff(st.eff,'s_own'))?(1+st.val/100):1;
    const eff=base*bonus;
    if(ri>=6)skMul*=(1+eff/100);else skAdd+=eff/100;
  });
  let slMul=1;
  slPool.forEach(it=>{
    const st=starMap[it.nm];
    const base=getPromoEff(it.rar,it.pr);
    const bonus=(st&&isEff(st.eff,'promo'))?(1+st.val/100):1;
    slMul*=(1+(base*bonus)/100);
  });
  let total=Math.log((cpAdd*cpMul)*(skAdd*skMul)*slMul);
  if(compDone.worker)total+=Math.log(4);
  if(compDone.elder)total+=Math.log(1.1);
  if(compDone.fury)total+=Math.log(11);
  const mainSt=starMap[aSt.main];
  if(isGb){
    const mainIt=slPool.find(s=>s.nm===aSt.main);
    if(mainIt&&mainIt.rar==='SSS'&&mainSt&&mainSt.cid==='jelly'&&mainSt.s==='α')total+=25;
    if(mainSt&&isEff(mainSt.eff,'uniq'))total+=15+Math.log(1+mainSt.val/100)*4;
    if(compDone.jelly)total+=Math.log(11);
    if(compDone.sgrade&&mainIt&&mainIt.rar==='S')total+=Math.log(51);
  }
  let eqBirds=0,eqCats=0,eqFrogs=0,compAtkSum=0,birdAtkSum=0;
  aSt.eqC.forEach(nm=>{
    const it=cpPool.find(c=>c.nm===nm);if(!it)return;
    const st=starMap[nm];
    const tgs=new Set(it.tags);
    if(st&&st.eff.startsWith('tag_'))tgs.add(st.eff.slice(4));
    if(tgs.has('鳥類'))eqBirds++;
    if(tgs.has('ネコ'))eqCats++;
    if(tgs.has('カエル'))eqFrogs++;
    if(isBd||isGb){
      let atk=getCompAtk(it.rar,it.lv)*(1+(st&&isEff(st.eff,'c_atk')?st.val/100:0));
      if(tgs.has('カエル')&&compDone.rainy&&aSt.eqS.includes('黒雲'))atk*=4;
      if(tgs.has('ニワトリ')&&compDone.gchicken&&aSt.main==='オルニス')atk*=2;
      compAtkSum+=atk;
      if(tgs.has('鳥類'))birdAtkSum+=atk;
    }
  });
  if(compDone.gcat&&eqCats>0)total+=Math.log(1+0.5*eqCats);
  if(aSt.frogCeladon&&eqFrogs>0)total+=Math.log(1+0.25*eqFrogs)*((isTh||isSp)?1.8:1.1)+eqFrogs*0.8;
  if(isBd){
    if(compAtkSum>0)total+=Math.log(compAtkSum+birdAtkSum*2)*1.6;
    if(aSt.birdMask&&eqBirds>=4)total+=22;
    if(compDone.bbird&&eqBirds>0)total+=Math.log(1+4*eqBirds)*0.5;
    const eggSt=starMap['エッグスロー'];
    if(eggSt&&isEff(eggSt.eff,'s_dir')&&aSt.eqS.includes('エッグスロー'))total+=Math.log(1+eggSt.val/100)*2.5;
  }
  if(isGb&&compAtkSum>0)total+=Math.log(compAtkSum)*1.6;
  if(isTh||isSp){
    const coreNm=isTh?'雷':'悪霊召喚';
    aSt.eqS.forEach(nm=>{
      const sSt=starMap[nm];
      if(sSt&&isEff(sSt.eff,'s_dir')){
        const w=(nm===coreNm)?2.5:(nm==='スライムプレス'||nm==='死神')?2.0:1.2;
        total+=Math.log(1+sSt.val/100)*w;
      }
    });
  }
  return total;
}
function isUsefulSlot(st,it){
  const e=st.eff;
  if(e==='cd'||e==='cd_sp'||e==='sp_c')return st.cid==='fury';
  if(e.startsWith('tag_')||isEff(e,'c_atk'))return aSt.eqC.includes(it.nm);
  if(isEff(e,'s_dir'))return aSt.eqS.includes(it.nm);
  return true;
}
async function optimizeAllGlobal(slots,slPool,skPool,cpPool,onProg){
  const pools={slime:slPool,skill:skPool,comp:cpPool};
  const gSlots=[],gPools=[];
  ['slime','skill','comp'].forEach(t=>{
    const sub=slots.filter(s=>s.t===t);
    if(sub.length&&pools[t].length){gSlots.push(...sub);gPools.push(pools[t]);}
  });
  const n=gSlots.length;
  if(!n)return{};
  const slotPoolIdx=gSlots.map(s=>s.t==='slime'?0:s.t==='skill'?1:2);
  const slotCands=gSlots.map((st,si)=>{
    const pl=gPools[slotPoolIdx[si]],arr=[];
    pl.forEach((it,ii)=>{if(canFit(st,it)&&isUsefulSlot(st,it))arr.push(ii);});
    return arr;
  });
  const usedBy=gPools.map(pl=>new Int32Array(pl.length).fill(-1));
  const cur=new Int32Array(n).fill(-1);
  const toObj=arr=>{
    const o={};
    for(let i=0;i<n;i++)if(arr[i]>=0)o[gSlots[i].cid+'_'+gSlots[i].s]=gPools[slotPoolIdx[i]][arr[i]].nm;
    return o;
  };
  let elites=[{sc:calcTotalPower(toObj(cur),slPool,skPool,cpPool,slots),arr:cur.slice()}];
  const pushElite=(sc,arr)=>{
    if(elites.some(e=>Math.abs(e.sc-sc)<1e-8))return;
    elites.push({sc,arr:arr.slice()});
    elites.sort((a,b)=>b.sc-a.sc);
    if(elites.length>5)elites.length=5;
  };
  const tStart=performance.now(),budgetMs=8800;
  let lastYield=tStart,run=0;
  while(performance.now()-tStart<budgetMs){
    cur.fill(-1);usedBy.forEach(u=>u.fill(-1));
    if(run>0&&run%3===0&&elites.length){
      cur.set(elites[0].arr);
      for(let i=0;i<n;i++)if(cur[i]>=0)usedBy[slotPoolIdx[i]][cur[i]]=i;
    }else{
      const order=Array.from({length:n},(_,i)=>i).sort(()=>Math.random()-0.5);
      for(const si of order){
        const pIdx=slotPoolIdx[si],cands=slotCands[si].filter(ii=>usedBy[pIdx][ii]<0);
        if(cands.length){const pick=cands[Math.floor(Math.random()*cands.length)];cur[si]=pick;usedBy[pIdx][pick]=si;}
      }
    }
    let curSc=calcTotalPower(toObj(cur),slPool,skPool,cpPool,slots);
    pushElite(curSc,cur);
    const steps=2400,t0=(run%3===0)?0.35:2.2;
    for(let stp=0;stp<steps;stp++){
      const temp=t0*Math.pow(0.001,stp/steps);
      const si=Math.floor(Math.random()*n),pIdx=slotPoolIdx[si],cands=slotCands[si];
      if(!cands.length)continue;
      const prevIi=cur[si];
      const nextIi=Math.random()<0.14?-1:cands[Math.floor(Math.random()*cands.length)];
      if(nextIi===prevIi)continue;
      const otherSi=nextIi>=0?usedBy[pIdx][nextIi]:-1;
      if(otherSi>=0&&prevIi>=0&&!slotCands[otherSi].includes(prevIi))continue;
      cur[si]=nextIi;if(prevIi>=0)usedBy[pIdx][prevIi]=-1;if(nextIi>=0)usedBy[pIdx][nextIi]=si;
      if(otherSi>=0){cur[otherSi]=prevIi;if(prevIi>=0)usedBy[pIdx][prevIi]=otherSi;}
      const nextSc=calcTotalPower(toObj(cur),slPool,skPool,cpPool,slots);
      if(nextSc>=curSc||Math.random()<Math.exp((nextSc-curSc)/temp)){
        curSc=nextSc;if(curSc>elites[elites.length-1].sc)pushElite(curSc,cur);
      }else{
        cur[si]=prevIi;if(nextIi>=0)usedBy[pIdx][nextIi]=-1;if(prevIi>=0)usedBy[pIdx][prevIi]=si;
        if(otherSi>=0){cur[otherSi]=nextIi;usedBy[pIdx][nextIi]=otherSi;}
      }
    }
    run++;
    const now=performance.now();
    if(now-lastYield>110){
      lastYield=now;
      if(onProg)onProg(10+Math.min(80,((now-tStart)/budgetMs)*80));
      await new Promise(r=>setTimeout(r,0));
    }
  }
  let bestGlobalSc=-1e18,bestGlobalArr=elites[0].arr.slice();
  for(const el of elites){
    cur.set(el.arr);usedBy.forEach(u=>u.fill(-1));
    for(let i=0;i<n;i++)if(cur[i]>=0)usedBy[slotPoolIdx[i]][cur[i]]=i;
    let curSc=el.sc,improved=true,guard=0;
    while(improved&&guard++<35){
      improved=false;
      for(let i=0;i<n;i++){
        const pIdx=slotPoolIdx[i],prevIi=cur[i];
        for(const candIi of [-1,...slotCands[i]]){
          if(candIi===prevIi)continue;
          const j=candIi>=0?usedBy[pIdx][candIi]:-1;
          if(j>=0&&prevIi>=0&&!slotCands[j].includes(prevIi))continue;
          cur[i]=candIi;if(prevIi>=0)usedBy[pIdx][prevIi]=-1;if(candIi>=0)usedBy[pIdx][candIi]=i;
          if(j>=0){cur[j]=prevIi;if(prevIi>=0)usedBy[pIdx][prevIi]=j;}
          const sc=calcTotalPower(toObj(cur),slPool,skPool,cpPool,slots);
          if(sc>curSc+1e-9){curSc=sc;improved=true;break;}
          cur[i]=prevIi;if(candIi>=0)usedBy[pIdx][candIi]=-1;if(prevIi>=0)usedBy[pIdx][prevIi]=i;
          if(j>=0){cur[j]=candIi;usedBy[pIdx][candIi]=j;}
        }
      }
      for(let i=0;i<n;i++){
        const pIdx=slotPoolIdx[i];
        for(let j=0;j<n;j++){
          if(i===j||slotPoolIdx[j]!==pIdx||cur[j]<0||!slotCands[i].includes(cur[j]))continue;
          for(let k=0;k<n;k++){
            if(k===i||k===j||slotPoolIdx[k]!==pIdx||cur[k]<0||!slotCands[j].includes(cur[k]))continue;
            const ai=cur[i],aj=cur[j],ak=cur[k];
            if(ai>=0&&!slotCands[k].includes(ai))continue;
            cur[i]=aj;cur[j]=ak;cur[k]=ai;
            const sc=calcTotalPower(toObj(cur),slPool,skPool,cpPool,slots);
            if(sc>curSc+1e-9){
              usedBy[pIdx][aj]=i;usedBy[pIdx][ak]=j;if(ai>=0)usedBy[pIdx][ai]=k;
              curSc=sc;improved=true;break;
            }
            cur[i]=ai;cur[j]=aj;cur[k]=ak;
          }
          if(improved)break;
        }
        if(improved)break;
      }
    }
    if(curSc>bestGlobalSc){bestGlobalSc=curSc;bestGlobalArr=cur.slice();}
  }
  return toObj(bestGlobalArr);
}
async function runAstroOpt(){
  initADef();
  const pBox=$('a-prog'),pTxt=$('a-ptxt'),pFill=$('a-pfill'),rBox=$('a-res');
  pBox.classList.remove('hide');rBox.classList.add('hide');
  const updP=p=>{pTxt.textContent=`${AT('prog')} ${Math.round(p)}%`;pFill.style.width=Math.round(p)+'%';};
  updP(5);await new Promise(r=>setTimeout(r,20));
  const slPool=A_SLIMES.filter(([n])=>(aSt.sPr[n]??-1)>=0).map(([n,r])=>({nm:n,rar:r,typ:aSt.sTyp[n]||'森',pr:aSt.sPr[n],lv:100+(aSt.sPr[n]*20),tags:[]}));
  const skPool=A_SKILLS.filter(([n])=>(aSt.skLv[n]||0)>0).map(([n,r])=>({nm:n,rar:r,lv:aSt.skLv[n],tags:[]}));
  const cpPool=A_COMPS.filter(([n])=>(aSt.cpLv[n]||0)>0).map(([n,r,tg])=>({nm:n,rar:r,lv:aSt.cpLv[n],tags:[...tg]}));
  let slots=[];
  A_CONSTS.forEach(c=>{
    c.stars.forEach(st=>{
      const lv=aSt.stLv[c.id+'_'+st.s]||0;
      if(lv>0)slots.push({cid:c.id,cname:c.name,bonus:c.bonus,...st,lv,val:starVal(st.eff,lv)});
    });
  });
  if(!slots.length){pBox.classList.add('hide');rBox.classList.remove('hide');rBox.innerHTML=AT('noStar');return;}
  const bestAssign=await optimizeAllGlobal(slots,slPool,skPool,cpPool,updP);
  updP(100);await new Promise(r=>setTimeout(r,30));
  pBox.classList.add('hide');rBox.classList.remove('hide');
  const compDone={};
  A_CONSTS.forEach(c=>{
    if(!c.stars.length)return;
    const allOwned=c.stars.every(st=>(aSt.stLv[c.id+'_'+st.s]||0)>0);
    if(!allOwned)return;
    if(c.id==='fury'){if(c.stars.every(st=>bestAssign[c.id+'_'+st.s]))compDone[c.id]=true;}
    else compDone[c.id]=true;
  });
  const actConsts=Object.keys(compDone).map(id=>A_CONSTS.find(c=>c.id===id));
  let out=`<div><b>${AT('compBonus')} (${actConsts.length}):</b><br><span style="font-size:12px;color:#34d399">${actConsts.length?actConsts.map(c=>`・${c.name}: ${c.bonus}`).join('<br>'):AT('none')}</span></div>`;
  A_CONSTS.forEach(c=>{
    const active=c.stars.filter(st=>(aSt.stLv[c.id+'_'+st.s]||0)>0);
    if(!active.length)return;
    out+=`<div style="margin-top:8px;border-top:1px solid rgba(255,255,255,.1);padding-top:6px"><b>${c.name}</b> ${compDone[c.id]?`<span style="color:#fbbf24;font-size:11px">${AT('compTag')}</span>`:''}<br>`;
    active.forEach(st=>{
      const k=c.id+'_'+st.s,nm=bestAssign[k];
      out+=`<div style="font-size:12px;margin:2px 0">・<b>${st.s}</b> (Lv.${aSt.stLv[k]} / ${trEff(st.eff)}): ${nm?`<b style="color:#fff">${nm}</b>`:`<span style="color:#fb7185">${AT('empty')}</span>`}</div>`;
    });
    out+=`</div>`;
  });
  rBox.innerHTML=out;
}
