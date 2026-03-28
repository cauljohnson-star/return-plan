## [EP04] 零成本架站教學：Cloudflare 免費全家桶
**平台：** YouTube
**時長：** 14 分鐘
**縮圖概念：** Cloudflare 的橘色 logo 放在畫面中央，四周環繞著小圖示：盾牌（安全）、閃電（速度）、地球（CDN）、鎖頭（SSL）。大字標題「免費架站？真的假的？」，底下小字「Cloudflare 全家桶教學」。背景色深藍。

**大綱：**
1. Hook（0:00-0:30）
2. 問題定義（0:30-2:00）
3. 解法展示（2:00-8:00）
4. 實際操作/Demo（8:00-12:00）
5. 總結 + CTA（12:00-end）

**完整文字稿：**

### Hook（0:00-0:30）

> [畫面：螢幕錄製，Google 搜尋「架網站費用」]
>
> 我 Google 了一下「架網站費用」。第一個結果跟我說，企業官網大概要 5 萬到 30 萬台幣。第二個結果說，一年的主機費大概 3,000 到 12,000。
>
> [畫面：切到正臉，露出馬蓋先式的微笑]
>
> 我跟你說一個秘密：我幫工廠架的官網，年費是零。Z-E-R-O，零。不是第一年免費後面開始收你錢那種，是真的零。
>
> 怎麼做到的？三個字：Cloudflare。今天全部教給你。

### 問題定義（0:30-2:00）

> [畫面：簡報，標題「中小企業架網站的四大冤枉錢」]
>
> 先講你為什麼會被報價 5 萬到 30 萬。
>
> 一般架一個企業官網，費用拆成四塊：
>
> **一，網域。** 就是你的 .com 或 .tw 網址。這個大概一年 300 到 1,000 塊台幣，看你選什麼。這個沒辦法免費，但很便宜。Cloudflare Registrar 是「at cost」，也就是他們不賺差價，所以是市面上最便宜的之一。
>
> **二，主機。** 就是放你網站的伺服器。傳統的虛擬主機一年大概 3,000 到 6,000。VPS 更貴。但如果你用 Cloudflare Pages，免費。而且速度比你花錢買的那些主機還快，因為它是全球 CDN，在三百多個城市都有節點。
>
> **三，SSL 憑證。** 就是那個讓你的網址有鎖頭的東西。以前要花錢買，現在 Cloudflare 自動幫你裝，免費。
>
> **四，設計和開發。** 這是最大的一塊費用。請人幫你做網站，設計加開發，少則兩三萬多則二三十萬。但⋯⋯你的官網真的需要那麼複雜嗎？
>
> [畫面：切回正臉]
>
> 講一個都市傳說。有一間在桃園的塑膠射出工廠，花了二十萬做了一個超漂亮的官網。動畫、3D 模型、互動效果，什麼都有。結果呢？他們的客戶 90% 是用手機看的，那個網站在手機上跑超慢，而且客戶根本不在乎你的動畫，他們只想看你有沒有能力做他要的東西。
>
> 中小企業的官網，你需要的是：公司簡介、產品和服務列表、聯繫方式、也許一個部落格放成功案例。就這樣。這些東西，我今天教你免費搞定。

### 解法展示（2:00-8:00）

