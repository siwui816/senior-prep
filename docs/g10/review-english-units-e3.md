# 高一英文 期末範圍單元考（g10-english-e3.js）獨立審題紀錄

日期：2026-12-26　檔案：`data/units/g10-english-e3.js`（e7、e8、e9、er3，各 20 題）

## 作答方式
用 `tools/blind.js` 一個單元一個單元看題、自己作答（比對前沒有打開資料檔），答案寫成 JSON 後用 `tools/compare.js` 比對。

## 比對結果
| 單元 | 題數 | 一致 |
|---|---|---|
| e7 Lesson 7 | 20 | 20 |
| e8 Lesson 8 | 20 | 20 |
| e9 Lesson 9 | 20 | 20 |
| er3 Review 3 | 20 | 20 |

80 題全部一致，沒有答案錯誤。每題都只有一個正解；詳解和答案一致；topic 正確。修改後重新比對仍是 80／80，`check.js` 0 錯誤。

## 修改清單
1. e7 第 20 題（a violin ___ ___ ___ from…）：第二格加收 `is`（that is made 也正確），詳解補一句。
2. e9 第 19 題：第一格加收 `While`（while 可作「雖然」），詳解補一句。
3. e9 第 20 題：第二格加收 `possessions`、`belongings`，詳解補一句。
4. er3 第 19 題：第二格加收 `preserve`，詳解補一句。
5. er3 第 1 題：題幹 `clear water` 改成 `blue water`（原本直接洩漏第 2 題的答案 clear），詳解同步改。
6. 四個單元的 16 題拼字題：把「s _ _ _ e」這種提示用 `<span class="spell">` 包起來不換行（原本手機版會在底線中間斷行，數不出幾個字母）。

## 查證來源
- while＝although：Oxford Learner's Dictionaries（"although; despite the fact that"）、Merriam-Webster（"in spite of the fact that : although"），以搜尋結果查證；Cambridge、M-W、Oxford 網站直接抓取都回 403。
- not only A but also B 動詞和靠近的主詞一致：多所大學寫作中心的文法說明（搜尋結果）。
- consist of、a round of applause（不可數）、vandalism、spend＋時間＋V-ing、介系詞後不接 that 子句、非限定子句不用 that：字典網站擋自動抓取，依一般文法知識判斷，沒有線上逐條核對。
- 公告的日期：2027-03-06 確實是星期六。

## 第二輪：修掉「答案在同單元別處看得到」的洩題（協調者要求）
用程式掃過：每個填充答案（含 `|` 的每種寫法，五個字母以上連字尾變化一起比）在同單元其他題的題幹、選項、答案、詳解、文章、單元標題／範圍裡出現就列出。修完後只剩文法功能字（見下）。80 題重新自己作答再比對：80／80 一致；`check.js` 0 錯誤；四個單元手機版重截看過。

