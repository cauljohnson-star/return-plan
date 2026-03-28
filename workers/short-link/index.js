/**
 * Short Link Service — link.hsuanbuilds.com
 * Cloudflare Workers + KV
 *
 * KV Namespace binding: LINKS
 * Each key is a slug, value is JSON: { url, clicks, created }
 *
 * Routes:
 *   GET  /:slug        → 302 redirect to target URL (increments click count)
 *   GET  /api/links    → list all links (requires auth)
 *   POST /api/links    → create/update a link (requires auth)
 *   GET  /api/stats    → click stats (requires auth)
 *   GET  /             → admin UI
 */

const DEFAULT_LINKS = {
  'yt': { url: 'https://youtube.com/@hsuanbuilds', clicks: 0, created: '2026-04-01' },
  'x': { url: 'https://x.com/hsuanbuilds', clicks: 0, created: '2026-04-01' },
  'threads': { url: 'https://threads.net/@hsuanbuilds', clicks: 0, created: '2026-04-01' },
  'line': { url: 'https://hsuanbuilds.com', clicks: 0, created: '2026-04-01' },
  'contact': { url: 'https://hsuanbuilds.com#contact', clicks: 0, created: '2026-04-01' },
};

async function handleRedirect(slug, env, request) {
  const data = await env.LINKS.get(slug, 'json');
  if (!data) {
    return new Response('Not found', { status: 404 });
  }

  // Increment click count asynchronously
  const updated = {
    ...data,
    clicks: (data.clicks || 0) + 1,
    lastClick: new Date().toISOString(),
    lastReferrer: request.headers.get('Referer') || '',
    lastUA: request.headers.get('User-Agent') || '',
  };
  // Don't await — fire and forget for speed
  env.LINKS.put(slug, JSON.stringify(updated));

  return Response.redirect(data.url, 302);
}

function checkAuth(request, env) {
  const auth = request.headers.get('Authorization');
  if (!auth || auth !== `Bearer ${env.ADMIN_TOKEN}`) {
    return new Response('Unauthorized', { status: 401 });
  }
  return null;
}

