# 高一英文 期末模擬卷 獨立審題紀錄（第 12 次）

審題日期：2026-12-26
範圍：`data/g10-english.js`（第一份卷＋重點卡 14 張）、`data/sets/g10-english-2.js`（第二份卷）

## 作答方式
- 先用 `node tools/blind.js` 看沒有答案的題目，逐題自己作答。比對前沒有打開資料檔，也沒有 grep answer／explain。
- 單選每個選項都判斷過：詞性、搭配、句意。
- 閱讀二（第二份）的價錢自己算：
  - FreshMart 兩瓶奶茶 40＋20＝60。
  - DayDay 兩瓶九折 72。
  - 飯糰買二送一，三個 60。
- 填充題寫學生最可能寫的答案。
- 執行 `node tools/compare.js` 比對。

## 比對結果
| 考卷 | 比對題數 | 一致 | 不一致 |
|---|---|---|---|
| 第一份 | 47 | 47 | 0 |
| 第二份 | 47 | 47 | 0 |

兩份都沒有不一致的題目。

## 比對後逐題檢查
- 每一題的詳解都和答案一致，干擾選項的說明也都正確。
- 填充題逐題對過可接受的寫法：
  - 拼字題的字母數和底線數相符：talent 6、recycled 8、cashier 7、available 9、damage 6、pollution 9、concert 7、effort 6、cash 4、attract 7、permission 10、coast 5。
  - 翻譯題已經收了常見的同義寫法：so moving／so touching、cried／wept、Despite／In spite of、clean／clean up、so that／so／in order that、given up／quit、Although／Though／Even though／While、damages／harms／destroys／ruins 等。
- topic 都在 units.md 規定的單元名內。

## 修改清單
### 題目詳解（文字更精確，答案沒有改）
- 第一份第 24 題：原本寫「that、which、who 前面都沒有先行詞可以修飾」，對 that 的說明不完整，因為 that 也可以當名詞子句的連接詞。
  - 改成：「which、who 前面沒有先行詞可以修飾；that 當連接詞時後面要接完整子句，但這裡 had 缺受詞。」
- 第二份第 47 題：原本寫「後半句已經沒有 but，所以不能再加」，語意不通。
  - 改成：「用了 Although，後半句就不能再加 but。」

### 重點卡
- Lesson 7 第 2 張（V-ing 片語）hook：
  - 原句「這些片語後面都要接 V-ing」，但同一張卡的 turn A into B 不接 V-ing。
  - 改成「give up、keep、spend 這三個片語後面都要接 V-ing」。
- Lesson 9 第 1 張 mnemonic：
  - 原句「在 l 開頭的字前面，『不』寫成 il-」說得太絕對，例如 unlucky、unlikely 用的是 un-。
  - 改成「表示『不』的字首 in- 碰到 l 開頭的字，會寫成 il-，像 illegal」。
- Lesson 9 第 2 張 mnemonic：
  - 原句「object 一定要加 to」說得太絕對。Oxford 也收 object 單獨用（不及物）和 object that…。
  - 改成「oppose 後面直接接受詞，不加 to；object 表示『反對某事』時一定要加 to」。
- 其他 11 張卡的每一條都逐條查過，沒有錯：事實、例句、陷阱、口訣，還有圖上的字。
  - 文法總整理第 3 張（since／for）的圖：Monday 到 Thursday 標 for three days，天數正確。

`node tools/check.js` 兩個檔案都 0 錯誤。

## 查證來源
Oxford Learner's Dictionaries（2026-12-26 查）：
- graffiti：[uncountable, plural]
- scenery：[uncountable]
- damage：表示損害時 [uncountable]；damages 是 [plural]，指賠償金
- trash：[uncountable]
- garbage：[uncountable]
- object（動詞）：[intransitive] object to sb/sth／doing sth；[transitive] object that…

文法說明依一般高中文法：
- 分詞形容詞
- 關係代名詞（非限定用法不用 that、whose）
- the＋比較級…, the＋比較級…
- so that／so…that／such…that
- although 和 despite 的差別
- 使役動詞與感官動詞
- 現在完成式搭配 since／for

## 請老師確認
- 兩份卷的題目都是依各課主題自己寫的，不是課本原文。
- 重點卡的「主題相關好用字」是依主題推論的，**不代表課本單字表**。拿到課本後，請對照各課實際的單字和句型。
- 第一份第 46 題第 1 格標「兩個字」。學生如果寫 so moving 以外的形容詞，例如 so sad，目前算錯。題目要的是「感人」，所以維持現狀，請老師決定要不要放寬。

## 畫面檢查
- 兩份卷的手機版（375）全部看過：自動檢查沒有問題，畫線、表格、填空格都正常。
- 重點卡 14 張看過一般版和深色版（`--dark --fig`）：圖上的字清楚，沒有壓線、重疊或超出邊界。修改過的 hook 和口訣顯示正常。
- 兩份卷都沒有 SVG 圖（只有表格）。`--size=1280 --fig` 的自動檢查沒有問題。
- 列印版：兩份的 print png 都看過，版面正常。
  - 第二份閱讀一的表格會被換頁切成兩半，這是列印分頁的問題，不是資料檔的問題，沒有改。
  - 第二份最後一頁只剩詳解的最後兩行。
