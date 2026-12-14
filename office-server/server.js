// Easy Medical Services office server (Cloud Run).
// Mailbox between the Office page and Musa: minutes, decisions, replies.
// Protected by a shared secret header x-office-secret.
import { createServer } from 'node:http';
const secret = process.env.OFFICE_SECRET || '';
let inbox = [];   // from the office (minutes, decisions)
let replies = []; // from Musa
const send = (res, code, obj) => { res.writeHead(code, {'content-type':'application/json','access-control-allow-origin':'*','access-control-allow-headers':'content-type,x-office-secret','access-control-allow-methods':'GET,POST,DELETE,OPTIONS'}); res.end(JSON.stringify(obj)); };
createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (req.url === '/health') return send(res, 200, { ok: true, service: 'easy-office' });
  if (req.url === '/signal') return send(res, 200, { inbox: inbox.length, latest: inbox.length ? inbox[inbox.length-1].at : null });
  if (!secret || req.headers['x-office-secret'] !== secret) return send(res, 401, { error: 'unauthorized' });
  let body = '';
  for await (const chunk of req) body += chunk;
  const data = body ? JSON.parse(body) : {};
  if (req.method === 'POST' && req.url === '/inbox') { inbox.push({ at: new Date().toISOString(), ...data }); return send(res, 200, { saved: inbox.length }); }
  if (req.method === 'GET' && req.url === '/inbox') return send(res, 200, { inbox });
  if (req.method === 'POST' && req.url === '/replies') { replies.push({ at: new Date().toISOString(), ...data }); return send(res, 200, { saved: replies.length }); }
  if (req.method === 'GET' && req.url === '/replies') return send(res, 200, { replies });
  if (req.method === 'DELETE' && (req.url === '/replies' || req.url === '/inbox')) {
    const list = req.url === '/replies' ? replies : inbox;
    const idx = list.findIndex(m => m.at === data.at && String(m.text || '') === String(data.text || ''));
    if (idx >= 0) list.splice(idx, 1);
    return send(res, 200, { deleted: idx >= 0, left: list.length });
  }
  return send(res, 404, { error: 'not found' });
}).listen(process.env.PORT || 8080);
