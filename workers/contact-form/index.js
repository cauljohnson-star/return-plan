/**
 * Contact Form Handler — hsuanbuilds.com
 * Cloudflare Workers + D1 + Turnstile
 *
 * Bindings:
 *   - D1: CONTACTS_DB
 *   - Environment variables: TURNSTILE_SECRET, NOTIFY_EMAIL, MAILCHANNELS_DKIM_DOMAIN (optional)
 *
 * Routes:
 *   POST /api/contact → validate Turnstile → store in D1 → send notification email
 *   GET  /api/contacts → list submissions (requires auth)
 */

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': 'https://hsuanbuilds.com',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

// D1 schema — run once to initialize:
// CREATE TABLE IF NOT EXISTS contacts (
//   id INTEGER PRIMARY KEY AUTOINCREMENT,
//   name TEXT NOT NULL,
//   company TEXT,
//   message TEXT NOT NULL,
//   email TEXT,
//   ip TEXT,
//   user_agent TEXT,
//   created_at TEXT DEFAULT (datetime('now')),
//   status TEXT DEFAULT 'new'
// );

async function verifyTurnstile(token, ip, secret) {
  const form = new URLSearchParams();
  form.append('secret', secret);
  form.append('response', token);
  form.append('remoteip', ip);

  const result = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: form,
  });

  const outcome = await result.json();
  return outcome.success === true;
}

async function handleContact(request, env) {
  // CORS preflight
  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: CORS_HEADERS });
  }

  if (request.method !== 'POST') {
    return new Response('Method not allowed', { status: 405, headers: CORS_HEADERS });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: '無效的請求格式' }, 400);
  }

  const { name, company, message, email, turnstileToken } = body;

  // Validate required fields
  if (!name || !message) {
    return jsonResponse({ error: '姓名和需求描述為必填' }, 400);
  }

  if (name.length > 100 || (company && company.length > 200) || message.length > 5000) {
    return jsonResponse({ error: '欄位長度超過限制' }, 400);
  }

  // Verify Turnstile (skip in dev if no secret configured)
  if (env.TURNSTILE_SECRET && turnstileToken) {
    const ip = request.headers.get('CF-Connecting-IP') || '';
    const valid = await verifyTurnstile(turnstileToken, ip, env.TURNSTILE_SECRET);
    if (!valid) {
      return jsonResponse({ error: '驗證失敗，請重試' }, 403);
    }
  }

  // Store in D1
  const ip = request.headers.get('CF-Connecting-IP') || '';
  const ua = request.headers.get('User-Agent') || '';

  try {
    await env.CONTACTS_DB.prepare(
      'INSERT INTO contacts (name, company, message, email, ip, user_agent) VALUES (?, ?, ?, ?, ?, ?)'
    ).bind(name, company || '', message, email || '', ip, ua).run();
  } catch (e) {
    console.error('D1 insert error:', e);
    // Continue even if D1 fails — still try to send email
  }

  // Send notification email via MailChannels (free for Workers)
  if (env.NOTIFY_EMAIL) {
    try {
      await sendNotification(env, { name, company, message, email });
    } catch (e) {
      console.error('Email send error:', e);
    }
  }

  return jsonResponse({ ok: true, message: '訊息已送出！我會儘快回覆你。' });
}

async function sendNotification(env, { name, company, message, email }) {
  const emailBody = `
新的聯絡表單提交

姓名：${name}
公司：${company || '（未填）'}
Email：${email || '（未填）'}

需求描述：
${message}

---
來自 hsuanbuilds.com 聯絡表單
  `.trim();

  await fetch('https://api.mailchannels.net/tx/v1/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: env.NOTIFY_EMAIL }] }],
      from: { email: 'noreply@hsuanbuilds.com', name: 'hsuanbuilds.com' },
      subject: `[聯絡表單] ${name}${company ? ' — ' + company : ''}`,
      content: [{ type: 'text/plain', value: emailBody }],
    }),
  });
}

async function handleListContacts(request, env) {
  const auth = request.headers.get('Authorization');
  if (!auth || auth !== `Bearer ${env.ADMIN_TOKEN}`) {
    return jsonResponse({ error: 'Unauthorized' }, 401);
  }

  const { results } = await env.CONTACTS_DB.prepare(
    'SELECT * FROM contacts ORDER BY created_at DESC LIMIT 100'
  ).all();

  return jsonResponse({ contacts: results });
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      return handleContact(request, env);
    }

    if (url.pathname === '/api/contacts') {
      return handleListContacts(request, env);
    }

    return new Response('Not found', { status: 404 });
  },
};
