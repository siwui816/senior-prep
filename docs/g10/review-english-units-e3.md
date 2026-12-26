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

## 沒有改、留給作者／老師決定
- 拼字題的答案在同一份卷別處出現過（可以抄）：e7 stage（第 3 題題幹）、violin（第 2、10 題題幹）；e8 clerk、customer（第 4 題選項）、wallet（第 3 題選項、文章、第 14 題、單元標題）；e9 spray（第 6 題）、crime（第 1 題選項）、owner（第 3 題）、remove（文章有 removed）；e9 第 19 題的 illegal 是第 2 題的選項。
- e7 第 9 題正解 is 沒有錯，但 was 才是最自然的時態（選項沒有 was，不影響作答）。
- 各課課本單字、句型查不到，題目是依主題自寫，是否貼近課本請老師確認。

## 畫面
- 四個單元手機版（375）交卷後全部看過；er3（有表格）再看深色、1280、列印 png，都正常。
- app.css 問題（沒改）：填充題答案框太窄，`determination` 顯示不完整（e7 第 17 題）。
