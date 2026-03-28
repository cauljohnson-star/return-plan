# Cloudflare 設定步驟

> 前提：hsuanbuilds.com 已在 Cloudflare Registrar 註冊

---

## 1. Cloudflare Pages — 品牌官網

### 部署 hsuanbuilds.com

```bash
# 安裝 Wrangler CLI
npm install -g wrangler
wrangler login

# 建立 Pages 專案（連接 GitHub repo）
# 方法一：透過 Dashboard
# Cloudflare Dashboard → Pages → Create a project → Connect to Git
# 選擇 repo: cauljohnson-star/return-plan
# Build settings:
#   Build command: (留空)
#   Build output directory: site
#   Root directory: /

# 方法二：透過 CLI 直接部署
cd site
wrangler pages deploy . --project-name=hsuanbuilds-site
```

### 設定自訂域名

1. Cloudflare Dashboard → Pages → hsuanbuilds-site → Custom domains
2. 新增 `hsuanbuilds.com`
3. 新增 `www.hsuanbuilds.com`（redirect 到 apex domain）
4. DNS 記錄會自動建立

### 設定 demo 子域名

1. Pages → Custom domains → 新增 `demo.hsuanbuilds.com`
2. 或另建一個 Pages 專案指向 `site/demo/`

---

## 2. Cloudflare Workers — 後端服務

### 2a. 短連結服務

```bash
# 建立 KV namespace
wrangler kv:namespace create "LINKS"
# 記下輸出的 namespace ID，填入 wrangler.toml

cd workers/short-link

# 更新 wrangler.toml 中的 KV namespace ID 和 ADMIN_TOKEN
# 建議用 wrangler secret 設定敏感值：
wrangler secret put ADMIN_TOKEN

# 部署
wrangler deploy

# 設定 DNS（如果 route 沒自動建立）
# link.hsuanbuilds.com → AAAA 100:: (proxied) 或用 Workers route
```

### 2b. 聯絡表單

```bash
# 建立 D1 資料庫
wrangler d1 create hsuanbuilds-contacts
# 記下 database ID，填入 wrangler.toml

# 初始化資料表
wrangler d1 execute hsuanbuilds-contacts --command="CREATE TABLE IF NOT EXISTS contacts (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, company TEXT, message TEXT NOT NULL, email TEXT, ip TEXT, user_agent TEXT, created_at TEXT DEFAULT (datetime('now')), status TEXT DEFAULT 'new')"

cd workers/contact-form

# 設定 secrets
wrangler secret put ADMIN_TOKEN
wrangler secret put TURNSTILE_SECRET
wrangler secret put NOTIFY_EMAIL

# 部署
wrangler deploy
```

### 2c. Demo API Proxy

```bash
cd workers/demo-proxy

# 建立 KV namespace for sessions
wrangler kv:namespace create "DEMO_SESSIONS"
# 更新 wrangler.toml

# 部署
wrangler deploy
```

---

## 3. Cloudflare Turnstile

1. Dashboard → Turnstile → Add Site
2. Site name: hsuanbuilds.com
3. Domains: `hsuanbuilds.com`
4. Widget mode: Managed
5. 記下 Site Key（前端用）和 Secret Key（Workers 用）

### 前端整合

在 `site/index.html` 的聯絡表單中加入：

```html
<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
<div class="cf-turnstile" data-sitekey="YOUR_SITE_KEY" data-callback="onTurnstileSuccess"></div>
<script>
let turnstileToken = '';
function onTurnstileSuccess(token) { turnstileToken = token; }
// 在 handleSubmit 中把 turnstileToken 一起送出
</script>
```

---

## 4. Cloudflare Tunnel — 本地 LLM 連線

```bash
# 在 Vincent 的筆電上安裝 cloudflared
# macOS:
brew install cloudflared

# Linux:
curl -L --output cloudflared.deb https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
sudo dpkg -i cloudflared.deb

# 登入
cloudflared tunnel login

# 建立 Tunnel
cloudflared tunnel create hsuanbuilds-llm

# 設定路由
cloudflared tunnel route dns hsuanbuilds-llm llm-tunnel.hsuanbuilds.com

# 建立設定檔 ~/.cloudflared/config.yml
cat > ~/.cloudflared/config.yml << 'YAML'
tunnel: hsuanbuilds-llm
credentials-file: /home/vincent/.cloudflared/<TUNNEL_ID>.json

ingress:
  - hostname: llm-tunnel.hsuanbuilds.com
    service: http://localhost:11434
  - service: http_status:404
YAML

# 啟動 Tunnel
cloudflared tunnel run hsuanbuilds-llm

# 設定為系統服務（開機自動啟動）
sudo cloudflared service install
```

### 更新 Workers 設定

把 demo-proxy 的 `LOCAL_LLM_URL` 改為：
```
LOCAL_LLM_URL = "https://llm-tunnel.hsuanbuilds.com"
```

---

## 5. Cloudflare Web Analytics

1. Dashboard → Web Analytics → Add a site
2. 輸入 `hsuanbuilds.com`
3. 複製 JS snippet
4. 貼到 `site/index.html` 的 `</body>` 前

```html
<script defer src='https://static.cloudflareinsights.com/beacon.min.js'
  data-cf-beacon='{"token": "YOUR_TOKEN"}'></script>
```

---

## 6. DNS 記錄總覽

| 類型 | 名稱 | 內容 | Proxy |
|---|---|---|---|
| CNAME | hsuanbuilds.com | hsuanbuilds-site.pages.dev | Yes |
| CNAME | www | hsuanbuilds.com | Yes |
| CNAME | demo | hsuanbuilds-site.pages.dev | Yes |
| AAAA | link | 100:: | Yes (Workers route) |
| AAAA | api | 100:: | Yes (Workers route) |
| CNAME | llm-tunnel | <tunnel-id>.cfargotunnel.com | Yes |

---

## 注意事項

- 所有 Workers 的 `ADMIN_TOKEN` 應該使用相同的強密碼
- 用 `wrangler secret` 而不是 `wrangler.toml` 存放敏感資訊
- Pages 免費方案：500 builds/month, unlimited bandwidth
- Workers 免費方案：100K requests/day
- D1 免費方案：5M rows read/day, 100K rows written/day
- KV 免費方案：100K reads/day, 1K writes/day
