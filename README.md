# @hsuanbuilds / AI馬蓋先 — 15 天品牌衝刺

> **手邊有什麼就造什麼 — Build with what you have**

品牌主：Vincent（陳玄 / hsuan chen）
域名：hsuanbuilds.com（Cloudflare）
基礎設施：Cloudflare 免費全家桶（Pages, Workers, R2, KV, D1, Tunnel）

---

## 專案結構

```
├── site/                          # Cloudflare Pages
│   ├── index.html                 # 品牌落地頁
│   ├── demo/index.html            # Demo 聊天介面
│   └── assets/
│       ├── banner-youtube.png     # YouTube Banner (2560x1440)
│       ├── avatar.png             # 頭像 (800x800)
│       └── og-image.png           # 社群分享圖 (1200x630)
│
├── workers/
│   ├── contact-form/              # 聯絡表單 Workers + D1
│   ├── short-link/                # 短連結服務 Workers + KV
│   └── demo-proxy/                # Demo LLM proxy Workers
│
├── content/
│   ├── calendar.md                # 15 天內容行事曆
│   ├── shorts/day01-15            # 15 支短影片腳本
│   ├── longform/ep01-05           # 5 支長影片腳本
│   ├── bios.md                    # 全平台 Bio
│   ├── seo-keywords.md            # SEO 策略
│   └── email-templates.md         # 客戶信件模板
│
├── docs/
│   ├── cloudflare-setup.md        # Cloudflare 設定步驟
│   ├── tunnel-setup.md            # Tunnel 部署指南
│   └── deployment-checklist.md    # 上線檢查清單
│
├── generate_brand_assets.py       # 品牌素材生成腳本
└── index.html                     # 回台行動計畫 (原有)
```

---

## 快速部署

```bash
# 1. 品牌官網
cd site && wrangler pages deploy . --project-name=hsuanbuilds-site

# 2. 短連結服務
cd workers/short-link && wrangler deploy

# 3. 聯絡表單
cd workers/contact-form && wrangler deploy

# 4. Demo proxy
cd workers/demo-proxy && wrangler deploy
```

詳細設定請參考 `docs/cloudflare-setup.md`

---

## 品牌設計規範

| Token | 值 |
|---|---|
| 背景色 | `#0a0a0a` |
| 次要背景 | `#1a1a2e` |
| 強調色 | `#00ff88` |
| 次要強調 | `#00d4ff` |
| 文字色 | `#ffffff` |
| 次要文字 | `#a0a0a0` |

---

*15 天品牌衝刺：2026/4/1 — 2026/4/15*
