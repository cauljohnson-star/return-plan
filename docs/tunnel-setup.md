# Cloudflare Tunnel 部署指南

> 目的：讓 demo.hsuanbuilds.com 的訪客透過 Cloudflare Tunnel 連到 Vincent 筆電上的本地 LLM

---

## 架構圖

```
用戶瀏覽器
    │
    ▼
demo.hsuanbuilds.com (Cloudflare Pages)
    │ fetch('/api/chat')
    ▼
api.hsuanbuilds.com (Cloudflare Workers - demo-proxy)
    │ fetch(LOCAL_LLM_URL)
    ▼
llm-tunnel.hsuanbuilds.com (Cloudflare Tunnel)
    │ encrypted tunnel
    ▼
Vincent 的筆電 (localhost:11434 - Ollama)
```

---

## 前置條件

- [ ] Vincent 的筆電已安裝 Ollama
- [ ] 已下載至少一個模型（建議 `llama3.1` 或 `mistral`）
- [ ] 筆電有穩定的網路連線
- [ ] 已有 Cloudflare 帳號且域名已設定

---

## 步驟一：安裝 Ollama

```bash
# Linux
curl -fsSL https://ollama.ai/install.sh | sh

# 下載模型
ollama pull llama3.1
# 或較輕量的
ollama pull mistral
ollama pull phi3

# 確認 Ollama 運行中
curl http://localhost:11434/api/tags
```

### 設定 Ollama 允許外部連線

```bash
# 編輯 Ollama 環境變數
# Linux systemd:
sudo systemctl edit ollama

# 加入：
# [Service]
# Environment="OLLAMA_HOST=0.0.0.0"

# 重啟
sudo systemctl restart ollama
```

---

## 步驟二：安裝 cloudflared

```bash
# Linux (Debian/Ubuntu)
curl -L --output cloudflared.deb \
  https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
sudo dpkg -i cloudflared.deb

# 驗證
cloudflared --version
```

---

## 步驟三：建立 Tunnel

```bash
# 登入 Cloudflare
cloudflared tunnel login
# 瀏覽器會開啟，選擇 hsuanbuilds.com 域名授權

# 建立 Tunnel
cloudflared tunnel create hsuanbuilds-llm

# 設定 DNS 路由
cloudflared tunnel route dns hsuanbuilds-llm llm-tunnel.hsuanbuilds.com
```

---

## 步驟四：設定 Tunnel

```bash
mkdir -p ~/.cloudflared

cat > ~/.cloudflared/config.yml << 'EOF'
tunnel: hsuanbuilds-llm
credentials-file: /root/.cloudflared/<TUNNEL_ID>.json

ingress:
  - hostname: llm-tunnel.hsuanbuilds.com
    service: http://localhost:11434
    originRequest:
      connectTimeout: 30s
      noTLSVerify: true
  - service: http_status:404
EOF
```

> 把 `<TUNNEL_ID>` 替換成步驟三建立 Tunnel 時輸出的 ID

---

## 步驟五：測試 Tunnel

```bash
# 啟動
cloudflared tunnel run hsuanbuilds-llm

# 另開終端機測試
curl https://llm-tunnel.hsuanbuilds.com/api/tags
# 應該回傳 Ollama 的模型列表
```

---

## 步驟六：設為系統服務

```bash
# 安裝為 systemd 服務
sudo cloudflared service install

# 確認狀態
sudo systemctl status cloudflared

# 設定開機自動啟動
sudo systemctl enable cloudflared
```

---

## 步驟七：更新 Workers 設定

```bash
cd workers/demo-proxy

# 更新 LOCAL_LLM_URL
# 在 wrangler.toml 中改為：
# LOCAL_LLM_URL = "https://llm-tunnel.hsuanbuilds.com"

# 重新部署
wrangler deploy
```

---

## 監控與維護

### 查看 Tunnel 狀態

```bash
cloudflared tunnel info hsuanbuilds-llm
```

### 查看日誌

```bash
sudo journalctl -u cloudflared -f
```

### 常見問題

| 問題 | 解決方案 |
|---|---|
| Tunnel 連不上 | 確認 Ollama 正在運行：`curl localhost:11434/api/tags` |
| 回應太慢 | 檢查模型大小，考慮用較小模型（phi3）|
| 筆電休眠斷線 | 設定電源管理不要休眠，或接受離線狀態 |
| Demo 顯示離線 | Workers proxy 會顯示友善的離線訊息 |

---

## 安全注意事項

- Tunnel 只暴露 Ollama API（port 11434），不暴露其他服務
- Workers proxy 有速率限制（每 session 10 輪對話）
- 訊息長度限制 500 字
- Session 1 小時後自動過期
- 不要在 Ollama 上存放敏感資料
