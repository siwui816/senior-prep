# 高一生物 第二次期中考範圍單元考（b21～b25）獨立審題紀錄

- 檔案：`data/units/g10-biology-e2.js`　審題日期：2026-12-26
- 作答方式：用 `tools/blind.js` 逐單元看題、不看答案自行作答；機率、鹼基數、互補序列、限制酶切位用 python3 驗算；作答後才用 `tools/compare.js` 比對，之後才打開資料檔。

## 比對結果
| 單元 | 題數 | 一致 |
|---|---|---|
| b21 2-1 性狀的遺傳 | 20 | 20 |
| b22 2-2 染色體與遺傳 | 20 | 20 |
| b23 2-3 遺傳物質 | 20 | 20 |
| b24 2-4 同一性狀具有不同的表徵 | 20 | 20 |
| b25 2-5 基因轉殖技術的應用 | 20 | 20 |

合計 100 題，一致 100，不一致 0。修改後再比對仍為 100／100，`tools/check.js` 0 錯誤。

## 修改清單（都不影響正解位置）
1. b23 第 19 題：題幹刪掉「RNA 上每 3 個相鄰的鹼基決定 1 個胺基酸」。原因：同單元第 14 題 (E) 正是考這個觀念，題幹直接洩題。
2. b24 第 14 題 (B)：原「黑暗中發芽的綠豆苗…照光後轉綠」改為「長時間在戶外工作的人，手臂曬得到太陽的部位膚色比較深」，詳解「(B) 光照」改「(B) 日曬」。原因：第 17 題題幹已說明綠豆苗變綠是照光的結果，等於洩漏 (B)。
3. b25 第 8 題 (C)：原「帶有水母螢光蛋白基因的斑馬魚」改為「帶有細菌的抗除草劑基因、噴了特定除草劑也不會枯死的大豆」，詳解同步改。原因：第 14 題的表把螢光斑馬魚列為「基因轉殖生物」，直接洩漏第 8 題答案。
4. b25 第 19 題：題幹「限制酶」改成「酵素」。原因：原題幹寫「限制酶的切割位置…用限制酶切割」，洩漏第 1 題（限制酶的功能）。
5. b24 第 20 題：增收「C、A、C」「C,A,C」「C-A-C」；b25 第 17 題增收全形「Ａ」「維生素A」。
6. b24 題組（血紅素）表格：胺基酸順序在手機上斷行成「脯胺酸－麩／胺酸－麩胺／酸」，改成每個胺基酸一行。

## 查證來源（出題者憑記憶寫的事實）
- 史蒂文斯 1905 黃粉蟲：雌 20 條大、雄 19 大 1 小 —— 正確。ASU Embryo Project https://embryo.asu.edu/pages/nettie-maria-stevens-1861-1912 ；Nature Scitable https://www.nature.com/scitable/topicpage/the-sex-of-offspring-is-determined-by-6524953
- 孟德爾 1865 宣讀、1866 刊出，1900 重新發現 —— 正確。ASU Embryo Project https://embryo.asu.edu/pages/experiments-plant-hybridization-1866-johann-gregor-mendel
- 人體細胞 DNA 約 2 公尺、細胞核直徑約 6 微米 —— 正確。NCBI Bookshelf（Alberts）https://www.ncbi.nlm.nih.gov/books/NBK26834/
- 紅鶴羽色來自食物中的類胡蘿蔔素，缺乏時變淡 —— 正確。Smithsonian National Zoo https://nationalzoo.si.edu/animals/news/why-are-flamingos-pink-and-other-flamingo-facts
- B 型肝炎疫苗用酵母菌生產重組表面抗原 —— 正確。WHO https://www.who.int/teams/health-product-policy-and-standards/standards-and-specifications/norms-and-standards/vaccine-standardization/hep-b
- 黃金米：psy（水仙，後改玉米）＋ crtI（細菌）。題目只寫「其他生物合成 β-胡蘿蔔素的基因」，不依賴細節，沒有錯。https://embryo.asu.edu/handle/10776/6275 ；https://pubmed.ncbi.nlm.nih.gov/15793573/
- 喜馬拉雅兔：酪胺酸酶對溫度敏感，低溫部位才長深色毛 —— 正確（Pierce 遺傳學教科書）。題目的「背部剃毛冰敷長黑毛」是教科書常見的情境，題目也沒寫確切溫度。
- 繡球花：酸性土壤鋁可被吸收→藍；中性到鹼性→粉紅 —— 正確（UGA、UMass Extension）。題目只說酸鹼影響花色，不依賴機制。https://www.umass.edu/agriculture-food-environment/home-lawn-garden/fact-sheets/growing-tips-hydrangeas-color-fertilizing
- 鐮形血球：HBB 第 6 個密碼子 GAG→GTG，麩胺酸→纈胺酸；CCT GAG GAG＝脯－麩－麩（第 5–7 個）—— 正確。ClinVar https://www.ncbi.nlm.nih.gov/clinvar/variation/15333/ ；GeneReviews https://www.ncbi.nlm.nih.gov/books/NBK1377/
- Bt 玉米：蘇力菌殺蟲蛋白基因，對玉米螟幼蟲有效 —— 正確。Univ. of Kentucky https://entomology.mgcafe.uky.edu/ef130
- 新改的大豆選項：抗嘉磷塞大豆的 CP4 EPSPS 基因來自農桿菌（細菌）—— FAO GM Foods Platform。
- 基因轉殖山羊生產人類抗凝血酶（ATryn）—— FDA 2009 核准，正確。

## 請老師確認
1. b23 第 17 題考「DNA 聚合酶」：泰宇課本有沒有出現這個名詞（重點卡沒寫）。
2. b22 第 4 題史蒂文斯黃粉蟲的染色體數（事實正確）是否超出課本「性染色體的發現」的深度；題目本身可以靠題幹推理。
3. b24 第 6 題喜馬拉雅兔冰敷的表是情境資料，不是某篇論文的數據。

## 其他觀察（沒有改）
- 同一觀念重複出現但不算題幹洩題：b23 第 6／8 題題幹的「以 DNA 一股為模板」和第 15 題 (B)；b25 第 6 題題幹與第 13 題 (B)。
- 列印版：b22 譜系圖「未塗色」的方形、圓形用 `var(--paper)` 填色，紙本上是很淡的綠色而不是白色（app.css 列印時的 --paper 不是白色），看得出和紅色的差別，但不是全白。

## 畫面
- 手機 375：五個單元全部看過。深色有圖題：五個單元都看過。重點卡淺色、深色：都看過（截圖工具把 2-1、2-2、2-5 卡片最底下的「老師碎碎念」截掉一部分，文字已在資料檔逐字看過）。
- 1280 寬有圖題：共 14 張，看了每個單元含主圖的 1 張（共 5 張），其餘 9 張只看自動檢查（沒有問題）。
- 列印 png：共 24 張，看了 8 張（各單元有圖、有表的頁），其餘只看自動檢查。