> [畫面：簡報，標題「Cloudflare 免費全家桶」]
>
> Cloudflare 是一間做網路基礎建設的公司，全世界大概有 20% 的網站都在用他們的服務。他們的商業模式是靠大企業的付費方案賺錢，但免費方案對中小企業來說已經非常豐盛了。
>
> 我把你會用到的免費服務列出來：
>
> [畫面：列表逐一出現]
>
> **1. Cloudflare Registrar** — 買網域，零加價。
> **2. Cloudflare DNS** — 全世界最快的 DNS 之一，免費。
> **3. Cloudflare Pages** — 靜態網站託管，免費。每月 500 次 build，無限頻寬。
> **4. Cloudflare SSL** — 自動幫你加密，免費。
> **5. Cloudflare CDN** — 全球加速，免費。
> **6. Cloudflare WAF** — 基本的網站防火牆，免費方案有基礎防護。
> **7. Cloudflare Zero Trust** — VPN 替代方案，50 人以下免費。
> **8. Cloudflare R2** — 物件儲存，類似 AWS S3，每月 10GB 免費。
> **9. Cloudflare Workers** — Serverless 運算，每天 10 萬次請求免費。
> **10. Cloudflare Email Routing** — 自訂 Email 轉寄，免費。
>
> [畫面：切回正臉，假裝很震驚]
>
> 十個免費服務。你用這十個東西，可以建出一個完整的企業 web 基礎建設。我再講一次：免費。
>
> 好，讓我拆解一下怎麼把這些東西組合成一個完整的企業官網。
>
> **架構是這樣的：**
>
> [畫面：畫一個簡單的架構圖]
>
> 你用 Hugo 或 Astro 這種靜態網站生成器來做網站。不要怕，這不是寫程式，這些工具有大量的免費模板，你只要改文字和圖片就好。
>
> 然後你把網站的 source code 放在 GitHub 上面——GitHub 也是免費的。
>
> 接著用 Cloudflare Pages 連接你的 GitHub，每次你更新內容、push 到 GitHub，Cloudflare Pages 自動幫你 build 和部署。零秒部署，不需要你去操作任何東西。
>
> DNS 指到 Cloudflare，SSL 自動裝好，CDN 自動啟用。全世界任何地方開你的網站都是秒開。
>
> **Email 怎麼辦？**
>
> 你用 Cloudflare Email Routing，可以設定 info@yourdomain.com 自動轉寄到你的 Gmail。客戶寄信到你的企業 Email，你在 Gmail 裡面收。免費。
>
> 如果你要用企業 Email 回信——就是從 info@yourdomain.com 寄出去——你可以在 Gmail 設定「Send mail as」，用 SMTP 回信。教學網路上很多，或者你可以直接用 Google Workspace，一個人一個月七塊多美金。
>
> **圖片和檔案呢？**
>
> 產品照片、PDF 型錄這些，你可以放在 Cloudflare R2。每月 10GB 免費儲存、免費流量。一般中小企業的官網，10GB 用不完。
>
> **如果你需要一些動態功能呢？**
>
> 比如一個簡單的聯繫表單。你可以用 Cloudflare Workers 來處理。寫一個小小的 function，收到表單提交的時候自動寄 Email 通知你。每天 10 萬次請求免費，你的聯繫表單一天大概收到⋯⋯三封？綽綽有餘。
>
> [畫面：切回正臉]
>
> 有人會問：用免費的東西，會不會不穩定？會不會明天就收起來？
>
> Cloudflare 是一間上市公司，市值超過 300 億美金。他們的免費方案是他們商業策略的一部分——讓小公司免費用，等小公司長大了，自然會升級付費方案。所以他們不會隨便砍掉免費方案的。
>
> 而且 Cloudflare 的 infrastructure 是全世界頂級的。很多大公司付了大錢也是用 Cloudflare。你用免費方案，底層的 infrastructure 是一樣的。差別只是一些進階功能和客服支援。

### 實際操作/Demo（8:00-12:00）