| 單元 | 題 | 原本 | 改成 |
|---|---|---|---|
| e7 | 15 拼字 | stage（第 3 題題幹有） | perform（表演） |
| e7 | 16 拼字 | violin（第 2、10、20 題題幹有） | poverty（貧窮） |
| e7 | 20 翻譯 | …a violin which was **made** from…（made from 在第 1、2、10 題和文章都有） | 這是一首由一位年輕女孩寫的歌。a song which/that was/is **written** by a young girl |
| e8 | 15 拼字 | clerk（第 4、12 題選項有） | cash（現金） |
| e8 | 16 拼字 | customers（第 4 題選項有） | variety（多樣） |
| e8 | 17 拼字 | wallet（第 3 題選項、第 14 題、文章、標題都有） | bargain（划算的東西） |
| e8 | 20 翻譯（答案 make） | 文章和第 13 題選項有 make | 題目不動；文章改 `get us to spend more`、`give shoppers the feeling that…`、`write a list`；第 13 題正解選項改 `They can lead people to buy more than they planned.`，詳解同步 |
| e9 | 15 拼字 spray | 第 6 題題幹有 spray paint | 第 6 題題幹改 `use their paintings to ____ their opinions to all the people who walk by`，詳解同步 |
| e9 | 16 拼字 crime | 第 1 題選項有 crime | 第 1 題選項 crime 換成 pollution，詳解同步 |
| e9 | 17 拼字 remove | 文章有 removed | 文章改 `wanted the paintings washed off` |
| e9 | 18 拼字 owner | 第 3 題題幹有 the owner | 第 3 題題幹改 `from the city government … on a public building`，詳解同步 |
| e9 | 19 翻譯 | 第二格 illegal（第 2 題的正解選項） | 雖然這幅畫很漂亮，但不是每個人都喜歡它。____ the painting is beautiful, not ____ likes it.（Although／Though／While；everyone／everybody） |
| e9 | 20 翻譯 property、possessions | 第 5、7 題題幹有 property；第 3 題選項有 possession | 第 5 題題幹改 `damages walls, buses, and trains`；第 7 題題幹改 `still think it makes a city look dirty`；第 3 題選項 possession 換成 profession；詳解同步 |
| er3 | 17 拼字 | protect（和第 19 題答案相同） | coast（海岸） |
| er3 | 19 翻譯 | duty（單元標題就有 Duty）、preserve（第 6 題正解選項） | 保護海洋對我們很重要。It is ____ for us to ____ the sea.（important；protect／save） |

掃描後仍會列出、但沒有改的（文法功能字，句型題本來就在練同一個句型，沒辦法避開）：e7 第 19 題 so、that，第 20 題 which、that、was、is；e8 第 19 題 the；e9 第 19 題 Although（第 7 題的正解選項）；er3 第 20 題 the、more。另外 e8 第 20 題的 convenient 和單元標題的 Convenience 字根相同（標題不能改）。

## 仍請老師確認
- e7 第 9 題正解 is 沒有錯，但 was 才是最自然的時態（選項沒有 was，不影響作答）。
- 各課課本單字、句型查不到，題目是依主題自寫（新換的字 perform、poverty、cash、variety、bargain、coast 也是依主題挑的高一程度字），是否貼近課本請老師確認。

## 畫面
- 四個單元手機版（375）交卷後全部看過；er3（有表格）再看深色、1280、列印 png，都正常。
- 第一輪看到填充題答案框太窄、`determination` 顯示不完整；第二輪重截時已經顯示完整（不是我改的）。

## 第三輪：獨立重驗後的修改（80 題盲解全部一致，以下為洩題與自然度修正）
| 單元 | 題號 | 問題 | 修改 |
|---|---|---|---|
| e7 | 13 克漏字 | 正解 even though 說得通但不是最自然（until 才是） | 選項改 `until／whether／as if／in case`，正解 until（位置不變），詳解同步 |
| e7 | 20 翻譯 | 第二格接受 is 太寬鬆 | 只接受 was，詳解同步 |
| e8 | 1 package | 第 5 題題幹有 pick up packages | 第 5 題題幹改 `buy train tickets`，詳解同步 |
| e8 | 3 offer | 文章與第 13 題題幹有 offers | 文章、第 13 題題幹的 offers 改 deals |
| e8 | 4 receipt | 第 14 題選項 D 有 receipts | 選項 D 改 `Bring a bigger bag.` |
| e9 | 1 art | 第 16 題題幹有 not as art；文章標題與內文有 free art wall | 第 16 題題幹改 `a serious crime that should be punished`；文章改 `The Free Wall`／`free wall` |
| e9 | 12 克漏字 | On the other hand 接單一人物的反駁不自然 | 正解選項改 However（位置不變），詳解同步 |
| er3 | 5 collected | 閱讀公告有 volunteers collected 650 kilograms | 公告改 `picked up 650 kilograms` |
| er3 | 20 翻譯 | 可接受寫法有連寫的 moreoften | 第二格只留 more |

單選正解位置都沒有變動。改完後重新盲解 80 題全部一致，check.js 0 錯誤。
