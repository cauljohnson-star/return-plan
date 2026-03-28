# SEO 關鍵字策略

> 品牌：@hsuanbuilds / AI馬蓋先
> 目標市場：台灣中小企業（製造業為主）
> 最後更新：2026-03-28

---

## 核心關鍵字（繁體中文）

| 關鍵字 | 搜尋意圖 | 內容對應 |
|---|---|---|
| 本地 LLM 部署 | 教學/How-to | EP02 長影片 + 文章 |
| 中小企業 AI | 資訊/探索 | EP03 長影片 + 落地頁 |
| 台灣工廠自動化 | 資訊/探索 | EP05 長影片 |
| AI 代理人 | 教學/探索 | EP01 長影片 + 短影片系列 |
| 免費 AI 工具 | 教學/How-to | 短影片 Day10 |
| ERP 影子系統 | 專業/深度 | 短影片 Day05 + 長影片 |
| FPGA AI 應用 | 專業/深度 | 短影片 Day08 |
| Cloudflare 免費教學 | 教學/How-to | EP04 長影片 |

---

## 長尾關鍵字

### 問題型（搜尋量低但轉換率高）

- 「中小企業怎麼用 AI」
- 「不用雲端的 AI 方案」
- 「台灣製造業 AI 轉型」
- 「本地跑 ChatGPT」
- 「工廠 Excel 自動化」
- 「AI 不上雲 資料安全」
- 「小工廠 AI 導入」
- 「ERP 不能改怎麼辦」

### 比較型

- 「本地 LLM vs ChatGPT」
- 「Llama vs Mistral 比較」
- 「雲端 AI vs 本地 AI」
- 「免費架站 Cloudflare vs Netlify」

### 教學型

- 「Ollama 安裝教學」
- 「Cloudflare Pages 免費架站」
- 「Cloudflare Workers 教學」
- 「本地 LLM 推薦 2026」
- 「AI 代理人怎麼做」

---

## SEO 頁面規劃

每支 YouTube 影片對應一篇 hsuanbuilds.com 文章頁：

| 影片 | 對應文章 URL | 主要關鍵字 |
|---|---|---|
| EP01: 一台筆電幫工廠省 IT 部門 | /blog/one-laptop-factory | 中小企業 AI, AI 代理人 |
| EP02: 本地 LLM 完全指南 | /blog/local-llm-guide | 本地 LLM 部署, 本地跑 ChatGPT |
| EP03: 台灣中小企業 AI 落地障礙 | /blog/taiwan-sme-ai | 台灣製造業 AI 轉型 |
| EP04: Cloudflare 免費全家桶 | /blog/cloudflare-free-stack | Cloudflare 免費教學 |
| EP05: AI 代理人的真實故事 | /blog/ai-agent-story | AI 代理人, 工廠自動化 |

### 文章結構模板

```
<article>
  <h1>[影片標題] — 含主要關鍵字</h1>
  <meta description="[150字摘要，含關鍵字]">

  [YouTube 影片嵌入]

  <h2>重點摘要</h2>
  [文字版內容，300-500 字]

  <h2>相關資源</h2>
  [內部連結到其他文章]

  <h2>常見問題</h2>
  [FAQ schema markup，3-5 個問答]
</article>
```

---

## 站內 SEO 技術清單

- [x] 每頁有唯一 `<title>` 和 `<meta description>`
- [x] Open Graph + Twitter Card meta tags
- [x] 語義化 HTML（h1 > h2 > h3）
- [ ] sitemap.xml（Pages 部署後生成）
- [ ] robots.txt
- [ ] JSON-LD 結構化資料（Person + Organization）
- [ ] 文章頁 FAQ schema
- [ ] canonical URL 設定
- [ ] 圖片 alt 文字
- [ ] 內部連結策略（每篇文章至少 2 個內部連結）

---

## 外部 SEO 策略

1. **YouTube → 網站導流**：每支影片說明欄放文章連結
2. **X/Threads → 網站導流**：用短連結（link.hsuanbuilds.com）追蹤
3. **社群訊號**：固定在 X 發布技術觀點，附網站連結
4. **長尾內容**：針對「中小企業怎麼用 AI」等問題型關鍵字寫深度文章

---

## 監測指標

- Cloudflare Web Analytics：頁面瀏覽量、訪客來源
- YouTube Studio：影片觀看次數、搜尋關鍵字
- 短連結系統：各平台點擊數追蹤
- 每月檢視一次關鍵字排名變化（Google Search Console）