> [畫面：螢幕錄製]
>
> 好，我現在實際 demo 完整的架站流程。從零開始。
>
> **步驟一：買網域。**
>
> [畫面：打開 Cloudflare Dashboard，進入 Registrar]
>
> 登入 Cloudflare，到 Domain Registration，搜尋你要的網域名稱。我搜尋⋯⋯就用一個假的好了⋯⋯「demo-factory.com」。你看，一年 $10.11 美金，大概三百多塊台幣。直接買。
>
> 注意，.com.tw 的話你要先去 TWNIC 買，然後再把 DNS 指到 Cloudflare。
>
> **步驟二：建立網站。**
>
> [畫面：打開 terminal]
>
> 我用 Hugo 來做。先安裝 Hugo⋯⋯然後建立一個新專案：
>
> ```bash
> hugo new site demo-factory
> cd demo-factory
> ```
>
> 接著安裝一個模板。我用一個叫 PaperMod 的模板，很乾淨很快：
>
> ```bash
> git init
> git submodule add https://github.com/adityatelange/hugo-PaperMod themes/PaperMod
> ```
>
> [畫面：編輯 config.yml]
>
> 然後改一下設定檔。網站名稱改成「大明精密工業」——假的啦——語言設定為繁體中文⋯⋯
>
> [畫面：快速編輯幾個頁面——首頁、關於我們、產品列表、聯繫方式]
>
> 我快速把幾個頁面建好。你看，Hugo 用 Markdown 寫內容，就跟寫筆記一樣：
>
> ```markdown
> ---
> title: "關於我們"
> ---
>
> 大明精密工業成立於 1988 年，專精 CNC 精密加工⋯⋯
> ```
>
> 在本地預覽一下：`hugo server`⋯⋯
>
> [畫面：瀏覽器打開 localhost，展示網站預覽]
>
> 你看，已經有一個像樣的網站了。乾淨、快速、響應式——手機上也好看。
>
> **步驟三：推到 GitHub。**
>
> [畫面：terminal]
>
> ```bash
> git add .
> git commit -m "initial site"
> git remote add origin https://github.com/demo/demo-factory-site.git
> git push -u origin main
> ```
>
> 好了，程式碼在 GitHub 上了。
>
> **步驟四：連接 Cloudflare Pages。**
>
> [畫面：回到 Cloudflare Dashboard，進入 Pages]
>
> 在 Cloudflare Pages 點「Create a project」→「Connect to Git」→ 選你的 GitHub repo → Framework preset 選 Hugo → 點 Deploy⋯⋯
>
> [畫面：等待 build，大概一分鐘]
>
> 你看，正在 build⋯⋯好了！Deploy 成功。Cloudflare 給了一個臨時網址，我打開看⋯⋯
>
> [畫面：打開 Cloudflare 給的臨時網址]
>
> 完美。網站已經上線了。而且注意看，自動就有 HTTPS。
>
> **步驟五：綁定自訂網域。**
>
> [畫面：在 Cloudflare Pages 設定 Custom Domain]
>
> 在 Pages 設定裡面加入你剛才買的網域，Cloudflare 自動幫你設定 DNS 記錄和 SSL 憑證⋯⋯好了。
>
> 現在打開 demo-factory.com⋯⋯
>
> [畫面：打開自訂網域，網站正常顯示]
>
> 搞定。你的企業官網上線了。
>
> **步驟六：設定 Email。**
>
> [畫面：進入 Cloudflare Email Routing 設定]
>
> 最後一步。到 Email Routing，設定 info@demo-factory.com 轉寄到你的 Gmail⋯⋯加入 DNS 記錄⋯⋯驗證一下⋯⋯好了。
>
> 現在客戶寄信到 info@demo-factory.com，你在 Gmail 裡就收得到了。
>
> [畫面：展示寄一封測試信，然後 Gmail 收到了]
>
> [畫面：切回正臉]
>
> 整個過程花了多少時間？如果你內容已經準備好的話，大概三十分鐘。花了多少錢？一年三百多塊台幣的網域費。其他全部免費。
>
> 而且你以後要更新網站內容，只要改 Markdown 檔案、push 到 GitHub，Cloudflare 自動部署。不用開 FTP、不用進後台、不用擔心伺服器被駭。
>
> 這個網站的效能有多好？我用 Google PageSpeed Insights 測一下⋯⋯
>
> [畫面：PageSpeed Insights 測試結果，顯示接近滿分]
>
> 你看，效能分數 99。載入時間不到一秒。你花 20 萬做的 WordPress 網站，分數可能還沒這個高。

### 總結 + CTA（12:00-end）

> [畫面：回到簡報，總結頁面]
>
> 今天的 Cloudflare 全家桶架站組合：
>
> | 項目 | 服務 | 費用 |
> |------|------|------|
> | 網域 | Cloudflare Registrar | ~$300/年 |
> | 主機 | Cloudflare Pages | $0 |
> | SSL | Cloudflare 自動 | $0 |
> | CDN | Cloudflare 自動 | $0 |
> | Email | Cloudflare Email Routing | $0 |
> | 檔案儲存 | Cloudflare R2 | $0 (10GB 以內) |
> | **年度總成本** | | **~$300 台幣** |
>
> 三百塊。一頓便當的錢。你得到一個全球加速、自動加密、高效能、好維護的企業官網。
>
> [畫面：切回正臉]
>
> 我知道有些人會說：「可是我不會用 Hugo 啊、我不會用 GitHub 啊。」沒關係，這支影片你可以暫停慢慢跟著做。或者你找公司裡面最年輕的那個同事，把這支影片給他看，他一定搞得定。
>
> 而且我之後會出一個更詳細的 step-by-step 教學系列，從安裝 Git 開始，一步一步帶你完成。如果你有興趣，在底下留言告訴我。
>
> 馬蓋先用口香糖紙就能做出指南針，你用 Cloudflare 的免費方案就能做出一個專業的企業官網。不要讓「沒預算」成為你不做官網的藉口。
>
> 下一集是一個特別的故事集——我會分享從越南鞋廠到台中工廠，AI 代理人在真實製造現場的故事。那一集會比較感性，但裡面有很多你可以直接帶走的 insight。
>
> 按讚、訂閱、小鈴鐺。把這支影片分享給那個一直說「架網站太貴了」的老闆朋友。
>
> 我是 AI 馬蓋先，我們下集見。
>
> [畫面：片尾動畫 + 訂閱按鈕]
