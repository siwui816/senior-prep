# 高一英文 第一次期中考範圍單元考（e1、e2、e3、er1）獨立審題紀錄

檔案：`data/units/g10-english-e1.js`　審題日期：2026-12-26

## 作答方式
- 用 `tools/blind.js` 逐單元看題、自己作答，寫成 JSON 後用 `tools/compare.js` 比對；比對完才打開資料檔。
- 表格題用 python3 驗算：7.5 − 5 = 2.5、90 ÷ 30 = 3、8.5 ÷ 2 = 4.25（Dan 的 5 小時不是一半）、90 分 = 1.5 小時。
- 拼字題逐題數過字母數和底線數（memory 6、challenge 9、embarrassed 11、excited 7、battery 7、habit 5、communicate 11、attention 9、enemy 5、survive 7、comfortable 11、creature 8、healthy 7、technology 10、decision 8、unforgettable 13），都和詳解一致。

## 比對結果
| 單元 | 題數 | 一致 |
|---|---|---|
| e1 Lesson 1 | 20 | 20 |
| e2 Lesson 2 | 20 | 20 |
| e3 Lesson 3 | 20 | 20 |
| er1 Review 1 | 20 | 20 |

80 題全部一致，沒有答案錯誤。

## 修改清單（5 處，都不影響正解位置）
1. e1 重點卡 hook：「感官動詞」改成「感官連綴動詞」。臺灣文法書的「感官動詞」通常指 see／hear／watch＋受詞＋原形，和這張卡講的 look／sound／smell／taste／feel 不同，圖說本來就寫「感官連綴動詞」，統一用詞。
2. e1 第 19 題詳解：答案本來就收 Make／Be、sure／certain，詳解補上「Make certain 也可以」。
3. e2 第 6 題：誘答 rent 換成 spend，詳解同步改。May I rent your charger? 文法上說得通（付錢租），換掉後 borrow 才是唯一正解。
4. e3 克漏字文章：「one of its eyes is closed … the second one is open」改成「one of its eyes is usually closed … its second eye stays open」。研究寫的是對側的眼睛「通常」閉著或半閉，原句講得太絕對，the second one 也不自然（不能寫 the other，會洩漏空格 2 的答案）。
5. e3 第 13 題詳解配合改成「一隻眼睛通常閉著」。

## 查證來源
- 海豚半腦睡眠、一半醒著控制游泳與換氣、兩半輪流、對側眼睛通常閉著：Scientific American〈Meet the Animals That Literally Sleep with One Eye Open〉；Lyamin 等人的回顧論文（PMC8742503、PubMed 27471418）；CNRS News〈Cetaceans keep an eye open〉。
- 海獺睡覺時常把自己纏在海藻（kelp）裡以免漂走：NOAA Monterey Bay National Marine Sanctuary；Aquarium of the Pacific。
- 藍鯨是地球上有史以來最大的動物、鯨屬哺乳綱：NOAA Fisheries Blue Whale 物種頁。
- 長頸鹿：San Diego Zoo「tallest land animals」、National Geographic「world's tallest mammals」、Guinness「tallest mammal」（4.6–5.5 公尺）。
- 獵豹是陸地上最快的動物：重點卡寫的是 the fastest animal on land，有加 on land，正確。
- on the other hand：Merriam-Webster「用來引出和前一句相對比的敘述」，er1 第 8 題用法成立，其他三個選項都不是對比。
- 文章與題目裡沒有需要查證的動物數字（文章只有 212 則訊息、表格數字，都是自編情境）。

## 逐項確認（沒有改）
- e2 第 6 題 lend／borrow、er1 第 5 題 affect／effect（can 後接原形動詞「影響」只能是 affect；effect 當動詞是「促成」，不接 memory）、er1 第 8 題：正解唯一。
- 翻譯題：e1 19 的 Make sure／Be sure／Make certain／Be certain 四種都是正確英文；e2 19、20、e3 19、20、er1 19、20 只有一種自然寫法。
- 洩題：同單元內沒有題目直接給出別題答案。e3 第 8、18 題的題幹有「the＋最高級」的樣子，對第 20 題是很輕微的提示，沒有改。
- 四張重點卡的文法說明、例句、口訣、陷阱逐條看過，沒有錯。

## 請老師確認
1. e3 第 20 題「長頸鹿是世界上最高的動物」：權威來源多寫「最高的陸地動物／哺乳類」，說「世界上最高的動物」一般也成立，保留原句。
2. er1 第 20 題只收 As soon as；「The moment that」文法上也對但學生幾乎不會這樣寫，沒有加收。
3. 各課單字與句型是依主題自編，是否和課本該課的單字表、句型一致，要對照課本。

## 畫面
- 手機版 375（交卷後）：e1、e2、e3、er1 每一張都看過；er1 另看深色、1280 寬（表格那張）與列印 png（表格那頁）。
- 重點卡 notes1：淺色、深色都看過，四張卡的圖沒有壓字、超出或看不清楚。
- 自動檢查全部「沒有問題」。`tools/check.js` 0 錯誤。
