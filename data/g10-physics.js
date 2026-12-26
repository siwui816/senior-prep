// 物理（南一 物理（全））期末考：科目資料、重點卡、模擬卷第一份
(window.BANK = window.BANK || {})["g10-physics"] = {
 "grade": 10,
 "id": "physics",
 "subject": "physics",
 "name": "物理",
 "book": "南一版 物理（全）",
 "paperTitle": "期末考模擬卷",
 "scope": "第 5 章 能量、第 6 章 量子現象（5-1～6-4）",
 "lessons": [
  {
   "no": "5-1",
   "title": "功與能量的形式"
  },
  {
   "no": "5-2",
   "title": "微觀尺度下的能量"
  },
  {
   "no": "5-3",
   "title": "能量間的轉換與能量守恆"
  },
  {
   "no": "5-4",
   "title": "質能互換與核能"
  },
  {
   "no": "6-1",
   "title": "量子論的起源"
  },
  {
   "no": "6-2",
   "title": "光電效應與光的波粒二象性"
  },
  {
   "no": "6-3",
   "title": "原子能階與光譜"
  },
  {
   "no": "6-4",
   "title": "物質波與波粒二象性"
  }
 ],
 "minutes": 60,
 "tips": [
  "計算前先把單位換成 SI：g → kg、nm → m、kJ → J；eV 換成 J 要乘 1.6×10<sup>−19</sup>。",
  "能量題先問自己：哪些能量在減少、哪些在增加？有沒有摩擦把能量變成熱？",
  "光電效應記一句：頻率管「能不能、跑多快」，強度管「有幾個」。",
  "看能階圖：箭頭往下放光、往上吸光；箭頭越長，光子能量越大、波長越短。"
 ],
 "notes": [
  {
   "topic": "5-1 功與能量的形式",
   "hook": "抱著一大疊作業站著不動十分鐘，手痠到不行——但物理說：你對作業作的功是零。",
   "fig": "<svg viewBox='0 0 340 176'><rect x='45' y='60' width='30' height='24' rx='4' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2'/><path d='M30 100L90 100' fill='none' stroke='var(--blue)' stroke-width='2' stroke-linecap='round'/><path d='M83 103.8L90 100L83 96.2' fill='none' stroke='var(--blue)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><text x='60' y='122' font-size='14' text-anchor='middle' fill='var(--ink)'>位移 d</text><path d='M75 72L110 72' fill='none' stroke='var(--red)' stroke-width='2.5' stroke-linecap='round'/><path d='M103 75.8L110 72L103 68.2' fill='none' stroke='var(--red)' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/><text x='100' y='63' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>F</text><text x='60' y='146' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>同向</text><text x='60' y='166' font-size='14' text-anchor='middle' fill='var(--ink)'>W = Fd</text><rect x='155' y='60' width='30' height='24' rx='4' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2'/><path d='M140 100L200 100' fill='none' stroke='var(--blue)' stroke-width='2' stroke-linecap='round'/><path d='M193 103.8L200 100L193 96.2' fill='none' stroke='var(--blue)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><text x='170' y='122' font-size='14' text-anchor='middle' fill='var(--ink)'>位移 d</text><path d='M170 60L170 24' fill='none' stroke='var(--red)' stroke-width='2.5' stroke-linecap='round'/><path d='M173.8 31L170 24L166.2 31' fill='none' stroke='var(--red)' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/><text x='179' y='36' font-size='14' text-anchor='start' fill='var(--ink)' font-weight='700'>F</text><text x='170' y='146' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>垂直</text><text x='170' y='166' font-size='14' text-anchor='middle' fill='var(--ink)'>W = 0</text><rect x='265' y='60' width='30' height='24' rx='4' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2'/><path d='M250 100L310 100' fill='none' stroke='var(--blue)' stroke-width='2' stroke-linecap='round'/><path d='M303 103.8L310 100L303 96.2' fill='none' stroke='var(--blue)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><text x='280' y='122' font-size='14' text-anchor='middle' fill='var(--ink)'>位移 d</text><path d='M265 72L230 72' fill='none' stroke='var(--red)' stroke-width='2.5' stroke-linecap='round'/><path d='M237 68.2L230 72L237 75.8' fill='none' stroke='var(--red)' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/><text x='240' y='63' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>F</text><text x='280' y='146' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>反向</text><text x='280' y='166' font-size='14' text-anchor='middle' fill='var(--ink)'>W = −Fd</text></svg>",
   "figcap": "力和位移的方向決定功的正負",
   "points": [
    "功 W = F × d：F 是沿位移方向的力，d 是位移；單位焦耳，1 J = 1 N·m。",
    "力和位移垂直時不作功；物體沒有移動，力也不作功。",
    "力和位移反向時作負功，例如摩擦力讓物體慢下來。",
    "功率 P = W／t，單位瓦特（1 W = 1 J/s）；1 度電 = 1 kW·h = 3.6×10<sup>6</sup> J。"
   ],
   "mnemonic": "同向給能量，垂直白忙一場，反向把能量搶走。",
   "trap": "瓦特（W）是功率，焦耳（J）是能量；「度」是 kW·h，是能量不是功率。",
   "joke": "物理老師最殘忍的一句話：「我知道你很努力，可是你的位移是零。」"
  },
  {
   "topic": "5-1 功與能量的形式",
   "hook": "能量會變裝：今天是動能，明天是熱能，後天變成你手機收到的訊號。",
   "fig": "<svg viewBox='0 0 340 160'><path d='M170 61A42 24 0 1 0 170.1 61Z' fill='var(--redsoft)' stroke='var(--red)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><text x='170' y='90' font-size='15' text-anchor='middle' fill='var(--ink)' font-weight='700'>能量</text><rect x='8' y='17' width='96' height='30' rx='6' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><text x='56' y='37' font-size='14' text-anchor='middle' fill='var(--ink)'>動能 ½mv²</text><path d='M104 32L130 66.5' fill='none' stroke='var(--mute)' stroke-width='1.5' stroke-linecap='round'/><rect x='8' y='70' width='96' height='30' rx='6' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><text x='56' y='90' font-size='14' text-anchor='middle' fill='var(--ink)'>位能 mgh</text><path d='M104 85L130 85' fill='none' stroke='var(--mute)' stroke-width='1.5' stroke-linecap='round'/><rect x='8' y='123' width='96' height='30' rx='6' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><text x='56' y='143' font-size='14' text-anchor='middle' fill='var(--ink)'>熱能</text><path d='M104 138L130 103.5' fill='none' stroke='var(--mute)' stroke-width='1.5' stroke-linecap='round'/><rect x='222' y='17' width='110' height='30' rx='6' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/><text x='277' y='37' font-size='14' text-anchor='middle' fill='var(--ink)'>化學能</text><path d='M222 32L210 66.5' fill='none' stroke='var(--mute)' stroke-width='1.5' stroke-linecap='round'/><rect x='222' y='70' width='110' height='30' rx='6' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/><text x='277' y='90' font-size='14' text-anchor='middle' fill='var(--ink)'>核能</text><path d='M222 85L210 85' fill='none' stroke='var(--mute)' stroke-width='1.5' stroke-linecap='round'/><rect x='222' y='123' width='110' height='30' rx='6' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/><text x='277' y='143' font-size='14' text-anchor='middle' fill='var(--ink)'>電磁波的能量</text><path d='M222 138L210 103.5' fill='none' stroke='var(--mute)' stroke-width='1.5' stroke-linecap='round'/></svg>",
   "figcap": "常見的能量形式",
   "points": [
    "動能 K = ½mv²：永遠不是負的；速率變 2 倍，動能變 4 倍。",
    "重力位能 U = mgh：h 從自己選的基準面量起，在基準面以下是負值。",
    "其他形式：熱能、化學能、核能、電能、光（電磁波）的能量。",
    "電場和磁場本身也具有能量；手機收發訊號，就是電磁波在傳遞能量。"
   ],
   "mnemonic": "動能看速率平方，位能看基準面。",
   "trap": "位能的數值會隨基準面改變，但兩點之間的位能「差」不會變。",
   "joke": "動能是個怕胖的傢伙：速率才加倍，體重（動能）就變四倍。"
  },
  {
   "topic": "5-2 微觀尺度下的能量",
   "hook": "溫度計量的不是「熱」，而是分子們平均有多活潑。",
   "fig": "<svg viewBox='0 0 340 190'><rect x='14' y='18' width='146' height='104' rx='6' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><rect x='180' y='18' width='146' height='104' rx='6' fill='var(--redsoft)' stroke='var(--red)' stroke-width='2'/><circle cx='50' cy='52' r='7' fill='var(--paper)' stroke='var(--blue)' stroke-width='2'/><path d='M43.1 47.9L33.7 42.2' fill='none' stroke='var(--blue)' stroke-width='1.8' stroke-linecap='round'/><path d='M39.4 42.4L33.7 42.2L36.6 47.2' fill='none' stroke='var(--blue)' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><circle cx='216' cy='52' r='7' fill='var(--paper)' stroke='var(--red)' stroke-width='2'/><path d='M209.1 47.9L190.3 36.6' fill='none' stroke='var(--red)' stroke-width='1.8' stroke-linecap='round'/><path d='M197.1 36.8L190.3 36.6L193.7 42.5' fill='none' stroke='var(--red)' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><circle cx='100' cy='44' r='7' fill='var(--paper)' stroke='var(--blue)' stroke-width='2'/><path d='M107.7 41.7L118.2 38.5' fill='none' stroke='var(--blue)' stroke-width='1.8' stroke-linecap='round'/><path d='M114.2 42.6L118.2 38.5L112.6 37.3' fill='none' stroke='var(--blue)' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><circle cx='266' cy='44' r='7' fill='var(--paper)' stroke='var(--red)' stroke-width='2'/><path d='M273.7 41.7L294.7 35.4' fill='none' stroke='var(--red)' stroke-width='1.8' stroke-linecap='round'/><path d='M289.9 40.3L294.7 35.4L288 33.9' fill='none' stroke='var(--red)' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><circle cx='132' cy='92' r='7' fill='var(--paper)' stroke='var(--blue)' stroke-width='2'/><path d='M136.1 98.9L141.8 108.3' fill='none' stroke='var(--blue)' stroke-width='1.8' stroke-linecap='round'/><path d='M136.8 105.4L141.8 108.3L141.6 102.6' fill='none' stroke='var(--blue)' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><circle cx='298' cy='92' r='7' fill='var(--paper)' stroke='var(--red)' stroke-width='2'/><path d='M302.1 98.9L313.4 117.7' fill='none' stroke='var(--red)' stroke-width='1.8' stroke-linecap='round'/><path d='M307.5 114.3L313.4 117.7L313.2 110.9' fill='none' stroke='var(--red)' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><circle cx='64' cy='96' r='7' fill='var(--paper)' stroke='var(--blue)' stroke-width='2'/><path d='M57.6 100.8L48.8 107.4' fill='none' stroke='var(--blue)' stroke-width='1.8' stroke-linecap='round'/><path d='M51.1 102.2L48.8 107.4L54.4 106.6' fill='none' stroke='var(--blue)' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><circle cx='230' cy='96' r='7' fill='var(--paper)' stroke='var(--red)' stroke-width='2'/><path d='M223.6 100.8L206 114' fill='none' stroke='var(--red)' stroke-width='1.8' stroke-linecap='round'/><path d='M208.8 107.8L206 114L212.8 113' fill='none' stroke='var(--red)' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><circle cx='104' cy='78' r='7' fill='var(--paper)' stroke='var(--blue)' stroke-width='2'/><path d='M105.6 85.8L107.7 96.6' fill='none' stroke='var(--blue)' stroke-width='1.8' stroke-linecap='round'/><path d='M104 92.3L107.7 96.6L109.4 91.2' fill='none' stroke='var(--blue)' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><circle cx='270' cy='78' r='7' fill='var(--paper)' stroke='var(--red)' stroke-width='2'/><path d='M271.6 85.8L275.9 107.4' fill='none' stroke='var(--red)' stroke-width='1.8' stroke-linecap='round'/><path d='M271.5 102.2L275.9 107.4L277.9 100.9' fill='none' stroke='var(--red)' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><text x='87' y='142' font-size='14' text-anchor='middle' fill='var(--ink)'>低溫：平均動能小</text><text x='253' y='142' font-size='14' text-anchor='middle' fill='var(--ink)'>高溫：平均動能大</text><path d='M240 162L110 162' fill='none' stroke='var(--mute)' stroke-width='2' stroke-linecap='round'/><path d='M117 158.2L110 162L117 165.8' fill='none' stroke='var(--mute)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><text x='175' y='182' font-size='14' text-anchor='middle' fill='var(--ink)'>熱：由高溫傳向低溫</text></svg>",
   "figcap": "溫度越高，分子平均動能越大",
   "points": [
    "熱能：物體內原子、分子的動能，加上它們之間交互作用的位能。",
    "溫度越高，分子的平均動能越大（是平均，不是每一個分子都變快）。",
    "熱：因溫度差而由高溫物體傳到低溫物體的能量。",
    "克氏溫標 T = t + 273（精確值 273.15），0 K 是絕對零度；溫度「差」1 °C 等於 1 K。",
    "理想氣體的內能只看分子的動能，一定量的理想氣體，內能只由溫度決定。"
   ],
   "mnemonic": "溫度看平均，熱看溫差，克氏加 273。",
   "trap": "物體「含有熱能」，但不說「含有熱」；熱的流向看溫度高低，不看熱能多少。",
   "joke": "克氏溫標是最樂觀的溫標：不管天氣多冷，它從來不會是負的。"
  },
  {
   "topic": "5-3 能量間的轉換與能量守恆",
   "hook": "雲霄飛車沒有引擎卻能衝上小山，靠的是一開始被拉到最高點時存下的位能。",
   "fig": "<svg viewBox='0 0 340 168'><path d='M20 30Q105 230 190 30' fill='none' stroke='var(--blue)' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/><circle cx='20' cy='30' r='5' fill='var(--yellow)' stroke='var(--yellow)' stroke-width='1'/><text x='34' y='35' font-size='14' text-anchor='start' fill='var(--ink)' font-weight='700'>甲</text><circle cx='44.9' cy='80' r='5' fill='var(--yellow)' stroke='var(--yellow)' stroke-width='1'/><text x='58.9' y='85' font-size='14' text-anchor='start' fill='var(--ink)' font-weight='700'>乙</text><circle cx='105' cy='130' r='5' fill='var(--yellow)' stroke='var(--yellow)' stroke-width='1'/><text x='105' y='154' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>丙</text><rect x='214' y='12' width='12' height='12' rx='2' fill='var(--red)' stroke='var(--red)' stroke-width='1'/><text x='230' y='23' font-size='14' text-anchor='start' fill='var(--ink)'>U</text><rect x='262' y='12' width='12' height='12' rx='2' fill='var(--blue)' stroke='var(--blue)' stroke-width='1'/><text x='278' y='23' font-size='14' text-anchor='start' fill='var(--ink)'>K</text><rect x='213' y='60' width='12' height='80' rx='1' fill='var(--red)' stroke='var(--red)' stroke-width='1'/><text x='226' y='158' font-size='14' text-anchor='middle' fill='var(--ink)'>甲</text><rect x='253' y='100' width='12' height='40' rx='1' fill='var(--red)' stroke='var(--red)' stroke-width='1'/><rect x='267' y='100' width='12' height='40' rx='1' fill='var(--blue)' stroke='var(--blue)' stroke-width='1'/><text x='266' y='158' font-size='14' text-anchor='middle' fill='var(--ink)'>乙</text><rect x='307' y='60' width='12' height='80' rx='1' fill='var(--blue)' stroke='var(--blue)' stroke-width='1'/><text x='306' y='158' font-size='14' text-anchor='middle' fill='var(--ink)'>丙</text><path d='M206 140L336 140' fill='none' stroke='var(--ink)' stroke-width='1.5' stroke-linecap='round'/></svg>",
   "figcap": "由甲靜止滑下（無摩擦）：位能換成動能",
   "points": [
    "能量守恆：能量可以轉換形式、轉移到別的物體，但總量不變。",
    "只有重力（或彈力）作功時，力學能 K + U 守恆：位能減少多少，動能就增加多少。",
    "由靜止自由落下高度 h：v = √(2gh)，和質量無關。",
    "有摩擦或空氣阻力時，力學能減少，減少的部分變成熱能等，總能量仍守恆。"
   ],
   "mnemonic": "位能換動能，一毛都不少；摩擦收手續費，收去變成熱。",
   "trap": "「能量守恆」不等於「力學能守恆」：有摩擦時力學能不守恆，總能量還是守恆。",
   "joke": "能量守恆是宇宙最誠實的會計：錢可以換成別的幣別，但帳永遠對得起來。"
  },
  {
   "topic": "5-3 能量間的轉換與能量守恆",
   "hook": "能量不會消失，那為什麼還要隨手關燈？因為能量會越用越「不好用」。",
   "fig": "<svg viewBox='0 0 340 166'><rect x='8' y='40' width='92' height='44' rx='6' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2'/><text x='54' y='58' font-size='14' text-anchor='middle' fill='var(--ink)'>輸入</text><text x='54' y='76' font-size='14' text-anchor='middle' fill='var(--ink)'>100 J</text><path d='M100 62L130 62' fill='none' stroke='var(--mute)' stroke-width='2' stroke-linecap='round'/><path d='M123 65.8L130 62L123 58.1' fill='none' stroke='var(--mute)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><rect x='132' y='40' width='76' height='44' rx='6' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><text x='170' y='67' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>機器</text><path d='M208 62L238 62' fill='none' stroke='var(--mute)' stroke-width='2' stroke-linecap='round'/><path d='M231 65.8L238 62L231 58.1' fill='none' stroke='var(--mute)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><rect x='240' y='40' width='92' height='44' rx='6' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/><text x='286' y='58' font-size='14' text-anchor='middle' fill='var(--ink)'>有用輸出</text><text x='286' y='76' font-size='14' text-anchor='middle' fill='var(--ink)'>35 J</text><path d='M170 84L170 114' fill='none' stroke='var(--red)' stroke-width='2' stroke-linecap='round'/><path d='M166.2 107L170 114L173.8 107' fill='none' stroke='var(--red)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><text x='170' y='134' font-size='14' text-anchor='middle' fill='var(--ink)'>散失的熱 65 J</text><text x='170' y='156' font-size='14' text-anchor='middle' fill='var(--ink)'>效率 = 35 ÷ 100 = 35%</text></svg>",
   "figcap": "示意：輸入的能量只有一部分變成有用的輸出",
   "points": [
    "效率 = 有用的輸出能量 ÷ 輸入能量 × 100%；實際的機器效率都小於 100%。",
    "功很容易全部變成熱（例如摩擦生熱），熱卻無法完全變成功，所以熱機的效率一定小於 100%。",
    "能量一樣的系統，作功的能力不一定相同；能量每轉換一次，可用來作功的部分通常會降低。",
    "火力發電：化學能 → 熱能 → 動能 → 電能；核能發電是把第一步換成核能。"
   ],
   "mnemonic": "總量不會少，品質會變差。",
   "trap": "效率算的是「有用的輸出」除以「輸入」，別把散失的熱也算進有用的部分。",
   "joke": "能量轉換就像傳話遊戲：傳越多手，原本的意思越模糊，最後全變成教室裡的嗡嗡聲（熱）。"
  },
  {
   "topic": "5-4 質能互換與核能",
   "hook": "質量其實是一種超濃縮的能量：E = mc²，而 c² 是一個大到嚇人的放大倍數。",
   "fig": "<svg viewBox='0 0 340 166'><circle cx='20' cy='62' r='6' fill='var(--ink)' stroke='var(--ink)' stroke-width='1'/><text x='20' y='44' font-size='14' text-anchor='middle' fill='var(--ink)'>中子</text><path d='M30 62L44 62' fill='none' stroke='var(--ink)' stroke-width='1.8' stroke-linecap='round'/><path d='M39 64.8L44 62L39 59.2' fill='none' stroke='var(--ink)' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><circle cx='70' cy='62' r='22' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2'/><text x='70' y='67' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>鈾</text><path d='M95 62L116 62' fill='none' stroke='var(--ink)' stroke-width='1.8' stroke-linecap='round'/><path d='M111 64.8L116 62L111 59.2' fill='none' stroke='var(--ink)' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><circle cx='138' cy='38' r='14' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/><circle cx='138' cy='88' r='14' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/><circle cx='160' cy='58' r='4' fill='var(--ink)' stroke='var(--ink)' stroke-width='1'/><circle cx='160' cy='70' r='4' fill='var(--ink)' stroke='var(--ink)' stroke-width='1'/><circle cx='124' cy='63' r='4' fill='var(--ink)' stroke='var(--ink)' stroke-width='1'/><text x='85' y='135' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>核分裂</text><text x='85' y='156' font-size='14' text-anchor='middle' fill='var(--ink)'>重核分成兩個中等核</text><path d='M175 15L175 160' fill='none' stroke='var(--line)' stroke-width='1.5' stroke-linecap='round' stroke-dasharray='5 4'/><circle cx='208' cy='44' r='10' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><circle cx='208' cy='82' r='10' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><text x='208' y='25' font-size='14' text-anchor='middle' fill='var(--ink)'>氫核</text><path d='M222 63L244 63' fill='none' stroke='var(--ink)' stroke-width='1.8' stroke-linecap='round'/><path d='M239 65.8L244 63L239 60.2' fill='none' stroke='var(--ink)' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><circle cx='266' cy='63' r='16' fill='var(--redsoft)' stroke='var(--red)' stroke-width='2'/><text x='266' y='68' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>氦</text><text x='300' y='68' font-size='14' text-anchor='start' fill='var(--ink)'>能量</text><text x='262' y='135' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>核融合</text><text x='262' y='156' font-size='14' text-anchor='middle' fill='var(--ink)'>輕核結合成較重的核</text></svg>",
   "figcap": "核分裂與核融合都會放出能量",
   "points": [
    "E = mc²：c = 3×10<sup>8</sup> m/s；m 用 kg，E 才是 J。1 kg 質量全部轉換，可得 9×10<sup>16</sup> J。",
    "核分裂：重原子核（如鈾-235）吸收中子後分裂成兩個中等質量的核，放出 2～3 個中子和能量，可引發連鎖反應；核能電廠利用它。",
    "核融合：輕原子核（如氫的同位素）結合成較重的核（如氦），需要極高溫；太陽的能量來源。",
    "兩種反應後總質量都變少（質量虧損），少掉的質量 × c² 就是放出的能量。",
    "穿透力 α < β < γ：α 一張紙擋住、β 要鋁板、γ 要厚鉛板或混凝土；輻射防護三原則：時間、距離、屏蔽。"
   ],
   "mnemonic": "大的拆、小的併，都在減肥（質量變少）放能量。",
   "trap": "核融合不是「吸收能量把核黏起來」；輕核融合和重核分裂都會放出能量。",
   "joke": "原子核的減肥方式很極端：瘦下來的那一點點質量，直接變成一大筆能量。"
  },
  {
   "topic": "6-1 量子論的起源",
   "hook": "1900 年，普朗克為了讓黑體輻射的理論對上實驗，大膽假設能量要一份一份地算——量子時代就這樣開始了。",
   "fig": "<svg viewBox='0 0 320 164'><path d='M20 130L140 40' fill='none' stroke='var(--blue)' stroke-width='3' stroke-linecap='round'/><text x='22' y='30' font-size='14' text-anchor='start' fill='var(--ink)'>能量</text><text x='80' y='154' font-size='14' text-anchor='middle' fill='var(--ink)'>古典：連續</text><path d='M180 130L210 130L210 100L240 100L240 70L270 70L270 40L300 40' fill='none' stroke='var(--red)' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/><text x='225' y='92' font-size='14' text-anchor='middle' fill='var(--ink)'>hf</text><text x='255' y='62' font-size='14' text-anchor='middle' fill='var(--ink)'>2hf</text><text x='285' y='32' font-size='14' text-anchor='middle' fill='var(--ink)'>3hf</text><text x='240' y='154' font-size='14' text-anchor='middle' fill='var(--ink)'>量子：一份一份</text></svg>",
   "figcap": "古典：能量可以連續變化；量子：能量一階一階",
   "points": [
    "黑體輻射：溫度越高，總輻射強度越大，強度最大處對應的波長越短。",
    "普朗克（1900）：能量只能是 hf 的整數倍，E = nhf，稱為能量量子化。",
    "愛因斯坦（1905）：光由光子組成，一個光子的能量 E = hf = hc／λ。",
    "h 是普朗克常數，約 6.63×10<sup>−34</sup> J·s。",
    "頻率越高（波長越短），光子能量越大：γ 射線 > X 射線 > 紫外線 > 可見光 > 紅外線 > 微波 > 無線電波。"
   ],
   "mnemonic": "頻率越高，光子越有力。",
   "trap": "光很亮不代表每個光子能量大；光子能量只看頻率，亮度只代表光子多。",
   "joke": "量子化就像販賣機只收 10 元硬幣：想投 15 元？抱歉，只能 10、20、30。"
  },
  {
   "topic": "6-2 光電效應與光的波粒二象性",
   "hook": "對某些金屬（例如鈉），紅光再亮也打不出電子，紫光很暗卻一照就有。",
   "fig": "<svg viewBox='0 0 320 152'><rect x='30' y='112' width='260' height='30' rx='3' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><text x='160' y='133' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>金屬</text><path d='M40 24L40.4 25.4L40.8 26.8L41.2 28.2L41.6 29.5L42.2 30.8L42.8 31.9L43.5 33L44.2 34L45.1 34.8L46.1 35.5L47.1 36.2L48.3 36.7L49.5 37.1L50.8 37.4L52.2 37.7L53.6 37.8L55 38L56.5 38.1L58 38.2L59.4 38.4L60.9 38.5L62.3 38.8L63.6 39L64.9 39.4L66 39.9L67.1 40.4L68.1 41.1L69.1 41.9L69.9 42.8L70.6 43.8L71.2 44.9L71.8 46.2L72.3 47.4L72.7 48.8L73.1 50.2L73.5 51.6L73.9 53L74.3 54.5L74.7 55.9L75.1 57.2L75.6 58.5L76.2 59.7L76.8 60.8L77.5 61.8L78.4 62.7L79.3 63.5L80.3 64.2L81.4 64.7L82.6 65.2L83.8 65.6L85.2 65.8L86.6 66.1L88 66.2L89.5 66.4L91 66.5L92.4 66.6L93.9 66.7L95.3 66.9L96.7 67.2L97.9 67.5L99.2 67.9L100.3 68.5L101.4 69.1L102.3 69.8L103.2 70.7L103.9 71.6L104.6 72.7L105.2 73.9L105.7 75.1L106.2 76.4L106.6 77.8L107 79.2L107.4 80.7L107.7 82.1L108.1 83.5L108.6 84.9L109 86.2L109.6 87.4L110.2 88.6L110.9 89.6L111.6 90.6L112.5 91.4L113.5 92.2L114.5 92.8L115.7 93.3L116.9 93.7L118.2 94L119.6 94.3L121 94.4L122.5 94.6L123.9 94.7L125.4 94.8L126.9 95L128.3 95.1L129.7 95.3L131 95.6L132.3 96L133.5 96.5L134.6 97.1L135.6 97.7' fill='none' stroke='var(--red)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><path d='M130.8 100.3L140 108' fill='none' stroke='var(--red)' stroke-width='2' stroke-linecap='round'/><path d='M132.2 106.4L140 108L137.1 100.5' fill='none' stroke='var(--red)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><text x='66' y='22' font-size='14' text-anchor='start' fill='var(--ink)'>光子（能量 hf）</text><path d='M170 108L232 46' fill='none' stroke='var(--green)' stroke-width='2.5' stroke-linecap='round'/><path d='M229.8 53.7L232 46L224.3 48.2' fill='none' stroke='var(--green)' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/><circle cx='205' cy='74' r='8' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/><text x='240' y='46' font-size='14' text-anchor='start' fill='var(--ink)'>光電子</text></svg>",
   "figcap": "一個光子把能量交給一個電子",
   "points": [
    "頻率低於底限頻率時，光再強、照再久也打不出電子。",
    "光電子的最大動能只和入射光頻率有關，和光的強度無關。",
    "頻率夠高時，光越強，單位時間打出的光電子越多（光電流越大）。",
    "一照光幾乎立刻有電子射出，不需要累積時間。",
    "愛因斯坦的光子說：一個光子的能量 hf 一次交給一個電子，hf 要大於電子離開金屬所需的最小能量（功函數）。"
   ],
   "mnemonic": "頻率決定「能不能、跑多快」，強度決定「有幾個」。",
   "trap": "光越亮，光電子不會跑越快，只會變多。",
   "joke": "光電效應像只收 50 元硬幣的機器：你拿一百個 10 元硬幣去投，它還是不理你。"
  },
  {
   "topic": "6-2 光電效應與光的波粒二象性",
   "hook": "光到底是波還是粒子？答案是：看你用什麼實驗去問它。",
   "fig": "<svg viewBox='0 0 320 142'><path d='M160 12A34 20 0 1 0 160.1 12Z' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><text x='160' y='37' font-size='15' text-anchor='middle' fill='var(--ink)' font-weight='700'>光</text><path d='M135 46L90 74' fill='none' stroke='var(--mute)' stroke-width='1.5' stroke-linecap='round'/><path d='M185 46L230 74' fill='none' stroke='var(--mute)' stroke-width='1.5' stroke-linecap='round'/><rect x='15' y='74' width='140' height='58' rx='6' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='2'/><text x='85' y='98' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>波動性</text><text x='85' y='120' font-size='14' text-anchor='middle' fill='var(--ink)'>干涉、繞射</text><rect x='165' y='74' width='140' height='58' rx='6' fill='var(--redsoft)' stroke='var(--red)' stroke-width='2'/><text x='235' y='98' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>粒子性</text><text x='235' y='120' font-size='14' text-anchor='middle' fill='var(--ink)'>光電效應</text></svg>",
   "figcap": "光的波粒二象性",
   "points": [
    "干涉、繞射：表現光的波動性。",
    "光電效應：表現光的粒子性（光是一份一份的光子）。",
    "光同時具有波動性和粒子性，稱為波粒二象性。",
    "同頻率的光，越強代表單位時間的光子數越多，每個光子的能量不變。",
    "生活應用：光感測器（例如自動感應路燈）、數位相機的感光元件，都和光電效應有關。"
   ],
   "mnemonic": "干涉繞射講波動，光電效應講粒子。",
   "trap": "波粒二象性不是光一下子「變身」成波、一下子變成粒子，而是光本來就同時具有兩種性質。",
   "joke": "光就像雙主修的學生：上物理光學課是波，上光電效應課是粒子，兩張學生證都是真的。"
  },
  {
   "topic": "6-3 原子能階與光譜",
   "hook": "電子在原子裡住的是樓梯，不是斜坡：只能站在某幾階，往下跳一階就丟出一個光子。",
   "fig": "<svg viewBox='0 0 340 186'><path d='M40 40L200 40' fill='none' stroke='var(--ink)' stroke-width='2.5' stroke-linecap='round'/><text x='32' y='45' font-size='14' text-anchor='end' fill='var(--ink)'>E₃</text><path d='M40 80L200 80' fill='none' stroke='var(--ink)' stroke-width='2.5' stroke-linecap='round'/><text x='32' y='85' font-size='14' text-anchor='end' fill='var(--ink)'>E₂</text><path d='M40 150L200 150' fill='none' stroke='var(--ink)' stroke-width='2.5' stroke-linecap='round'/><text x='32' y='155' font-size='14' text-anchor='end' fill='var(--ink)'>E₁</text><path d='M90 42L90 147' fill='none' stroke='var(--red)' stroke-width='2.5' stroke-linecap='round'/><path d='M86.2 140L90 147L93.8 140' fill='none' stroke='var(--red)' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/><path d='M150 148L150 83' fill='none' stroke='var(--blue)' stroke-width='2.5' stroke-linecap='round'/><path d='M153.8 90L150 83L146.2 90' fill='none' stroke='var(--blue)' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'/><path d='M212 60L230 60' fill='none' stroke='var(--red)' stroke-width='2.5' stroke-linecap='round'/><text x='236' y='65' font-size='14' text-anchor='start' fill='var(--ink)'>往下：放出光子</text><path d='M212 120L230 120' fill='none' stroke='var(--blue)' stroke-width='2.5' stroke-linecap='round'/><text x='236' y='125' font-size='14' text-anchor='start' fill='var(--ink)'>往上：吸收光子</text><text x='120' y='176' font-size='14' text-anchor='middle' fill='var(--ink)'>光子能量 = 能階差</text></svg>",
   "figcap": "能階之間的躍遷",
   "points": [
    "原子中的電子只能具有某些特定的能量，稱為能階。",
    "電子由高能階跳到低能階時放出光子：hf = E高 − E低；吸收能量剛好等於能階差的光子，則往上跳。",
    "能階差越大 → 光子能量越大 → 頻率越高、波長越短。",
    "稀薄氣體發光得到明線光譜（不連續的亮線）；各元素亮線位置不同，像指紋。",
    "白光通過溫度較低的氣體，特定波長被吸收，出現暗線，稱為吸收光譜；分析星光的暗線可以知道恆星大氣的成分。"
   ],
   "mnemonic": "往下掉放光，往上爬吃光；差越大，頻率越高。",
   "trap": "熾熱的固體（例如燈絲）發出的是連續光譜，不是明線光譜。",
   "joke": "每種元素的光譜都是專屬條碼，恆星就算躲在幾萬光年外，還是會被掃出成分。"
  },
  {
   "topic": "6-4 物質波與波粒二象性",
   "hook": "德布羅意問了一個超大膽的問題：光既然有粒子性，那電子能不能有波動性？",
   "fig": "<svg viewBox='0 0 340 182'><circle cx='25' cy='85' r='8' fill='var(--greensoft)' stroke='var(--green)' stroke-width='2'/><text x='25' y='116' font-size='14' text-anchor='middle' fill='var(--ink)'>電子</text><path d='M110 15L110 68' fill='none' stroke='var(--ink)' stroke-width='3' stroke-linecap='round'/><path d='M110 78L110 92' fill='none' stroke='var(--ink)' stroke-width='3' stroke-linecap='round'/><path d='M110 102L110 155' fill='none' stroke='var(--ink)' stroke-width='3' stroke-linecap='round'/><path d='M36 85L96 85' fill='none' stroke='var(--green)' stroke-width='1.8' stroke-linecap='round'/><path d='M90 88.3L96 85L90 81.7' fill='none' stroke='var(--green)' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/><rect x='270' y='15' width='60' height='140' rx='2' fill='var(--paper)' stroke='var(--ink)' stroke-width='1.5'/><circle cx='292.2' cy='88.4' r='1.8' fill='var(--blue)'/><circle cx='281.2' cy='89.7' r='1.8' fill='var(--blue)'/><circle cx='301.6' cy='84.1' r='1.8' fill='var(--blue)'/><circle cx='300.3' cy='86' r='1.8' fill='var(--blue)'/><circle cx='279.6' cy='83.6' r='1.8' fill='var(--blue)'/><circle cx='282' cy='85.6' r='1.8' fill='var(--blue)'/><circle cx='296.7' cy='86' r='1.8' fill='var(--blue)'/><circle cx='287.8' cy='83.2' r='1.8' fill='var(--blue)'/><circle cx='305.6' cy='90' r='1.8' fill='var(--blue)'/><circle cx='295.5' cy='83.3' r='1.8' fill='var(--blue)'/><circle cx='321' cy='92.6' r='1.8' fill='var(--blue)'/><circle cx='290.7' cy='87.3' r='1.8' fill='var(--blue)'/><circle cx='284.3' cy='87.5' r='1.8' fill='var(--blue)'/><circle cx='313.9' cy='87.3' r='1.8' fill='var(--blue)'/><circle cx='286' cy='80' r='1.8' fill='var(--blue)'/><circle cx='294.4' cy='82.2' r='1.8' fill='var(--blue)'/><circle cx='302.1' cy='86.3' r='1.8' fill='var(--blue)'/><circle cx='287.1' cy='85.5' r='1.8' fill='var(--blue)'/><circle cx='307.9' cy='81.9' r='1.8' fill='var(--blue)'/><circle cx='303.8' cy='86.5' r='1.8' fill='var(--blue)'/><circle cx='297.9' cy='82.8' r='1.8' fill='var(--blue)'/><circle cx='308.8' cy='91.8' r='1.8' fill='var(--blue)'/><circle cx='288.7' cy='52.6' r='1.8' fill='var(--blue)'/><circle cx='316.5' cy='54.8' r='1.8' fill='var(--blue)'/><circle cx='310.1' cy='54.4' r='1.8' fill='var(--blue)'/><circle cx='283.2' cy='67.9' r='1.8' fill='var(--blue)'/><circle cx='296.4' cy='57.1' r='1.8' fill='var(--blue)'/><circle cx='299.5' cy='54.7' r='1.8' fill='var(--blue)'/><circle cx='279.7' cy='53.7' r='1.8' fill='var(--blue)'/><circle cx='303.2' cy='51.1' r='1.8' fill='var(--blue)'/><circle cx='316.5' cy='54.6' r='1.8' fill='var(--blue)'/><circle cx='304.2' cy='62.7' r='1.8' fill='var(--blue)'/><circle cx='303.5' cy='49.6' r='1.8' fill='var(--blue)'/><circle cx='319.6' cy='59.1' r='1.8' fill='var(--blue)'/><circle cx='298.9' cy='56.3' r='1.8' fill='var(--blue)'/><circle cx='308.9' cy='55.8' r='1.8' fill='var(--blue)'/><circle cx='306.5' cy='120.4' r='1.8' fill='var(--blue)'/><circle cx='290.5' cy='112.7' r='1.8' fill='var(--blue)'/><circle cx='295' cy='112.6' r='1.8' fill='var(--blue)'/><circle cx='298.3' cy='112.3' r='1.8' fill='var(--blue)'/><circle cx='285.4' cy='114' r='1.8' fill='var(--blue)'/><circle cx='311.8' cy='113.9' r='1.8' fill='var(--blue)'/><circle cx='283.7' cy='113.1' r='1.8' fill='var(--blue)'/><circle cx='316.3' cy='117' r='1.8' fill='var(--blue)'/><circle cx='281.5' cy='108.2' r='1.8' fill='var(--blue)'/><circle cx='316.9' cy='114.6' r='1.8' fill='var(--blue)'/><circle cx='314' cy='115.1' r='1.8' fill='var(--blue)'/><circle cx='296.3' cy='110.6' r='1.8' fill='var(--blue)'/><circle cx='293.8' cy='120.5' r='1.8' fill='var(--blue)'/><circle cx='284.6' cy='106.3' r='1.8' fill='var(--blue)'/><circle cx='285.8' cy='31.3' r='1.8' fill='var(--blue)'/><circle cx='299.3' cy='33.9' r='1.8' fill='var(--blue)'/><circle cx='303.9' cy='31' r='1.8' fill='var(--blue)'/><circle cx='296.4' cy='31.4' r='1.8' fill='var(--blue)'/><circle cx='294.2' cy='22' r='1.8' fill='var(--blue)'/><circle cx='308.4' cy='27' r='1.8' fill='var(--blue)'/><circle cx='300.7' cy='134.6' r='1.8' fill='var(--blue)'/><circle cx='280.4' cy='135' r='1.8' fill='var(--blue)'/><circle cx='317.6' cy='140.5' r='1.8' fill='var(--blue)'/><circle cx='313.1' cy='131' r='1.8' fill='var(--blue)'/><circle cx='295.3' cy='137.5' r='1.8' fill='var(--blue)'/><circle cx='305.9' cy='140.1' r='1.8' fill='var(--blue)'/><text x='110' y='174' font-size='14' text-anchor='middle' fill='var(--ink)'>雙狹縫</text><text x='300' y='174' font-size='14' text-anchor='middle' fill='var(--ink)'>螢幕</text><text x='190' y='50' font-size='14' text-anchor='middle' fill='var(--ink)'>累積很多</text><text x='190' y='68' font-size='14' text-anchor='middle' fill='var(--ink)'>電子後</text><path d='M220 85L262 85' fill='none' stroke='var(--mute)' stroke-width='1.5' stroke-linecap='round'/><path d='M256 88.3L262 85L256 81.7' fill='none' stroke='var(--mute)' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/></svg>",
   "figcap": "電子一個一個打，累積後出現干涉條紋",
   "points": [
    "德布羅意（1924）：運動的粒子也有波動性，物質波波長 λ = h／p = h／(mv)。",
    "動量越大，波長越短；巨觀物體動量很大，波長短到無法觀察。",
    "戴維森與革末（1927）的電子繞射實驗，證實了電子具有波動性。",
    "電子一個一個通過雙狹縫，每次只留下一個點（粒子性），累積很多後出現干涉條紋（波動性）。",
    "光子、電子以及所有微觀粒子都有波粒二象性；牛頓運動定律在原子尺度以下不適用。"
   ],
   "mnemonic": "動量大，波長小；看得見的東西，波都藏起來了。",
   "trap": "公式 λ = h／p 中的 p 是動量（mv），不是壓力也不是功率。",
   "joke": "你走路的時候其實也有物質波，只是波長短到連最厲害的儀器都不想理你。"
  }
 ],
 "passages": {},
 "questions": [
  {
   "points": 3,
   "topic": "5-1 功與能量的形式",
   "level": "易",
   "stem": "小安提著質量 5 kg 的書包，沿水平走廊等速走了 10 m。在這段過程中，手提書包的力對書包作了多少功？（<span class='eq'>g = 10 m/s<sup>2</sup></span>）",
   "options": [
    "500 J",
    "50 J",
    "0 J",
    "5000 J",
    "250 J"
   ],
   "answer": 2,
   "explain": "手的提力鉛直向上（大小 50 N），書包的位移是水平的，力與位移垂直，所以提力不作功，W = 0。500 J 是把 50 N × 10 m 直接相乘，忽略了力和位移的方向。",
   "section": "一、單選題（每題 3 分，共 48 分）"
  },
  {
   "points": 3,
   "topic": "5-1 功與能量的形式",
   "level": "中",
   "stem": "一物體受到一個方向和運動方向相同的力 F 作用，F 的大小隨位置 x 的變化如下圖。物體從 <span class='eq'>x = 0</span> 移動到 <span class='eq'>x = 4 m</span> 的過程中，F 對物體作的功是多少？",
   "options": [
    "40 J",
    "60 J",
    "80 J",
    "20 J",
    "100 J"
   ],
   "answer": 1,
   "explain": "F–x 圖下方的面積就是功。0～2 m：20 × 2 = 40 J；2～4 m 是三角形：½ × 2 × 20 = 20 J；合計 60 J。只算前段會得 40 J，把整段都當成 20 N 會得 80 J。",
   "fig": "<svg viewBox='0 0 340 190'><path d='M50 160L50 60L160 60L270 160Z' fill='var(--bluesoft)' stroke='none' stroke-width='0' stroke-linecap='round' stroke-linejoin='round'/><path d='M50 160L300 160' fill='none' stroke='var(--ink)' stroke-width='2' stroke-linecap='round'/><path d='M293 163.8L300 160L293 156.2' fill='none' stroke='var(--ink)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><path d='M50 160L50 22' fill='none' stroke='var(--ink)' stroke-width='2' stroke-linecap='round'/><path d='M53.9 29L50 22L46.1 29' fill='none' stroke='var(--ink)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><path d='M50 60L160 60' fill='none' stroke='var(--blue)' stroke-width='2.5' stroke-linecap='round'/><path d='M160 60L270 160' fill='none' stroke='var(--blue)' stroke-width='2.5' stroke-linecap='round'/><path d='M160 60L160 160' fill='none' stroke='var(--mute)' stroke-width='1.3' stroke-linecap='round' stroke-dasharray='5 4'/><path d='M50 110L55 110' fill='none' stroke='var(--ink)' stroke-width='1.5' stroke-linecap='round'/><path d='M105 160L105 155' fill='none' stroke='var(--ink)' stroke-width='1.5' stroke-linecap='round'/><text x='105' y='178' font-size='13' text-anchor='middle' fill='var(--ink)'>1</text><path d='M160 160L160 155' fill='none' stroke='var(--ink)' stroke-width='1.5' stroke-linecap='round'/><text x='160' y='178' font-size='13' text-anchor='middle' fill='var(--ink)'>2</text><path d='M215 160L215 155' fill='none' stroke='var(--ink)' stroke-width='1.5' stroke-linecap='round'/><text x='215' y='178' font-size='13' text-anchor='middle' fill='var(--ink)'>3</text><path d='M270 160L270 155' fill='none' stroke='var(--ink)' stroke-width='1.5' stroke-linecap='round'/><text x='270' y='178' font-size='13' text-anchor='middle' fill='var(--ink)'>4</text><text x='42' y='65' font-size='13' text-anchor='end' fill='var(--ink)'>20</text><text x='42' y='115' font-size='13' text-anchor='end' fill='var(--ink)'>10</text><text x='42' y='176' font-size='13' text-anchor='end' fill='var(--ink)'>0</text><text x='58' y='26' font-size='13' text-anchor='start' fill='var(--ink)'>F (N)</text><text x='306' y='165' font-size='13' text-anchor='start' fill='var(--ink)'>x (m)</text></svg>"
  },
  {
   "points": 3,
   "topic": "5-2 微觀尺度下的能量",
   "level": "易",
   "stem": "關於「溫度」與「熱」的敘述，下列何者正確？",
   "options": [
    "溫度高的物體一定含有較多的熱",
    "溫度是物體內所有分子動能的總和",
    "兩物體接觸時，熱總是由熱能多的傳到熱能少的",
    "熱是因溫度差而由高溫物體傳到低溫物體的能量",
    "物體降到 0 °C 時，內部分子就停止運動"
   ],
   "answer": 3,
   "explain": "熱是因溫度差而傳遞的能量，物體「含有熱能」，但不說「含有熱」。溫度反映分子的平均動能，不是總和；熱傳遞的方向由溫度高低決定，不是由熱能多少決定；0 °C 的物體分子仍在運動。",
   "wide": true
  },
  {
   "points": 3,
   "topic": "5-2 微觀尺度下的能量",
   "level": "中",
   "stem": "一個密閉、體積不變的容器內裝有一定量的理想氣體。將氣體加熱使溫度升高，下列敘述何者正確？",
   "options": [
    "分子平均動能增加，氣體內能增加",
    "容器內的氣體分子數目增加",
    "每一個氣體分子的速率都一定變大",
    "體積不變，所以氣體的內能不變",
    "氣體分子本身的體積變大"
   ],
   "answer": 0,
   "explain": "理想氣體的內能只和分子的動能有關；溫度升高代表分子的平均動能增加，所以內能增加。平均值變大不代表每一個分子都變快；密閉容器內的分子數目和分子本身大小都不變。",
   "wide": true
  },
  {
   "points": 3,
   "topic": "5-3 能量間的轉換與能量守恆",
   "level": "中",
   "stem": "下圖為無摩擦的軌道，B 點在地面。質量 m 的小車由 A 點靜止出發，忽略空氣阻力，各點離地高度如圖所示。小車經過 C 點時的速率是多少？（<span class='eq'>g = 10 m/s<sup>2</sup></span>）",
   "options": [
    "5 m/s",
    "15 m/s",
    "約 17.3 m/s",
    "20 m/s",
    "10 m/s"
   ],
   "answer": 4,
   "explain": "只有重力作功，力學能守恆：mg(20 − 15) = ½mv²，v² = 2 × 10 × 5 = 100，v = 10 m/s。約 17.3 m/s 是 D 點的速率（v² = 2 × 10 × 15），20 m/s 是 B 點的速率。",
   "fig": "<svg viewBox='0 0 340 205'><path d='M10 180L336 180' fill='none' stroke='var(--mute)' stroke-width='2' stroke-linecap='round'/><path d='M20 40C60 40 75 180 110 180C145 180 160 75 190 75C220 75 240 145 270 145C295 145 310 117 330 103' fill='none' stroke='var(--blue)' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/><rect x='10' y='27' width='20' height='11' rx='3' fill='var(--yellowsoft)' stroke='var(--yellow)' stroke-width='2'/><circle cx='20' cy='40' r='3.5' fill='var(--ink)' stroke='var(--ink)' stroke-width='1'/><text x='20' y='20' font-size='15' text-anchor='middle' fill='var(--ink)' font-weight='700'>A</text><circle cx='110' cy='180' r='3.5' fill='var(--ink)' stroke='var(--ink)' stroke-width='1'/><text x='110' y='198' font-size='15' text-anchor='middle' fill='var(--ink)' font-weight='700'>B</text><circle cx='190' cy='75' r='3.5' fill='var(--ink)' stroke='var(--ink)' stroke-width='1'/><text x='190' y='65' font-size='15' text-anchor='middle' fill='var(--ink)' font-weight='700'>C</text><circle cx='270' cy='145' r='3.5' fill='var(--ink)' stroke='var(--ink)' stroke-width='1'/><text x='270' y='135' font-size='15' text-anchor='middle' fill='var(--ink)' font-weight='700'>D</text><path d='M20 44L20 180' fill='none' stroke='var(--mute)' stroke-width='1.3' stroke-linecap='round' stroke-dasharray='5 4'/><text x='26' y='135' font-size='13' text-anchor='start' fill='var(--ink)'>20 m</text><path d='M190 79L190 180' fill='none' stroke='var(--mute)' stroke-width='1.3' stroke-linecap='round' stroke-dasharray='5 4'/><text x='196' y='150' font-size='13' text-anchor='start' fill='var(--ink)'>15 m</text><path d='M270 149L270 180' fill='none' stroke='var(--mute)' stroke-width='1.3' stroke-linecap='round' stroke-dasharray='5 4'/><text x='276' y='172' font-size='13' text-anchor='start' fill='var(--ink)'>5 m</text></svg>"
  },
  {
   "points": 3,
   "topic": "5-3 能量間的轉換與能量守恆",
   "level": "易",
   "stem": "既然能量的總量是守恆的，為什麼還需要節約能源？",
   "options": [
    "能量在使用的過程中會消失",
    "轉換後能用來作功的能量會變少",
    "能量守恆只在實驗室中成立",
    "電器用掉的電能會轉換成質量",
    "地球上的能量總量每年都在減少"
   ],
   "answer": 1,
   "explain": "能量不會消失，但每次轉換常有一部分變成散失到環境中的熱，很難再拿來作功，能量的「品質」降低了，所以要節約。能量守恆在任何地方都成立，不是只在實驗室。",
   "wide": true
  },
  {
   "points": 3,
   "topic": "5-4 質能互換與核能",
   "level": "易",
   "stem": "太陽能持續發出大量的光和熱，其能量主要來自下列何者？",
   "options": [
    "氫原子核融合成氦原子核",
    "鈾原子核分裂成較小的原子核",
    "煤和石油的燃燒",
    "太陽內部的電磁感應",
    "太陽表面的化學反應"
   ],
   "answer": 0,
   "explain": "太陽核心溫度極高，氫原子核融合成氦原子核，反應後總質量減少，減少的質量轉換成能量。核分裂是核能電廠的原理；燃燒等化學反應放出的能量太少，無法讓太陽發光這麼久。"
  },
  {
   "points": 3,
   "topic": "5-4 質能互換與核能",
   "level": "難",
   "stem": "某核反應前後，物質的總質量減少了 2 g。這些質量轉換成的能量是多少焦耳？（光速 <span class='eq'>c = 3×10<sup>8</sup> m/s</span>）",
   "options": [
    "6×10<sup>5</sup> J",
    "1.8×10<sup>17</sup> J",
    "6×10<sup>8</sup> J",
    "1.8×10<sup>14</sup> J",
    "9×10<sup>16</sup> J"
   ],
   "answer": 3,
   "explain": "質量要換成公斤：2 g = 2×10<sup>−3</sup> kg。E = mc² = 2×10<sup>−3</sup> × (3×10<sup>8</sup>)² = 1.8×10<sup>14</sup> J。忘了把 g 換成 kg 會得 1.8×10<sup>17</sup> J；忘了把 c 平方會得 6×10<sup>5</sup> J。"
  },
  {
   "points": 3,
   "topic": "6-1 量子論的起源",
   "level": "易",
   "stem": "下列各種電磁波中，何者每一個光子的能量最大？",
   "options": [
    "無線電波",
    "微波",
    "X 射線",
    "紅外線",
    "紫光"
   ],
   "answer": 2,
   "explain": "光子能量 E = hf，頻率越高能量越大。電磁波頻率由低到高：無線電波、微波、紅外線、可見光（紫光頻率最高）、紫外線、X 射線，所以 X 射線光子的能量最大。"
  },
  {
   "points": 3,
   "topic": "6-1 量子論的起源",
   "level": "中",
   "stem": "1900 年普朗克為了解釋黑體輻射的實驗結果，提出了什麼重要的假設？",
   "options": [
    "光是一種電磁波",
    "電子具有波動性",
    "原子的質量集中在中心帶正電的原子核",
    "光在真空中的速率是定值",
    "能量只能是某個最小單位的整數倍"
   ],
   "answer": 4,
   "explain": "普朗克假設能量是一份一份的，只能是 hf 的整數倍（E = nhf），這是量子論的起點。光是電磁波是馬克士威的理論；電子具有波動性是德布羅意提出的；原子核模型是拉塞福提出的。",
   "wide": true
  },
  {
   "points": 3,
   "topic": "6-2 光電效應與光的波粒二象性",
   "level": "中",
   "stem": "下圖是用某金屬做光電效應實驗時，光電子的最大動能與入射光頻率的關係。若改用頻率 <span class='eq'>4×10<sup>14</sup> Hz</span> 的光照射這塊金屬，並把光的強度增加為原來的 2 倍，會有什麼結果？",
   "options": [
    "沒有光電子射出",
    "有光電子射出，最大動能變為 2 倍",
    "有光電子射出，但數目較少",
    "要照射較長的時間才會有光電子射出",
    "有光電子射出，最大動能不變"
   ],
   "answer": 0,
   "explain": "由圖可知這塊金屬的底限頻率是 5×10<sup>14</sup> Hz。4×10<sup>14</sup> Hz 低於底限頻率，不論光多強、照多久，都打不出光電子。增加強度只有在頻率夠高時，才會增加光電子的數目。",
   "fig": "<svg viewBox='0 0 320 205'><path d='M50 160L300 160' fill='none' stroke='var(--ink)' stroke-width='2' stroke-linecap='round'/><path d='M293 163.8L300 160L293 156.2' fill='none' stroke='var(--ink)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><path d='M50 160L50 22' fill='none' stroke='var(--ink)' stroke-width='2' stroke-linecap='round'/><path d='M53.9 29L50 22L46.1 29' fill='none' stroke='var(--ink)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/><path d='M150 160L280 50' fill='none' stroke='var(--red)' stroke-width='2.5' stroke-linecap='round'/><circle cx='150' cy='160' r='3.5' fill='var(--red)' stroke='var(--red)' stroke-width='1'/><path d='M70 160L70 156' fill='none' stroke='var(--ink)' stroke-width='1.3' stroke-linecap='round'/><path d='M90 160L90 156' fill='none' stroke='var(--ink)' stroke-width='1.3' stroke-linecap='round'/><path d='M110 160L110 156' fill='none' stroke='var(--ink)' stroke-width='1.3' stroke-linecap='round'/><path d='M130 160L130 156' fill='none' stroke='var(--ink)' stroke-width='1.3' stroke-linecap='round'/><path d='M150 160L150 156' fill='none' stroke='var(--ink)' stroke-width='1.3' stroke-linecap='round'/><path d='M170 160L170 156' fill='none' stroke='var(--ink)' stroke-width='1.3' stroke-linecap='round'/><path d='M190 160L190 156' fill='none' stroke='var(--ink)' stroke-width='1.3' stroke-linecap='round'/><path d='M210 160L210 156' fill='none' stroke='var(--ink)' stroke-width='1.3' stroke-linecap='round'/><path d='M230 160L230 156' fill='none' stroke='var(--ink)' stroke-width='1.3' stroke-linecap='round'/><path d='M250 160L250 156' fill='none' stroke='var(--ink)' stroke-width='1.3' stroke-linecap='round'/><path d='M270 160L270 156' fill='none' stroke='var(--ink)' stroke-width='1.3' stroke-linecap='round'/><text x='42' y='176' font-size='13' text-anchor='end' fill='var(--ink)'>0</text><text x='150' y='178' font-size='13' text-anchor='middle' fill='var(--ink)'>5</text><text x='250' y='178' font-size='13' text-anchor='middle' fill='var(--ink)'>10</text><path d='M150 160L150 155' fill='none' stroke='var(--ink)' stroke-width='1.5' stroke-linecap='round'/><text x='58' y='26' font-size='13' text-anchor='start' fill='var(--ink)'>光電子最大動能</text><text x='175' y='196' font-size='13' text-anchor='middle' fill='var(--ink)'>入射光頻率（×10¹⁴ Hz）</text></svg>",
   "wide": true
  },
  {
   "points": 3,
   "topic": "6-2 光電效應與光的波粒二象性",
   "level": "易",
   "stem": "用頻率高於底限頻率的單色光照射某金屬，已經有光電子射出。若頻率不變，只把光的強度增強，下列何者會發生？",
   "options": [
    "光電子的最大動能增加",
    "光電子的最大動能減少",
    "單位時間射出的光電子數目增加",
    "不再有光電子射出",
    "光電子要等更久才開始射出"
   ],
   "answer": 2,
   "explain": "頻率不變，每個光子的能量不變，所以光電子的最大動能不變；光變強代表單位時間打到金屬的光子數增加，打出的光電子數目也就增加。",
   "wide": true
  },
  {
   "points": 3,
   "topic": "6-3 原子能階與光譜",
   "level": "易",
   "stem": "每一種元素的明線光譜都不相同，因此可以像指紋一樣用來辨認元素。主要原因是什麼？",
   "options": [
    "每種元素的原子大小不同",
    "每種元素原子的能階不同",
    "每種元素的顏色不同",
    "每種元素的原子核都會分裂",
    "每種元素的熔點不同"
   ],
   "answer": 1,
   "explain": "每一條亮線對應電子在兩個能階之間躍遷放出的光子，hf = E高 − E低。不同元素原子的能階不同，能階差也不同，所以亮線的位置（頻率、波長）不同。"
  },
  {
   "points": 3,
   "topic": "6-3 原子能階與光譜",
   "level": "難",
   "stem": "下圖為氫原子的部分能階（未依比例畫）。電子在下列哪一種躍遷中放出的光子，波長最長？",
   "options": [
    "n = 2 → n = 1",
    "n = 3 → n = 1",
    "n = 4 → n = 2",
    "n = 3 → n = 2",
    "n = 4 → n = 3"
   ],
   "answer": 4,
   "explain": "波長最長 → 頻率最低 → 光子能量最小 → 能階差最小。n = 4 → 3 的能階差：−0.85 − (−1.51) = 0.66 eV，是選項中最小的（3 → 2 為 1.89 eV、4 → 2 為 2.55 eV、2 → 1 為 10.2 eV、3 → 1 約 12.1 eV）。",
   "fig": "<svg viewBox='0 0 320 200'><path d='M80 40L200 40' fill='none' stroke='var(--ink)' stroke-width='2.5' stroke-linecap='round'/><text x='70' y='45' font-size='14' text-anchor='end' fill='var(--ink)'>n = 4</text><text x='210' y='45' font-size='14' text-anchor='start' fill='var(--ink)'>−0.85 eV</text><path d='M80 72L200 72' fill='none' stroke='var(--ink)' stroke-width='2.5' stroke-linecap='round'/><text x='70' y='77' font-size='14' text-anchor='end' fill='var(--ink)'>n = 3</text><text x='210' y='77' font-size='14' text-anchor='start' fill='var(--ink)'>−1.51 eV</text><path d='M80 115L200 115' fill='none' stroke='var(--ink)' stroke-width='2.5' stroke-linecap='round'/><text x='70' y='120' font-size='14' text-anchor='end' fill='var(--ink)'>n = 2</text><text x='210' y='120' font-size='14' text-anchor='start' fill='var(--ink)'>−3.40 eV</text><path d='M80 180L200 180' fill='none' stroke='var(--ink)' stroke-width='2.5' stroke-linecap='round'/><text x='70' y='185' font-size='14' text-anchor='end' fill='var(--ink)'>n = 1</text><text x='210' y='185' font-size='14' text-anchor='start' fill='var(--ink)'>−13.6 eV</text></svg>"
  },
  {
   "points": 3,
   "topic": "6-4 物質波與波粒二象性",
   "level": "易",
   "stem": "電子和質子以相同的速率運動，關於兩者物質波的波長，下列何者正確？",
   "options": [
    "兩者的波長相同",
    "質子的波長較長",
    "兩者都沒有物質波",
    "電子的波長較長",
    "只有帶負電的粒子才有物質波"
   ],
   "answer": 3,
   "explain": "物質波波長 λ = h／(mv)。速率相同時，電子的質量比質子小很多，動量較小，所以波長較長。所有運動的粒子都有物質波，和帶不帶電無關。"
  },
  {
   "points": 3,
   "topic": "6-4 物質波與波粒二象性",
   "level": "中",
   "stem": "讓電子一個一個地通過雙狹縫，起初螢幕上只出現零散的小點，累積大量電子後，小點排列成明暗相間的干涉條紋。這個實驗結果說明了什麼？",
   "options": [
    "電子同時具有粒子性與波動性",
    "電子只具有粒子性",
    "電子只具有波動性",
    "電子通過狹縫時變成了光子",
    "牛頓運動定律能準確預測每個電子的落點"
   ],
   "answer": 0,
   "explain": "每個電子在螢幕上只留下一個點，表現出粒子性；大量累積後形成干涉條紋，表現出波動性，所以電子具有波粒二象性。單一電子會落在哪裡無法用牛頓運動定律準確預測。",
   "wide": true
  },
  {
   "type": "multi",
   "points": 4,
   "topic": "5-1 功與能量的形式",
   "level": "易",
   "stem": "下列關於功與能量的敘述，哪些正確？",
   "options": [
    "功的單位焦耳（J）等於 N·m",
    "小晴用力推牆壁，牆壁沒有移動，小晴對牆壁作了功",
    "手機以電磁波接收訊息，表示電磁波可以傳遞能量",
    "同一物體的速率變為 3 倍，動能也變為 3 倍",
    "物體的重力位能一定是正值"
   ],
   "answer": [
    0,
    2
   ],
   "explain": "(A) 正確：W = F × d，1 J = 1 N·m。(B) 錯誤：牆沒有位移，推力不作功。(C) 正確：電磁場具有能量，電磁波可以傳遞能量。(D) 錯誤：K = ½mv²，速率 3 倍，動能變 9 倍。(E) 錯誤：物體在基準面以下時，重力位能是負值。",
   "section": "二、多選題（每題 4 分，共 24 分）"
  },
  {
   "type": "multi",
   "points": 4,
   "topic": "5-2 微觀尺度下的能量",
   "level": "中",
   "stem": "下列關於熱能與溫度的敘述，哪些正確？",
   "options": [
    "溫度越高的物體，內部分子的平均動能越大",
    "一杯 80 °C 的水和一桶 80 °C 的水，所含的熱能相同",
    "物體的熱能包含內部粒子的動能，以及粒子之間交互作用的位能",
    "物體吸熱時，溫度一定會上升",
    "0 K 稱為絕對零度，克氏溫度沒有負值"
   ],
   "answer": [
    0,
    2,
    4
   ],
   "explain": "(A) 正確：溫度是分子平均動能大小的指標。(B) 錯誤：溫度相同，但一桶水的分子多很多，熱能較多。(C) 正確：這就是熱能的微觀意義。(D) 錯誤：例如冰在熔化時吸熱，溫度維持 0 °C 不變。(E) 正確：絕對零度是克氏溫標的最低點。"
  },
  {
   "type": "multi",
   "points": 4,
   "topic": "5-3 能量間的轉換與能量守恆",
   "level": "易",
   "stem": "下列能量轉換的敘述，哪些正確？",
   "options": [
    "火力發電：化學能 → 熱能 → 動能 → 電能",
    "太陽能電池：光能 → 電能",
    "手機電池充電：電能 → 化學能",
    "白熾燈泡發光時，電能全部轉換成光能",
    "單擺擺動時受到空氣阻力，力學能仍然守恆"
   ],
   "answer": [
    0,
    1,
    2
   ],
   "explain": "(A) 正確：燃料燃燒放熱，把水加熱成蒸汽推動渦輪，再由發電機發電。(B) 正確。(C) 正確：充電時把電能存成電池的化學能。(D) 錯誤：白熾燈泡大部分的電能變成熱能。(E) 錯誤：空氣阻力使力學能逐漸減少，變成熱能，但總能量仍守恆。"
  },
  {
   "type": "multi",
   "points": 4,
   "topic": "5-4 質能互換與核能",
   "level": "中",
   "stem": "下列關於核能與輻射的敘述，哪些正確？",
   "options": [
    "核分裂和核融合反應後，總質量都會減少",
    "γ 射線的穿透力比 α 粒子強",
    "核能電廠是利用核融合反應發電",
    "α 粒子可以被一張紙擋住",
    "西弗（Sv）是表示人體接受輻射劑量的單位"
   ],
   "answer": [
    0,
    1,
    3,
    4
   ],
   "explain": "(A) 正確：兩種反應都有質量虧損，少掉的質量轉換成能量。(B) 正確：穿透力 γ > β > α。(C) 錯誤：核能電廠利用的是鈾的核分裂。(D) 正確：α 粒子穿透力最弱。(E) 正確：西弗是輻射劑量的單位。"
  },
  {
   "type": "multi",
   "points": 4,
   "topic": "6-2 光電效應與光的波粒二象性",
   "level": "中",
   "stem": "下列關於光電效應的敘述，哪些正確？",
   "options": [
    "只要光夠強，任何頻率的光都能打出光電子",
    "光電子的最大動能隨入射光頻率增加而增加",
    "光子說的解釋是：一個光子的能量一次交給一個電子",
    "光電效應可以用光的波動說完整解釋",
    "用弱光照射時，要累積一段時間電子才會射出"
   ],
   "answer": [
    1,
    2
   ],
   "explain": "(A) 錯誤：頻率低於底限頻率時，光再強也打不出電子。(B) 正確：頻率越高，光子能量越大，光電子的最大動能越大。(C) 正確：這是愛因斯坦光子說的核心。(D) 錯誤：波動說無法解釋底限頻率等現象。(E) 錯誤：只要頻率夠高，照光幾乎立刻有電子射出。"
  },
  {
   "type": "multi",
   "points": 4,
   "topic": "6-4 物質波與波粒二象性",
   "level": "中",
   "stem": "下列關於物質波的敘述，哪些正確？",
   "options": [
    "物質波波長 λ = h／(mv)，動量越大波長越長",
    "德布羅意以電子繞射實驗證實了電子的波動性",
    "棒球的質量大，所以物質波波長很長、很容易觀察",
    "牛頓運動定律在原子尺度以下並不適用",
    "電子具有波動性，所以電子不具有粒子性"
   ],
   "answer": [
    3
   ],
   "explain": "(A) 錯誤：動量越大，波長越短。(B) 錯誤：德布羅意提出物質波的想法，用電子繞射實驗證實的是戴維森與革末。(C) 錯誤：棒球動量大，波長極短，根本觀察不到。(D) 正確：原子尺度以下要用量子力學描述。(E) 錯誤：電子同時具有粒子性與波動性。"
  },
  {
   "type": "fill",
   "points": 3,
   "topic": "5-2 微觀尺度下的能量",
   "level": "易",
   "stem": "一杯水的溫度由 20 °C 升高到 50 °C，若改用克氏溫標表示，溫度升高了多少 K？（填數字即可）",
   "answer": [
    "30"
   ],
   "explain": "克氏溫標每 1 K 的間隔和攝氏 1 度相同，溫度「差」不用加 273：50 − 20 = 30，所以升高 30 K。",
   "unit": "K",
   "section": "三、填充題（每題 3 分，共 12 分）"
  },
  {
   "type": "fill",
   "points": 3,
   "topic": "5-3 能量間的轉換與能量守恆",
   "level": "中",
   "stem": "一台馬達消耗 500 J 的電能，把質量 20 kg 的物體等速舉高 2 m。這台馬達的效率是多少 %？（<span class='eq'>g = 10 m/s<sup>2</sup></span>）（填數字即可）",
   "answer": [
    "80"
   ],
   "explain": "有用的輸出能量 = 物體增加的重力位能 mgh = 20 × 10 × 2 = 400 J。效率 = 400 ÷ 500 × 100% = 80%。",
   "unit": "%"
  },
  {
   "type": "fill",
   "points": 3,
   "topic": "6-1 量子論的起源",
   "level": "中",
   "stem": "某單色光的頻率為 5.0×10<sup>14</sup> Hz，普朗克常數 h 取 6.6×10<sup>−34</sup> J·s。這種光每一個光子的能量為 a×10<sup>−19</sup> J，a = ？（填數字即可）",
   "answer": [
    "3.3"
   ],
   "explain": "E = hf = 6.6×10<sup>−34</sup> × 5.0×10<sup>14</sup> = 33×10<sup>−20</sup> = 3.3×10<sup>−19</sup> J，所以 a = 3.3。"
  },
  {
   "type": "fill",
   "points": 3,
   "topic": "6-3 原子能階與光譜",
   "level": "中",
   "stem": "下圖為某原子的三個能階。電子由 E₃ 躍遷到 E₁ 時，放出的光子能量是多少 eV？（填數字即可）",
   "answer": [
    "8.5"
   ],
   "explain": "放出光子的能量等於兩能階的差：E₃ − E₁ = −1.5 − (−10.0) = 8.5 eV。",
   "unit": "eV",
   "fig": "<svg viewBox='0 0 300 185'><path d='M70 40L190 40' fill='none' stroke='var(--ink)' stroke-width='2.5' stroke-linecap='round'/><text x='60' y='45' font-size='14' text-anchor='end' fill='var(--ink)'>E₃</text><text x='200' y='45' font-size='14' text-anchor='start' fill='var(--ink)'>−1.5 eV</text><path d='M70 85L190 85' fill='none' stroke='var(--ink)' stroke-width='2.5' stroke-linecap='round'/><text x='60' y='90' font-size='14' text-anchor='end' fill='var(--ink)'>E₂</text><text x='200' y='90' font-size='14' text-anchor='start' fill='var(--ink)'>−4.0 eV</text><path d='M70 165L190 165' fill='none' stroke='var(--ink)' stroke-width='2.5' stroke-linecap='round'/><text x='60' y='170' font-size='14' text-anchor='end' fill='var(--ink)'>E₁</text><text x='200' y='170' font-size='14' text-anchor='start' fill='var(--ink)'>−10.0 eV</text></svg>"
  },
  {
   "type": "calc",
   "section": "四、非選擇題（每題 8 分，共 16 分）",
   "points": 8,
   "topic": "5-3 能量間的轉換與能量守恆",
   "level": "難",
   "stem": "小晴用 20 N 的水平力，推著質量 5 kg 的箱子在水平地面上由靜止開始前進 5 m，箱子與地面間的摩擦力大小固定為 12 N。請用能量守恆的觀點回答下列各格（填數字即可）。",
   "blanks": [
    "推力對箱子作的功（J）",
    "摩擦產生的熱能（J）",
    "前進 5 m 時箱子的動能（J）",
    "前進 5 m 時箱子的速率（m/s）"
   ],
   "answer": [
    "100",
    "60",
    "40",
    "4"
   ],
   "explain": "推力作功 W = 20 × 5 = 100 J。摩擦生熱 = 12 × 5 = 60 J。推力給箱子的 100 J 中，60 J 變成熱能，剩下的變成動能：K = 100 − 60 = 40 J。由 ½ × 5 × v² = 40，得 v² = 16，v = 4 m/s。"
  },
  {
   "type": "open",
   "points": 8,
   "topic": "6-2 光電效應與光的波粒二象性",
   "level": "難",
   "stem": "阿哲做光電效應實驗時發現：用很強的紅光照射某金屬，始終沒有電子射出；改用很弱的紫光照射，卻立刻有電子射出。<br>(1) 說明光的波動說為什麼難以解釋這個結果。<br>(2) 用愛因斯坦的光子說解釋這個結果。<br>(3) 若改用更強的紫光照射，射出電子的數目與最大動能各有什麼變化？",
   "rubric": [
    "(1) 指出波動說認為光的能量由強度決定，很強的光（或照射夠久）應該能讓電子射出，與實驗不符（2 分）",
    "(2) 指出光由光子組成，每個光子的能量 E = hf 只和頻率有關，紫光頻率高、光子能量大，紅光光子能量小（2 分）",
    "(2) 指出一個光子把能量一次交給一個電子，光子能量要大於電子離開金屬所需的最小能量（功函數），紅光光子再多也不行（2 分）",
    "(3) 電子數目增加（1 分）；最大動能不變（1 分）"
   ],
   "sample": "(1) 波動說認為光的能量由強度決定，強光能量較多，或只要照射夠久就能累積足夠能量，所以強紅光應該能打出電子，但實驗中卻打不出來，弱紫光反而能立刻打出電子。<br>(2) 光由光子組成，每個光子的能量 E = hf 只由頻率決定。電子一次只吸收一個光子的能量，紅光頻率低，一個光子的能量小於電子離開金屬所需的最小能量（功函數），光再強也只是光子數目多，仍然打不出電子；紫光頻率高，一個光子的能量就足夠，所以即使光很弱也能立刻打出電子。<br>(3) 光更強代表單位時間的光子數更多，射出的電子數目增加；頻率不變，光子能量不變，所以最大動能不變。"
  }
 ]
};
