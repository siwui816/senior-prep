/* 英文（龍騰 英文1）第二次期中考範圍單元考：e4 Lesson 4、e5 Lesson 5、e6 Lesson 6、er2 Review 2。文章、句子全部自寫。 */
(function () {
  const S1 = '一、字彙（每題 5 分，共 30 分）', S2 = '二、文法（每題 5 分，共 20 分）', S4 = '四、拼字（每題 5 分，共 20 分）', S5 = '五、句型翻譯（每格分數平分，每題 5 分，共 10 分）';
  const S3C = '三、克漏字（每題 5 分，共 20 分）', S3R = '三、閱讀測驗（每題 5 分，共 20 分）';
  const SPELL = '依句意和中文提示，拼出完整的單字（含第一個字母）：<br>';
  const TR = '依中文意思，在空格內填入適當的英文，一格填一個字：<br>';
  const B2 = ['第一格', '第二格'];
  /* 選項：正解寫在第一個，at 是正解要放的位置（0 = A） */
  const put = (opts, at) => { const o = opts.slice(1); o.splice(at, 0, opts[0]); return {options: o, answer: at}; };
  const mk = (topic, list) => list.map(x => { const {o, at, ...r} = x; return Object.assign({topic, points: 5, type: o ? 'single' : 'fill'}, r, o ? put(o, at) : {}); });
  const sp = s => '<span class="spell">' + s + '</span>';
  const BL = "<span class='blank'>　</span>";

  const T4 = 'Lesson 4 Sniffing Out More Than Just Bones';
  const T5 = 'Lesson 5 The Life of a Plastic Bag';
  const T6 = 'Lesson 6 Built for Freedom: The Statue of Liberty';
  const TR2 = 'Review 2 Having Fun with Change';

  (window.UNITS = window.UNITS || []).push(
  {grade: 10, subject: 'english', key: 'e4', exam: 2, no: 'Lesson 4', title: 'Sniffing Out More Than Just Bones',
    scope: '嗅覺、工作犬、醫療相關字彙，關係子句（限定與非限定）、spend＋時間＋V-ing、It takes…to V，閱讀說明文',
    minutes: 20,
    note: {
      hook: '狗用鼻子分辨誰是誰；英文用關係子句指出「是哪一個」。子句前後多一個逗號，意思和用法就不一樣。',
      fig: `<svg viewBox='0 0 340 176' xmlns='http://www.w3.org/2000/svg' aria-label='限定與非限定關係子句'><rect x='8' y='6' width='324' height='78' rx='8' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1.5'/><text x='20' y='28' font-size='15' font-weight='700' fill='var(--ink)'>限定用法：沒有逗號</text><text x='20' y='51' font-size='15' fill='var(--ink)'>I like dogs that are quiet.</text><text x='20' y='73' font-size='14' fill='var(--ink)'>指出是「哪一種」狗，可以用 that</text><rect x='8' y='92' width='324' height='78' rx='8' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.5'/><text x='20' y='114' font-size='15' font-weight='700' fill='var(--ink)'>非限定用法：有逗號</text><text x='20' y='137' font-size='15' fill='var(--ink)'>Lucky, who is ten, sleeps a lot.</text><text x='20' y='159' font-size='14' fill='var(--ink)'>只是補充說明 Lucky，不可以用 that</text></svg>`,
      figcap: '沒有逗號是「指出哪一個」，有逗號是「補充說明」。',
      points: [
        '關係代名詞：先行詞是人用 who，是事物用 which，人和事物都可以用 that；表示「……的」用 whose＋名詞。',
        '限定用法（沒有逗號）：用來指出「是哪一個」。例：The student who sits by the window is my cousin.',
        '非限定用法（前後有逗號）：先行詞已經很明確（人名、地名、my mother 這類），子句只是補充說明。例：Taipei 101, which opened in 2004, is 508 meters tall.',
        '非限定用法不可以用 that，關係代名詞也不可以省略。',
        '主題相關好用字：smell 氣味／聞、nose 鼻子、train 訓練、guide dog 導盲犬、police dog 警犬、patient 病人、cancer 癌症。'
      ],
      mnemonic: '有逗號＝補充說明，把子句拿掉句子照樣通；有逗號就不用 that。',
      trap: '關係子句裡不要再多寫一個代名詞：<b>錯：</b> The dog that I saw it was huge. <b>對：</b> The dog that I saw was huge.',
      joke: '我家的狗聞得出書包裡有沒有雞排，卻聞不出考卷上的分數。幸好。'
    },
    passages: {p4: {title: 'Coco Goes to the Lab', html: "<p>Coco is not an ordinary pet. Every morning, she puts on a red vest and goes to a hospital lab with her trainer, Ms. Wu. On a long table, there are eight small cups. Seven hold breath samples from healthy people, and one holds a sample from a patient with lung cancer. Coco walks along the table and smells each cup. When she reaches the one from the patient, she sits down and waits quietly. That is her way of saying, &quot;This is it.&quot;</p><p>How can she do this? A human nose has about six million smell cells, but a dog's nose may have up to three hundred million. Sick bodies give off chemicals that are too weak for people to notice, but dogs can pick them up easily.</p><p>Still, Coco will not replace doctors. Her job is to give an early warning, so that patients can get medical tests sooner.</p>"}},
    questions: mk(T4, [
      {section: S1, level: '易', stem: 'Dogs have a much stronger ________ of smell than humans do.', o: ['sense', 'scene', 'shape', 'sight'], at: 2, explain: 'sense of smell 是「嗅覺」（sense 是感官、感覺）。scene 場景、shape 形狀、sight 視力或景象，都不能和 of smell 搭配成「嗅覺」。'},
      {level: '中', stem: "Some dogs are trained to ________ illnesses such as cancer by smelling a person's breath.", o: ['detect', 'defend', 'decorate', 'deliver'], at: 0, explain: 'detect 是「偵測、察覺出」，狗靠聞呼出的氣來偵測癌症這類疾病。defend 防禦、decorate 裝飾、deliver 遞送，都不合句意。'},
      {level: '中', stem: "A dog's nose is very ________; it can notice smells that are far too weak for people.", o: ['sensitive', 'selfish', 'similar', 'sudden'], at: 3, explain: 'sensitive 是「靈敏的、敏感的」，能聞到人聞不到的微弱氣味，表示鼻子很靈敏。selfish 自私的、similar 相似的、sudden 突然的，都不能形容鼻子的能力。'},
      {level: '易', stem: 'Each time the dog picked the right cup, the trainer gave it a snack as a ________.', o: ['reward', 'recipe', 'reason', 'record'], at: 1, explain: 'reward 是「獎賞」，狗選對了就給零食當獎賞。recipe 食譜、reason 理由、record 紀錄，都不是「給零食當作……」的意思。'},
      {level: '易', stem: 'The scientists did an ________ to see if dogs could tell sick people from healthy ones by smell.', o: ['experiment', 'excuse', 'envelope', 'engine'], at: 3, explain: 'do an experiment 是「做實驗」，科學家想知道狗能不能分辨，就要做實驗。excuse 藉口、envelope 信封、engine 引擎，都不合句意。'},
      {level: '難', stem: "The dogs' choices were highly ________: they were right 97 times out of 100.", o: ['accurate', 'awkward', 'ancient', 'anxious'], at: 2, explain: 'accurate 是「準確的」，100 次對 97 次，表示非常準。awkward 笨拙的、ancient 古老的、anxious 焦慮的，都和冒號後面的說明不合。'},
      {section: S2, level: '中', stem: 'Dogs, ________ noses are far better than ours, can be trained to find people buried under snow.', o: ['whose', 'whom', 'what', 'their'], at: 1, explain: '空格後面是名詞 noses，意思是「狗的鼻子」，要用所有格關係代名詞 whose。whom 是受格，後面不接名詞；what 不能接在先行詞後面；their 不是關係代名詞，不能連接兩個子句。'},
      {level: '難', stem: 'Mr. Lin, ________ is an officer at the airport, has a partner dog named Bobo.', o: ['who', 'that', 'what', 'he'], at: 0, explain: '先行詞 Mr. Lin 是人，子句缺主詞，用 who。前後有逗號是非限定用法，不可以用 that；what 不能接在先行詞後面；用 he 的話兩個句子之間沒有連接詞。'},
      {level: '中', stem: "Bobo's favorite toy, ________ is an old tennis ball, goes everywhere with him.", o: ['which', 'that', 'what', 'it'], at: 2, explain: '先行詞 toy 是事物，子句缺主詞，用 which。有逗號的非限定用法不可以用 that；what 不能接在先行詞後面；it 不是關係代名詞，不能連接兩個子句。'},
      {level: '易', stem: 'The trainer spent three months ________ the puppy to sit still and wait.', o: ['teaching', 'to teach', 'taught', 'teach'], at: 3, explain: '「人＋spend＋時間＋V-ing」表示「花時間做某事」，所以用 teaching。spend 後面不接 to V 或原形動詞。'},
      {section: S3R, level: '易', passage: 'p4', stem: 'What is the passage mainly about?', o: ['A dog that finds an illness by smell.', 'How to choose a pet for your family.', 'Why hospitals do not allow animals inside.', 'How doctors cure lung cancer.'], at: 0, wide: true, explain: '全文在講 Coco 用嗅覺從八個杯子裡找出肺癌病人的樣本，以及狗為什麼做得到。文章沒有談選寵物、醫院的規定或治療方法。'},
      {level: '易', passage: 'p4', stem: 'What does Coco do when she reaches the cup from the patient?', o: ['She sits down and waits quietly.', 'She barks loudly at Ms. Wu.', 'She picks up the cup with her mouth.', 'She runs out of the lab.'], at: 2, wide: true, explain: '第一段說「When she reaches the one from the patient, she sits down and waits quietly.」，坐下來安靜地等就是牠的表示方式。吠叫、咬起杯子、跑出去，文章都沒有寫。'},
      {level: '中', passage: 'p4', stem: 'According to the passage, why can dogs notice things that people cannot?', o: ['They have far more smell cells in their noses.', 'They have bigger lungs than people do.', 'They are given special chemicals every morning.', 'They can see very small things in the cups.'], at: 1, wide: true, explain: '第二段說人的鼻子大約有六百萬個嗅覺細胞，狗可能多達三億個，所以聞得到很微弱的化學物質。文章沒有提到肺的大小、餵化學物質或視力。'},
      {level: '中', passage: 'p4', stem: 'What can we learn from the passage?', o: ["Coco's work may help patients get tested earlier.", 'Coco will soon do the job of doctors.', 'Most of the cups on the table come from sick people.', 'A human nose has more smell cells than a dog\'s nose.'], at: 3, wide: true, explain: '最後一段說 Coco 的工作是提早警告，讓病人早一點接受檢查。文章說牠不會取代醫生；八個杯子只有一個來自病人；人的嗅覺細胞比狗少得多。'},
      {section: S4, level: '易', stem: SPELL + 'The police used dogs to ' + sp('s _ _ _ _ h') + ' the forest for the missing boy.（搜尋）', answer: ['search'], say: 'search', explain: '搜尋是 search，共 6 個字母，中間是 ear；search＋地方＋for＋要找的人或物。'},
      {level: '易', stem: SPELL + 'Heart ' + sp('d _ _ _ _ _ e') + ' is common among people over sixty.（疾病）', answer: ['disease'], say: 'disease', explain: '疾病是 disease，共 7 個字母，可以拆成 dis＋ease 來記；heart disease 是「心臟病」。'},
      {level: '中', stem: SPELL + 'Parrots have the amazing ' + sp('a _ _ _ _ _ y') + ' to copy human voices.（能力）', answer: ['ability'], say: 'ability', explain: '能力是 ability，共 7 個字母，是 able（能夠的）的名詞；have the ability to V 是「有能力做……」。'},
      {level: '難', stem: SPELL + 'Some dogs are so ' + sp('i _ _ _ _ _ _ _ _ _ t') + ' that they can learn the names of hundreds of toys.（聰明的）', answer: ['intelligent'], say: 'intelligent', explain: '聰明的是 intelligent，共 11 個字母，中間有兩個 l，字尾是 -gent；名詞是 intelligence。'},
      {section: S5, level: '中', stem: TR + '多虧了這隻狗，那位老人平安回到家。<br>____ to the dog, the old man got home ____.', answer: ['Thanks', 'safely|safe'], blanks: B2, explain: 'thanks to 是「多虧、由於」，thanks 要加 s；「平安地」用副詞 safely 修飾 got home（口語也說 got home safe）：Thanks to the dog, the old man got home safely.'},
      {level: '中', stem: TR + '把一隻幼犬培育成導盲犬大約要花兩年。<br>It ____ about two ____ to turn a puppy into a guide dog.', answer: ['takes', 'years'], blanks: B2, explain: '「It takes＋時間＋to V」表示「做某事要花多少時間」；這是一般的事實，用現在式，主詞 It 是單數，動詞加 s；two 後面的 year 要用複數：It takes about two years to turn a puppy into a guide dog.'}
    ])},

  {grade: 10, subject: 'english', key: 'e5', exam: 2, no: 'Lesson 5', title: 'The Life of a Plastic Bag',
    scope: '塑膠、汙染、環保相關字彙，被動語態（含助動詞）、現在完成式、be made into，短文克漏字',
    minutes: 20,
    note: {
      hook: '塑膠袋不會自己跑進海裡，它是「被丟掉」的。主詞是被處理的那一方時，英文就用被動語態。',
      fig: `<svg viewBox='0 0 340 150' xmlns='http://www.w3.org/2000/svg' aria-label='主動改被動'><defs><marker id='e5arr' markerWidth='8' markerHeight='8' refX='6' refY='4' orient='auto'><path d='M0,0 L8,4 L0,8 Z' fill='var(--red)'/></marker></defs><rect x='20' y='8' width='70' height='34' rx='6' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1.5'/><text x='55' y='31' text-anchor='middle' font-size='15' fill='var(--ink)'>Tom</text><rect x='115' y='8' width='90' height='34' rx='6' fill='var(--paper)' stroke='var(--ink)' stroke-width='1.5'/><text x='160' y='31' text-anchor='middle' font-size='15' fill='var(--ink)'>cleans</text><rect x='230' y='8' width='100' height='34' rx='6' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.5'/><text x='280' y='31' text-anchor='middle' font-size='15' fill='var(--ink)'>the beach</text><line x1='55' y1='44' x2='282' y2='103' stroke='var(--red)' stroke-width='1.5' marker-end='url(#e5arr)'/><line x1='280' y1='44' x2='62' y2='103' stroke='var(--red)' stroke-width='1.5' marker-end='url(#e5arr)'/><rect x='10' y='108' width='100' height='34' rx='6' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.5'/><text x='60' y='131' text-anchor='middle' font-size='15' fill='var(--ink)'>The beach</text><rect x='122' y='108' width='106' height='34' rx='6' fill='var(--paper)' stroke='var(--ink)' stroke-width='1.5'/><text x='175' y='131' text-anchor='middle' font-size='15' fill='var(--ink)'>is cleaned</text><rect x='240' y='108' width='84' height='34' rx='6' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1.5'/><text x='282' y='131' text-anchor='middle' font-size='15' fill='var(--ink)'>by Tom</text></svg>`,
      figcap: '上面是主動，下面是被動：受詞搬到最前面，動詞改成 be＋p.p.，原來的主詞放到 by 後面。',
      points: [
        '被動語態＝be 動詞＋過去分詞（p.p.），主詞是「被……」的對象。例：The classroom is cleaned every day.',
        '時態看 be 動詞：is／are（現在）、was／were（過去）、will be（未來）、has／have been（現在完成）；助動詞 can、should、must 後面用 be＋p.p.。例：Homework must be finished today.',
        '做動作的人不重要或不知道時，「by＋人」可以省略。例：My bike was stolen last night.',
        '現在完成式 have／has＋p.p. 表示從過去持續到現在，常和「since＋時間點」「for＋一段時間」一起用。例：She has lived here since 2020. They have known each other for ten years.',
        '主題相關好用字：plastic 塑膠、straw 吸管、waste 廢棄物、break down 分解、sea animal 海洋動物。'
      ],
      mnemonic: '被動兩件事：be 動詞管時態，p.p. 管動作。',
      trap: '不規則動詞的過去分詞要背：break–broke–broken、eat–ate–eaten、write–wrote–written。<b>錯：</b> The letter was wrote. <b>對：</b> The letter was written.',
      joke: '「功課被狗吃了」的英文文法完全正確：My homework was eaten by my dog. 老師相不相信是另一回事。'
    },
    passages: {p5: {title: 'A Saturday at the Beach', html: "<p>Last Saturday, Ben's class went to a beach in northern Taiwan. They were not there to swim. <b>(1)</b> " + BL + ", they came to clean up. Each student got a pair of gloves and a large sack. At first, the sand looked clean. When they looked closely, however, they saw bottle caps, straws, and pieces of fishing nets everywhere. In two hours, the class <b>(2)</b> " + BL + " more than eighty kilograms of trash. Ben was shocked. &quot;Most of these things were used for only a few minutes,&quot; he said, &quot;<b>(3)</b> " + BL + " they may stay on the earth for hundreds of years.&quot; Before going home, the teacher asked everyone to make a promise. Ben decided to stop buying bottled drinks and carry his own bottle <b>(4)</b> " + BL + ".</p>"}},
    questions: mk(T5, [
      {section: S1, level: '中', stem: 'Plastic waste in the sea is a serious ________ to turtles and seabirds.', o: ['threat', 'treat', 'throat', 'thread'], at: 1, explain: 'threat 是「威脅」，a threat to… 是「對……的威脅」。treat 款待、throat 喉嚨、thread 線，拼法很像但意思都不合。'},
      {level: '易', stem: 'To ________ the earth, Amy always carries her own cup to the drink shop.', o: ['protect', 'punish', 'pretend', 'pronounce'], at: 3, explain: 'protect 是「保護」，自己帶杯子是為了保護地球。punish 處罰、pretend 假裝、pronounce 發音，都不合句意。'},
      {level: '中', stem: 'The factory was fined because it ________ the river with dirty water.', o: ['polluted', 'practiced', 'purchased', 'promised'], at: 0, explain: 'pollute 是「汙染」，工廠用髒水汙染河川才會被罰款。practice 練習、purchase 購買、promise 承諾，都不合句意。'},
      {level: '難', stem: 'Hungry sea turtles often ________ floating plastic bags for jellyfish and eat them.', o: ['mistake', 'exchange', 'prepare', 'blame'], at: 2, explain: 'mistake A for B 是「把 A 誤認為 B」，海龜把漂浮的塑膠袋誤認成水母而吃下去。exchange A for B 是「用 A 換 B」；prepare 準備、blame 責怪，都不合句意。'},
      {level: '易', stem: "We can ________ plastic waste by saying no to straws we don't need.", o: ['reduce', 'raise', 'reach', 'repeat'], at: 0, explain: 'reduce 是「減少」，不拿不需要的吸管可以減少塑膠垃圾。raise 提高，意思相反；reach 到達、repeat 重複，都不合句意。'},
      {level: '中', stem: 'A bottle dropped on the street may be washed down a river and ________ reach the sea.', o: ['eventually', 'hardly', 'politely', 'nervously'], at: 3, explain: 'eventually 是「最後、終究」，瓶子被沖進河裡，最後流到海裡。hardly 幾乎不，意思相反；politely 有禮貌地、nervously 緊張地，不能形容瓶子。'},
      {section: S2, level: '易', stem: 'In the past, plastic bags ________ to shoppers for free in many countries.', o: ['were given', 'gave', 'were giving', 'have given'], at: 2, explain: '塑膠袋是「被給」顧客的，要用被動語態 be＋p.p.；In the past 是過去，主詞複數，用 were given。gave、were giving、have given 都是主動，變成塑膠袋自己去給東西。'},
      {level: '中', stem: 'Empty bottles should ________ in the blue bin, not on the ground.', o: ['be put', 'put', 'be putting', 'to put'], at: 1, explain: '瓶子是「被放」的，助動詞 should 後面用 be＋p.p.，put 的過去分詞還是 put，所以是 be put。只寫 put 是主動；be putting 是進行式；助動詞後面不接 to。'},
      {level: '中', stem: 'This plastic cup ________ on the beach since last summer, and nobody has picked it up.', o: ['has been', 'is', 'was', 'will be'], at: 3, explain: 'since last summer（從去年夏天到現在）要用現在完成式 has＋p.p.，be 的過去分詞是 been。is、was、will be 都不和「since＋過去時間點」搭配。'},
      {level: '難', stem: 'Old plastic bottles can be made ________ warm jackets.', o: ['into', 'from', 'of', 'by'], at: 0, explain: 'A is made into B 是「A 被製成 B」，舊瓶子是原料，外套是成品，用 into。be made from／of 後面接的是原料（Jackets are made from bottles.），方向相反；by 後面接做的人或方法。'},
      {section: S3C, level: '中', passage: 'p5', stem: '文章中的空格 (1) 應該填入哪一個？', o: ['Instead', 'Similarly', 'In short', 'As a result'], at: 2, explain: '前一句說他們不是來游泳的，後一句說是來淨灘，「不是 A，而是 B」用 Instead（反而、而是）。Similarly 同樣地、In short 總之、As a result 結果，都接不上前面的否定句。'},
      {level: '易', passage: 'p5', stem: '文章中的空格 (2) 應該填入哪一個？', o: ['collected', 'wasted', 'produced', 'ordered'], at: 0, explain: '淨灘兩小時「收集、撿了」八十多公斤垃圾，用 collected。waste 浪費、produce 製造、order 訂購，都和淨灘的情境不合。'},
      {level: '中', passage: 'p5', stem: '文章中的空格 (3) 應該填入哪一個？', o: ['yet', 'since', 'or', 'unless'], at: 1, explain: '「只用了幾分鐘」和「可能在地球上留幾百年」是強烈對比，用表示轉折的連接詞 yet（然而、卻）。since 表示原因、or 表示選擇、unless 是「除非」，都不是轉折。'},
      {level: '易', passage: 'p5', stem: '文章中的空格 (4) 應該填入哪一個？', o: ['from now on', 'in the past', 'by accident', 'on purpose'], at: 3, explain: 'Ben 做了承諾，決定「從現在起」自己帶瓶子，用 from now on。in the past 是「在過去」，和 decided to（決定以後要做）不合；by accident 意外地、on purpose 故意地，都不合句意。'},
      {section: S4, level: '易', stem: SPELL + 'Whales swim across the ' + sp('o _ _ _ n') + ' to find food.（海洋）', answer: ['ocean'], say: 'ocean', explain: '海洋是 ocean，共 5 個字母，注意 c 後面是 ea。'},
      {level: '易', stem: SPELL + 'Please take out the ' + sp('g _ _ _ _ _ e') + ' before the truck comes tonight.（垃圾）', answer: ['garbage'], say: 'garbage', explain: '垃圾是 garbage，共 7 個字母，字尾是 -age；garbage 是不可數名詞，不加 s。'},
      {level: '中', stem: SPELL + 'Wood is a natural ' + sp('m _ _ _ _ _ _ l') + ' for building houses.（材料）', answer: ['material'], say: 'material', explain: '材料是 material，共 8 個字母，字尾是 -ial。'},
      {level: '中', stem: SPELL + 'Cutting down too many trees is bad for the ' + sp('e _ _ _ _ _ _ _ _ _ t') + '.（環境）', answer: ['environment'], say: 'environment', explain: '環境是 environment，共 11 個字母，最常漏掉 ment 前面的 n：environ＋ment。'},
      {section: S5, level: '易', stem: TR + '這些舊瓶子下個月會被回收。<br>These old bottles will be ____ next ____.', answer: ['recycled', 'month'], blanks: B2, explain: '瓶子是「被回收」，will be 後面用過去分詞 recycled（recycle 字尾已經有 e，只加 d）；「下個月」是 next month：These old bottles will be recycled next month.'},
      {level: '難', stem: TR + '那個塑膠袋被風吹走了。<br>The plastic bag was ____ ____ by the wind.', answer: ['blown', 'away'], blanks: B2, explain: '「吹走」是 blow away，被動用 was＋p.p.；blow 的三態是 blow–blew–blown，過去分詞是 blown：The plastic bag was blown away by the wind.'}
    ])},

  {grade: 10, subject: 'english', key: 'e6', exam: 2, no: 'Lesson 6', title: 'Built for Freedom: The Statue of Liberty',
    scope: '歷史、建築、象徵相關字彙，使役動詞 make／have／let＋受詞＋原形動詞、have＋物＋p.p.、過去式被動，閱讀說明文',
    minutes: 20,
    note: {
      hook: '媽媽「叫」你倒垃圾、老師「讓」你提早下課——叫別人做事的動詞叫使役動詞，後面的動詞長得有點特別。',
      fig: `<svg viewBox='0 0 340 156' xmlns='http://www.w3.org/2000/svg' aria-label='使役動詞三種句型'><rect x='8' y='6' width='324' height='44' rx='8' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1.5'/><text x='20' y='34' font-size='15' fill='var(--ink)'>make / have / let ＋ 人 ＋ 原形動詞</text><rect x='8' y='56' width='324' height='44' rx='8' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.5'/><text x='20' y='84' font-size='15' fill='var(--ink)'>have / get ＋ 物 ＋ p.p.</text><rect x='8' y='106' width='324' height='44' rx='8' fill='var(--greensoft)' stroke='var(--ink)' stroke-width='1.5'/><text x='20' y='134' font-size='15' fill='var(--ink)'>get ＋ 人 ＋ to V</text></svg>`,
      figcap: '使役動詞三種句型：看受詞是「人去做」還是「東西被做」。',
      points: [
        'make／have／let＋人＋原形動詞：make 是「使、逼」，have 是「叫、請」，let 是「讓、允許」。例：Mom made me wash the dishes. Dad let me drive his car.',
        '原形動詞前面不加 to，也不加 s、ed、ing。<b>錯：</b> She made me to wait. <b>對：</b> She made me wait.',
        'have／get＋物＋p.p.：東西「被處理」，通常是請別人做。例：She had her bike fixed.',
        'get＋人＋to V：get 後面的動詞要加 to。例：I got my sister to help me.',
        '主題相關好用字：statue 雕像、torch 火炬、gift 禮物、island 島、France 法國、visitor 遊客、copper 銅。'
      ],
      mnemonic: 'make、have、let 三兄弟，後面動詞用原形；get 比較特別，要加 to。',
      trap: 'make 改成被動時，to 要加回來：I was made <b>to</b> wait for a long time. let 很少用被動，改說 be allowed to V。',
      joke: '媽媽版使役動詞：make me clean my room、have me walk the dog；至於 let me play games，要看段考成績。'
    },
    passages: {p6: {title: 'A Gift That Crossed the Ocean', html: "<p>The Statue of Liberty stands on a small island in New York Harbor, but she was not made in America. She was born in a workshop in Paris. The French artist Auguste Bartholdi drew the plans for her, and the engineer Gustave Eiffel, the man behind the Eiffel Tower, planned the iron frame inside her.</p><p>In 1885, the statue was separated into 350 pieces and packed in 214 wooden boxes. A ship carried them across the Atlantic Ocean. After the pieces arrived and the base was ready, workers spent four months putting them together again. On October 28, 1886, the statue was finally shown to the public.</p><p>When she was new, the statue was not green. Her skin is made of copper, so she was reddish-brown like a coin. Over the years, wind, rain, and sea air slowly turned the copper green. This green layer does no harm. In fact, it protects the metal under it.</p>"}},
    questions: mk(T6, [
      {section: S1, level: '易', stem: 'A white dove is often used as a ________ of peace.', o: ['symbol', 'signal', 'sample', 'secret'], at: 3, explain: 'symbol 是「象徵」，a symbol of peace 是「和平的象徵」。signal 信號、sample 樣本、secret 祕密，都不合句意。'},
      {level: '中', stem: "The city held a big party to ________ the bridge's 100th birthday.", o: ['celebrate', 'compare', 'complain', 'connect'], at: 1, explain: 'celebrate 是「慶祝」，辦派對是為了慶祝橋的一百歲生日。compare 比較、complain 抱怨、connect 連接，都不能接 birthday 當受詞。'},
      {level: '中', stem: 'Taipei 101 is a famous ________ that most visitors to the city want to see.', o: ['landmark', 'landlord', 'landslide', 'language'], at: 2, explain: 'landmark 是「地標」，Taipei 101 是有名的地標。landlord 房東、landslide 山崩、language 語言，都不合句意。'},
      {level: '中', stem: "The people fought for many years to win ________ from the king's rule.", o: ['independence', 'instrument', 'influence', 'insurance'], at: 0, explain: 'independence 是「獨立」，win independence from… 是「脫離……而獨立」。instrument 樂器、influence 影響、insurance 保險，都不合句意。'},
      {level: '中', stem: 'On this map, the blue lines ________ rivers, and the green areas are forests.', o: ['represent', 'replace', 'repeat', 'regret'], at: 2, explain: 'represent 是「代表、表示」，地圖上的藍線代表河流。replace 取代、repeat 重複、regret 後悔，都不合句意。'},
      {level: '易', stem: 'After the earthquake, the old temple was badly ________, and workers needed three years to fix it.', o: ['damaged', 'decorated', 'discovered', 'delivered'], at: 1, explain: 'damage 是「損壞」，地震後廟受損嚴重，才需要花三年修。decorate 裝飾、discover 發現、deliver 遞送，都和地震、要修理的情境不合。'},
      {section: S2, level: '易', stem: 'The guide let the visitors ________ photos inside the museum.', o: ['take', 'to take', 'taking', 'took'], at: 0, explain: '使役動詞 let＋受詞＋原形動詞，所以用 take。let 後面的動詞不加 to，也不用 V-ing 或過去式。'},
      {level: '易', stem: 'The heavy rain made us ________ our trip to the island.', o: ['cancel', 'to cancel', 'canceling', 'canceled'], at: 3, explain: '使役動詞 make＋受詞＋原形動詞，所以用 cancel（取消）。made 已經表示過去，後面的動詞仍然用原形，不加 to、ing 或 ed。'},
      {level: '難', stem: 'Mr. Chen will have the broken window ________ before the rainy season.', o: ['repaired', 'repair', 'repairing', 'to repair'], at: 1, explain: 'have＋物＋p.p. 表示「讓東西被處理」。窗戶是「被修理」的，用過去分詞 repaired。原形 repair 用在受詞是「人」的時候（have a worker repair the window）。'},
      {level: '中', stem: 'The statue ________ by a French artist more than a hundred years ago.', o: ['was designed', 'designed', 'was designing', 'has designed'], at: 2, explain: '雕像是「被設計」的，後面又有 by＋人，要用被動；more than a hundred years ago 是過去時間，用 was designed。designed、was designing、has designed 都是主動。'},
      {section: S3R, level: '易', passage: 'p6', stem: 'What is the passage mainly about?', o: ['How the statue was made, moved, and changed color.', 'Why France and America fought each other.', 'How to buy tickets to visit the statue.', 'The childhood of Gustave Eiffel.'], at: 1, wide: true, explain: '三段分別講雕像在巴黎製作、拆開運過大西洋再組裝、後來由紅棕色變綠，所以主旨是它的製作、運送和變色。文章沒有提到戰爭、買票或 Eiffel 的童年。'},
      {level: '易', passage: 'p6', stem: 'Who planned the iron frame inside the statue?', o: ['Gustave Eiffel.', 'Auguste Bartholdi.', 'Workers in New York.', 'The captain of the ship.'], at: 3, wide: true, explain: '第一段說「the engineer Gustave Eiffel … planned the iron frame inside her」。Bartholdi 畫的是雕像的設計圖；紐約的工人負責組裝；船長文章沒有提到。'},
      {level: '中', passage: 'p6', stem: 'How did the statue travel to America?', o: ['It was packed in boxes and carried by ship.', 'It stood in one piece on top of a ship.', 'It was sent by train from Paris.', 'It was pulled across the sea by small boats.'], at: 0, wide: true, explain: '第二段說雕像被分成 350 件、裝進 214 個木箱，由一艘船載過大西洋。它不是整座運送，也不是用火車或小船拖。'},
      {level: '中', passage: 'p6', stem: 'Which of the following is TRUE according to the passage?', o: ['The green layer is good for the statue.', 'The statue was already green when it left Paris.', 'The ship needed four months to cross the ocean.', 'The statue was shown to the public in 1885.'], at: 2, wide: true, explain: '最後一段說綠色那一層不但無害，還保護底下的金屬，所以對雕像有好處。雕像剛做好時是紅棕色；四個月是組裝的時間，不是航行時間；對大眾公開是 1886 年，1885 年是運送。'},
      {section: S4, level: '易', stem: SPELL + 'The queen wore a gold ' + sp('c _ _ _ n') + ' on her head.（皇冠）', answer: ['crown'], say: 'crown', explain: '皇冠是 crown，共 5 個字母，中間是 ow。'},
      {level: '易', stem: SPELL + 'Ms. Lin teaches ' + sp('h _ _ _ _ _ y') + ', and she knows a lot about ancient Rome.（歷史）', answer: ['history'], say: 'history', explain: '歷史是 history，共 7 個字母；當科目名稱時不加冠詞。'},
      {level: '中', stem: SPELL + 'This temple was built in the eighteenth ' + sp('c _ _ _ _ _ y') + '.（世紀）', answer: ['century'], say: 'century', explain: '世紀是 century，共 7 個字母；the eighteenth century 是「十八世紀」。不要和 country（國家）弄混。'},
      {level: '難', stem: SPELL + 'The city put up a stone ' + sp('m _ _ _ _ _ _ t') + ' to remember the brave firefighters.（紀念碑）', answer: ['monument'], say: 'monument', explain: '紀念碑是 monument，共 8 個字母：mon＋u＋ment，中間的 u 最容易漏掉。'},
      {section: S5, level: '中', stem: TR + '媽媽讓我在海邊待了三個小時。<br>Mom let me ____ at the beach for three ____.', answer: ['stay', 'hours'], blanks: B2, explain: 'let＋受詞＋原形動詞，「待」用原形 stay，不加 ed 或 to；three 後面的 hour 要用複數：Mom let me stay at the beach for three hours.'},
      {level: '難', stem: TR + '我昨天去剪了頭髮。（請別人剪）<br>I ____ my hair ____ yesterday.', answer: ['had|got', 'cut|trimmed'], blanks: B2, explain: '頭髮是「被剪」的，用「have／get＋物＋p.p.」；昨天是過去，用 had（或 got）；cut 的三態都是 cut：I had my hair cut yesterday.'}
    ])},

  {grade: 10, subject: 'english', key: 'er2', exam: 2, no: 'Review 2', title: 'Having Fun with Change',
    scope: '面對改變、適應新環境相關字彙，複習關係子句、被動語態、使役動詞，轉承詞克漏字',
    minutes: 20,
    note: {
      hook: '轉承詞像路標：看到 however 就知道要轉彎，看到 therefore 就知道結果要來了。讀文章、寫克漏字都靠它認路。',
      fig: `<svg viewBox='0 0 340 172' xmlns='http://www.w3.org/2000/svg' aria-label='四類轉承詞'><rect x='8' y='6' width='158' height='76' rx='8' fill='var(--bluesoft)' stroke='var(--ink)' stroke-width='1.5'/><text x='20' y='28' font-size='15' font-weight='700' fill='var(--ink)'>補充</text><text x='20' y='50' font-size='14' fill='var(--ink)'>besides</text><text x='20' y='70' font-size='14' fill='var(--ink)'>in addition</text><rect x='174' y='6' width='158' height='76' rx='8' fill='var(--redsoft)' stroke='var(--ink)' stroke-width='1.5'/><text x='186' y='28' font-size='15' font-weight='700' fill='var(--ink)'>轉折</text><text x='186' y='50' font-size='14' fill='var(--ink)'>however</text><text x='186' y='70' font-size='14' fill='var(--ink)'>on the other hand</text><rect x='8' y='90' width='158' height='76' rx='8' fill='var(--greensoft)' stroke='var(--ink)' stroke-width='1.5'/><text x='20' y='112' font-size='15' font-weight='700' fill='var(--ink)'>因果</text><text x='20' y='134' font-size='14' fill='var(--ink)'>therefore</text><text x='20' y='154' font-size='14' fill='var(--ink)'>as a result</text><rect x='174' y='90' width='158' height='76' rx='8' fill='var(--yellowsoft)' stroke='var(--ink)' stroke-width='1.5'/><text x='186' y='112' font-size='15' font-weight='700' fill='var(--ink)'>舉例</text><text x='186' y='134' font-size='14' fill='var(--ink)'>for example</text><text x='186' y='154' font-size='14' fill='var(--ink)'>for instance</text></svg>`,
      figcap: '四類常用轉承詞：先判斷前後兩句的關係，再選詞。',
      points: [
        '轉承詞說明前後兩句的關係：補充用 besides、in addition；轉折用 however、on the other hand；因果用 therefore、as a result；舉例用 for example、for instance。',
        'however、therefore、besides 是副詞，不能直接把兩個句子連起來：前面用句號或分號，後面加逗號。例：It was raining. However, we went out.',
        'but、so 是連接詞，可以直接連接兩個句子。例：It was raining, but we went out.',
        '克漏字遇到轉承詞，先讀空格前後兩句，判斷是「同方向」（補充、因果）還是「反方向」（轉折）。',
        '高一常考句型複習：關係子句（who／which／whose）、被動語態（be＋p.p.）、使役動詞（make／have／let＋人＋原形動詞）。'
      ],
      mnemonic: '同方向加碼 besides，反方向轉彎 however，有結果收尾 therefore。',
      trap: '<b>錯：</b> It was late, however we kept playing.（逗號撐不起 however）<b>對：</b> It was late. However, we kept playing. 另外 besides 是「此外」，beside 是「在……旁邊」，差一個 s。',
      joke: '我本來想用 however 來個人生大轉彎，老師說：先把前面的句號點好。'
    },
    passages: {pr2: {title: 'A New Start', html: "<p>When Ken's father found a new job in Hualien, the whole family moved there. Ken was upset. He did not want to leave his friends in Taipei. <b>(1)</b> " + BL + ", he was the new captain of the school basketball team. During the first week at his new school, Ken ate lunch alone every day. Then a classmate named Hao invited him to go surfing. Ken was a beginner, and he fell off the board <b>(2)</b> " + BL + ". <b>(3)</b> " + BL + ", he found that he loved the feeling of riding a wave. Soon he was going to the beach every weekend, and he made many friends there. Today Ken says the move taught him an important lesson: a change may look like the end of something good, but it can also <b>(4)</b> " + BL + " something wonderful.</p>"}},
    questions: mk(TR2, [
      {section: S1, level: '易', stem: "Amy felt ________ on her first day at the new school because she didn't know anyone there.", o: ['nervous', 'famous', 'delicious', 'dangerous'], at: 0, explain: 'nervous 是「緊張的」，到新學校誰都不認識，會覺得緊張。famous 有名的、delicious 美味的、dangerous 危險的，都不能形容她當時的心情。'},
      {level: '易', stem: "Don't be ________ to try new things. You may find something you love.", o: ['afraid', 'polite', 'honest', 'generous'], at: 2, explain: 'be afraid to V 是「害怕做……」，後一句鼓勵人嘗試，所以是「不要害怕嘗試新事物」。polite 有禮貌的、honest 誠實的、generous 大方的，放進去句意不通。'},
      {level: '易', stem: 'Speaking English all day was a real ________ for Ben at first, but it got easier.', o: ['challenge', 'chapter', 'channel', 'charity'], at: 1, explain: 'challenge 是「挑戰」，後面說 but it got easier（後來變容易），可見一開始是很大的挑戰。chapter 章節、channel 頻道、charity 慈善，都不合句意。'},
      {level: '中', stem: 'With a positive ________, you can see every problem as a chance to learn.', o: ['attitude', 'altitude', 'audience', 'advantage'], at: 3, explain: 'attitude 是「態度」，a positive attitude 是「正面的態度」。altitude 是海拔高度，拼法只差一個字母；audience 觀眾、advantage 優點，都不合句意。'},
      {level: '中', stem: 'Leo needed a few weeks to ________ to life in the countryside.', o: ['adjust', 'admire', 'advise', 'afford'], at: 1, explain: 'adjust to 是「適應」，搬到鄉下需要幾個星期適應。admire 欽佩、advise 建議、afford 負擔得起，後面都不接 to＋名詞。'},
      {level: '難', stem: 'Some people ________ change as a danger, while others see it as a new beginning.', o: ['regard', 'remind', 'remove', 'reply'], at: 0, explain: 'regard A as B 是「把 A 視為 B」，和後半句的 see it as 對應。remind 是「提醒」（remind 人 of 事）、remove 移除、reply 回覆，都不和 as 搭配成這個意思。'},
      {section: S2, level: '易', stem: 'The girl ________ sits next to me moved here from Tainan last month.', o: ['who', 'which', 'whom', 'what'], at: 3, explain: '先行詞 the girl 是人，子句缺主詞（____ sits next to me），用主格 who。which 用在事物；whom 是受格，不能當主詞；what 不能接在先行詞後面。'},
      {level: '中', stem: 'The old gym ________ down next year, and a new library will stand in its place.', o: ['will be torn', 'will tear', 'tears', 'has torn'], at: 2, explain: '體育館是「被拆」的，要用被動；next year 是未來，用 will be＋p.p.，tear 的過去分詞是 torn。will tear、tears、has torn 都是主動，變成體育館自己去拆東西。'},
      {level: '中', stem: 'The coach had every new player ________ a short speech in front of the team.', o: ['give', 'gave', 'to give', 'giving'], at: 0, explain: '使役動詞 have＋人＋原形動詞（叫某人做某事），所以用 give。have 後面的動詞不用過去式、to V 或 V-ing。'},
      {level: '難', stem: 'Ms. Wang, ________ class I joined in September, taught me to enjoy math.', o: ['whose', 'whom', 'her', 'what'], at: 1, explain: '空格後面是名詞 class，意思是「王老師的班」，用所有格關係代名詞 whose。whom 後面不接名詞；her 不是關係代名詞，不能連接子句；what 不能接在先行詞後面。'},
      {section: S3C, level: '中', passage: 'pr2', stem: '文章中的空格 (1) 應該填入哪一個？', o: ['Besides', 'For instance', 'In short', 'Otherwise'], at: 2, explain: '前一句說他不想離開朋友，這一句再加一個不想搬家的理由（剛當上籃球隊長），是「補充」，用 Besides（此外）。For instance 舉例、In short 總之、Otherwise 否則，都不是補充另一個理由。'},
      {level: '易', passage: 'pr2', stem: '文章中的空格 (2) 應該填入哪一個？', o: ['again and again', 'sooner or later', 'more or less', 'as usual'], at: 3, explain: 'Ken 是初學者，所以「一次又一次」從板子上掉下來，用 again and again。sooner or later 遲早、more or less 或多或少，都不合；as usual 是「和往常一樣」，但他是第一次衝浪。'},
      {level: '易', passage: 'pr2', stem: '文章中的空格 (3) 應該填入哪一個？', o: ['However', 'Therefore', 'For example', 'In other words'], at: 1, explain: '前一句說他一直摔下來，後一句說他發現自己很愛衝浪，前後相反，用表示轉折的 However（然而）。Therefore 因此、For example 例如、In other words 換句話說，都不是轉折。'},
      {level: '中', passage: 'pr2', stem: '文章中的空格 (4) 應該填入哪一個？', o: ['lead to', 'result from', 'get rid of', 'run out of'], at: 0, explain: 'lead to 是「導致、帶來」，改變也可能帶來美好的事。result from 是「起因於」，因果方向相反；get rid of 擺脫、run out of 用完，都和 but 後面正面的語氣不合。'},
      {section: S4, level: '易', stem: SPELL + 'Nobody knows what will happen in the ' + sp('f _ _ _ _ e') + '.（未來）', answer: ['future'], say: 'future', explain: '未來是 future，共 6 個字母，字尾是 -ture；in the future 是「在未來」。'},
      {level: '易', stem: SPELL + 'Mia finally found the ' + sp('c _ _ _ _ _ e') + ' to sing in front of the whole class.（勇氣）', answer: ['courage'], say: 'courage', explain: '勇氣是 courage，共 7 個字母，中間是 our；形容詞是 courageous，動詞 encourage 是「鼓勵」。'},
      {level: '中', stem: SPELL + 'Living abroad for a year was a wonderful ' + sp('e _ _ _ _ _ _ _ _ e') + ' for Lily.（經驗）', answer: ['experience'], say: 'experience', explain: '經驗是 experience，共 10 個字母，字尾是 -ence，不要寫成 -ance。'},
      {level: '中', stem: SPELL + 'The school trip is a good ' + sp('o _ _ _ _ _ _ _ _ _ y') + ' to make friends from other classes.（機會）', answer: ['opportunity'], say: 'opportunity', explain: '機會是 opportunity，共 11 個字母，有兩個 p：op＋por＋tu＋ni＋ty。'},
      {section: S5, level: '中', stem: TR + '老師讓我們自己選座位。<br>The teacher let us ____ our own ____.', answer: ['choose|pick|select', 'seats|seat'], blanks: B2, explain: 'let＋受詞＋原形動詞，「選」用原形 choose（也可以寫 pick）；「座位」是 seat，大家各選各的，用複數 seats：The teacher let us choose our own seats.'},
      {level: '難', stem: TR + '這個問題必須馬上解決。<br>This problem must be ____ right ____.', answer: ['solved|resolved|fixed', 'away|now'], blanks: B2, explain: '問題是「被解決」的，助動詞 must 後面用 be＋p.p.，solve 的過去分詞是 solved；「馬上」是 right away（也可以說 right now）：This problem must be solved right away.'}
    ])}
  );
})();
