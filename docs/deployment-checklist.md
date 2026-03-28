# 上線檢查清單

> 品牌衝刺 Day 13-15 使用

---

## Phase 1：基礎建設

### 域名 & DNS
- [ ] hsuanbuilds.com DNS 在 Cloudflare
- [ ] www.hsuanbuilds.com → redirect 到 apex
- [ ] link.hsuanbuilds.com Workers route 設定
- [ ] api.hsuanbuilds.com Workers route 設定
- [ ] demo.hsuanbuilds.com Pages 設定
- [ ] SSL/TLS 模式設為 Full (Strict)
- [ ] HSTS 已啟用

### 品牌官網 (hsuanbuilds.com)
- [ ] Pages 部署成功
- [ ] 首頁在手機上顯示正常（iPhone SE 尺寸測試）
- [ ] 首頁在桌面上顯示正常
- [ ] 所有外部連結都能開啟（YouTube, X, Threads）
- [ ] Meta tags 正確（title, description, OG）
- [ ] Cloudflare Web Analytics snippet 已加入
- [ ] 聯絡表單可以送出
- [ ] favicon 顯示正確

### 視覺資產
- [ ] YouTube Banner 已上傳（2560x1440）
- [ ] YouTube 頭像已上傳（800x800）
- [ ] OG image 測試（Facebook Sharing Debugger / Twitter Card Validator）

---

## Phase 2：內容

### YouTube 頻道
- [ ] 頻道名稱：AI馬蓋先
- [ ] Handle：@hsuanbuilds
- [ ] About 文案已更新（from bios.md）
- [ ] Banner 已上傳
- [ ] 頭像已上傳
- [ ] 頻道連結已加入（hsuanbuilds.com, X, Threads）
- [ ] 預設上傳設定（標題模板、說明模板、標籤）

### X (Twitter)
- [ ] Handle：@hsuanbuilds
- [ ] Bio 已更新（from bios.md）
- [ ] 頭像已上傳
- [ ] Banner 已上傳
- [ ] 網站連結已加入
- [ ] 釘選推文：自我介紹

### Threads
- [ ] Handle：@hsuanbuilds
- [ ] Bio 已更新
- [ ] 頭像已上傳

### 內容排程
- [ ] 15 支短影片腳本已完成
- [ ] 5 支長影片腳本已完成
- [ ] 內容行事曆已排定（4/1-4/15）
- [ ] 第一支影片已錄製/準備好

---

## Phase 3：工具

### 短連結服務 (link.hsuanbuilds.com)
- [ ] Workers 已部署
- [ ] KV namespace 已建立
- [ ] 預設短連結已建入（/yt, /x, /threads, /contact）
- [ ] ADMIN_TOKEN 已設定（用 wrangler secret）
- [ ] 管理介面可以登入
- [ ] 302 redirect 正常運作
- [ ] Click count 有記錄

### 聯絡表單 (Workers + D1)
- [ ] Workers 已部署
- [ ] D1 資料庫已建立
- [ ] contacts table 已建立
- [ ] Turnstile widget 已加入前端
- [ ] Turnstile secret 已設定
- [ ] 表單提交 → D1 存儲成功
- [ ] Email 通知有送到 Vincent 信箱
- [ ] CORS 設定正確

### Demo 頁面 (demo.hsuanbuilds.com)
- [ ] 前端已部署
- [ ] Workers proxy 已部署
- [ ] Cloudflare Tunnel 已建立
- [ ] Ollama 在本地筆電運行中
- [ ] 對話功能正常
- [ ] 10 輪限制正常運作
- [ ] 離線狀態顯示正確
- [ ] Session 隔離正常

---

## Phase 4：優化

### 效能
- [ ] Lighthouse 分數 > 90（Performance）
- [ ] 首頁載入 < 1 秒
- [ ] 無 render-blocking resources
- [ ] 圖片已壓縮

### SEO
- [ ] robots.txt 已建立
- [ ] sitemap.xml 已建立
- [ ] Google Search Console 已驗證
- [ ] 結構化資料（JSON-LD）已加入

### 安全
- [ ] 所有 secrets 用 wrangler secret 管理（不在 code 中）
- [ ] Turnstile 防機器人啟用
- [ ] Workers rate limiting 設定
- [ ] 無敏感資訊暴露

---

## 上線日 Checklist（Day 15）

1. [ ] 所有上述項目完成
2. [ ] 全平台 Bio 已更新
3. [ ] 第一支影片已發布
4. [ ] 跨平台連結互指
5. [ ] 短連結測試：link.hsuanbuilds.com/yt → YouTube
6. [ ] 通知朋友圈品牌上線
7. [ ] 記錄 Day 1 基準數據（followers, page views）

---

*最後更新：2026-03-28*
