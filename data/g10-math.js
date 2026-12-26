(window.BANK = window.BANK || {})["g10-math"] = {
 "grade": 10,
 "id": "math",
 "subject": "math",
 "name": "數學",
 "book": "龍騰版 數學1",
 "paperTitle": "期末考模擬卷",
 "scope": "單元 8 多項式的除法原理～單元 11 多項式不等式",
 "lessons": [
  {
   "no": "單元 8",
   "title": "多項式的除法原理"
  },
  {
   "no": "單元 9",
   "title": "一次與二次函數"
  },
  {
   "no": "單元 10",
   "title": "三次函數的圖形特徵"
  },
  {
   "no": "單元 11",
   "title": "多項式不等式"
  }
 ],
 "minutes": 70,
 "tips": [
  "看到「除以 x－a 的餘式」先想餘式定理，代 x＝a 比做長除法快很多。",
  "二次函數在範圍內求最大最小值，先畫對稱軸，再看頂點在不在範圍內。",
  "三次函數的對稱中心 h＝－b/(3a)，不要和二次函數的 －b/(2a) 搞混。",
  "解不等式後挑一個數代回去檢查，特別注意等號和重根。"
 ],
 "notes": [
  {
   "topic": "單元 8 多項式的除法原理",
   "hook": "多項式除法和國小的直式除法是同一套：被除數＝除數×商＋餘數，只是數字換成了式子。",
   "fig": "<svg viewBox='0 0 320 170' width='320' role='img' aria-label='綜合除法：x 的三次方減 2x 加 5 除以 x 減 1'><text x='62' y='42' font-size='17' text-anchor='middle' fill='var(--red)' font-weight='700'>1</text><text x='120' y='42' font-size='17' text-anchor='middle' fill='var(--ink)' font-weight='700'>1</text><text x='170' y='42' font-size='17' text-anchor='middle' fill='var(--ink)' font-weight='700'>0</text><text x='220' y='42' font-size='17' text-anchor='middle' fill='var(--ink)' font-weight='700'>－2</text><text x='270' y='42' font-size='17' text-anchor='middle' fill='var(--ink)' font-weight='700'>5</text><text x='170' y='80' font-size='17' text-anchor='middle' fill='var(--mute)'>1</text><text x='220' y='80' font-size='17' text-anchor='middle' fill='var(--mute)'>1</text><text x='270' y='80' font-size='17' text-anchor='middle' fill='var(--mute)'>－1</text><text x='120' y='120' font-size='17' text-anchor='middle' fill='var(--blue)' font-weight='700'>1</text><text x='170' y='120' font-size='17' text-anchor='middle' fill='var(--blue)' font-weight='700'>1</text><text x='220' y='120' font-size='17' text-anchor='middle' fill='var(--blue)' font-weight='700'>－1</text><rect x='252' y='98' width='36' height='32' rx='6' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><text x='270' y='120' font-size='17' text-anchor='middle' fill='var(--red)' font-weight='700'>4</text><path d='M88 18V94M88 94H296' stroke='var(--ink)' stroke-width='1.5' fill='none'/><text x='170' y='156' font-size='15' text-anchor='middle' fill='var(--blue)' font-weight='700'>商式 x<tspan dy='-6' font-size='12'>2</tspan><tspan dy='6'>＋x－1</tspan></text><text x='270' y='156' font-size='15' text-anchor='middle' fill='var(--red)' font-weight='700'>餘式</text><text x='36' y='80' font-size='13' text-anchor='middle' fill='var(--mute)'>乘 1</text></svg>",
   "figcap": "(x³－2x＋5)÷(x－1)：缺項補 0，商式 x²＋x－1，餘式 4",
   "points": [
    "除法原理：<span class='eq'>f(x)＝g(x)·q(x)＋r(x)</span>，其中 <span class='eq'>r(x)＝0</span> 或 r(x) 的次數＜g(x) 的次數。",
    "除式是一次式，餘式是常數；除式是二次式，餘式要設成 <span class='eq'>ax＋b</span>。",
    "綜合除法（除以 <span class='eq'>x－a</span>）：係數依降冪排好、缺項補 0，左邊放 a，然後「往下抄、乘 a、加起來」。",
    "最後一格是餘式，前面幾格是商式的係數；商式比被除式少一次。"
   ],
   "mnemonic": "降冪排隊缺項補 0，抄下來、乘上去、加下來。",
   "trap": "<span class='eq'>x<sup>3</sup>－2x＋5</span> 少了 <span class='eq'>x<sup>2</sup></span> 項，係數要寫 1、0、－2、5，忘了補 0 整排都會錯位。除以 <span class='eq'>x＋3</span> 時左邊放 －3，不是 3。",
   "joke": "綜合除法像排隊點餐：請假的同學也要留位置，不然後面每個人都會拿錯便當。"
  },
  {
   "topic": "單元 8 多項式的除法原理",
   "hook": "想知道 f(x) 除以 x－a 餘多少？不用真的除，把 a 代進去就好。",
   "fig": "<svg viewBox='0 0 320 200' width='320' role='img' aria-label='餘式定理與因式定理流程圖'><rect x='30' y='10' width='260' height='40' rx='10' fill='var(--bluesoft)' stroke='var(--blue)' stroke-width='1.5'/><text x='160' y='36' font-size='16' text-anchor='middle' fill='var(--ink)' font-weight='700'>f(x) 除以 x－a</text><path d='M160 52V76M154 69L160 76L166 69' stroke='var(--mute)' stroke-width='1.6' fill='none'/><text x='174' y='69' font-size='13' fill='var(--ink)'>代 x＝a</text><rect x='30' y='80' width='260' height='40' rx='10' fill='var(--greensoft)' stroke='var(--green)' stroke-width='1.5'/><text x='160' y='106' font-size='16' text-anchor='middle' fill='var(--ink)' font-weight='700'>餘式＝f(a)</text><path d='M160 122V146M154 139L160 146L166 139' stroke='var(--mute)' stroke-width='1.6' fill='none'/><text x='174' y='139' font-size='13' fill='var(--ink)'>如果 f(a)＝0</text><rect x='30' y='150' width='260' height='40' rx='10' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><text x='160' y='176' font-size='16' text-anchor='middle' fill='var(--ink)' font-weight='700'>x－a 是 f(x) 的因式</text></svg>",
   "figcap": "餘式定理和因式定理其實是同一件事的兩面",
   "points": [
    "餘式定理：f(x) 除以 <span class='eq'>x－a</span> 的餘式等於 <span class='eq'>f(a)</span>。",
    "因式定理：<span class='eq'>x－a</span> 是 f(x) 的因式 ⇔ <span class='eq'>f(a)＝0</span>。",
    "例：<span class='eq'>f(x)＝x<sup>3</sup>－7x＋6</span>，<span class='eq'>f(1)＝0</span>、<span class='eq'>f(2)＝0</span>、<span class='eq'>f(－3)＝0</span>，所以 <span class='eq'>f(x)＝(x－1)(x－2)(x＋3)</span>。",
    "已知 f(x) 除以 <span class='eq'>x－a</span>、<span class='eq'>x－b</span>（<span class='eq'>a≠b</span>）的餘式，求除以 <span class='eq'>(x－a)(x－b)</span> 的餘式：設成 <span class='eq'>px＋q</span>，代 a、b 解聯立。"
   ],
   "mnemonic": "除以 x 減 a 就代 a；代出 0，就是因式。",
   "trap": "除以 <span class='eq'>x＋2</span> 要代 <span class='eq'>x＝－2</span>，不是 2。看到除式先問自己：讓除式等於 0 的 x 是多少？",
   "joke": "餘式定理是數學界的快速通關：代一個數字，整個長除法直接跳過。"
  },
  {
   "topic": "單元 8 多項式的除法原理",
   "hook": "同一個多項式可以換一個「中心」來寫：把 x 全部改用 (x－a) 表示。",
   "fig": "<svg viewBox='0 0 320 190' width='320' role='img' aria-label='用 x 減 1 連續做綜合除法，餘式依序是 3、4、3，最後剩 1'><text x='100' y='30' font-size='17' text-anchor='middle' fill='var(--ink)' font-weight='700'>1</text><text x='145' y='30' font-size='17' text-anchor='middle' fill='var(--ink)' font-weight='700'>0</text><text x='190' y='30' font-size='17' text-anchor='middle' fill='var(--ink)' font-weight='700'>1</text><text x='235' y='30' font-size='17' text-anchor='middle' fill='var(--ink)' font-weight='700'>1</text><text x='22' y='51' font-size='13' fill='var(--mute)'>÷(x－1)</text><text x='100' y='65' font-size='17' text-anchor='middle' fill='var(--ink)' font-weight='700'>1</text><text x='145' y='65' font-size='17' text-anchor='middle' fill='var(--ink)' font-weight='700'>1</text><text x='190' y='65' font-size='17' text-anchor='middle' fill='var(--ink)' font-weight='700'>2</text><circle cx='235' cy='59' r='14' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><text x='235' y='65' font-size='17' text-anchor='middle' fill='var(--red)' font-weight='700'>3</text><text x='257' y='65' font-size='15' fill='var(--ink)'>← c<tspan dy='4' font-size='12'>0</tspan></text><text x='22' y='86' font-size='13' fill='var(--mute)'>÷(x－1)</text><text x='100' y='100' font-size='17' text-anchor='middle' fill='var(--ink)' font-weight='700'>1</text><text x='145' y='100' font-size='17' text-anchor='middle' fill='var(--ink)' font-weight='700'>2</text><circle cx='190' cy='94' r='14' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><text x='190' y='100' font-size='17' text-anchor='middle' fill='var(--red)' font-weight='700'>4</text><text x='212' y='100' font-size='15' fill='var(--ink)'>← c<tspan dy='4' font-size='12'>1</tspan></text><text x='22' y='121' font-size='13' fill='var(--mute)'>÷(x－1)</text><text x='100' y='135' font-size='17' text-anchor='middle' fill='var(--ink)' font-weight='700'>1</text><circle cx='145' cy='129' r='14' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><text x='145' y='135' font-size='17' text-anchor='middle' fill='var(--red)' font-weight='700'>3</text><text x='167' y='135' font-size='15' fill='var(--ink)'>← c<tspan dy='4' font-size='12'>2</tspan></text><text x='22' y='156' font-size='13' fill='var(--mute)'>÷(x－1)</text><circle cx='100' cy='164' r='14' fill='var(--redsoft)' stroke='var(--red)' stroke-width='1.5'/><text x='100' y='170' font-size='17' text-anchor='middle' fill='var(--red)' font-weight='700'>1</text><text x='122' y='170' font-size='15' fill='var(--ink)'>← c<tspan dy='4' font-size='12'>3</tspan></text></svg>",
   "figcap": "x³＋x＋1＝(x－1)³＋3(x－1)²＋4(x－1)＋3",
   "points": [
    "多項式都可以寫成 <span class='eq'>x－a</span> 的多項式，例如三次式寫成 c<sub>3</sub>(x－a)<sup>3</sup>＋c<sub>2</sub>(x－a)<sup>2</sup>＋c<sub>1</sub>(x－a)＋c<sub>0</sub>。",
    "做法：用 <span class='eq'>x－a</span> 連續做綜合除法，每次只拿「商」繼續除；餘式依序是 c<sub>0</sub>、c<sub>1</sub>、c<sub>2</sub>，最後剩下的就是 c<sub>3</sub>（等於原本的最高次項係數）。",
    "常數項 c<sub>0</sub> 就是 <span class='eq'>f(a)</span>。",
    "例：<span class='eq'>x<sup>3</sup>＋x＋1</span> 用 <span class='eq'>x－1</span> 連除，餘式依序 3、4、3，最後剩 1。"
   ],
   "mnemonic": "連除到底：第一個餘式是常數項，最後剩下的是最高次項係數。",
   "trap": "順序最容易寫反：第一次的餘式是常數項 c<sub>0</sub>，不是 c<sub>3</sub>。另外，下一次只除「商」，不要把餘式也帶下去。",
   "joke": "多項式換了中心還是同一個人，就像你換了便服，班導還是一眼認出你。"
  },
  {
   "topic": "單元 9 一次與二次函數",
   "hook": "一次函數就是一條直線：斜率決定它多陡，截距決定它從哪裡出發。",
   "fig": "<svg viewBox='0 0 320 170' width='320' role='img' aria-label='數線上 A(2)、P(6)、B(14)，AP 比 PB 等於 1 比 2'><path d='M14 100H312M305 96L312 100L305 104' stroke='var(--mute)' stroke-width='1.4' fill='none'/><circle cx='60' cy='100' r='4.5' fill='var(--blue)'/><text x='60' y='126' font-size='15' text-anchor='middle' fill='var(--ink)' font-weight='700'>A(2)</text><circle cx='132' cy='100' r='4.5' fill='var(--red)'/><text x='132' y='126' font-size='15' text-anchor='middle' fill='var(--ink)' font-weight='700'>P(6)</text><circle cx='276' cy='100' r='4.5' fill='var(--blue)'/><text x='276' y='126' font-size='15' text-anchor='middle' fill='var(--ink)' font-weight='700'>B(14)</text><path d='M60 84V76H132V84' stroke='var(--green)' stroke-width='1.5' fill='none'/><text x='96' y='68' font-size='14' text-anchor='middle' fill='var(--ink)'>1 份</text><path d='M132 84V76H276V84' stroke='var(--green)' stroke-width='1.5' fill='none'/><text x='204' y='68' font-size='14' text-anchor='middle' fill='var(--ink)'>2 份</text><text x='160' y='30' font-size='15' text-anchor='middle' fill='var(--ink)'>P＝(2×2＋1×14)÷3＝6</text><text x='160' y='156' font-size='13' text-anchor='middle' fill='var(--mute)'>AP：PB＝1：2</text></svg>",
   "figcap": "分點公式：比例交叉乘，再除以總份數",
   "points": [
    "<span class='eq'>f(x)＝ax＋b</span> 的圖形是斜率 a、y 截距 b 的直線，可以看成 <span class='eq'>y＝ax</span> 的圖形上下平移。",
    "<span class='eq'>a＞0</span> 遞增，<span class='eq'>a＜0</span> 遞減，<span class='eq'>a＝0</span> 是水平線（常數函數）。",
    "分點公式：數線上 A(a)、B(b)，P 在線段 AB 上且 <span class='eq'>AP:PB＝m:n</span>，則 P 的坐標是 <span class='fr'><span>na＋mb</span><span>m＋n</span></span>。",
    "一次函數的值會「照比例」變化，所以已知兩點的函數值，中間的函數值可以用分點公式求，這就是內插法的原理。"
   ],
   "mnemonic": "分點交叉乘：m 配 B、n 配 A，再除以 m＋n。",
   "trap": "<span class='eq'>AP:PB＝1:2</span> 的 P 比較靠近 A。比例乘錯邊，點就會跑到靠近 B 的那一側；算完看看位置合不合理。",
   "joke": "斜率是直線的個性：正的積極向上，負的一路往下，零的就是躺平。"
  },
  {
   "topic": "單元 9 一次與二次函數",
   "hook": "每一條拋物線都是 y＝ax² 搬家後的樣子，配方就是查出它的新地址。",
   "fig": "<svg viewBox='0 0 296 231' width='296' role='img' aria-label='y 等於 x 平方的圖形向右平移 2、向下平移 1'><path d='M22 162.4H274M267 158.4L274 162.4L267 166.4' fill='none' stroke='var(--mute)' stroke-width='1.3'/><path d='M108.4 209.2V22M104.4 29L108.4 22L112.4 29' fill='none' stroke='var(--mute)' stroke-width='1.3'/><text x='272' y='179.4' font-size='14' text-anchor='end' fill='var(--ink)' font-style='italic'>x</text><text x='116.4' y='34' font-size='14' text-anchor='start' fill='var(--ink)' font-style='italic'>y</text><text x='103.4' y='178.4' font-size='14' text-anchor='end' fill='var(--ink)' font-style='italic'>O</text><path d='M29.2 36.56L30.52 40.72L31.84 44.81L33.16 48.83L34.48 52.78L35.8 56.66L37.12 60.47L38.44 64.21L39.76 67.88L41.08 71.48L42.4 75.01L43.72 78.47L45.04 81.86L46.36 85.18L47.68 88.43L49 91.61L50.32 94.73L51.64 97.77L52.96 100.74L54.28 103.64L55.6 106.47L56.92 109.23L58.24 111.92L59.56 114.55L60.88 117.1L62.2 119.58L63.52 121.99L64.84 124.33L66.16 126.61L67.48 128.81L68.8 130.94L70.12 133L71.44 134.99L72.76 136.92L74.08 138.77L75.4 140.55L76.72 142.27L78.04 143.91L79.36 145.48L80.68 146.98L82 148.42L83.32 149.78L84.64 151.07L85.96 152.3L87.28 153.45L88.6 154.53L89.92 155.55L91.24 156.49L92.56 157.37L93.88 158.17L95.2 158.9L96.52 159.57L97.84 160.16L99.16 160.69L100.48 161.14L101.8 161.53L103.12 161.84L104.44 162.09L105.76 162.26L107.08 162.37L108.4 162.4L109.72 162.37L111.04 162.26L112.36 162.09L113.68 161.84L115 161.53L116.32 161.14L117.64 160.69L118.96 160.16L120.28 159.57L121.6 158.9L122.92 158.17L124.24 157.37L125.56 156.49L126.88 155.55L128.2 154.53L129.52 153.45L130.84 152.3L132.16 151.07L133.48 149.78L134.8 148.42L136.12 146.98L137.44 145.48L138.76 143.91L140.08 142.27L141.4 140.55L142.72 138.77L144.04 136.92L145.36 134.99L146.68 133L148 130.94L149.32 128.81L150.64 126.61L151.96 124.33L153.28 121.99L154.6 119.58L155.92 117.1L157.24 114.55L158.56 111.92L159.88 109.23L161.2 106.47L162.52 103.64L163.84 100.74L165.16 97.77L166.48 94.73L167.8 91.61L169.12 88.43L170.44 85.18L171.76 81.86L173.08 78.47L174.4 75.01L175.72 71.48L177.04 67.88L178.36 64.21L179.68 60.47L181 56.66L182.32 52.78L183.64 48.83L184.96 44.81L186.28 40.72L187.6 36.56' fill='none' stroke='var(--mute)' stroke-width='1.8' stroke-dasharray='5 4' stroke-linejoin='round'/><path d='M97.6 50.86L98.98 55.41L100.36 59.88L101.74 64.27L103.12 68.59L104.5 72.83L105.88 76.99L107.26 81.08L108.64 85.09L110.02 89.03L111.4 92.89L112.78 96.67L114.16 100.37L115.54 104L116.92 107.56L118.3 111.03L119.68 114.43L121.06 117.76L122.44 121.01L123.82 124.18L125.2 127.27L126.58 130.29L127.96 133.23L129.34 136.1L130.72 138.89L132.1 141.6L133.48 144.23L134.86 146.79L136.24 149.28L137.62 151.68L139 154.02L140.38 156.27L141.76 158.45L143.14 160.55L144.52 162.57L145.9 164.52L147.28 166.39L148.66 168.19L150.04 169.91L151.42 171.55L152.8 173.12L154.18 174.61L155.56 176.02L156.94 177.36L158.32 178.62L159.7 179.8L161.08 180.91L162.46 181.94L163.84 182.9L165.22 183.78L166.6 184.58L167.98 185.31L169.36 185.95L170.74 186.53L172.12 187.02L173.5 187.44L174.88 187.79L176.26 188.06L177.64 188.25L179.02 188.36L180.4 188.4L181.78 188.36L183.16 188.25L184.54 188.06L185.92 187.79L187.3 187.44L188.68 187.02L190.06 186.53L191.44 185.95L192.82 185.31L194.2 184.58L195.58 183.78L196.96 182.9L198.34 181.94L199.72 180.91L201.1 179.8L202.48 178.62L203.86 177.36L205.24 176.02L206.62 174.61L208 173.12L209.38 171.55L210.76 169.91L212.14 168.19L213.52 166.39L214.9 164.52L216.28 162.57L217.66 160.55L219.04 158.45L220.42 156.27L221.8 154.02L223.18 151.68L224.56 149.28L225.94 146.79L227.32 144.23L228.7 141.6L230.08 138.89L231.46 136.1L232.84 133.23L234.22 130.29L235.6 127.27L236.98 124.18L238.36 121.01L239.74 117.76L241.12 114.43L242.5 111.03L243.88 107.56L245.26 104L246.64 100.37L248.02 96.67L249.4 92.89L250.78 89.03L252.16 85.09L253.54 81.08L254.92 76.99L256.3 72.83L257.68 68.59L259.06 64.27L260.44 59.88L261.82 55.41L263.2 50.86' fill='none' stroke='var(--blue)' stroke-width='2.2' stroke-linejoin='round'/><circle cx='180.4' cy='188.4' r='3.6' fill='var(--red)' stroke='var(--red)' stroke-width='1.6'/><text x='190.4' y='204.4' font-size='14' text-anchor='start' fill='var(--red)'>(2, －1)</text></svg>",
   "figcap": "虛線是 y＝x²，實線是 y＝(x－2)²－1：往右 2、往下 1",
   "points": [
    "配方：<span class='eq'>ax<sup>2</sup>＋bx＋c＝a(x－h)<sup>2</sup>＋k</span>，頂點 (h, k)，對稱軸 <span class='eq'>x＝h</span>，其中 <span class='eq'>h＝－b/(2a)</span>。",
    "<span class='eq'>a＞0</span> 開口向上，頂點是最低點；<span class='eq'>a＜0</span> 開口向下，頂點是最高點；|a| 越大，開口越窄。",
    "<span class='eq'>y＝a(x－h)<sup>2</sup>＋k</span> 的圖形是 <span class='eq'>y＝ax<sup>2</sup></span> 向右平移 h、向上平移 k（h、k 是負數就往反方向）。",
    "y＝f(x－h) 的圖形是 y＝f(x) 的圖形向右平移 h；y＝f(－x) 的圖形和 y＝f(x) 的圖形對稱於 y 軸。"
   ],
   "mnemonic": "括號裡減 h 往右走，括號外加 k 往上跳。",
   "trap": "<span class='eq'>y＝(x＋2)<sup>2</sup></span> 是往左平移 2，不是往右。配方把 a 提出來後，補進去的常數要乘回 a：<span class='eq'>3(x<sup>2</sup>＋2x)＝3(x＋1)<sup>2</sup>－3</span>。",
   "joke": "拋物線很專一：一輩子只有一條對稱軸，左右兩邊永遠長得一模一樣。"
  },
  {
   "topic": "單元 9 一次與二次函數",
   "hook": "限定範圍找最大最小值，像在一段路上找最高點和最低點：先看頂點在不在這段路上。",
   "fig": "<svg viewBox='0 0 320 249' width='320' role='img' aria-label='y 等於 x 平方減 2x 在 2 到 4 之間的部分'><path d='M22 193H298M291 189L298 193L291 197' fill='none' stroke='var(--mute)' stroke-width='1.3'/><path d='M77.2 227.2V22M73.2 29L77.2 22L81.2 29' fill='none' stroke='var(--mute)' stroke-width='1.3'/><text x='296' y='210' font-size='14' text-anchor='end' fill='var(--ink)' font-style='italic'>x</text><text x='85.2' y='34' font-size='14' text-anchor='start' fill='var(--ink)' font-style='italic'>y</text><text x='72.2' y='209' font-size='14' text-anchor='end' fill='var(--ink)' font-style='italic'>O</text><path d='M35.8 143.41L37.74 146.41L39.67 149.35L41.61 152.22L43.54 155.03L45.48 157.76L47.41 160.43L49.35 163.03L51.29 165.56L53.22 168.03L55.16 170.43L57.09 172.76L59.03 175.03L60.97 177.22L62.9 179.35L64.84 181.42L66.77 183.41L68.71 185.34L70.65 187.2L72.58 188.99L74.52 190.72L76.45 192.38L78.39 193.97L80.32 195.49L82.26 196.95L84.2 198.34L86.13 199.66L88.07 200.92L90 202.1L91.94 203.23L93.88 204.28L95.81 205.26L97.75 206.18L99.68 207.03L101.62 207.82L103.55 208.53L105.49 209.18L107.43 209.77L109.36 210.28L111.3 210.73L113.23 211.11L115.17 211.42L117.11 211.67L119.04 211.84L120.98 211.96L122.91 212L124.85 211.98L126.78 211.88L128.72 211.73L130.66 211.5L132.59 211.21L134.53 210.85L136.46 210.42L138.4 209.93L140.34 209.36L142.27 208.73L144.21 208.04L146.14 207.27L148.08 206.44L150.01 205.54L151.95 204.58L153.89 203.54L155.82 202.44L157.76 201.28L159.69 200.04L161.63 198.74L163.57 197.37L165.5 195.93L167.44 194.43L169.37 192.86L171.31 191.22L173.24 189.51L175.18 187.74L177.12 185.9L179.05 183.99L180.99 182.01L182.92 179.97L184.86 177.86L186.8 175.69L188.73 173.44L190.67 171.13L192.6 168.75L194.54 166.3L196.47 163.79L198.41 161.21L200.35 158.56L202.28 155.84L204.22 153.06L206.15 150.21L208.09 147.29L210.03 144.31L211.96 141.26L213.9 138.14L215.83 134.95L217.77 131.7L219.7 128.38L221.64 124.99L223.58 121.53L225.51 118.01L227.45 114.42L229.38 110.76L231.32 107.04L233.26 103.24L235.19 99.38L237.13 95.46L239.06 91.46L241 87.4L242.93 83.27L244.87 79.08L246.81 74.81L248.74 70.48L250.68 66.08L252.61 61.62L254.55 57.09L256.49 52.49L258.42 47.82L260.36 43.08L262.29 38.28L264.23 33.41L266.16 28.48L268.1 23.47' fill='none' stroke='var(--mute)' stroke-width='1.6' stroke-linejoin='round'/><path d='M169.2 193L169.97 192.36L170.73 191.71L171.5 191.05L172.27 190.38L173.03 189.7L173.8 189.01L174.57 188.31L175.33 187.6L176.1 186.87L176.87 186.14L177.63 185.39L178.4 184.64L179.17 183.87L179.93 183.1L180.7 182.31L181.47 181.52L182.23 180.71L183 179.89L183.77 179.06L184.53 178.22L185.3 177.37L186.07 176.51L186.83 175.64L187.6 174.76L188.37 173.87L189.13 172.97L189.9 172.05L190.67 171.13L191.43 170.19L192.2 169.25L192.97 168.29L193.73 167.33L194.5 166.35L195.27 165.37L196.03 164.37L196.8 163.36L197.57 162.34L198.33 161.31L199.1 160.27L199.87 159.22L200.63 158.16L201.4 157.09L202.17 156.01L202.93 154.92L203.7 153.81L204.47 152.7L205.23 151.57L206 150.44L206.77 149.29L207.53 148.14L208.3 146.97L209.07 145.8L209.83 144.61L210.6 143.41L211.37 142.2L212.13 140.98L212.9 139.75L213.67 138.51L214.43 137.26L215.2 136L215.97 134.73L216.73 133.45L217.5 132.15L218.27 130.85L219.03 129.53L219.8 128.21L220.57 126.87L221.33 125.53L222.1 124.17L222.87 122.81L223.63 121.43L224.4 120.04L225.17 118.64L225.93 117.23L226.7 115.81L227.47 114.38L228.23 112.94L229 111.49L229.77 110.03L230.53 108.56L231.3 107.07L232.07 105.58L232.83 104.07L233.6 102.56L234.37 101.03L235.13 99.5L235.9 97.95L236.67 96.4L237.43 94.83L238.2 93.25L238.97 91.66L239.73 90.06L240.5 88.45L241.27 86.83L242.03 85.2L242.8 83.56L243.57 81.91L244.33 80.25L245.1 78.57L245.87 76.89L246.63 75.19L247.4 73.49L248.17 71.77L248.93 70.05L249.7 68.31L250.47 66.57L251.23 64.81L252 63.04L252.77 61.26L253.53 59.47L254.3 57.67L255.07 55.86L255.83 54.04L256.6 52.21L257.37 50.37L258.13 48.52L258.9 46.65L259.67 44.78L260.43 42.89L261.2 41' fill='none' stroke='var(--red)' stroke-width='3.4' stroke-linejoin='round'/><path d='M261.2 193L261.2 41' stroke='var(--mute)' stroke-width='1.2' stroke-dasharray='4 3' fill='none'/><path d='M169.2 190V196' stroke='var(--mute)' stroke-width='1.3'/><path d='M261.2 190V196' stroke='var(--mute)' stroke-width='1.3'/><circle cx='169.2' cy='193' r='3.6' fill='var(--red)' stroke='var(--red)' stroke-width='1.6'/><circle cx='261.2' cy='41' r='3.6' fill='var(--red)' stroke='var(--red)' stroke-width='1.6'/><circle cx='123.2' cy='212' r='3.6' fill='var(--paper)' stroke='var(--mute)' stroke-width='1.6'/><text x='175.2' y='211' font-size='13' text-anchor='start' fill='var(--red)'>最小 0</text><text x='247.2' y='37' font-size='13' text-anchor='end' fill='var(--red)'>最大 8</text><text x='123.2' y='231' font-size='13' text-anchor='middle' fill='var(--mute)'>頂點不在範圍內</text><text x='261.2' y='210' font-size='13' text-anchor='middle' fill='var(--ink)'>4</text></svg>",
   "figcap": "f(x)＝x²－2x 在 2≤x≤4：頂點不在範圍內，最大最小都在端點",
   "points": [
    "頂點在範圍內：頂點是最大值或最小值其中一個，另一個在離對稱軸較遠的端點。",
    "頂點不在範圍內：最大值和最小值都在兩個端點。",
    "例：<span class='eq'>f(x)＝x<sup>2</sup>－2x</span> 在 <span class='eq'>2≤x≤4</span>，頂點 <span class='eq'>x＝1</span> 不在範圍內，最小值 <span class='eq'>f(2)＝0</span>，最大值 <span class='eq'>f(4)＝8</span>。",
    "判別式 <span class='eq'>D＝b<sup>2</sup>－4ac</span>：<span class='eq'>D＞0</span> 圖形與 x 軸交兩點，<span class='eq'>D＝0</span> 相切（頂點在 x 軸上），<span class='eq'>D＜0</span> 不相交。"
   ],
   "mnemonic": "先畫對稱軸再看範圍：頂點在裡面比三點，不在裡面比兩端。",
   "trap": "直接拿頂點當答案。範圍不包含頂點時，頂點的值根本取不到。",
   "joke": "頂點：「我是最低點！」範圍：「不好意思，你不在名單上。」"
  },
  {
   "topic": "單元 10 三次函數的圖形特徵",
   "hook": "每個三次函數都是 y＝ax³＋px 搬家後的樣子，而搬家前的家剛好對稱於原點。",
   "fig": "<svg viewBox='0 0 304 260' width='304' role='img' aria-label='y 等於 x 三次方減 3x 對稱於原點，平移後對稱中心為 (1, 2)'><path d='M22 156.4H282.4M275.4 152.4L282.4 156.4L275.4 160.4' fill='none' stroke='var(--mute)' stroke-width='1.3'/><path d='M131.2 238V22M127.2 29L131.2 22L135.2 29' fill='none' stroke='var(--mute)' stroke-width='1.3'/><text x='280.4' y='173.4' font-size='14' text-anchor='end' fill='var(--ink)' font-style='italic'>x</text><text x='139.2' y='34' font-size='14' text-anchor='start' fill='var(--ink)' font-style='italic'>y</text><text x='126.2' y='172.4' font-size='14' text-anchor='end' fill='var(--ink)' font-style='italic'>O</text><path d='M49.3 193.96L50.67 187.55L52.03 181.43L53.4 175.6L54.76 170.05L56.13 164.77L57.49 159.77L58.86 155.04L60.22 150.56L61.59 146.35L62.95 142.38L64.31 138.67L65.68 135.19L67.05 131.96L68.41 128.95L69.78 126.18L71.14 123.62L72.5 121.28L73.87 119.16L75.23 117.24L76.6 115.53L77.97 114.01L79.33 112.69L80.7 111.55L82.06 110.6L83.43 109.82L84.79 109.22L86.16 108.79L87.52 108.52L88.89 108.4L90.25 108.44L91.61 108.63L92.98 108.97L94.34 109.44L95.71 110.04L97.08 110.77L98.44 111.63L99.81 112.6L101.17 113.69L102.53 114.89L103.9 116.19L105.27 117.59L106.63 119.08L108 120.67L109.36 122.33L110.72 124.08L112.09 125.9L113.46 127.79L114.82 129.74L116.19 131.76L117.55 133.82L118.92 135.94L120.28 138.1L121.64 140.3L123.01 142.54L124.38 144.8L125.74 147.09L127.11 149.4L128.47 151.73L129.83 154.06L131.2 156.4L132.56 158.74L133.93 161.07L135.29 163.4L136.66 165.71L138.03 168L139.39 170.26L140.76 172.5L142.12 174.7L143.49 176.86L144.85 178.98L146.21 181.04L147.58 183.06L148.94 185.01L150.31 186.9L151.68 188.72L153.04 190.47L154.41 192.13L155.77 193.72L157.14 195.21L158.5 196.61L159.86 197.91L161.23 199.11L162.59 200.2L163.96 201.17L165.33 202.03L166.69 202.76L168.06 203.36L169.42 203.83L170.78 204.17L172.15 204.36L173.51 204.4L174.88 204.28L176.25 204.01L177.61 203.58L178.97 202.98L180.34 202.2L181.71 201.25L183.07 200.11L184.44 198.79L185.8 197.27L187.16 195.56L188.53 193.64L189.89 191.52L191.26 189.18L192.62 186.62L193.99 183.85L195.36 180.84L196.72 177.61L198.09 174.13L199.45 170.42L200.81 166.45L202.18 162.24L203.54 157.76L204.91 153.03L206.28 148.03L207.64 142.75L209.01 137.2L210.37 131.37L211.74 125.25L213.1 118.84' fill='none' stroke='var(--mute)' stroke-width='1.8' stroke-dasharray='5 4' stroke-linejoin='round'/><path d='M85 179.46L86.47 171.05L87.94 163.01L89.41 155.32L90.88 147.99L92.35 141L93.82 134.35L95.29 128.03L96.76 122.05L98.23 116.38L99.7 111.03L101.17 105.98L102.64 101.24L104.11 96.79L105.58 92.64L107.05 88.77L108.52 85.17L109.99 81.85L111.46 78.8L112.93 76L114.4 73.46L115.87 71.16L117.34 69.1L118.81 67.28L120.28 65.69L121.75 64.32L123.22 63.16L124.69 62.22L126.16 61.48L127.63 60.93L129.1 60.58L130.57 60.42L132.04 60.43L133.51 60.61L134.98 60.97L136.45 61.48L137.92 62.14L139.39 62.96L140.86 63.92L142.33 65.01L143.8 66.23L145.27 67.58L146.74 69.04L148.21 70.62L149.68 72.29L151.15 74.07L152.62 75.94L154.09 77.9L155.56 79.94L157.03 82.05L158.5 84.23L159.97 86.47L161.44 88.77L162.91 91.11L164.38 93.5L165.85 95.93L167.32 98.39L168.79 100.87L170.26 103.37L171.73 105.88L173.2 108.4L174.67 110.92L176.14 113.43L177.61 115.93L179.08 118.41L180.55 120.87L182.02 123.3L183.49 125.69L184.96 128.03L186.43 130.33L187.9 132.57L189.37 134.75L190.84 136.86L192.31 138.9L193.78 140.86L195.25 142.73L196.72 144.51L198.19 146.18L199.66 147.76L201.13 149.22L202.6 150.57L204.07 151.79L205.54 152.88L207.01 153.84L208.48 154.66L209.95 155.32L211.42 155.83L212.89 156.19L214.36 156.37L215.83 156.38L217.3 156.22L218.77 155.87L220.24 155.32L221.71 154.58L223.18 153.64L224.65 152.48L226.12 151.11L227.59 149.52L229.06 147.7L230.53 145.64L232 143.34L233.47 140.8L234.94 138L236.41 134.95L237.88 131.63L239.35 128.03L240.82 124.16L242.29 120.01L243.76 115.56L245.23 110.82L246.7 105.77L248.17 100.42L249.64 94.75L251.11 88.77L252.58 82.45L254.05 75.8L255.52 68.81L256.99 61.48L258.46 53.79L259.93 45.75L261.4 37.34' fill='none' stroke='var(--blue)' stroke-width='2.2' stroke-linejoin='round'/><circle cx='131.2' cy='156.4' r='3' fill='var(--mute)' stroke='var(--mute)' stroke-width='1.6'/><circle cx='173.2' cy='108.4' r='3.6' fill='var(--red)' stroke='var(--red)' stroke-width='1.6'/><text x='181.2' y='100.4' font-size='14' text-anchor='start' fill='var(--red)'>P(1, 2)</text></svg>",
   "figcap": "虛線 y＝x³－3x 對稱於原點；實線 y＝x³－3x²＋4 是它向右 1、向上 2，對稱中心 P(1, 2)",
   "points": [
    "<span class='eq'>y＝ax<sup>3</sup>＋px</span> 的圖形對稱於原點，因為 <span class='eq'>f(－x)＝－f(x)</span>。",
    "三次函數 <span class='eq'>f(x)＝ax<sup>3</sup>＋bx<sup>2</sup>＋cx＋d</span> 都能寫成 <span class='eq'>a(x－h)<sup>3</sup>＋p(x－h)＋k</span>，其中 <span class='eq'>h＝－b/(3a)</span>、<span class='eq'>k＝f(h)</span>。",
    "所以圖形是 <span class='eq'>y＝ax<sup>3</sup>＋px</span> 向右平移 h、向上平移 k，對稱中心是 (h, k)。",
    "例：<span class='eq'>x<sup>3</sup>－3x<sup>2</sup>＋4＝(x－1)<sup>3</sup>－3(x－1)＋2</span>，對稱中心 (1, 2)。",
    "<span class='eq'>y＝ax<sup>3</sup>＋px</span> 中，p 和 a 同號或 <span class='eq'>p＝0</span> 時，圖形一路上升（<span class='eq'>a＞0</span>）或一路下降（<span class='eq'>a＜0</span>）；p 和 a 異號時，中間有一上一下的起伏。"
   ],
   "mnemonic": "三次找中心：h 是負 b 除以 3a，再代回去求 k。",
   "trap": "把二次函數的 <span class='eq'>－b/(2a)</span> 拿來用。三次函數是除以 3a。另外，三次函數是「點對稱」，不是對稱於一條直線。",
   "joke": "二次函數靠一條對稱軸撐場面，三次函數只要一個對稱中心，轉 180 度照樣帥。"
  },
  {
   "topic": "單元 10 三次函數的圖形特徵",
   "hook": "遠看三次函數只看最高次項；近看它的任何一小段，都像一條直線。",
   "fig": "<svg viewBox='0 0 295 275' width='295' role='img' aria-label='y 等於 x 三次方加 x 加 1，在 x 等於 1 附近近似直線 y 等於 4x 減 1'><path d='M22 209H272.8M265.8 205L272.8 209L265.8 213' fill='none' stroke='var(--mute)' stroke-width='1.3'/><path d='M121 253V22M117 29L121 22L125 29' fill='none' stroke='var(--mute)' stroke-width='1.3'/><text x='270.8' y='226' font-size='14' text-anchor='end' fill='var(--ink)' font-style='italic'>x</text><text x='129' y='34' font-size='14' text-anchor='start' fill='var(--ink)' font-style='italic'>y</text><text x='116' y='225' font-size='14' text-anchor='end' fill='var(--ink)' font-style='italic'>O</text><path d='M48.4 240.48L49.97 238.1L51.53 235.81L53.1 233.59L54.67 231.44L56.24 229.37L57.8 227.38L59.37 225.45L60.94 223.6L62.51 221.81L64.07 220.09L65.64 218.43L67.21 216.84L68.78 215.31L70.34 213.83L71.91 212.41L73.48 211.05L75.05 209.74L76.61 208.49L78.18 207.28L79.75 206.12L81.32 205.01L82.88 203.94L84.45 202.92L86.02 201.94L87.59 200.99L89.16 200.09L90.72 199.22L92.29 198.38L93.86 197.58L95.42 196.81L96.99 196.06L98.56 195.34L100.13 194.65L101.7 193.99L103.26 193.34L104.83 192.71L106.4 192.11L107.96 191.51L109.53 190.94L111.1 190.37L112.67 189.82L114.23 189.28L115.8 188.74L117.37 188.21L118.94 187.69L120.5 187.17L122.07 186.64L123.64 186.12L125.21 185.59L126.77 185.06L128.34 184.52L129.91 183.98L131.48 183.42L133.04 182.85L134.61 182.27L136.18 181.67L137.75 181.06L139.31 180.42L140.88 179.77L142.45 179.09L144.02 178.39L145.59 177.67L147.15 176.91L148.72 176.13L150.29 175.32L151.85 174.47L153.42 173.58L154.99 172.67L156.56 171.71L158.12 170.71L159.69 169.67L161.26 168.59L162.83 167.46L164.39 166.28L165.96 165.06L167.53 163.78L169.1 162.45L170.66 161.07L172.23 159.63L173.8 158.14L175.37 156.58L176.94 154.96L178.5 153.28L180.07 151.54L181.64 149.73L183.2 147.85L184.77 145.9L186.34 143.87L187.91 141.78L189.47 139.61L191.04 137.36L192.61 135.03L194.18 132.62L195.75 130.13L197.31 127.55L198.88 124.89L200.45 122.14L202.02 119.31L203.58 116.37L205.15 113.35L206.72 110.23L208.28 107.02L209.85 103.7L211.42 100.29L212.99 96.77L214.56 93.15L216.12 89.43L217.69 85.6L219.26 81.66L220.82 77.6L222.39 73.44L223.96 69.16L225.53 64.76L227.1 60.25L228.66 55.62L230.23 50.86L231.8 45.98L233.37 40.98L234.93 35.85L236.5 30.59' fill='none' stroke='var(--blue)' stroke-width='2.2' stroke-linejoin='round'/><path d='M140.8 204.6L190.3 138.6L239.8 72.6' fill='none' stroke='var(--red)' stroke-width='1.8' stroke-dasharray='6 4' stroke-linejoin='round'/><circle cx='187' cy='143' r='3.6' fill='var(--red)' stroke='var(--red)' stroke-width='1.6'/><text x='197' y='159' font-size='13' text-anchor='start' fill='var(--red)'>(1, 3)</text><text x='228.5' y='36.58' font-size='13' text-anchor='end' fill='var(--blue)'>y＝f(x)</text></svg>",
   "figcap": "在 x＝1 附近，y＝x³＋x＋1 和虛線 y＝4x－1 幾乎貼在一起",
   "points": [
    "大域特徵：|x| 很大時由最高次項決定。三次函數 <span class='eq'>a＞0</span> 時圖形左下右上，<span class='eq'>a＜0</span> 時左上右下；二次函數遠看也由 <span class='eq'>ax<sup>2</sup></span> 決定。",
    "局部特徵：把 f(x) 寫成 c<sub>3</sub>(x－h)<sup>3</sup>＋c<sub>2</sub>(x－h)<sup>2</sup>＋c<sub>1</sub>(x－h)＋c<sub>0</sub>，在 <span class='eq'>x＝h</span> 附近，圖形近似直線 y＝c<sub>1</sub>(x－h)＋c<sub>0</sub>。",
    "例：<span class='eq'>x<sup>3</sup>＋x＋1＝(x－1)<sup>3</sup>＋3(x－1)<sup>2</sup></span><wbr><span class='eq'>＋4(x－1)＋3</span>，在 <span class='eq'>x＝1</span> 附近近似 <span class='eq'>y＝4(x－1)＋3</span>，也就是 <span class='eq'>y＝4x－1</span>。",
    "這條直線可以估計函數值：<span class='eq'>f(1.02)≈4×1.02－1＝3.08</span>（真正的值約 3.0812）。"
   ],
   "mnemonic": "遠看看最高次，近看看 (x－h) 的一次項和常數項。",
   "trap": "近似直線要用 (x－h) 展開後的一次項和常數項，不是原本的 <span class='eq'>cx＋d</span>。<span class='eq'>x<sup>3</sup>＋x＋1</span> 在 <span class='eq'>x＝1</span> 附近近似的不是 <span class='eq'>y＝x＋1</span>。",
   "joke": "地球是圓的，但你家門口那段路看起來是平的；三次函數也一樣。"
  },
  {
   "topic": "單元 11 多項式不等式",
   "hook": "解二次不等式就是看拋物線：在 x 軸上方的部分＞0，在下方的部分＜0。",
   "fig": "<svg viewBox='0 0 304 242' width='304' role='img' aria-label='y 等於 x 平方減 x 減 2，兩根之外大於 0，兩根之間小於 0'><path d='M22 136H282.4M275.4 132L282.4 136L275.4 140' fill='none' stroke='var(--mute)' stroke-width='1.3'/><path d='M131.2 220V22M127.2 29L131.2 22L135.2 29' fill='none' stroke='var(--mute)' stroke-width='1.3'/><text x='280.4' y='153' font-size='14' text-anchor='end' fill='var(--ink)' font-style='italic'>x</text><text x='139.2' y='34' font-size='14' text-anchor='start' fill='var(--ink)' font-style='italic'>y</text><text x='136.2' y='152' font-size='14' text-anchor='start' fill='var(--ink)' font-style='italic'>O</text><path d='M55.6 44.8L55.88 45.72L56.16 46.63L56.44 47.55L56.72 48.46L57 49.37L57.28 50.27L57.56 51.17L57.84 52.07L58.12 52.97L58.4 53.87L58.68 54.76L58.96 55.65L59.24 56.53L59.52 57.42L59.8 58.3L60.08 59.18L60.36 60.05L60.64 60.93L60.92 61.8L61.2 62.67L61.48 63.53L61.76 64.39L62.04 65.25L62.32 66.11L62.6 66.97L62.88 67.82L63.16 68.67L63.44 69.51L63.72 70.36L64 71.2L64.28 72.04L64.56 72.87L64.84 73.71L65.12 74.54L65.4 75.37L65.68 76.19L65.96 77.01L66.24 77.83L66.52 78.65L66.8 79.47L67.08 80.28L67.36 81.09L67.64 81.89L67.92 82.7L68.2 83.5L68.48 84.3L68.76 85.09L69.04 85.89L69.32 86.68L69.6 87.47L69.88 88.25L70.16 89.03L70.44 89.81L70.72 90.59L71 91.37L71.28 92.14L71.56 92.91L71.84 93.67L72.12 94.44L72.4 95.2L72.68 95.96L72.96 96.71L73.24 97.47L73.52 98.22L73.8 98.97L74.08 99.71L74.36 100.45L74.64 101.19L74.92 101.93L75.2 102.67L75.48 103.4L75.76 104.13L76.04 104.85L76.32 105.58L76.6 106.3L76.88 107.02L77.16 107.73L77.44 108.45L77.72 109.16L78 109.87L78.28 110.57L78.56 111.27L78.84 111.97L79.12 112.67L79.4 113.37L79.68 114.06L79.96 114.75L80.24 115.43L80.52 116.12L80.8 116.8L81.08 117.48L81.36 118.15L81.64 118.83L81.92 119.5L82.2 120.17L82.48 120.83L82.76 121.49L83.04 122.15L83.32 122.81L83.6 123.47L83.88 124.12L84.16 124.77L84.44 125.41L84.72 126.06L85 126.7L85.28 127.34L85.56 127.97L85.84 128.61L86.12 129.24L86.4 129.87L86.68 130.49L86.96 131.11L87.24 131.73L87.52 132.35L87.8 132.97L88.08 133.58L88.36 134.19L88.64 134.79L88.92 135.4L89.2 136' fill='none' stroke='var(--green)' stroke-width='3' stroke-linejoin='round'/><path d='M215.2 136L215.48 135.4L215.76 134.79L216.04 134.19L216.32 133.58L216.6 132.97L216.88 132.35L217.16 131.73L217.44 131.11L217.72 130.49L218 129.87L218.28 129.24L218.56 128.61L218.84 127.97L219.12 127.34L219.4 126.7L219.68 126.06L219.96 125.41L220.24 124.77L220.52 124.12L220.8 123.47L221.08 122.81L221.36 122.15L221.64 121.49L221.92 120.83L222.2 120.17L222.48 119.5L222.76 118.83L223.04 118.15L223.32 117.48L223.6 116.8L223.88 116.12L224.16 115.43L224.44 114.75L224.72 114.06L225 113.37L225.28 112.67L225.56 111.97L225.84 111.27L226.12 110.57L226.4 109.87L226.68 109.16L226.96 108.45L227.24 107.73L227.52 107.02L227.8 106.3L228.08 105.58L228.36 104.85L228.64 104.13L228.92 103.4L229.2 102.67L229.48 101.93L229.76 101.19L230.04 100.45L230.32 99.71L230.6 98.97L230.88 98.22L231.16 97.47L231.44 96.71L231.72 95.96L232 95.2L232.28 94.44L232.56 93.67L232.84 92.91L233.12 92.14L233.4 91.37L233.68 90.59L233.96 89.81L234.24 89.03L234.52 88.25L234.8 87.47L235.08 86.68L235.36 85.89L235.64 85.09L235.92 84.3L236.2 83.5L236.48 82.7L236.76 81.89L237.04 81.09L237.32 80.28L237.6 79.47L237.88 78.65L238.16 77.83L238.44 77.01L238.72 76.19L239 75.37L239.28 74.54L239.56 73.71L239.84 72.87L240.12 72.04L240.4 71.2L240.68 70.36L240.96 69.51L241.24 68.67L241.52 67.82L241.8 66.97L242.08 66.11L242.36 65.25L242.64 64.39L242.92 63.53L243.2 62.67L243.48 61.8L243.76 60.93L244.04 60.05L244.32 59.18L244.6 58.3L244.88 57.42L245.16 56.53L245.44 55.65L245.72 54.76L246 53.87L246.28 52.97L246.56 52.07L246.84 51.17L247.12 50.27L247.4 49.37L247.68 48.46L247.96 47.55L248.24 46.63L248.52 45.72L248.8 44.8' fill='none' stroke='var(--green)' stroke-width='3' stroke-linejoin='round'/><path d='M89.2 136L90.25 138.23L91.3 140.43L92.35 142.58L93.4 144.7L94.45 146.78L95.5 148.82L96.55 150.83L97.6 152.8L98.65 154.73L99.7 156.62L100.75 158.48L101.8 160.3L102.85 162.08L103.9 163.82L104.95 165.53L106 167.2L107.05 168.83L108.1 170.42L109.15 171.98L110.2 173.5L111.25 174.98L112.3 176.43L113.35 177.83L114.4 179.2L115.45 180.53L116.5 181.82L117.55 183.08L118.6 184.3L119.65 185.48L120.7 186.62L121.75 187.73L122.8 188.8L123.85 189.83L124.9 190.82L125.95 191.78L127 192.7L128.05 193.58L129.1 194.42L130.15 195.23L131.2 196L132.25 196.73L133.3 197.43L134.35 198.08L135.4 198.7L136.45 199.28L137.5 199.83L138.55 200.33L139.6 200.8L140.65 201.23L141.7 201.62L142.75 201.98L143.8 202.3L144.85 202.58L145.9 202.82L146.95 203.03L148 203.2L149.05 203.33L150.1 203.42L151.15 203.48L152.2 203.5L153.25 203.48L154.3 203.42L155.35 203.33L156.4 203.2L157.45 203.03L158.5 202.82L159.55 202.58L160.6 202.3L161.65 201.98L162.7 201.62L163.75 201.23L164.8 200.8L165.85 200.33L166.9 199.83L167.95 199.28L169 198.7L170.05 198.08L171.1 197.43L172.15 196.73L173.2 196L174.25 195.23L175.3 194.43L176.35 193.58L177.4 192.7L178.45 191.78L179.5 190.82L180.55 189.83L181.6 188.8L182.65 187.73L183.7 186.62L184.75 185.48L185.8 184.3L186.85 183.08L187.9 181.82L188.95 180.53L190 179.2L191.05 177.83L192.1 176.42L193.15 174.98L194.2 173.5L195.25 171.98L196.3 170.42L197.35 168.83L198.4 167.2L199.45 165.53L200.5 163.82L201.55 162.08L202.6 160.3L203.65 158.48L204.7 156.62L205.75 154.73L206.8 152.8L207.85 150.83L208.9 148.82L209.95 146.78L211 144.7L212.05 142.58L213.1 140.42L214.15 138.23L215.2 136' fill='none' stroke='var(--blue)' stroke-width='3' stroke-linejoin='round'/><circle cx='89.2' cy='136' r='3' fill='var(--ink)' stroke='var(--ink)' stroke-width='1.6'/><circle cx='215.2' cy='136' r='3' fill='var(--ink)' stroke='var(--ink)' stroke-width='1.6'/><text x='83.2' y='153' font-size='13' text-anchor='end' fill='var(--ink)'>－1</text><text x='221.2' y='153' font-size='13' text-anchor='start' fill='var(--ink)'>2</text><text x='55.6' y='36.8' font-size='14' text-anchor='middle' fill='var(--green)' font-weight='700'>＞0</text><text x='248.8' y='36.8' font-size='14' text-anchor='middle' fill='var(--green)' font-weight='700'>＞0</text><text x='152.2' y='173.5' font-size='14' text-anchor='middle' fill='var(--blue)' font-weight='700'>＜0</text></svg>",
   "figcap": "y＝x²－x－2：兩根之外＞0，兩根之間＜0",
   "points": [
    "先把最高次項係數化成正的（乘以 －1 時不等號要變向），再因式分解找出兩根 <span class='eq'>α＜β</span>。",
    "<span class='eq'>(x－α)(x－β)＜0</span> ⇔ <span class='eq'>α＜x＜β</span>；<span class='eq'>(x－α)(x－β)＞0</span> ⇔ <span class='eq'>x＜α</span> 或 <span class='eq'>x＞β</span>。",
    "<span class='eq'>ax<sup>2</sup>＋bx＋c＞0</span> 對所有實數 x 都成立（<span class='eq'>a≠0</span>）⇔ <span class='eq'>a＞0</span> 且 <span class='eq'>b<sup>2</sup>－4ac＜0</span>。",
    "解可以用區間表示：<span class='eq'>－1＜x＜2</span> 寫成 <span class='eq'>(－1, 2)</span>；<span class='eq'>x≤－1</span> 或 <span class='eq'>x≥2</span> 寫成 <span class='eq'>(－∞, －1]∪[2, ∞)</span>。"
   ],
   "mnemonic": "係數先變正：小於夾中間，大於分兩邊。",
   "trap": "<span class='eq'>－x<sup>2</sup>＋x＋2＞0</span> 直接套「大於分兩邊」就錯了。要先乘 －1 變成 <span class='eq'>x<sup>2</sup>－x－2＜0</span>，解是 <span class='eq'>－1＜x＜2</span>。",
   "joke": "不等號很怕負數，一乘到負數就嚇得轉身。"
  },
  {
   "topic": "單元 11 多項式不等式",
   "hook": "高次不等式只要已經分解好，就在數線上標根，從右上方開始畫波浪。",
   "fig": "<svg viewBox='0 0 320 175' width='320' role='img' aria-label='數線上標出負 2、1、3，正負依序為正、負、正、正'><path d='M14 110H312M305 106L312 110L305 114' stroke='var(--mute)' stroke-width='1.4' fill='none'/><path d='M30 45C55 50 80 80 90 110C100 140 120 165 130 165C140 165 160 140 170 110C180 80 200 65 210 65C225 65 240 110 250 110C260 110 280 70 300 45' stroke='var(--blue)' stroke-width='2.2' fill='none'/><circle cx='90' cy='110' r='4' fill='var(--red)'/><text x='72' y='134' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>－2</text><circle cx='170' cy='110' r='4' fill='var(--red)'/><text x='186' y='134' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>1</text><circle cx='250' cy='110' r='4' fill='var(--red)'/><text x='250' y='134' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>3</text><text x='250' y='152' font-size='13' text-anchor='middle' fill='var(--mute)'>二重根</text><text x='40' y='88' font-size='18' text-anchor='middle' fill='var(--green)' font-weight='700'>＋</text><text x='130' y='96' font-size='18' text-anchor='middle' fill='var(--red)' font-weight='700'>－</text><text x='210' y='95' font-size='18' text-anchor='middle' fill='var(--green)' font-weight='700'>＋</text><text x='290' y='95' font-size='18' text-anchor='middle' fill='var(--green)' font-weight='700'>＋</text><text x='160' y='26' font-size='14' text-anchor='middle' fill='var(--ink)'>(x＋2)(x－1)(x－3)<tspan dy='-6' font-size='11'>2</tspan><tspan dy='6'> 的正負</tspan></text></svg>",
   "figcap": "示意圖：(x＋2)(x－1)(x－3)²≥0 的解為 x≤⁠－2 或 x≥⁠1",
   "points": [
    "把每個因式的 x 係數化成正的，再把所有根標在數線上。",
    "最右邊的區間每個因式都是正的，所以是正；往左每經過一個奇數次的根就變號，經過偶數次的根不變號。",
    "例：<span class='eq'>(x＋2)(x－1)(x－3)<sup>2</sup>≥0</span> 的解是 <span class='eq'>x≤－2</span> 或 <span class='eq'>x≥1</span>，區間寫成 <span class='eq'>(－∞, －2]∪[1, ∞)</span>。",
    "恆正的因式（例如 <span class='eq'>x<sup>2</sup>＋1</span>）不影響正負，可以直接拿掉；≥、≤ 的題目要把根本身算進去。"
   ],
   "mnemonic": "右上起跑，奇穿偶彈。",
   "trap": "<span class='eq'>(x－3)<sup>2</sup></span> 是偶次方，在 <span class='eq'>x＝3</span> 不變號。題目是「＞0」時 <span class='eq'>x＝3</span> 讓式子等於 0，要排除；題目是「≥0」時要算進去。",
   "joke": "偶次根像彈簧床，曲線碰到就彈回去；奇次根像隧道，直接穿過去。"
  }
 ],
 "passages": {},
 "questions": [
  {
   "section": "一、單選題（每題 5 分，共 30 分）",
   "type": "single",
   "points": 5,
   "stem": "多項式 <span class='eq'>f(x)＝2x<sup>3</sup>－5x<sup>2</sup>＋3x－7</span> 除以 <span class='eq'>x－2</span> 的餘式為何？",
   "options": [
    "－9",
    "－3",
    "－5",
    "3",
    "5"
   ],
   "answer": 2,
   "topic": "單元 8 多項式的除法原理",
   "level": "易",
   "explain": "餘式定理：除以 <span class='eq'>x－2</span> 的餘式等於 <span class='eq'>f(2)</span>。<span class='eq'>f(2)＝16－20＋6－7</span><wbr><span class='eq'>＝－5</span>，選 (C)。常見的錯是代 <span class='eq'>x＝－2</span>，那會得到 <span class='eq'>f(－2)＝－49</span>；除式是 <span class='eq'>x－2</span>，要代讓它等於 0 的 <span class='eq'>x＝2</span>。"
  },
  {
   "type": "single",
   "points": 5,
   "stem": "多項式 f(x) 除以 <span class='eq'>x－1</span> 的餘式為 3，除以 <span class='eq'>x＋2</span> 的餘式為 －6，則 f(x) 除以 <span class='eq'>(x－1)(x＋2)</span> 的餘式為何？",
   "options": [
    "<span class='eq'>3x＋6</span>",
    "<span class='eq'>3x</span>",
    "<span class='eq'>－3x＋6</span>",
    "<span class='eq'>x＋2</span>",
    "<span class='eq'>2x＋1</span>"
   ],
   "answer": 1,
   "topic": "單元 8 多項式的除法原理",
   "level": "中",
   "explain": "除式是二次式，餘式設成 <span class='eq'>ax＋b</span>：<span class='eq'>f(x)＝(x－1)(x＋2)q(x)＋ax＋b</span>。代 <span class='eq'>x＝1</span> 得 <span class='eq'>a＋b＝3</span>；代 <span class='eq'>x＝－2</span> 得 <span class='eq'>－2a＋b＝－6</span>。兩式相減得 <span class='eq'>3a＝9</span>，<span class='eq'>a＝3</span>、<span class='eq'>b＝0</span>，餘式是 <span class='eq'>3x</span>，選 (B)。可以檢查其他選項：例如 <span class='eq'>3x＋6</span> 代 <span class='eq'>x＝1</span> 是 9，不是 3。"
  },
  {
   "type": "single",
   "points": 5,
   "stem": "二次函數 <span class='eq'>y＝－2x<sup>2</sup>＋8x－3</span> 圖形的頂點坐標為何？",
   "options": [
    "(2, 5)",
    "(2, －3)",
    "(－2, －27)",
    "(4, －3)",
    "(2, －7)"
   ],
   "answer": 0,
   "topic": "單元 9 一次與二次函數",
   "level": "易",
   "explain": "配方：<span class='eq'>y＝－2(x<sup>2</sup>－4x)－3</span><wbr><span class='eq'>＝－2(x－2)<sup>2</sup>＋8－3</span><wbr><span class='eq'>＝－2(x－2)<sup>2</sup>＋5</span>，頂點 (2, 5)，選 (A)。補上的 <span class='eq'>－4</span> 在括號裡，拿出來要乘 <span class='eq'>－2</span> 變成 <span class='eq'>＋8</span>；忘了乘會算成 (2, －7)。頂點 x 坐標也可以用 <span class='eq'>－b/(2a)＝－8/(－4)＝2</span> 檢查。"
  },
  {
   "type": "single",
   "points": 5,
   "stem": "下圖為二次函數 <span class='eq'>y＝ax<sup>2</sup>＋bx＋c</span> 的圖形，與 x 軸交於 <span class='eq'>x＝－1</span> 和 <span class='eq'>x＝3</span> 兩點。下列哪一個式子的值是負數？",
   "options": [
    "b",
    "c",
    "<span class='eq'>a＋b＋c</span>",
    "<span class='eq'>16a＋4b＋c</span>",
    "<span class='eq'>4a＋2b＋c</span>"
   ],
   "answer": 3,
   "topic": "單元 9 一次與二次函數",
   "level": "中",
   "explain": "令 <span class='eq'>f(x)＝ax<sup>2</sup>＋bx＋c</span>。<span class='eq'>16a＋4b＋c＝f(4)</span>，4 在兩根之外，開口向下的圖形在那裡位於 x 軸下方，所以是負數，選 (D)。其他選項：<span class='eq'>c＝f(0)</span>、<span class='eq'>a＋b＋c＝f(1)</span>、<span class='eq'>4a＋2b＋c＝f(2)</span>，0、1、2 都在兩根之間，函數值為正。(A)：對稱軸是兩根的中點 <span class='eq'>x＝1</span>，<span class='eq'>－b/(2a)＝1</span>，<span class='eq'>b＝－2a</span>，開口向下 <span class='eq'>a＜0</span>，所以 <span class='eq'>b＞0</span>。",
   "fig": "<svg viewBox='0 0 282 238' width='282' role='img' aria-label='開口向下的拋物線，與 x 軸交於負 1 和 3'><path d='M22 137.2H259.6M252.6 133.2L259.6 137.2L252.6 141.2' fill='none' stroke='var(--mute)' stroke-width='1.3'/><path d='M101.2 216.4V22M97.2 29L101.2 22L105.2 29' fill='none' stroke='var(--mute)' stroke-width='1.3'/><text x='257.6' y='154.2' font-size='14' text-anchor='end' fill='var(--ink)' font-style='italic'>x</text><text x='109.2' y='34' font-size='14' text-anchor='start' fill='var(--ink)' font-style='italic'>y</text><text x='95.2' y='153.2' font-size='14' text-anchor='end' fill='var(--ink)' font-style='italic'>O</text><path d='M43.6 203.44L45.16 198.08L46.72 192.8L48.28 187.62L49.84 182.53L51.4 177.53L52.96 172.61L54.52 167.79L56.08 163.06L57.64 158.42L59.2 153.87L60.76 149.41L62.32 145.03L63.88 140.75L65.44 136.56L67 132.46L68.56 128.45L70.12 124.53L71.68 120.7L73.24 116.96L74.8 113.31L76.36 109.75L77.92 106.28L79.48 102.9L81.04 99.61L82.6 96.41L84.16 93.3L85.72 90.28L87.28 87.35L88.84 84.51L90.4 81.76L91.96 79.1L93.52 76.53L95.08 74.05L96.64 71.67L98.2 69.37L99.76 67.16L101.32 65.04L102.88 63.01L104.44 61.07L106 59.23L107.56 57.47L109.12 55.8L110.68 54.22L112.24 52.74L113.8 51.34L115.36 50.03L116.92 48.82L118.48 47.69L120.04 46.65L121.6 45.71L123.16 44.85L124.72 44.08L126.28 43.41L127.84 42.82L129.4 42.33L130.96 41.92L132.52 41.61L134.08 41.38L135.64 41.25L137.2 41.2L138.76 41.25L140.32 41.38L141.88 41.61L143.44 41.92L145 42.33L146.56 42.82L148.12 43.41L149.68 44.08L151.24 44.85L152.8 45.71L154.36 46.65L155.92 47.69L157.48 48.82L159.04 50.03L160.6 51.34L162.16 52.74L163.72 54.22L165.28 55.8L166.84 57.47L168.4 59.23L169.96 61.07L171.52 63.01L173.08 65.04L174.64 67.16L176.2 69.37L177.76 71.67L179.32 74.05L180.88 76.53L182.44 79.1L184 81.76L185.56 84.51L187.12 87.35L188.68 90.28L190.24 93.3L191.8 96.41L193.36 99.61L194.92 102.9L196.48 106.28L198.04 109.75L199.6 113.31L201.16 116.96L202.72 120.7L204.28 124.53L205.84 128.45L207.4 132.46L208.96 136.56L210.52 140.75L212.08 145.03L213.64 149.41L215.2 153.87L216.76 158.42L218.32 163.06L219.88 167.79L221.44 172.61L223 177.53L224.56 182.53L226.12 187.62L227.68 192.8L229.24 198.08L230.8 203.44' fill='none' stroke='var(--blue)' stroke-width='2.2' stroke-linejoin='round'/><circle cx='65.2' cy='137.2' r='3' fill='var(--ink)' stroke='var(--ink)' stroke-width='1.6'/><circle cx='209.2' cy='137.2' r='3' fill='var(--ink)' stroke='var(--ink)' stroke-width='1.6'/><text x='58.2' y='130.2' font-size='14' text-anchor='end' fill='var(--ink)'>－1</text><text x='202.2' y='155.2' font-size='14' text-anchor='end' fill='var(--ink)'>3</text></svg>"
  },
  {
   "type": "single",
   "points": 5,
   "stem": "三次函數 <span class='eq'>f(x)＝x<sup>3</sup>－6x<sup>2</sup>＋9x＋1</span> 的圖形，對稱中心坐標為何？",
   "options": [
    "(1, 5)",
    "(2, 3)",
    "(3, 1)",
    "(－2, －49)",
    "(2, －3)"
   ],
   "answer": 1,
   "topic": "單元 10 三次函數的圖形特徵",
   "level": "中",
   "explain": "對稱中心的 x 坐標 <span class='eq'>h＝－b/(3a)＝6/3＝2</span>，y 坐標 <span class='eq'>k＝f(2)＝8－24＋18＋1＝3</span>，對稱中心 (2, 3)，選 (B)。也可以寫成 <span class='eq'>f(x)＝(x－2)<sup>3</sup>－3(x－2)＋3</span> 來檢查。(C) 是誤用二次函數的 <span class='eq'>－b/(2a)＝3</span>；(D) 是把 h 的正負號弄反。"
  },
  {
   "type": "single",
   "points": 5,
   "stem": "不等式 <span class='eq'>x<sup>2</sup>－x－6＜0</span> 的解為何？",
   "options": [
    "x＜－2 或 x＞3",
    "－3＜x＜2",
    "x＜－3 或 x＞2",
    "－1＜x＜6",
    "－2＜x＜3"
   ],
   "answer": 4,
   "topic": "單元 11 多項式不等式",
   "level": "易",
   "explain": "因式分解：<span class='eq'>(x＋2)(x－3)＜0</span>。兩個因式異號，x 在兩根之間，解為 <span class='eq'>－2＜x＜3</span>，選 (E)。(A) 是 <span class='eq'>＞0</span> 的解；(B)、(C) 是把根的正負號弄反（分解成 <span class='eq'>(x－2)(x＋3)</span> 是錯的，展開是 <span class='eq'>x<sup>2</sup>＋x－6</span>）。"
  },
  {
   "section": "二、多選題（每題 6 分，共 24 分）",
   "type": "multi",
   "points": 6,
   "stem": "設 <span class='eq'>f(x)＝x<sup>3</sup>－2x<sup>2</sup>－5x＋6</span>，下列哪些選項正確？",
   "options": [
    "<span class='eq'>x－1</span> 是 f(x) 的因式",
    "<span class='eq'>x＋1</span> 是 f(x) 的因式",
    "f(x) 除以 <span class='eq'>x－2</span> 的餘式為 －4",
    "<span class='eq'>f(x)＝(x－1)(x＋2)(x－3)</span>",
    "方程式 <span class='eq'>f(x)＝0</span> 的三個根之和為 －2"
   ],
   "answer": [
    0,
    2,
    3
   ],
   "topic": "單元 8 多項式的除法原理",
   "level": "中",
   "explain": "(A) 對：<span class='eq'>f(1)＝1－2－5＋6＝0</span>，由因式定理 <span class='eq'>x－1</span> 是因式。(B) 錯：<span class='eq'>f(－1)＝－1－2＋5＋6＝8</span>，不是 0。(C) 對：<span class='eq'>f(2)＝8－8－10＋6＝－4</span>。(D) 對：<span class='eq'>(x－1)(x＋2)＝x<sup>2</sup>＋x－2</span>，再乘 <span class='eq'>x－3</span> 得 <span class='eq'>x<sup>3</sup>－2x<sup>2</sup>－5x＋6</span>。(E) 錯：三根是 1、－2、3，和為 2。"
  },
  {
   "type": "multi",
   "points": 6,
   "stem": "設 <span class='eq'>f(x)＝x<sup>2</sup>－4x＋1</span>，下列哪些選項正確？",
   "options": [
    "圖形的對稱軸為 <span class='eq'>x＝2</span>",
    "f(x) 的最小值為 －3",
    "在 <span class='eq'>0≤x≤5</span> 的範圍內，f(x) 的最大值為 1",
    "圖形與 x 軸交於兩點",
    "圖形可由 <span class='eq'>y＝x<sup>2</sup></span> 的圖形向右平移 2 單位、再向下平移 3 單位得到"
   ],
   "answer": [
    0,
    1,
    3,
    4
   ],
   "topic": "單元 9 一次與二次函數",
   "level": "易",
   "explain": "配方 <span class='eq'>f(x)＝(x－2)<sup>2</sup>－3</span>。(A) 對：對稱軸 <span class='eq'>x＝2</span>。(B) 對：開口向上，頂點 (2, －3) 是最低點。(C) 錯：比較兩端，<span class='eq'>f(0)＝1</span>、<span class='eq'>f(5)＝25－20＋1＝6</span>，最大值是 6；x＝5 離對稱軸比較遠。(D) 對：判別式 <span class='eq'>16－4＝12＞0</span>。(E) 對：<span class='eq'>(x－2)<sup>2</sup>－3</span> 就是 <span class='eq'>x<sup>2</sup></span> 右移 2、下移 3。"
  },
  {
   "type": "multi",
   "points": 6,
   "stem": "設 <span class='eq'>f(x)＝x<sup>3</sup>－3x<sup>2</sup>＋5x－2</span>，下列哪些選項正確？",
   "options": [
    "<span class='eq'>y＝f(x)</span> 圖形的對稱中心為 (1, 1)",
    "在 <span class='eq'>x＝1</span> 附近，<span class='eq'>y＝f(x)</span> 的圖形近似直線 <span class='eq'>y＝2x＋1</span>",
    "<span class='eq'>y＝f(x)</span> 的圖形與 x 軸恰交於一點",
    "<span class='eq'>y＝f(x)</span> 的圖形可由 <span class='eq'>y＝x<sup>3</sup>＋2x</span> 的圖形向左平移 1 單位、再向上平移 1 單位得到",
    "<span class='eq'>y＝f(x)</span> 的圖形對稱於直線 <span class='eq'>x＝1</span>"
   ],
   "answer": [
    0,
    2
   ],
   "topic": "單元 10 三次函數的圖形特徵",
   "level": "難",
   "explain": "用 <span class='eq'>x－1</span> 連續做綜合除法，得 <span class='eq'>f(x)＝(x－1)<sup>3</sup>＋2(x－1)＋1</span>。(A) 對：<span class='eq'>h＝－b/(3a)＝1</span>，<span class='eq'>f(1)＝1</span>。(B) 錯：在 <span class='eq'>x＝1</span> 附近近似 <span class='eq'>y＝2(x－1)＋1</span>，也就是 <span class='eq'>y＝2x－1</span>。(C) 對：<span class='eq'>y＝x<sup>3</sup>＋2x</span> 中 <span class='eq'>x<sup>3</sup></span> 和 <span class='eq'>2x</span> 都隨 x 增加而增加，所以 f(x) 一路遞增；又 <span class='eq'>f(0)＝－2＜0</span>、<span class='eq'>f(1)＝1＞0</span>，圖形只穿過 x 軸一次。(D) 錯：<span class='eq'>x</span> 換成 <span class='eq'>x－1</span> 是向右平移 1。(E) 錯：三次函數的圖形是對稱於點 (1, 1)，不是對稱於直線。"
  },
  {
   "type": "multi",
   "points": 6,
   "stem": "關於不等式 <span class='eq'>(x－1)<sup>2</sup>(x＋2)(x－4)＜0</span>，下列哪些選項正確？",
   "options": [
    "解為 <span class='eq'>－2＜x＜4</span>",
    "<span class='eq'>x＝1</span> 不是此不等式的解",
    "滿足此不等式的整數共有 4 個",
    "<span class='eq'>x＝－3</span> 是此不等式的解",
    "解可以用區間表示為 <span class='eq'>(－2, 1)∪(1, 4)</span>"
   ],
   "answer": [
    1,
    2,
    4
   ],
   "topic": "單元 11 多項式不等式",
   "level": "難",
   "explain": "<span class='eq'>(x－1)<sup>2</sup>≥0</span>，而 <span class='eq'>x＝1</span> 時整個式子等於 0，不小於 0，要排除；其他 x 的正負由 <span class='eq'>(x＋2)(x－4)</span> 決定。所以解是 <span class='eq'>(x＋2)(x－4)＜0</span> 且 <span class='eq'>x≠1</span>，即 <span class='eq'>－2＜x＜4</span> 但 <span class='eq'>x≠1</span>。(A) 錯：漏掉 <span class='eq'>x≠1</span>。(B) 對。(C) 對：整數有 －1、0、2、3 共 4 個。(D) 錯：代入得 <span class='eq'>16×(－1)×(－7)＝112＞0</span>。(E) 對：挖掉 1 的兩段區間。"
  },
  {
   "section": "三、填充題（每題 5 分，共 30 分）",
   "type": "fill",
   "points": 5,
   "stem": "利用綜合除法計算 <span class='eq'>(x<sup>3</sup>＋4x<sup>2</sup>－3x＋5)</span><wbr><span class='eq'>÷(x＋3)</span>，求商式與餘式。（多項式依降冪排列，例如 <span class='eq'>x^2-3x+1</span>）",
   "blanks": [
    "商式",
    "餘式"
   ],
   "answer": [
    "x^2+x-6",
    "23"
   ],
   "topic": "單元 8 多項式的除法原理",
   "level": "易",
   "explain": "除式 <span class='eq'>x＋3</span>，左邊放 －3。係數 1、4、－3、5：往下抄 1；<span class='eq'>1×(－3)＝－3</span>，<span class='eq'>4－3＝1</span>；<span class='eq'>1×(－3)＝－3</span>，<span class='eq'>－3－3＝－6</span>；<span class='eq'>－6×(－3)＝18</span>，<span class='eq'>5＋18＝23</span>。商式 <span class='eq'>x<sup>2</sup>＋x－6</span>，餘式 23。左邊放 3 是最常見的錯。"
  },
  {
   "type": "fill",
   "points": 5,
   "stem": "將 <span class='eq'>f(x)＝x<sup>3</sup>－3x<sup>2</sup>＋4x＋2</span> 表示成 <span class='eq'>a(x－2)<sup>3</sup>＋b(x－2)<sup>2</sup></span><wbr><span class='eq'>＋c(x－2)＋d</span> 的形式，求 a、b、c、d。（填數字即可）",
   "blanks": [
    "a",
    "b",
    "c",
    "d"
   ],
   "answer": [
    "1",
    "3",
    "4",
    "6"
   ],
   "topic": "單元 8 多項式的除法原理",
   "level": "中",
   "explain": "用 <span class='eq'>x－2</span> 連續做綜合除法。第一次：係數 1、－3、4、2，得商 1、－1、2，餘式 <span class='eq'>d＝6</span>（也就是 <span class='eq'>f(2)＝6</span>）。第二次：1、－1、2 除以 <span class='eq'>x－2</span>，得商 1、1，餘式 <span class='eq'>c＝4</span>。第三次：1、1 得商 1，餘式 <span class='eq'>b＝3</span>；剩下 <span class='eq'>a＝1</span>。第一次的餘式是常數項 d，順序不要寫反。"
  },
  {
   "type": "fill",
   "points": 5,
   "stem": "數線上兩點 A(－2)、B(10)，點 P 在線段 AB 上，且 <span class='eq'>AP:PB＝1:3</span>，求 P 點的坐標。（填數字即可）",
   "blanks": [
    "P 的坐標"
   ],
   "answer": [
    "1"
   ],
   "topic": "單元 9 一次與二次函數",
   "level": "易",
   "explain": "分點公式：<span class='eq'>P＝(3×(－2)＋1×10)÷4</span><wbr><span class='eq'>＝4÷4＝1</span>。也可以想成 AB 長 12，P 從 A 往 B 走全長的 <span class='fr'><span>1</span><span>4</span></span>，也就是 3，<span class='eq'>－2＋3＝1</span>。把比例乘錯邊會得到 7，那是靠近 B 的點。"
  },
  {
   "type": "fill",
   "points": 5,
   "stem": "二次函數 y＝f(x) 圖形的頂點為 (1, －8)，且通過點 (3, 0)。求圖形與 y 軸交點的 y 坐標，以及與 x 軸另一個交點的 x 坐標。（填數字即可）",
   "blanks": [
    "與 y 軸交點的 y 坐標",
    "另一個 x 軸交點的 x 坐標"
   ],
   "answer": [
    "-6",
    "-1"
   ],
   "topic": "單元 9 一次與二次函數",
   "level": "中",
   "explain": "設 <span class='eq'>f(x)＝a(x－1)<sup>2</sup>－8</span>，代 (3, 0)：<span class='eq'>4a－8＝0</span>，<span class='eq'>a＝2</span>。<span class='eq'>f(0)＝2－8＝－6</span>。另一個交點和 (3, 0) 對稱於 <span class='eq'>x＝1</span>，x 坐標是 <span class='eq'>2×1－3＝－1</span>；或解 <span class='eq'>2(x－1)<sup>2</sup>＝8</span>，<span class='eq'>x－1＝±2</span>，得 3 或 －1。"
  },
  {
   "type": "fill",
   "points": 5,
   "stem": "已知二次不等式 <span class='eq'>x<sup>2</sup>＋ax＋b＜0</span> 的解為 <span class='eq'>－1＜x＜4</span>，求 a、b。（填數字即可）",
   "blanks": [
    "a",
    "b"
   ],
   "answer": [
    "-3",
    "-4"
   ],
   "topic": "單元 11 多項式不等式",
   "level": "易",
   "explain": "首項係數 1 且解是兩根之間，所以 <span class='eq'>x<sup>2</sup>＋ax＋b＝(x＋1)(x－4)</span><wbr><span class='eq'>＝x<sup>2</sup>－3x－4</span>，<span class='eq'>a＝－3</span>、<span class='eq'>b＝－4</span>。常見的錯是寫成 <span class='eq'>(x－1)(x＋4)</span>，正負號反了。"
  },
  {
   "type": "fill",
   "points": 5,
   "stem": "下圖為三次函數 <span class='eq'>y＝f(x)＝x<sup>3</sup>＋bx<sup>2</sup></span><wbr><span class='eq'>＋cx＋d</span> 的圖形，與 x 軸交於 <span class='eq'>x＝－1</span>、1、3 三點。求圖形的對稱中心 (h, k)，以及圖形與 y 軸交點的 y 坐標。（填數字即可）",
   "blanks": [
    "h",
    "k",
    "與 y 軸交點的 y 坐標"
   ],
   "answer": [
    "1",
    "0",
    "3"
   ],
   "topic": "單元 10 三次函數的圖形特徵",
   "level": "中",
   "explain": "最高次項係數 1，三根已知，<span class='eq'>f(x)＝(x＋1)(x－1)(x－3)</span><wbr><span class='eq'>＝x<sup>3</sup>－3x<sup>2</sup>－x＋3</span>。<span class='eq'>h＝－b/(3a)＝3/3＝1</span>，<span class='eq'>k＝f(1)＝0</span>，對稱中心 (1, 0)（三個根也剛好對稱於 1）。y 截距 <span class='eq'>f(0)＝1×(－1)×(－3)＝3</span>。",
   "fig": "<svg viewBox='0 0 308 246' width='308' role='img' aria-label='三次函數圖形，與 x 軸交於 x 等於負 1、1、3'><path d='M22 123.2H286M279 119.2L286 123.2L279 127.2' fill='none' stroke='var(--mute)' stroke-width='1.3'/><path d='M101.2 224.4V22M97.2 29L101.2 22L105.2 29' fill='none' stroke='var(--mute)' stroke-width='1.3'/><text x='284' y='140.2' font-size='14' text-anchor='end' fill='var(--ink)' font-style='italic'>x</text><text x='109.2' y='34' font-size='14' text-anchor='start' fill='var(--ink)' font-style='italic'>y</text><text x='96.2' y='117.2' font-size='14' text-anchor='end' fill='var(--ink)' font-style='italic'>O</text><path d='M39.6 216.13L41.36 204.69L43.12 193.76L44.88 183.31L46.64 173.35L48.4 163.86L50.16 154.83L51.92 146.26L53.68 138.14L55.44 130.45L57.2 123.2L58.96 116.37L60.72 109.95L62.48 103.94L64.24 98.33L66 93.1L67.76 88.26L69.52 83.79L71.28 79.68L73.04 75.92L74.8 72.51L76.56 69.44L78.32 66.7L80.08 64.28L81.84 62.17L83.6 60.37L85.36 58.86L87.12 57.64L88.88 56.7L90.64 56.03L92.4 55.62L94.16 55.46L95.92 55.55L97.68 55.87L99.44 56.43L101.2 57.2L102.96 58.18L104.72 59.37L106.48 60.75L108.24 62.32L110 64.06L111.76 65.98L113.52 68.05L115.28 70.28L117.04 72.65L118.8 75.15L120.56 77.78L122.32 80.53L124.08 83.39L125.84 86.35L127.6 89.41L129.36 92.55L131.12 95.76L132.88 99.04L134.64 102.38L136.4 105.78L138.16 109.21L139.92 112.68L141.68 116.17L143.44 119.68L145.2 123.2L146.96 126.72L148.72 130.23L150.48 133.72L152.24 137.19L154 140.62L155.76 144.02L157.52 147.36L159.28 150.64L161.04 153.85L162.8 156.99L164.56 160.05L166.32 163.01L168.08 165.87L169.84 168.62L171.6 171.25L173.36 173.75L175.12 176.12L176.88 178.35L178.64 180.42L180.4 182.34L182.16 184.08L183.92 185.65L185.68 187.03L187.44 188.22L189.2 189.2L190.96 189.97L192.72 190.53L194.48 190.85L196.24 190.94L198 190.78L199.76 190.37L201.52 189.7L203.28 188.76L205.04 187.54L206.8 186.03L208.56 184.23L210.32 182.12L212.08 179.7L213.84 176.96L215.6 173.89L217.36 170.48L219.12 166.72L220.88 162.61L222.64 158.14L224.4 153.3L226.16 148.07L227.92 142.46L229.68 136.45L231.44 130.03L233.2 123.2L234.96 115.95L236.72 108.26L238.48 100.14L240.24 91.57L242 82.54L243.76 73.05L245.52 63.09L247.28 52.64L249.04 41.71L250.8 30.27' fill='none' stroke='var(--blue)' stroke-width='2.2' stroke-linejoin='round'/><circle cx='57.2' cy='123.2' r='3' fill='var(--ink)' stroke='var(--ink)' stroke-width='1.6'/><circle cx='145.2' cy='123.2' r='3' fill='var(--ink)' stroke='var(--ink)' stroke-width='1.6'/><circle cx='233.2' cy='123.2' r='3' fill='var(--ink)' stroke='var(--ink)' stroke-width='1.6'/><text x='64.2' y='141.2' font-size='14' text-anchor='start' fill='var(--ink)'>－1</text><text x='139.2' y='141.2' font-size='14' text-anchor='end' fill='var(--ink)'>1</text><text x='240.2' y='141.2' font-size='14' text-anchor='start' fill='var(--ink)'>3</text><text x='240.6' y='46.49' font-size='13' text-anchor='end' fill='var(--blue)'>y＝f(x)</text></svg>"
  },
  {
   "section": "四、計算題（每題 8 分，共 16 分）",
   "type": "calc",
   "points": 8,
   "stem": "已知 <span class='eq'>x－1</span> 和 <span class='eq'>x＋2</span> 都是 <span class='eq'>f(x)＝x<sup>3</sup>＋ax<sup>2</sup>＋bx－8</span> 的因式。<br>(1) 求 a、b。<br>(2) 求 f(x) 除以 <span class='eq'>x－2</span> 的餘式。<br>(3) 求方程式 <span class='eq'>f(x)＝0</span> 的第三個根。",
   "blanks": [
    "(1) a",
    "(1) b",
    "(2) 餘式",
    "(3) 第三個根"
   ],
   "answer": [
    "5",
    "2",
    "24",
    "-4"
   ],
   "topic": "單元 8 多項式的除法原理",
   "level": "中",
   "explain": "(1) 因式定理：<span class='eq'>f(1)＝1＋a＋b－8＝0</span>，得 <span class='eq'>a＋b＝7</span>；<span class='eq'>f(－2)＝－8＋4a－2b－8＝0</span>，得 <span class='eq'>2a－b＝8</span>。相加 <span class='eq'>3a＝15</span>，<span class='eq'>a＝5</span>、<span class='eq'>b＝2</span>。(2) <span class='eq'>f(2)＝8＋20＋4－8＝24</span>。(3) <span class='eq'>f(x)＝(x－1)(x＋2)(x＋4)</span>（展開可驗算：<span class='eq'>(x<sup>2</sup>＋x－2)(x＋4)</span><wbr><span class='eq'>＝x<sup>3</sup>＋5x<sup>2</sup>＋2x－8</span>），第三個根是 －4。"
  },
  {
   "type": "calc",
   "points": 8,
   "stem": "下圖為 <span class='eq'>y＝f(x)＝x<sup>2</sup>－2x－3</span> 與直線 <span class='eq'>y＝g(x)＝x＋1</span> 的圖形，兩圖形交於 A、B 兩點。<br>(1) 不等式 <span class='eq'>f(x)＜g(x)</span> 的解為 <span class='eq'>p＜x＜q</span>，求 p、q。<br>(2) 不等式 <span class='eq'>f(x)·g(x)≥0</span> 的解為「<span class='eq'>x＝r</span> 或 <span class='eq'>x≥s</span>」，求 r、s。",
   "blanks": [
    "(1) p",
    "(1) q",
    "(2) r",
    "(2) s"
   ],
   "answer": [
    "-1",
    "4",
    "-1",
    "3"
   ],
   "topic": "單元 11 多項式不等式",
   "level": "難",
   "explain": "(1) <span class='eq'>x<sup>2</sup>－2x－3＜x＋1</span>，移項 <span class='eq'>x<sup>2</sup>－3x－4＜0</span>，<span class='eq'>(x＋1)(x－4)＜0</span>，<span class='eq'>－1＜x＜4</span>；圖上就是拋物線在直線下方的那一段（A、B 之間）。(2) <span class='eq'>f(x)＝(x－3)(x＋1)</span>，所以 <span class='eq'>f(x)·g(x)＝(x－3)(x＋1)<sup>2</sup></span>。<span class='eq'>(x＋1)<sup>2</sup>≥0</span>：<span class='eq'>x＝－1</span> 時式子等於 0，符合 ≥0；<span class='eq'>x≠－1</span> 時要 <span class='eq'>x－3≥0</span>，即 <span class='eq'>x≥3</span>。解為 <span class='eq'>x＝－1</span> 或 <span class='eq'>x≥3</span>。常見的錯是漏掉 <span class='eq'>x＝－1</span>。",
   "fig": "<svg viewBox='0 0 309 262' width='309' role='img' aria-label='拋物線 y 等於 f(x) 與直線 y 等於 g(x) 交於 A、B 兩點'><path d='M22 161.4H287.2M280.2 157.4L287.2 161.4L280.2 165.4' fill='none' stroke='var(--mute)' stroke-width='1.3'/><path d='M103.6 239.6V22M99.6 29L103.6 22L107.6 29' fill='none' stroke='var(--mute)' stroke-width='1.3'/><text x='285.2' y='178.4' font-size='14' text-anchor='end' fill='var(--ink)' font-style='italic'>x</text><text x='111.6' y='34' font-size='14' text-anchor='start' fill='var(--ink)' font-style='italic'>y</text><text x='108.6' y='177.4' font-size='14' text-anchor='start' fill='var(--ink)' font-style='italic'>O</text><path d='M39 86.43L40.8 91.6L42.6 96.67L44.4 101.65L46.2 106.54L48 111.33L49.79 116.02L51.59 120.62L53.39 125.12L55.19 129.53L56.99 133.85L58.79 138.06L60.59 142.19L62.39 146.21L64.19 150.15L65.99 153.98L67.79 157.72L69.59 161.37L71.39 164.92L73.18 168.38L74.98 171.74L76.78 175.01L78.58 178.18L80.38 181.25L82.18 184.23L83.98 187.12L85.78 189.91L87.58 192.6L89.38 195.2L91.18 197.71L92.97 200.11L94.77 202.43L96.57 204.65L98.37 206.77L100.17 208.8L101.97 210.73L103.77 212.57L105.57 214.31L107.37 215.96L109.17 217.51L110.97 218.97L112.77 220.33L114.56 221.6L116.36 222.77L118.16 223.84L119.96 224.83L121.76 225.71L123.56 226.5L125.36 227.2L127.16 227.8L128.96 228.3L130.76 228.71L132.56 229.03L134.36 229.25L136.16 229.37L137.95 229.4L139.75 229.33L141.55 229.17L143.35 228.91L145.15 228.56L146.95 228.11L148.75 227.57L150.55 226.93L152.35 226.2L154.15 225.37L155.95 224.45L157.75 223.43L159.54 222.32L161.34 221.11L163.14 219.81L164.94 218.41L166.74 216.91L168.54 215.32L170.34 213.64L172.14 211.86L173.94 209.98L175.74 208.01L177.54 205.95L179.33 203.79L181.13 201.53L182.93 199.18L184.73 196.73L186.53 194.19L188.33 191.55L190.13 188.82L191.93 185.99L193.73 183.07L195.53 180.05L197.33 176.94L199.13 173.73L200.93 170.43L202.72 167.03L204.52 163.54L206.32 159.95L208.12 156.26L209.92 152.48L211.72 148.61L213.52 144.64L215.32 140.57L217.12 136.41L218.92 132.16L220.72 127.81L222.51 123.36L224.31 118.82L226.11 114.19L227.91 109.45L229.71 104.63L231.51 99.71L233.31 94.69L235.11 89.58L236.91 84.37L238.71 79.07L240.51 73.67L242.31 68.17L244.11 62.59L245.9 56.9L247.7 51.12L249.5 45.25L251.3 39.28L253.1 33.22L254.9 27.06' fill='none' stroke='var(--blue)' stroke-width='2.2' stroke-linejoin='round'/><path d='M22 185.2L154.6 118.9L287.2 52.6' fill='none' stroke='var(--red)' stroke-width='2.2' stroke-linejoin='round'/><circle cx='69.6' cy='161.4' r='3' fill='var(--ink)' stroke='var(--ink)' stroke-width='1.6'/><circle cx='239.6' cy='76.4' r='3' fill='var(--ink)' stroke='var(--ink)' stroke-width='1.6'/><text x='53.6' y='153.4' font-size='14' text-anchor='middle' fill='var(--ink)' font-weight='700'>A</text><text x='229.6' y='70.4' font-size='14' text-anchor='end' fill='var(--ink)' font-weight='700'>B</text><text x='246.9' y='31.1' font-size='13' text-anchor='end' fill='var(--blue)'>y＝f(x)</text><text x='23.7' y='204.35' font-size='13' text-anchor='start' fill='var(--red)'>y＝g(x)</text></svg>"
  }
 ]
};