async function handleApiLinks(request, env) {
  const authError = checkAuth(request, env);
  if (authError) return authError;

  if (request.method === 'GET') {
    // List all links
    const list = await env.LINKS.list();
    const links = {};
    for (const key of list.keys) {
      links[key.name] = await env.LINKS.get(key.name, 'json');
    }
    return new Response(JSON.stringify(links, null, 2), {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (request.method === 'POST') {
    const body = await request.json();
    const { slug, url } = body;
    if (!slug || !url) {
      return new Response(JSON.stringify({ error: 'slug and url required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const existing = await env.LINKS.get(slug, 'json');
    const data = {
      url,
      clicks: existing ? existing.clicks : 0,
      created: existing ? existing.created : new Date().toISOString().slice(0, 10),
      updated: new Date().toISOString(),
    };
    await env.LINKS.put(slug, JSON.stringify(data));

    return new Response(JSON.stringify({ ok: true, slug, ...data }), {
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response('Method not allowed', { status: 405 });
}

async function handleApiStats(request, env) {
  const authError = checkAuth(request, env);
  if (authError) return authError;

  const list = await env.LINKS.list();
  const stats = [];
  let totalClicks = 0;

  for (const key of list.keys) {
    const data = await env.LINKS.get(key.name, 'json');
    if (data) {
      stats.push({ slug: key.name, ...data });
      totalClicks += data.clicks || 0;
    }
  }

  stats.sort((a, b) => (b.clicks || 0) - (a.clicks || 0));

  return new Response(JSON.stringify({ totalClicks, links: stats }, null, 2), {
    headers: { 'Content-Type': 'application/json' },
  });
}

function renderAdminUI() {
  return new Response(`<!DOCTYPE html>
<html lang="zh-TW">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>短連結管理 — hsuanbuilds</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#0a0a0a;color:#fff;font-family:system-ui,sans-serif;padding:32px;max-width:720px;margin:0 auto}
h1{font-size:24px;margin-bottom:8px;color:#00ff88}
.sub{color:#a0a0a0;font-size:14px;margin-bottom:32px}
.auth-section{margin-bottom:24px}
.auth-section input{padding:10px 14px;background:#1a1a2e;border:1px solid #333;border-radius:6px;
  color:#fff;font-size:14px;width:280px;margin-right:8px}
.auth-section button{padding:10px 20px;background:#00ff88;color:#0a0a0a;border:none;border-radius:6px;
  font-weight:600;cursor:pointer}
table{width:100%;border-collapse:collapse;margin-top:16px}
th,td{text-align:left;padding:10px 12px;border-bottom:1px solid #1a1a2e;font-size:14px}
th{color:#a0a0a0;font-weight:500;font-size:12px;text-transform:uppercase;letter-spacing:1px}
td a{color:#00d4ff;text-decoration:none}
.clicks{font-variant-numeric:tabular-nums;color:#00ff88;font-weight:600}
.add-form{margin-top:24px;display:flex;gap:8px;flex-wrap:wrap}
.add-form input{padding:10px 14px;background:#1a1a2e;border:1px solid #333;border-radius:6px;color:#fff;font-size:14px}
.add-form button{padding:10px 20px;background:#00ff88;color:#0a0a0a;border:none;border-radius:6px;font-weight:600;cursor:pointer}
.status{margin-top:12px;font-size:13px;color:#a0a0a0}
#links-table{opacity:0;transition:opacity .3s}
#links-table.loaded{opacity:1}
</style>
</head>
<body>
<h1>link.hsuanbuilds.com</h1>
<p class="sub">短連結管理介面</p>

<div class="auth-section">
  <input type="password" id="token" placeholder="Admin Token">
  <button onclick="loadLinks()">載入</button>
</div>

<div id="links-table">
  <table>
    <thead><tr><th>Slug</th><th>目標 URL</th><th>點擊</th><th>建立日期</th></tr></thead>
    <tbody id="tbody"></tbody>
  </table>

  <div class="add-form">
    <input type="text" id="new-slug" placeholder="slug">
    <input type="url" id="new-url" placeholder="https://..." style="flex:1;min-width:200px">
    <button onclick="addLink()">新增</button>
  </div>
  <div class="status" id="status"></div>
</div>

<script>
let token='';
function headers(){return{'Authorization':'Bearer '+token,'Content-Type':'application/json'}}

async function loadLinks(){
  token=document.getElementById('token').value;
  try{
    const r=await fetch('/api/links',{headers:headers()});
    if(!r.ok)throw new Error('Auth failed');
    const data=await r.json();
    const tbody=document.getElementById('tbody');
    tbody.innerHTML='';
    for(const[slug,info]of Object.entries(data)){
      tbody.innerHTML+=\`<tr>
        <td><a href="/\${slug}" target="_blank">/\${slug}</a></td>
        <td style="max-width:300px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">\${info.url}</td>
        <td class="clicks">\${info.clicks||0}</td>
        <td style="color:#a0a0a0">\${info.created||'—'}</td>
      </tr>\`;
    }
    document.getElementById('links-table').classList.add('loaded');
    document.getElementById('status').textContent='已載入 '+Object.keys(data).length+' 個連結';
  }catch(e){document.getElementById('status').textContent='錯誤: '+e.message}
}

async function addLink(){
  const slug=document.getElementById('new-slug').value.trim();
  const url=document.getElementById('new-url').value.trim();
  if(!slug||!url)return;
  try{
    const r=await fetch('/api/links',{method:'POST',headers:headers(),body:JSON.stringify({slug,url})});
    if(!r.ok)throw new Error('Failed');
    document.getElementById('new-slug').value='';
    document.getElementById('new-url').value='';
    loadLinks();
  }catch(e){document.getElementById('status').textContent='新增失敗: '+e.message}
}
</script>
</body>
</html>`, {
    headers: { 'Content-Type': 'text/html;charset=UTF-8' },
  });
}

async function seedDefaults(env) {
  for (const [slug, data] of Object.entries(DEFAULT_LINKS)) {
    const existing = await env.LINKS.get(slug);
    if (!existing) {
      await env.LINKS.put(slug, JSON.stringify(data));
    }
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    // Seed default links on first request
    await seedDefaults(env);

    // API routes
    if (path === '/api/links') {
      return handleApiLinks(request, env);
    }
    if (path === '/api/stats') {
      return handleApiStats(request, env);
    }

    // Admin UI
    if (path === '/' || path === '') {
      return renderAdminUI();
    }

    // Redirect
    const slug = path.slice(1);
    if (slug) {
      return handleRedirect(slug, env, request);
    }

    return new Response('Not found', { status: 404 });
  },
};
