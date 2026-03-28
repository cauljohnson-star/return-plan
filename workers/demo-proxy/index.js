/**
 * Demo API Proxy — api.hsuanbuilds.com
 * Cloudflare Workers → Tunnel → Local LLM
 *
 * Bindings:
 *   - KV: DEMO_SESSIONS (rate limiting / session tracking)
 *   - Environment: LOCAL_LLM_URL (Tunnel endpoint to Vincent's laptop)
 *
 * Routes:
 *   POST /api/chat     → proxy chat request to local LLM
 *   GET  /api/status   → check if local LLM is online
 */

const MAX_TURNS = 10;
const MAX_MESSAGE_LENGTH = 500;
const SESSION_TTL = 3600; // 1 hour

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': 'https://demo.hsuanbuilds.com',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

function getSessionId(request) {
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const ua = request.headers.get('User-Agent') || '';
  // Simple session key based on IP
  return `session:${ip}`;
}

async function handleChat(request, env) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: CORS_HEADERS });
  }

  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: '無效的請求' }, 400);
  }

  const { message } = body;
  if (!message || typeof message !== 'string') {
    return jsonResponse({ error: '請輸入訊息' }, 400);
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return jsonResponse({ error: `訊息長度限制 ${MAX_MESSAGE_LENGTH} 字` }, 400);
  }

  // Rate limiting by session
  const sessionId = getSessionId(request);
  const sessionData = await env.DEMO_SESSIONS.get(sessionId, 'json') || { turns: 0, history: [] };

  if (sessionData.turns >= MAX_TURNS) {
    return jsonResponse({
      error: '已達對話上限（10 輪）。想在你的工廠也這樣跑？',
      limitReached: true,
      contactUrl: 'https://hsuanbuilds.com#contact',
    }, 429);
  }

  // Forward to local LLM via Tunnel
  const llmUrl = env.LOCAL_LLM_URL || 'http://localhost:11434';

  try {
    const llmResponse = await fetch(`${llmUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: env.LLM_MODEL || 'llama3.1',
        messages: [
          {
            role: 'system',
            content: '你是 AI馬蓋先的 Demo 助手。用繁體中文回答。簡潔、實用、友善。如果問到超出 AI/自動化範圍的問題，引導用戶到 hsuanbuilds.com 聯絡。',
          },
          ...sessionData.history.slice(-6), // Keep last 6 messages for context
          { role: 'user', content: message },
        ],
        stream: false,
      }),
      signal: AbortSignal.timeout(30000),
    });

    if (!llmResponse.ok) {
      throw new Error(`LLM responded with ${llmResponse.status}`);
    }

    const llmData = await llmResponse.json();
    const reply = llmData.message?.content || '抱歉，目前無法處理你的請求。';

    // Update session
    sessionData.turns += 1;
    sessionData.history.push({ role: 'user', content: message });
    sessionData.history.push({ role: 'assistant', content: reply });
    await env.DEMO_SESSIONS.put(sessionId, JSON.stringify(sessionData), { expirationTtl: SESSION_TTL });

    return jsonResponse({
      reply,
      turnsUsed: sessionData.turns,
      turnsRemaining: MAX_TURNS - sessionData.turns,
    });
  } catch (e) {
    console.error('LLM proxy error:', e);
    return jsonResponse({
      error: '本地 AI 目前離線中。這就是跑在真實筆電上的意思 😄',
      offline: true,
    }, 503);
  }
}

async function handleStatus(env) {
  const llmUrl = env.LOCAL_LLM_URL || 'http://localhost:11434';

  try {
    const response = await fetch(`${llmUrl}/api/tags`, {
      signal: AbortSignal.timeout(5000),
    });

    if (response.ok) {
      const data = await response.json();
      const models = data.models?.map(m => m.name) || [];
      return jsonResponse({ status: 'online', models });
    }
    throw new Error('Not OK');
  } catch {
    return jsonResponse({ status: 'offline' });
  }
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

    if (url.pathname === '/api/chat') {
      return handleChat(request, env);
    }
    if (url.pathname === '/api/status') {
      return handleStatus(env);
    }

    return new Response('Not found', { status: 404 });
  },
};
