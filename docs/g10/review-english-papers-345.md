# 高一英文 期末考模擬卷 第三～五份 獨立審題紀錄

審題日期：2026-12-26
檔案：`data/sets/g10-english-3.js`、`g10-english-4.js`、`g10-english-5.js`（這三份沒有重點卡，重點卡部分跳過）

## 作答方式
- 用 `node tools/blind.js` 看題目（不印答案），比對前沒有打開資料檔，也沒有 grep answer／explain。
- 每題自己作答。閱讀測驗的金額、時間用算式驗算：
  - 第三份 31：買二送一 35×2＝70。
  - 第三份 32：50＋25＋39＝114。
  - 第三份 33：40×0.8＝32。
  - 第四份 31：450×2＋230＝1,130。
  - 第四份 32：每一班都是 1 小時 10 分。
  - 第四份 34：12:40 到 17:30 是 4 小時 50 分，不到 5 小時。
  - 第五份長條圖：78／55／31%，和長條長度（×1.6）一致。
- 填充題寫學生最可能寫的答案，再執行 `node tools/compare.js`。

## 比對結果
| 份 | 比對題數 | 一致 | 不一致 |
|---|---|---|---|
| 第三份 | 47 | 47 | 0 |
| 第四份 | 47 | 47 | 0 |
| 第五份 | 47 | 47 | 0 |

## 比對後逐題檢查（打開資料檔）
- 141 題的詳解都和正解一致，錯誤選項的說明也都正確。
- 填充題的 `|` 替代寫法已經收得很齊，例如：
  - colour／colours、parcels、contest、regulations
  - It's not／It isn't
  - had sold out
  - is accustomed to performing
  - has practised
  - So long as
- topic 都符合 `units.md` 的格式；沒有宣稱某個字或句型是課本該課的內容。

## 修改清單
1. **第五份第 25 題題幹洩漏第 24 題答案（確定，已修）**
   - 原題幹寫「Our island's beauty is a gift, but **protecting it** is a duty, one that I am proud to （5）」，直接把第 24 題的正解 protecting 印出來了。
   - 改成「…but <u>（4）</u> it is a duty, one that I am proud to <u>（5）</u>.」，和短文原文的寫法一致。
2. **第四份第 46 題 (2) 補收一種寫法**
   - 補上 `which they could paint on`。原本已經收了 on which they could paint／that they could paint on，這個寫法同樣正確，漏收會被判錯。

`node tools/check.js` 三份都是 0 錯誤。

第五份有一則相似度警告：「第 25 題和第 24 題 66% 相似」。原因是兩題引同一句短文，修改後已經不洩漏答案，保留。

## 查證來源（Oxford Learner's Dictionaries）
- humble：having a low rank or social position（第五份第 2 題 humble backgrounds）
- shelf life：the length of time that food, etc. can be kept before it is too old to be sold（第五份第 36 題）
- triumph：a great success, achievement or victory（第三份第 12 題）
- take on：to decide to do something; to agree to be responsible for something（第五份第 25 題）
- in return (for something)（第五份第 23 題）
- miss out：to fail to benefit from something useful or fun by not taking part in it（第四份第 22 題）
- dig：to search in something in order to find an object（第三份第 21 題）
- afford：to have enough money to be able to buy or do something（第三份第 22 題）
- succeed：to achieve something that you have been trying to do（第三份第 3 題）
- fine (n.)：a sum of money that must be paid as punishment（第三份第 42 題 fined）

## 請老師確認
- 第三份第 45 題 (2) 只收 `but also`。學生寫 `not only … but helped …`（省略 also）文法上也有人接受，目前會判錯。詳解已寫明「(2) 要寫 but also」，維持原樣，請老師決定要不要放寬。
- 第五份第 45 題 (2) 收了 `will keep / can keep`（the island will keep beautiful）。keep + 形容詞可以當不及物用，但這個搭配比較少見。另外沒有收 `will be`（少了「保持」的意思），請老師確認。
- 第四份第 27 題選項有 Instead of，同卷第 46 題要填 Instead of punishing，提示性不大，保留。
- 以上都是一般高一文法與字彙，沒有依賴課本內容。課本單字表、句型查不到，題目沒有宣稱是課本內容。

## 畫面檢查
- 看過的畫面：
  - 三份手機版全部
  - 第五份（唯一有 SVG 圖）的 `--dark --fig`、`--size=1280 --fig`
  - 三份 `--print` 的 png
- 自動檢查都沒有問題；表格、長條圖、深色模式、列印版面都正常。
- 給 app.css 的問題（不是資料問題，沒有改）：
  - 手機版填充題的作答框寬度固定，長答案會被切掉，例如 responsibilit、the more mo。
  - 這只是顯示問題，判分不受影響。
