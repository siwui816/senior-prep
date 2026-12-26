# 高一地理 第二次期中考範圍單元考（g31、g32、g41、g42）獨立審題紀錄

審題日期：2026-12-26。檔案：`data/units/g10-geography-e2.js`。

## 作答方式
- 用 `tools/blind.js` 逐單元看題、獨立作答，比對前沒有打開資料檔。計算題（格數與面積、環域距離、最短路徑、坡度、疊圖、抬升量、坡降、河階高差、表面積）全部用 python3 驗算；每張圖讀 SVG 座標確認方向與數字。
- 比對結果：g31 22/22、g32 22/22、g41 22/22、g42 22/22，共 88 題全部一致。

## 修改清單
1. g32 第 5 題（環域）：丙原本在西 5 北 1（約 510 公尺，只超出 2%），改成西 5 北 2（約 539 公尺），圖、aria-label、詳解一起改；答案不變（甲、丁）。
2. g32 第 21 題（坡度）：填充答案加收「25%」。
3. g42 第 9 題題幹刪掉「谷底寬平、谷壁陡峭」（會直接洩漏第 17 題選項 C）。
4. g42 第 22 題題幹刪掉「向下加深河谷」「向兩側加寬河谷」的說明（會提示第 1 題、第 16 題 E、第 18 題 D）。
5. g42 重點卡陷阱：「等高線凸向哪裡，水就從那裡流過來」前面加上「河谷的」，避免套用到山脊。

## 沒改但有互相提示的地方（程度輕）
- g41 第 9 題題幹（熱帶化學風化旺盛）會幫到第 13、14 題；第 6 題會幫到第 18 題 A。
- g31 第 7 題（4 顆衛星）和第 18 題 D；第 2 題題幹的空間資料定義會幫到第 1、15 題。

## 查證來源
- 衛星定位至少 4 顆：NOAA https://oceanservice.noaa.gov/education/tutorial_geodesy/geo09_gps.html ；四個全球系統：https://www.gps.gov/other-global-navigation-satellite-systems-gnss
- 沖積扇扇頂粗粒易下滲：國教院教育百科 https://pedia.cloud.edu.tw/Entry/Detail/?title=%E6%B2%96%E7%A9%8D%E6%89%87 ；扇端湧泉只查到 USGS 報告的搜尋摘要（原頁打不開）。
- 河階：LibreTexts An Introduction to Geology 11.7；NPS Bighorn Canyon（越高越老）https://www.nps.gov/articles/nps-geodiversity-atlas-big-horn-canyon-montana-and-wyoming.htm
- 三角洲：NPS https://www.nps.gov/articles/delta-landforms.htm
- 氣候與風化、表面積：LibreTexts Dastrup 5.1、Ritter 17.1
- 朝南坡冬季日照：UBC 大氣科學教材 https://www.eoas.ubc.ca/courses/atsc113/snow/met_concepts/07-met_concepts/07h-aspect-effects/
- 曲流、牛軛湖：NPS https://www.nps.gov/articles/meandering-stream.htm
- 冰河地形：NPS https://www.nps.gov/kefj/learn/nature/glacier-terminology.htm 、https://www.nps.gov/klgo/learn/nature/glaciers.htm
- 板塊：USGS This Dynamic Earth（LibreTexts 收錄版）；國教院電子報 https://epaper.naer.edu.tw/edm?grp_no=4&edm_no=230&content_no=3976
- 土石流三條件：農村發展及水土保持署 https://246.ardswc.gov.tw/DebrisFlow/Features
- 雪山 1 號圈谷：scope-geography.md 所列林業署、雪霸國家公園文件；本次雪霸網頁打不開，只看到搜尋摘要。

## 請老師確認
1. g42 第 5 題詳解「地下水常在扇端冒出形成湧泉」：沒有找到臺灣官方來源的原文，請對照課本。
2. g42 第 21 題雪山圈谷：雪霸國家公園的說明提到圈谷是否為冰斗仍有討論；題目已寫「被認為是」，請確認課本寫法。
3. g41 第 14 題「熱帶風化土層通常比較厚」、第 13 題沙漠「熱脹冷縮」：是教科書通則，權威來源只找到「乾燥區以物理風化為主」，沒有逐字支持這兩句。
4. g41 第 19 題東非大裂谷：USGS 的說法是「發展中的張裂帶」，課本若歸為張裂性邊界則無誤。
5. g42 重點卡「側蝕…形成曲流」、第 18 題 D：來源寫的是外岸側蝕加內岸堆積使曲流擴大，請對照課本用語。
6. g32 第 16 題 D（大樓擋視野算地勢分析）：依「視域分析屬於地勢分析」判斷，請確認龍騰的分類。

## 畫面
- 手機 375 寬交卷後：四個單元全部 14 張都看過，自動檢查沒有問題。
- 深色有圖題目四張、重點卡淺色與深色各一張都看過。重點卡截圖只到 1500 像素高，3-1、4-1、4-2 三張卡最後的「老師碎碎念」下半段沒截到（純文字）。
- 1280 寬有圖題目 13 張只看了 2 張（g32 第 5 題、g42 第 8 題）；列印 png 19 張只看了 2 張。自動檢查都沒有問題。
- 列印版的圖偏小（g32 第 5 題、g42 第 8 題的標籤字很小），屬於 app.css 的列印樣式，沒有改。

## 第二輪修改（消除同單元互相提示，2026-12-26）
6. g31 第 2 題：原題幹直接寫出空間資料的定義（提示第 1、15 題），整題改成考「數化（數位化）」；選項改為數化、遙測、衛星定位、實地調查，正解仍是 (A)，詳解重寫。
7. g31 第 18 題選項 D：原「只要收到 1 顆衛星…」和第 7 題重複，改成「衛星定位只能在白天使用，晚上無法定位」（仍為錯誤選項），詳解同步；正解仍是 (C)。
8. g41 第 9 題：原題幹寫出「熱帶化學風化旺盛」（提示第 13、14 題），整題改成考「裂縫多的岩石風化得快的原因」（接觸面積變大），正解仍是 (A)，詳解重寫。
9. g41 第 18 題選項 A：原「張裂性邊界互相靠近」和第 6 題重複，改成「板塊移動得很快，一年可以移動好幾公里」（仍為錯誤選項），詳解同步；正解仍是 (C)。
- 改完用 blind.js 重解這四題，compare.js 比對 g31、g41 共 44 題全部一致；check.js 0 錯誤；正解分布不變（g31 A3 B4 C4 D3、g41 A4 B3 C4 D3）；shot.js --check 自動檢查沒有問題（這四題改後沒有重新看截圖，都是純文字題）。
- 請老師確認：g31 第 2 題用詞「數化（數位化）」是否和龍騰課本一致；g41 第 18 題 A 的依據是「板塊每年約移動數公分」（國中已學）。
