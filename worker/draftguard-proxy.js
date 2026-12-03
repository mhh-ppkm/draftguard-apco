/* DraftGuard Assist trial server (Cloudflare Worker).
   Keeps the Claude API key on the server, so the public GitHub page never holds it.
   Secrets:  ANTHROPIC_API_KEY, TRIAL_CODE
   Vars:     ALLOWED_ORIGINS (comma separated), MODEL, MAX_TOKENS */
export default {
  async fetch(req, env) {
    const allowed = (env.ALLOWED_ORIGINS || 'https://mhh-ppkm.github.io').split(',').map(s => s.trim());
    const origin = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : allowed[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type, x-trial-code',
      'Vary': 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const json = (o, status) => new Response(JSON.stringify(o), { status, headers: { ...cors, 'content-type': 'application/json' } });
    if (req.method !== 'POST' || !allowed.includes(origin)) return json({ error: { message: 'This trial server only answers the DraftGuard page.' } }, 403);
    if (env.TRIAL_CODE && req.headers.get('x-trial-code') !== env.TRIAL_CODE) return json({ error: { message: 'The trial code is not correct.' } }, 401);

    let body;
    try { body = await req.json(); } catch { return json({ error: { message: 'Bad request.' } }, 400); }
    const safe = {
      model: env.MODEL || 'claude-opus-5-5',
      max_tokens: Math.min(Number(body.max_tokens) || 1600, Number(env.MAX_TOKENS) || 2000),
      messages: body.messages,
      ...(body.system ? { system: body.system } : {}),
      ...(Array.isArray(body.tools) ? { tools: body.tools } : {})
    };
    const text = JSON.stringify(safe);
    if (text.length > 500000) return json({ error: { message: 'The question is too large.' } }, 413);

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
      body: text
    });
    return new Response(await r.text(), { status: r.status, headers: { ...cors, 'content-type': 'application/json' } });
  }
};
