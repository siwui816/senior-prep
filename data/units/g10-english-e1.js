/* 英文（龍騰 英文1）第一次期中考範圍單元考：e1 Lesson 1、e2 Lesson 2、e3 Lesson 3、er1 Review 1。文章、句子全部自寫。 */
(function () {
  const S1 = '一、字彙（每題 5 分，共 30 分）', S2 = '二、文法（每題 5 分，共 20 分）', S4 = '四、拼字（每題 5 分，共 20 分）', S5 = '五、句型翻譯（每格分數平分，每題 5 分，共 10 分）';
  const S3C = '三、克漏字（每題 5 分，共 20 分）', S3R = '三、閱讀測驗（每題 5 分，共 20 分）';
  const SPELL = '依句意和中文提示，拼出完整的單字（含第一個字母）：<br>';
  const TR = '依中文意思，在空格內填入適當的英文，一格填一個字：<br>';
  const B = "<span class='blank'>　</span>";
  /* 拼字提示：第一個和最後一個字母，中間用底線；整段不斷行 */
  const sp = w => '<span class="spell">' + w.split('').map((c, i) => (i === 0 || i === w.length - 1) ? c : '_').join(' ') + '</span>';
  /* 選項：正解寫在第一個，at 是正解要放的位置（0 = A） */
  const put = (opts, at) => { const o = opts.slice(1); o.splice(at, 0, opts[0]); return {options: o, answer: at}; };
  const mk = (topic, list) => list.map(x => { const {o, at, ...r} = x; return Object.assign({topic, points: 5, type: o ? 'single' : 'fill'}, r, o ? put(o, at) : {}); });
  const T = (x, y, s, extra) => "<text x='" + x + "' y='" + y + "' text-anchor='middle' font-size='15' fill='var(--ink)'" + (extra || '') + ">" + s + "</text>";

  const T1 = 'Lesson 1 Firsts in Life';
  const T2 = 'Lesson 2 Goodbye, John';
  const T3 = 'Lesson 3 Do Animals Sleep like You and Me?';
  const TR1 = 'Review 1 When Shocked in Rome';

  (window.UNITS = window.UNITS || []).push(
  {grade: 10, subject: 'english', key: 'e1', exam: 1, no: 'Lesson 1', title: 'Firsts in Life',
    scope: '「第一次」經驗相關字彙與片語，連綴動詞＋形容詞、like＋名詞，過去進行式，used to',
    minutes: 20,
    passages: {p1: {title: 'A Summer Job at the Noodle Shop', html: "<p>Last summer, I got my first part-time job at a noodle shop near my home. On the first morning, I was so worried that I arrived thirty minutes <b>(1)</b> " + B + ". The owner, Mrs. Lin, showed me how to take orders and <b>(2)</b> " + B + " the tables. At noon, the shop was full of hungry customers. I was carrying two bowls of soup when I slipped and <b>(3)</b> " + B + " one of them on the floor. I thought Mrs. Lin would shout at me. <b>(4)</b> " + B + ", she just smiled and said, &quot;It happens to everyone. Just watch your step next time.&quot; Her kind words made me feel much better.</p>"}},
    note: {
      hook: '第一次上臺、第一次打工、第一次自己搭車，心情怎麼說？英文靠五個「感官連綴動詞」就能講得很生動，但它們後面接什麼，是段考最愛抓的地方。',
      fig: "<svg viewBox='0 0 340 170' xmlns='http://www.w3.org/2000/svg' aria-label='連綴動詞後面接什麼'><rect x='8' y='40' width='116' height='90' rx='8' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.5'/>" + T(66, 66, 'look　sound') + T(66, 90, 'smell　taste') + T(66, 114, 'feel') + "<line x1='124' y1='70' x2='158' y2='44' stroke='var(--ink)' stroke-width='1.5'/><line x1='124' y1='100' x2='158' y2='126' stroke='var(--ink)' stroke-width='1.5'/><rect x='160' y='12' width='172' height='60' rx='8' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1.5'/>" + T(246, 36, '＋ 形容詞', " font-weight='700'") + T(246, 60, 'sounds great') + "<rect x='160' y='98' width='172' height='60' rx='8' fill='var(--greensoft)' stroke='var(--ink)' stroke-width='1.5'/>" + T(246, 122, '＋ like ＋ 名詞', " font-weight='700'") + T(246, 146, 'looks like a star') + "</svg>",
      figcap: '感官連綴動詞：後面直接接形容詞；要接名詞，先加 like。',
      points: [
        '連綴動詞 look、sound、smell、taste、feel 後面接<b>形容詞</b>，不接副詞：The soup tastes salty.（這湯喝起來很鹹。）',
        '後面要接名詞時，先加 like：That cloud looks like a rabbit.（那朵雲看起來像兔子。）',
        'think／find (that)＋子句，that 可以省略：I think (that) the test was easy.',
        'used to＋原形動詞是「以前常常（現在不這樣了）」；be used to＋V-ing 是「習慣於」：I used to walk to school.／I am used to walking to school.',
        '主題相關好用片語：make sure (that)…（確定）、in person（親自）、let … down（讓……失望）、take … seriously（認真看待）、for the first time（第一次）。'
      ],
      mnemonic: '感官五兄弟 look、sound、smell、taste、feel：形容詞直接上，名詞要請 like 帶路。',
      trap: '中文說「聞起來很好」，英文不是 <s>smells well</s>，而是 smells <b>good</b>。連綴動詞後面是形容詞，看到 -ly 的副詞要小心。',
      joke: '第一次自己煮泡麵，媽媽嘗了一口說：It tastes … interesting. 形容詞用對了，但她的表情不太對。'
    },
    questions: mk(T1, [
      {section: S1, level: '易', stem: "It was Amy's first time speaking in front of the whole school, so she felt very ________. Her hands were shaking.", o: ['nervous', 'patient', 'curious', 'generous'], at: 2, explain: 'nervous 是「緊張的」，第一次在全校面前說話，手還在發抖，就是緊張。patient 有耐心的、curious 好奇的、generous 大方的，都和手發抖接不起來。'},
      {level: '中', stem: 'Working at a summer camp was a great ________ for Ben; he learned how to take care of children.', o: ['experience', 'experiment', 'expression', 'excuse'], at: 0, explain: 'experience 是「經驗、經歷」，在夏令營工作、學會照顧小孩，是很棒的經驗。experiment 實驗、expression 表達；表情、excuse 藉口，都不合句意。'},
      {level: '中', stem: "Thanks to her coach's ________, Mia didn't give up and finished her first race.", o: ['encouragement', 'entertainment', 'environment', 'equipment'], at: 3, explain: 'encouragement 是「鼓勵」，有教練的鼓勵才沒有放棄。entertainment 娛樂、environment 環境、equipment 設備，都不能讓人「不放棄」。'},
      {level: '易', stem: 'I will never ________ the day I rode a bike by myself; I still remember every detail.', o: ['forget', 'forgive', 'follow', 'forbid'], at: 1, explain: '後半句說「每個細節都還記得」，所以是「永遠不會忘記」那一天，用 forget。forgive 原諒、follow 跟隨、forbid 禁止，都不合句意。'},
      {level: '難', stem: 'Although Leo was afraid of water, he ________ his fear and learned to swim last summer.', o: ['overcame', 'overslept', 'overheard', 'overflowed'], at: 0, explain: 'overcome one\'s fear 是「克服恐懼」，overcame 是過去式。oversleep 睡過頭、overhear 無意中聽到、overflow（液體）滿出來，都不能接 his fear。'},
      {level: '中', stem: 'Before her first piano contest, Ivy practiced for hours every day to build up her ________.', o: ['confidence', 'conference', 'condition', 'conversation'], at: 3, explain: 'build up one\'s confidence 是「建立自信」，比賽前多練習就是為了更有信心。conference 會議、condition 狀況；條件、conversation 對話，都不合句意。'},
      {section: S2, level: '易', stem: 'The cake you baked smells ________. Can I have a piece?', o: ['wonderful', 'wonderfully', 'wonders', 'to wonder'], at: 1, explain: 'smell 在這裡是連綴動詞（聞起來……），後面接形容詞 wonderful。wonderfully 是副詞，不能放在連綴動詞後面；wonders、to wonder 是動詞形式。'},
      {level: '中', stem: 'In his new suit and tie, my brother looked ________ a real businessman on his first day of work.', o: ['like', 'as', 'alike', 'likely'], at: 2, explain: 'look 後面要接名詞（a real businessman）時，用 look like＋名詞「看起來像……」。as 不和 look 這樣搭配；alike 是「相像的」，後面不接名詞；likely 是「可能的」。'},
      {level: '中', stem: "When the teacher called my name, I ________ at my notes and didn't hear her.", o: ['was looking', 'look', 'have looked', 'am looking'], at: 0, explain: '老師叫我（過去某一刻）的時候，我「正在」看筆記，用過去進行式 was looking。look、am looking 是現在的時態；have looked 是現在完成式，不和 when＋過去式這樣連用。'},
      {level: '難', stem: 'Sam ________ feel shy on stage, but now he enjoys performing.', o: ['used to', 'was used to', 'is used to', 'uses to'], at: 3, explain: 'used to＋原形動詞表示「以前常常……（現在不是了）」，和後面的 but now 對比。be used to 是「習慣於」，後面要接 V-ing 或名詞，不能接原形 feel；沒有 uses to 這種寫法。'},
      {section: S3C, level: '易', passage: 'p1', stem: '文章中的空格 (1) 應該填入哪一個？', o: ['early', 'late', 'long', 'fast'], at: 1, explain: '因為很擔心，所以「提早」三十分鐘到，用 early。late 是遲到，和「太擔心」的心情相反；long、fast 不能這樣修飾 arrived thirty minutes。'},
      {level: '中', passage: 'p1', stem: '文章中的空格 (2) 應該填入哪一個？', o: ['clean', 'cleaned', 'cleaning', 'cleans'], at: 3, explain: 'how to 後面接原形動詞，and 連接兩個對等的原形：how to take orders and (to) clean the tables。cleaned、cleaning、cleans 都和 take 的形式不對等。'},
      {level: '易', passage: 'p1', stem: '文章中的空格 (3) 應該填入哪一個？', o: ['dropped', 'raised', 'ordered', 'tasted'], at: 0, explain: '端著湯時滑了一下，結果把一碗「掉」在地上，用 drop 的過去式 dropped。raise 舉起、order 點餐、taste 品嘗，都不會是滑倒的結果。'},
      {level: '中', passage: 'p1', stem: '文章中的空格 (4) 應該填入哪一個？', o: ['Instead', 'Otherwise', 'Moreover', 'As usual'], at: 2, explain: '前一句以為老闆會罵人，後一句卻是她只是微笑，和預期相反，用 Instead（反而、結果卻）。Otherwise 否則、Moreover 此外，都接不上這個轉折；As usual 是「和平常一樣」，但這是作者第一天上班，談不上平常。'},
      {section: S4, level: '易', stem: SPELL + 'My trip to the beach with Grandpa is my happiest childhood ' + sp('memory') + '.（回憶）', answer: ['memory'], say: 'memory', explain: '回憶是 memory，共 6 個字母；複數是 memories。動詞是 memorize（背起來）。'},
      {level: '中', stem: SPELL + 'Learning to cook for the whole family was a big ' + sp('challenge') + ' for me, but I did it.（挑戰）', answer: ['challenge'], say: 'challenge', explain: '挑戰是 challenge，共 9 個字母，中間有兩個 l，字尾是 -ge。'},
      {level: '難', stem: SPELL + 'I called my new teacher by the wrong name and felt really ' + sp('embarrassed') + '.（尷尬的）', answer: ['embarrassed'], say: 'embarrassed', explain: '尷尬的是 embarrassed，共 11 個字母，注意有兩個 r 和兩個 s。人「感到」尷尬用 -ed；事情「令人」尷尬用 embarrassing。'},
      {level: '易', stem: SPELL + "The kids were so " + sp('excited') + " about their first plane ride that they couldn't sleep.（興奮的）", answer: ['excited'], say: 'excited', explain: '興奮的是 excited，共 7 個字母。人「感到」興奮用 excited；事情「令人」興奮用 exciting。'},
      {section: S5, level: '易', stem: TR + '出門前要確定你有帶鑰匙。<br>____ ____ (that) you have your keys before you go out.', answer: ['Make|Be', 'sure|certain'], blanks: ['第一格', '第二格'], explain: '「確定……」是 make sure (that)＋子句：Make sure (that) you have your keys before you go out. 寫 Be sure、Make certain 也可以。'},
      {level: '中', stem: TR + '我不想讓我的父母失望。<br>I don\'t want to ____ my parents ____.', answer: ['let', 'down'], blanks: ['第一格', '第二格'], explain: '「讓某人失望」是 let＋人＋down：I don\'t want to let my parents down. 受詞放在 let 和 down 中間。'}
    ])},

  {grade: 10, subject: 'english', key: 'e2', exam: 1, no: 'Lesson 2', title: 'Goodbye, John',
    scope: '手機與科技使用相關字彙，現在完成式（for／since、have gone to）、It is＋形容詞＋for／of＋人＋to V、動名詞當主詞',
    minutes: 20,
    passages: {p2: {title: 'A Weekend Offline', html: "<p>Last Friday night, Ken's phone fell into the sink and stopped working. The repair shop told him it would take three days to fix. At first, Ken felt lost. He kept reaching into his pocket, but nothing was there.</p><p>On Saturday, with no videos to watch, he took his dog to the riverside park and ran into an old classmate. They talked for an hour. That evening, he helped his father cook dinner for the first time, and the whole family laughed at his burned eggs. On Sunday, he finally finished the novel on his desk. He started it months ago.</p><p>When Ken got his phone back on Monday, there were 212 unread messages. Surprisingly, he was in no hurry to read them. &quot;I still need my phone,&quot; he said, &quot;but now I know it doesn't need me every minute.&quot;</p>"}},
    note: {
      hook: '「我用這支手機三年了」「他去日本了」，中文一個「了」就解決，英文卻要搬出現在完成式。這一張把 for、since、been、gone 一次分清楚。',
      fig: "<svg viewBox='0 0 340 160' xmlns='http://www.w3.org/2000/svg' aria-label='現在完成式的時間軸'>" + T(170, 22, 'have／has ＋ 過去分詞', " font-weight='700'") + "<line x1='20' y1='92' x2='318' y2='92' stroke='var(--ink)' stroke-width='1.5'/><path d='M318 92 l-9 -5 v10 z' fill='var(--ink)'/><line x1='60' y1='92' x2='280' y2='92' stroke='var(--blue)' stroke-width='7'/><circle cx='60' cy='92' r='7' fill='var(--red)'/><line x1='280' y1='80' x2='280' y2='104' stroke='var(--ink)' stroke-width='2'/><text x='40' y='68' font-size='15' fill='var(--ink)'>since ＋ 起點（since Monday）</text>" + T(170, 122, 'for ＋ 一段時間（for two hours）') + T(60, 148, '過去') + T(280, 148, '現在') + "</svg>",
      figcap: '紅點是開始的時間點（since），藍色長條是持續的長度（for）。',
      points: [
        '現在完成式 have／has＋過去分詞：表示從過去持續到現在的事，或到現在為止的經驗。',
        'for＋一段時間（for three days）；since＋過去的時間點或過去式子句（since last week、since I was ten）。',
        'have been to 是「去過」（人已經回來）；have gone to 是「去了」（人還在那裡）：Amy has been to Tainan twice.／Amy has gone to Tainan, so she can\'t come today.',
        'It is＋形容詞＋for＋人＋to V：It is easy for Amy to make friends. 形容詞是在評論這個人的為人（kind、nice、polite、rude）時，for 改成 of：It was nice of him to wait for me.',
        '動名詞（V-ing）當主詞，動詞用單數：Playing online games is fun.'
      ],
      mnemonic: 'for 量長度，since 找起點；been 去過回來了，gone 去了還沒回。',
      trap: '一下子就結束的動作（leave、die、borrow）不能和 for／since 連用。「他離開一小時了」不是 <s>He has left for an hour.</s>，要換成表示狀態的說法：He has been away for an hour.',
      joke: '手機說它已經陪你 for three years，since 你國中畢業。你卻每天問它：「你怎麼又沒電了？」'
    },
    questions: mk(T2, [
      {section: S1, level: '易', stem: 'Tom is ________ to online games. He plays them for more than six hours every day.', o: ['addicted', 'polite', 'similar', 'grateful'], at: 0, explain: 'be addicted to 是「對……上癮、沉迷於……」，每天玩六小時以上就是沉迷。polite 有禮貌的、similar 相似的、grateful 感激的，都和第二句接不起來。'},
      {level: '中', stem: "The loud music from next door ________ me, so I couldn't focus on my homework.", o: ['distracted', 'protected', 'connected', 'respected'], at: 3, explain: 'distract 是「使分心」，隔壁音樂太大聲讓我分心，所以無法專心寫作業。protect 保護、connect 連接、respect 尊敬，都不會造成無法專心。'},
      {level: '易', stem: 'Smartphones are ________ because we can use them to pay bills, take photos, and find our way.', o: ['convenient', 'useless', 'ancient', 'invisible'], at: 1, explain: 'convenient 是「方便的」，一支手機可以繳費、拍照、找路，所以很方便。useless 沒用的，和後面的理由相反；ancient 古老的、invisible 看不見的，都不合句意。'},
      {level: '中', stem: 'Looking at a screen in the dark for a long time may ________ your eyes.', o: ['harm', 'heal', 'hide', 'hire'], at: 2, explain: 'harm 是「傷害」，在暗處長時間看螢幕可能傷眼睛。heal 治癒，意思相反；hide 藏、hire 僱用，都不合句意。'},
      {level: '難', stem: 'Mr. Wu ________ his students to turn off their phones before the test began.', o: ['reminded', 'remained', 'removed', 'repeated'], at: 3, explain: 'remind＋人＋to V 是「提醒某人去做……」。remain 是「保持、留下」，後面不接人當受詞；remove 移除、repeat 重複，也不能接「人＋to V」。'},
      {level: '中', stem: 'My phone is out of power. May I ________ your charger for a few minutes?', o: ['borrow', 'lend', 'spend', 'offer'], at: 1, explain: 'borrow 是「借入」，主詞 I 是向別人借東西的人。lend 是「借出」，要說 Could you lend me your charger?；spend 是花（時間、金錢）；offer 是提供，都不合句意。'},
      {section: S2, level: '易', stem: 'My sister ________ her phone for two years, and it still works well.', o: ['has had', 'has', 'had', 'is having'], at: 2, explain: '從兩年前到現在一直擁有，而且後面說現在還很好用，用現在完成式 has had。has 是現在簡單式，不和 for two years 連用表示持續；had 是過去式，表示現在已經沒有了；have 當「擁有」時不用進行式。'},
      {level: '中', stem: 'It is very kind ________ you to lend me your phone.', o: ['of', 'for', 'to', 'with'], at: 1, explain: 'kind 是在說「你這個人」很好心，句型是 It is kind of＋人＋to V。形容事情本身（easy、hard、important）才用 for＋人。'},
      {level: '中', stem: '________ too much time on social media makes it hard to finish your homework.', o: ['Spending', 'Spend', 'Spent', 'Spends'], at: 0, explain: '句子的動詞是 makes，前面整段是主詞，動詞當主詞要改成動名詞 Spending。Spend、Spends 是動詞，一個句子不能有兩個主要動詞；Spent 是過去式或過去分詞。'},
      {level: '難', stem: "A: Where is Dad?<br>B: He ________ the supermarket. He'll come back in an hour.", o: ['has gone to', 'has been to', 'goes to', 'was going to'], at: 3, explain: '爸爸現在不在、一小時後才回來，表示「去了還沒回來」，用 has gone to。has been to 是「去過（已經回來）」；goes to 是習慣；was going to 是「當時正要去」。'},
      {section: S3R, level: '易', passage: 'p2', stem: 'What is the passage mainly about?', o: ['A boy who spent a few days without his phone.', 'The best way to fix a broken phone.', 'Why dogs need exercise every day.', 'How to cook eggs for a family dinner.'], at: 1, wide: true, explain: '全文在講 Ken 的手機送修，他過了沒有手機的幾天，並有了新的體會。修手機的方法、狗需要運動、煎蛋的做法，文章都沒有說明。'},
      {level: '易', passage: 'p2', stem: "Why couldn't Ken use his phone over the weekend?", o: ['It was at the repair shop.', 'He lost it in the park.', 'His father took it away from him.', 'He lent it to an old classmate.'], at: 0, wide: true, explain: '第一段說手機掉進水槽壞了，店家說要修三天，所以週末手機在維修店。文章沒有說手機弄丟、被爸爸沒收或借給同學。'},
      {level: '中', passage: 'p2', stem: 'Which of the following did Ken NOT do during the weekend?', o: ['He watched videos online.', 'He walked his dog in a park.', 'He cooked with his father.', 'He read a novel.'], at: 3, wide: true, explain: '第二段說 with no videos to watch（沒有影片可看），所以他沒有上網看影片。遛狗、和爸爸一起煮晚餐、把小說讀完，文章都有寫。'},
      {level: '難', passage: 'p2', stem: 'What did Ken mean when he said, &quot;it doesn\'t need me every minute&quot;?', o: ['He does not have to check his phone all the time.', 'His phone can work without being charged.', 'He plans to sell his phone and buy a new one.', 'His phone is too old to receive messages.'], at: 2, wide: true, explain: '拿回手機後他並不急著看未讀訊息，可見他體會到不必時時刻刻盯著手機。充電、賣手機、手機太舊，文章都沒有提到；而且他說 I still need my phone，並沒有要換掉它。'},
      {section: S4, level: '易', stem: SPELL + "My phone's " + sp('battery') + ' is almost dead. I need to charge it.（電池）', answer: ['battery'], say: 'battery', explain: '電池是 battery，共 7 個字母，中間有兩個 t；複數是 batteries。'},
      {level: '易', stem: SPELL + 'Checking your phone during meals is a bad ' + sp('habit') + '.（習慣）', answer: ['habit'], say: 'habit', explain: '習慣是 habit，共 5 個字母；a bad habit 是「壞習慣」。'},
      {level: '中', stem: SPELL + 'With smartphones, people can easily ' + sp('communicate') + ' with friends in other countries.（溝通）', answer: ['communicate'], say: 'communicate', explain: '溝通是 communicate，共 11 個字母，注意有兩個 m；名詞是 communication。'},
      {level: '中', stem: SPELL + 'Please pay ' + sp('attention') + ' to the road when you are riding a scooter.（注意）', answer: ['attention'], say: 'attention', explain: '注意是 attention，共 9 個字母，有兩個 t；pay attention to 是「注意……」。'},
      {section: S5, level: '中', stem: TR + '我們從小學就認識彼此了。<br>We ____ ____ each other ____ elementary school.', answer: ['have', 'known', 'since'], blanks: ['第一格', '第二格', '第三格'], explain: '從過去一直到現在，用現在完成式 have＋過去分詞，know 的過去分詞是 known；elementary school 是開始的時間點，用 since：We have known each other since elementary school.'},
      {level: '易', stem: TR + '對我來說，早起很困難。<br>____ is hard ____ me ____ get up early.', answer: ['It', 'for', 'to'], blanks: ['第一格', '第二格', '第三格'], explain: 'It is＋形容詞＋for＋人＋to V：It is hard for me to get up early. It 是虛主詞，真正的主詞是後面的 to get up early；hard 形容的是事情，所以用 for。'}
    ])},

  {grade: 10, subject: 'english', key: 'e3', exam: 1, no: 'Lesson 3', title: 'Do Animals Sleep like You and Me?',
    scope: '動物與睡眠相關字彙，原級、比較級、最高級，although，間接問句',
    minutes: 20,
    passages: {p3: {title: 'Half Awake in the Sea', html: "<p>Have you ever seen a dolphin sleep? People close both eyes and lie still for hours, but dolphins cannot do that. They have to swim up to the surface to <b>(1)</b> " + B + ", or they will die. So how do they rest? Scientists have found that a dolphin lets only half of its brain sleep at a time. The <b>(2)</b> " + B + " half stays awake to control its body and watch for danger. During this time, one of its eyes is usually closed <b>(3)</b> " + B + " its second eye stays open. After some time, the two halves change roles. In this way, dolphins can get the rest they need <b>(4)</b> " + B + " stopping completely.</p>"}},
    note: {
      hook: '誰睡得久、誰跑得快、誰最高？只要在比，就會用到原級、比較級、最高級。三個等級各有固定的搭檔，認清楚就不會寫錯。',
      fig: "<svg viewBox='0 0 340 160' xmlns='http://www.w3.org/2000/svg' aria-label='原級、比較級、最高級'><rect x='6' y='6' width='104' height='148' rx='8' fill='var(--paper)' stroke='var(--line)' stroke-width='1.5'/><rect x='118' y='6' width='104' height='148' rx='8' fill='var(--paper)' stroke='var(--line)' stroke-width='1.5'/><rect x='230' y='6' width='104' height='148' rx='8' fill='var(--paper)' stroke='var(--line)' stroke-width='1.5'/>" + T(58, 28, '原級', " font-weight='700'") + T(170, 28, '比較級', " font-weight='700'") + T(282, 28, '最高級', " font-weight='700'") + "<rect x='34' y='66' width='18' height='54' fill='var(--blue)'/><rect x='64' y='66' width='18' height='54' fill='var(--blue)'/><rect x='146' y='48' width='18' height='72' fill='var(--green)'/><rect x='176' y='84' width='18' height='36' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1'/><rect x='250' y='84' width='16' height='36' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1'/><rect x='274' y='42' width='16' height='78' fill='var(--red)'/><rect x='298' y='66' width='16' height='54' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1'/><line x1='20' y1='120' x2='96' y2='120' stroke='var(--ink)' stroke-width='1.5'/><line x1='132' y1='120' x2='208' y2='120' stroke='var(--ink)' stroke-width='1.5'/><line x1='242' y1='120' x2='322' y2='120' stroke='var(--ink)' stroke-width='1.5'/>" + T(58, 144, 'as fast as') + T(170, 144, 'faster than') + T(282, 144, 'the fastest') + "</svg>",
      figcap: '兩個一樣用 as…as；兩個比用 -er than；三個以上選第一名用 the -est。',
      points: [
        '原級：as＋形容詞／副詞＋as「和……一樣」；否定是 not as…as「不如……」：My dog is not as big as yours.',
        '比較級：短字加 -er，長字用 more，後面接 than。要說「……得多」用 much、a lot、even，不能用 very：A horse is much faster than a pig.',
        '最高級：the＋-est 或 the most，後面常接範圍，in＋地方或團體、of＋複數名詞：The cheetah is the fastest animal on land.／Rex is the oldest of the three dogs.',
        '不規則變化要背：good／well–better–best、bad–worse–worst、many／much–more–most、little–less–least。',
        '間接問句放在句子裡，要改成「疑問詞＋主詞＋動詞」的順序，不再用 do／does／did：Tell me what the cat is eating.'
      ],
      mnemonic: '一樣 as…as，兩個比 -er than，三個以上 the -est；範圍是地方用 in，是一群用 of。',
      trap: 'more 和 -er 不能一起用：<s>more faster</s> 是錯的。另外 although 和 but 不能放在同一句：Although it was late, the owl was still awake.（後面不要再加 but）',
      joke: '樹懶聽到別人說牠是 the slowest animal，想了很久才決定生氣，可是那時候大家已經回家了。'
    },
    questions: mk(T3, [
      {section: S1, level: '易', stem: 'Bats are ________ at night and rest during the day.', o: ['active', 'asleep', 'absent', 'afraid'], at: 3, explain: 'active 是「活躍的、活動中的」，和後面 rest during the day（白天休息）相對。asleep 是睡著的，這樣晚上和白天都在休息，不合理；absent 缺席的、afraid 害怕的，都不合句意。'},
      {level: '易', stem: 'The mother bear stayed close to her babies to ________ them from danger.', o: ['protect', 'produce', 'promise', 'pretend'], at: 1, explain: 'protect A from B 是「保護 A 不受 B 傷害」，母熊待在小熊旁邊是為了保護牠們。produce 生產、promise 承諾、pretend 假裝，都不能這樣用。'},
      {level: '中', stem: 'Scientists ________ the sleeping cats with a camera all night to learn about their habits.', o: ['observed', 'obeyed', 'offered', 'ordered'], at: 0, explain: 'observe 是「觀察」，科學家整晚用攝影機觀察睡著的貓，來了解牠們的習性。obey 服從、offer 提供、order 命令；訂購，都不合句意。'},
      {level: '中', stem: 'After running around the yard all afternoon, the puppy was ________ and fell asleep right away.', o: ['exhausted', 'excellent', 'expensive', 'exact'], at: 2, explain: 'exhausted 是「筋疲力盡的」，跑了一下午所以累到馬上睡著。excellent 極好的、expensive 昂貴的、exact 精確的，都不能說明為什麼馬上睡著。'},
      {level: '難', stem: "Sea otters often wrap themselves in seaweed when they sleep so that they won't ________ away.", o: ['drift', 'dive', 'dig', 'dry'], at: 1, explain: 'drift away 是「漂走」，海獺睡覺時把自己纏在海藻裡，才不會被水帶走。dive 潛水、dig 挖、dry 弄乾，都和纏住海藻的目的無關。'},
      {level: '中', stem: 'In a storm, small animals look for ________ under rocks or in holes in trees.', o: ['shelter', 'shadow', 'shoulder', 'shower'], at: 3, explain: 'shelter 是「躲避的地方、遮蔽」，look for shelter 是「找地方躲」。shadow 影子、shoulder 肩膀、shower 陣雨；淋浴，都不是暴風雨中動物要找的東西。'},
      {section: S2, level: '易', stem: 'My cat sleeps much ________ than I do.', o: ['longer', 'long', 'longest', 'more long'], at: 0, explain: '後面有 than，要用比較級；long 是短字，比較級是 longer，前面的 much 用來加強。long 是原級；longest 是最高級；long 不用 more 來變比較級。'},
      {level: '中', stem: 'My cat Momo sleeps the ________ of all my pets.', o: ['most', 'more', 'much', 'many'], at: 2, explain: 'of all my pets 表示在三者以上的範圍裡比，要用最高級；much 的最高級是 most，sleep the most 是「睡得最多」。more 是比較級；much、many 是原級。'},
      {level: '中', stem: '________ whales live in the sea, they are not fish.', o: ['Although', 'Because', 'If', 'Unless'], at: 3, explain: '「住在海裡」和「不是魚」是相反的兩件事，用 Although（雖然）。Because 表示原因、If 表示條件、Unless 是「除非」，放進去邏輯都不通。'},
      {level: '難', stem: 'Do you know ________?', o: ['where the birds sleep at night', 'where do the birds sleep at night', 'where the birds sleeps at night', 'where sleep the birds at night'], at: 1, wide: true, explain: '疑問句放進 Do you know 後面變成間接問句，順序是「疑問詞＋主詞＋動詞」：where the birds sleep，不再用助動詞 do，也不倒裝。the birds 是複數，動詞用 sleep，不加 s。'},
      {section: S3C, level: '易', passage: 'p3', stem: '文章中的空格 (1) 應該填入哪一個？', o: ['breathe', 'hunt', 'play', 'hide'], at: 2, explain: '後面說「不然會死」，所以游到水面是為了「呼吸」，用 breathe。hunt 打獵、play 玩、hide 躲藏，不做也不會馬上有生命危險，而且不必到水面才能做。'},
      {level: '中', passage: 'p3', stem: '文章中的空格 (2) 應該填入哪一個？', o: ['other', 'another', 'others', 'else'], at: 0, explain: '腦只有兩半，一半睡了，剩下特定的「另一半」用 the other。another 是不特定的「另一個」，前面不加 the；others 是代名詞，後面不接名詞；else 要放在 something、someone 這類字後面。'},
      {level: '中', passage: 'p3', stem: '文章中的空格 (3) 應該填入哪一個？', o: ['while', 'so', 'if', 'or'], at: 1, explain: 'while 可以表示兩件事的對比（而……）：一隻眼睛通常閉著，而另一隻睜著。so 所以、if 如果、or 或者，放進去意思都不通。'},
      {level: '易', passage: 'p3', stem: '文章中的空格 (4) 應該填入哪一個？', o: ['without', 'by', 'for', 'against'], at: 3, explain: 'without＋V-ing 是「不必……、沒有……」：海豚不用完全停下來，也能得到需要的休息。by stopping 是「藉由停下來」，和前文牠們不能停下來相反；for、against 意思不通。'},
      {section: S4, level: '易', stem: SPELL + 'The small fish hid in the rocks when it saw its ' + sp('enemy') + ', a hungry shark.（敵人）', answer: ['enemy'], say: 'enemy', explain: '敵人是 enemy，共 5 個字母；複數是 enemies。'},
      {level: '中', stem: SPELL + 'Polar bears have thick fur to help them ' + sp('survive') + ' the cold winter.（存活；撐過）', answer: ['survive'], say: 'survive', explain: '存活是 survive，共 7 個字母；survive the winter 是「撐過冬天」。名詞是 survival。'},
      {level: '中', stem: SPELL + 'The bird built a soft and ' + sp('comfortable') + ' nest for its babies.（舒適的）', answer: ['comfortable'], say: 'comfortable', explain: '舒適的是 comfortable，共 11 個字母，由 comfort 加 -able 組成。'},
      {level: '難', stem: SPELL + 'The blue whale is the largest ' + sp('creature') + ' on Earth.（生物）', answer: ['creature'], say: 'creature', explain: '生物是 creature，共 8 個字母，和 create（創造）同一個字根，注意中間是 ea。'},
      {section: S5, level: '易', stem: TR + '這隻小狗跟那隻貓一樣安靜。<br>The puppy is ____ quiet ____ the cat.', answer: ['as', 'as'], blanks: ['第一格', '第二格'], explain: '「和……一樣……」是 as＋形容詞原級＋as：The puppy is as quiet as the cat.'},
      {level: '易', stem: TR + '長頸鹿是世界上最高的動物。<br>The giraffe is ____ ____ animal ____ the world.', answer: ['the', 'tallest', 'in'], blanks: ['第一格', '第二格', '第三格'], explain: '最高級前面加 the，tall 的最高級是 tallest；範圍是地方（the world），介系詞用 in：The giraffe is the tallest animal in the world.'}
    ])},

  {grade: 10, subject: 'english', key: 'er1', exam: 1, no: 'Review 1', title: 'When Shocked in Rome',
    scope: 'Lesson 1–3 主題字彙總複習，轉承詞（因果、對比），現在完成式、be used to、too…to、as soon as，看表格的閱讀',
    minutes: 20,
    passages: {pr1: {title: 'A Class Sleep Survey', html: "<p>Ms. Lin's class did a survey about sleep. For one week, four students wrote down how long they used their phones in bed and how many hours they slept each night. The table shows their average results.</p><table><tr><th>Name</th><th>Phone in bed</th><th>Sleep</th><th>First class</th></tr><tr><td>Amy</td><td>0 min</td><td>8.5 hr</td><td>fresh</td></tr><tr><td>Ben</td><td>30 min</td><td>7.5 hr</td><td>OK</td></tr><tr><td>Cindy</td><td>90 min</td><td>6 hr</td><td>sleepy</td></tr><tr><td>Dan</td><td>150 min</td><td>5 hr</td><td>very sleepy</td></tr></table><p>After the survey, the class agreed to try a new rule for a week: no phones after 10 p.m.</p>"}},
    note: {
      hook: '文章讀得懂每個字，卻不知道作者接下來要轉彎還是直走？看路標就對了。轉承詞就是文章裡的路標，段考克漏字和閱讀都靠它。',
      fig: "<svg viewBox='0 0 340 178' xmlns='http://www.w3.org/2000/svg' aria-label='四類轉承詞'><rect x='6' y='6' width='160' height='80' rx='8' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.5'/><rect x='174' y='6' width='160' height='80' rx='8' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1.5'/><rect x='6' y='92' width='160' height='80' rx='8' fill='var(--greensoft)' stroke='var(--ink)' stroke-width='1.5'/><rect x='174' y='92' width='160' height='80' rx='8' fill='var(--redsoft)' stroke='var(--ink)' stroke-width='1.5'/>" + T(86, 28, '因果（所以）', " font-weight='700'") + T(86, 52, 'As a result') + T(86, 74, 'Therefore') + T(254, 28, '轉折、對比', " font-weight='700'") + T(254, 52, 'However') + T(254, 74, 'On the other hand') + T(86, 114, '舉例', " font-weight='700'") + T(86, 138, 'For example') + T(86, 160, 'For instance') + T(254, 114, '補充', " font-weight='700'") + T(254, 138, 'In addition') + T(254, 160, 'Besides') + "</svg>",
      figcap: '四種路標：因果、轉折對比、舉例、補充。',
      points: [
        '轉承詞是副詞，用來接兩個「句子」：前面是句號（或分號），後面加逗號。It rained hard. As a result, the game was canceled.',
        '四大類：因果 As a result、Therefore；轉折與對比 However、On the other hand；舉例 For example、For instance；補充 In addition、Besides。',
        '連接詞（and、but、so、because、although）才能把兩個子句接成一句：It rained hard, so the game was canceled.',
        'although 和 but 只能選一個，because 和 so 也只能選一個：Although the bag was cheap, it lasted for years.',
        '作答時先看空格前後兩句的關係（原因和結果？相反？例子？再加一點？），再選路標。'
      ],
      mnemonic: '先判斷前後關係，再選路標：所以 Therefore、可是 However、例如 For example、還有 In addition。',
      trap: 'However 不是連接詞，不能只用逗號接兩個句子。<s>I was tired, however I kept reading.</s> 要寫成 I was tired. However, I kept reading. 或 I was tired, but I kept reading.',
      joke: '作文每一句都用 However 開頭，老師的評語只有一句：However, please stop.'
    },
    questions: mk(TR1, [
      {section: S1, level: '易', stem: 'Remember to ________ your alarm clock before you go to bed, or you may be late tomorrow.', o: ['set', 'sit', 'sell', 'send'], at: 1, explain: 'set an alarm clock 是「設定鬧鐘」，睡前設好鬧鐘才不會遲到。sit 坐、sell 賣、send 寄送，都不是對鬧鐘做的事。'},
      {level: '易', stem: 'Jenny felt ________ when she won first prize in the speech contest. Her parents were also happy for her.', o: ['proud', 'guilty', 'upset', 'bored'], at: 2, explain: 'proud 是「驕傲的、自豪的」，得到第一名當然覺得光榮，後面的 also 也表示她自己是開心的。guilty 內疚的、upset 難過的、bored 無聊的，都和得獎的心情不合。'},
      {level: '中', stem: 'The teacher asked us to ________ our phones to silent mode during the exam.', o: ['switch', 'stretch', 'scratch', 'search'], at: 0, explain: 'switch A to B 是「把 A 切換成 B」，考試時把手機切換成靜音模式。stretch 伸展、scratch 抓、search 搜尋，都不能和 to silent mode 搭配。'},
      {level: '易', stem: 'Owls have large eyes, so they can see ________ in the dark.', o: ['clearly', 'sadly', 'loudly', 'politely'], at: 3, explain: 'clearly 是「清楚地」，眼睛大所以在暗處也看得清楚。sadly 難過地、loudly 大聲地、politely 有禮貌地，都不能用來形容「看」得如何。'},
      {level: '難', stem: 'A lack of sleep can ________ your memory and make it hard to learn new things.', o: ['affect', 'effect', 'afford', 'offer'], at: 2, explain: 'affect 是動詞「影響」，can 後面要接原形動詞。effect 通常當名詞（影響、效果），要說 have an effect on；afford 負擔得起、offer 提供，都不合句意。'},
      {level: '中', stem: 'Moving to a new city was hard at first, but Kevin quickly ________ to his new life.', o: ['adjusted', 'admired', 'advised', 'added'], at: 0, explain: 'adjust to 是「適應」，一開始很辛苦，但很快就適應了新生活。admire 欽佩、advise 建議，後面不這樣接 to；add to 是「增加」，意思不通。'},
      {section: S2, level: '易', stem: 'I stayed up late last night. ________, I fell asleep in math class this morning.', o: ['As a result', 'Even so', 'At first', 'By the way'], at: 3, explain: '熬夜是原因，上課睡著是結果，用 As a result（結果）。Even so 是「即使如此」，表示轉折；At first 是「起初」；By the way 是「順便一提」，都不符合前後兩句的因果關係。'},
      {level: '中', stem: 'My brother goes to bed before ten every night. ________, I often stay up until midnight.', o: ['On the other hand', 'Therefore', 'In other words', 'For instance'], at: 1, explain: '哥哥早睡、我晚睡，兩個人的情況形成對比，用 On the other hand（另一方面；相對地）。Therefore 是因此、In other words 是換句話說、For instance 是舉例，都不是對比。'},
      {level: '易', stem: 'Mr. Chen ________ English at this school since he finished college.', o: ['has taught', 'teaches', 'taught', 'is teaching'], at: 2, explain: 'since＋過去的時間點，表示從那時一直到現在，主要子句用現在完成式 has taught。teaches、is teaching 是現在式，taught 是過去式，都不和 since 這樣連用。'},
      {level: '中', stem: "I'm not used to ________ up so early, so I always feel sleepy in the first class.", o: ['getting', 'get', 'got', 'gets'], at: 0, explain: 'be used to 是「習慣於」，這裡的 to 是介系詞，後面接 V-ing：be used to getting up early。接原形 get 的是 used to（以前常常），前面不會有 be 動詞。'},
      {section: S3R, level: '易', passage: 'pr1', stem: 'Who used a phone in bed for one and a half hours each night?', o: ['Cindy', 'Amy', 'Ben', 'Dan'], at: 0, explain: 'one and a half hours 是一個半小時，也就是 90 分鐘，表格中是 Cindy。Amy 是 0 分鐘、Ben 是 30 分鐘、Dan 是 150 分鐘。'},
      {level: '中', passage: 'pr1', stem: 'How much longer did Ben sleep than Dan each night?', o: ['2.5 hours', '1.5 hours', '2 hours', '3.5 hours'], at: 3, explain: 'Ben 睡 7.5 小時，Dan 睡 5 小時，7.5 － 5 ＝ 2.5 小時。1.5 小時是 Ben 和 Cindy 的差，3.5 小時是 Amy 和 Dan 的差。'},
      {level: '中', passage: 'pr1', stem: 'What can we learn from the table?', o: ['Students who used their phones longer in bed slept less.', 'The students who slept less used their phones less.', 'All four students slept more than seven hours a night.', 'Cindy felt fresh in the first class.'], at: 1, wide: true, explain: '表格由上到下，手機用得越久（0、30、90、150 分鐘），睡得越少（8.5、7.5、6、5 小時）。睡得少的人手機其實用得多；Cindy 和 Dan 睡不到七小時；Cindy 第一節課是 sleepy。'},
      {level: '難', passage: 'pr1', stem: 'According to the table, which of the following is true?', o: ['Cindy used her phone in bed three times as long as Ben did.', 'Dan slept half as long as Amy did.', 'Only one student felt sleepy in the first class.', 'Amy used her phone in bed for half an hour.'], at: 2, wide: true, explain: 'Cindy 90 分鐘，Ben 30 分鐘，90 ÷ 30 ＝ 3，剛好三倍。Dan 睡 5 小時，不是 Amy 8.5 小時的一半；覺得想睡的有 Cindy 和 Dan 兩個人；Amy 是 0 分鐘，用半小時的是 Ben。'},
      {section: S4, level: '易', stem: SPELL + 'Eating vegetables and sleeping well help you stay ' + sp('healthy') + '.（健康的）', answer: ['healthy'], say: 'healthy', explain: '健康的是 healthy，共 7 個字母，是名詞 health 加 -y。'},
      {level: '中', stem: SPELL + 'Modern ' + sp('technology') + ' has changed the way people study and work.（科技）', answer: ['technology'], say: 'technology', explain: '科技是 technology，共 10 個字母，開頭是 tech-，字尾是 -ology。'},
      {level: '中', stem: SPELL + 'Choosing which club to join was a difficult ' + sp('decision') + '.（決定）', answer: ['decision'], say: 'decision', explain: '決定（名詞）是 decision，共 8 個字母，動詞是 decide；make a decision 是「做決定」。'},
      {level: '難', stem: SPELL + 'My first day of high school was an ' + sp('unforgettable') + ' experience.（難忘的）', answer: ['unforgettable'], say: 'unforgettable', explain: '難忘的是 unforgettable，共 13 個字母：un-（不）＋forget（忘記）＋-able（能夠的），加 -able 時 t 要重複，所以有兩個 t。'},
      {section: S5, level: '易', stem: TR + '我太緊張了，說不出話來。<br>I was ____ nervous ____ speak.', answer: ['too', 'to'], blanks: ['第一格', '第二格'], explain: '「太……而不能……」是 too＋形容詞＋to V：I was too nervous to speak. 這個句型本身就有否定的意思，不用再加 not。'},
      {level: '中', stem: TR + '他一到家就開始玩手機。<br>____ ____ ____ he got home, he started playing with his phone.', answer: ['As', 'soon', 'as'], blanks: ['第一格', '第二格', '第三格'], explain: '「一……就……」是 as soon as＋子句：As soon as he got home, he started playing with his phone.'}
    ])}
  );
})();
