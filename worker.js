/* Shogatsu Grill - API (Cloudflare Pages, modo avançado _worker.js) + D1
   Rotas /api/*. Tudo o mais é servido como arquivo estático (env.ASSETS). */
const CATALOGO = {
 "X-Burguer Especial": 29.9,
 "X-Bacon Supremo": 34.9,
 "X-Egg Cheddar": 32.9,
 "Double Burger": 42.9,
 "Bacon & Cheddar Fries": 38.9,
 "Smash Duplo": 36.9,
 "Espaguete à Carbonara": 37.9,
 "Penne ao Molho Branco": 32.9,
 "Fettuccine à Bolonhesa": 35.9,
 "Lasanha à Bolonhesa": 34.9,
 "Penne ao Pesto": 34.9,
 "Spaghetti ao Pomodoro": 29.9,
 "Penne all'Arrabbiata": 31.9,
 "Risoto de Parmesão": 36.9,
 "Risoto de Cogumelos": 42.9,
 "Risoto de Camarão": 54.9,
 "Risoto de Frango": 38.9,
 "Risoto de Limão Siciliano": 40.9
};

const DEFAULT_CFG = {
  aberto: true, horario: '18:00 às 23:30', min: 25, taxa: 8, tempo: '40 a 55 min',
  bairros: { 'Centro': 5, 'Costazul': 8, 'Jardim Primavera': 10, 'Outro bairro (até 6 km)': 12 },
  cupons: [{ cod: 'GRILL10', tipo: '%', val: 10 }, { cod: 'FRETE5', tipo: 'R$', val: 5 }],
  msgs: {
    novo: 'Olá {nome}! Recebemos seu pedido #{n} no {loja}. Já vamos confirmar.',
    aceito: '{nome}, seu pedido #{n} foi aceito e já está na fila da cozinha.',
    preparo: '{nome}, seu pedido #{n} está sendo preparado.',
    pronto: '{nome}, seu pedido #{n} está pronto!',
    saiu: '{nome}, seu pedido #{n} saiu para entrega. Chega em breve!',
    entregue: '{nome}, pedido #{n} entregue. Obrigado e bom apetite!',
    cancelado: '{nome}, infelizmente precisamos cancelar o pedido #{n}. Fale com a gente por aqui.'
  },
  imp: { nome: 'Cozinha', largura: '80mm', vias: 1, auto: true },
  itens: {},
  theme: { nome: 'SHOGATSU GRILL', gold: '#f2b32a', gold2: '#c98a00', bg: '#050403', card: '#15110b', acc: '#b3180f' },
  sv: {}
};
const STATUS = ['novo', 'aceito', 'preparo', 'pronto', 'saiu', 'entregue', 'retirado', 'cancelado'];
const PAGAMENTOS = ['PIX', 'Crédito', 'Débito', 'Dinheiro'];
const SLOTS = ['massas', 'risotos', 'logo'];
const enc = new TextEncoder();

/* ---------- utilidades ---------- */
const json = (d, s = 200, h = {}) => new Response(JSON.stringify(d), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...h } });
const err = (m, s = 400) => json({ erro: m }, s);
const str = (v, n) => String(v == null ? '' : v).trim().slice(0, n);
const dig = v => String(v == null ? '' : v).replace(/\D/g, '');
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const r2 = n => Math.round(n * 100) / 100;

/* Chave interna: usa SESSION_SECRET do Cloudflare se existir; senão gera uma aleatória e guarda no banco */
let _sk = null;
async function segredo(env) {
  if (env.SESSION_SECRET && String(env.SESSION_SECRET).length >= 16) return String(env.SESSION_SECRET);
  if (_sk) return _sk;
  let r = await env.DB.prepare("SELECT v FROM kv WHERE k='sk'").first();
  if (!r) {
    await env.DB.prepare("INSERT OR IGNORE INTO kv(k,v) VALUES('sk',?)").bind(hex(crypto.getRandomValues(new Uint8Array(32)))).run();
    r = await env.DB.prepare("SELECT v FROM kv WHERE k='sk'").first();
  }
  return (_sk = r.v);
}
/* PIN do painel: o trocado no painel (banco) vale mais que ADMIN_PIN do Cloudflare, que vale mais que o provisório */
const PIN_PADRAO = '1234';
async function pinInfo(env) {
  const r = await env.DB.prepare("SELECT v FROM kv WHERE k='apin'").first();
  if (r) return { hash: r.v, provisorio: false };
  const p = env.ADMIN_PIN && String(env.ADMIN_PIN).length >= 4 ? String(env.ADMIN_PIN) : PIN_PADRAO;
  return { hash: hex(await hmac(env, 'apin|' + p)), provisorio: p === PIN_PADRAO };
}
const pinHashDe = async (env, pin) => hex(await hmac(env, 'apin|' + pin));

async function hmac(env, data) {
  const k = await crypto.subtle.importKey('raw', enc.encode(env.SESSION_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return crypto.subtle.sign('HMAC', k, enc.encode(data));
}
function safeEq(a, b) {
  a = String(a); b = String(b); let d = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return d === 0;
}
async function signToken(env, payload) {
  const p = b64u(enc.encode(JSON.stringify(payload)));
  return p + '.' + b64u(await hmac(env, p));
}
async function readToken(env, req, role) {
  const h = req.headers.get('authorization') || '';
  const t = h.startsWith('Bearer ') ? h.slice(7) : '';
  const [p, s] = t.split('.');
  if (!p || !s) return null;
  if (!safeEq(b64u(await hmac(env, p)), s)) return null;
  try {
    const d = JSON.parse(new TextDecoder().decode(unb64u(p)));
    if (d.r !== role || !d.e || d.e < Date.now()) return null;
    return d;
  } catch (e) { return null; }
}
async function pinHash(env, salt, pin) { return hex(await hmac(env, 'pin|' + salt + '|' + pin)); }

/* limite de tentativas (anti força-bruta), guardado no D1 */
async function bloqueado(env, chave, max) {
  const r = await env.DB.prepare('SELECT n, ate FROM tentativas WHERE chave=?').bind(chave).first();
  return !!(r && r.ate > Date.now() && r.n >= max);
}
async function falhou(env, chave, janela) {
  const now = Date.now();
  const r = await env.DB.prepare('SELECT n, ate FROM tentativas WHERE chave=?').bind(chave).first();
  if (!r || r.ate < now) await env.DB.prepare('INSERT OR REPLACE INTO tentativas(chave,n,ate) VALUES(?,?,?)').bind(chave, 1, now + janela).run();
  else await env.DB.prepare('UPDATE tentativas SET n=n+1 WHERE chave=?').bind(chave).run();
}
const limpar = (env, chave) => env.DB.prepare('DELETE FROM tentativas WHERE chave=?').bind(chave).run();
const ip = req => req.headers.get('cf-connecting-ip') || 'x';

/* ---------- configuração ---------- */
async function getCfg(env) {
  const r = await env.DB.prepare("SELECT v FROM kv WHERE k='cfg'").first();
  let c = {};
  try { c = r ? JSON.parse(r.v) : {}; } catch (e) { }
  return { ...DEFAULT_CFG, ...c, theme: { ...DEFAULT_CFG.theme, ...(c.theme || {}) }, imp: { ...DEFAULT_CFG.imp, ...(c.imp || {}) }, msgs: { ...DEFAULT_CFG.msgs, ...(c.msgs || {}) } };
}
function cfgPublica(c) {
  return { aberto: c.aberto, horario: c.horario, min: c.min, taxa: c.taxa, tempo: c.tempo, bairros: c.bairros, itens: c.itens, theme: c.theme, sv: c.sv };
}
function limparCfg(b, atual) {
  const n = (v, d) => (Number.isFinite(+v) && +v >= 0 && +v < 100000 ? +v : d);
  const o = { ...atual };
  if ('aberto' in b) o.aberto = !!b.aberto;
  if ('horario' in b) o.horario = str(b.horario, 60);
  if ('min' in b) o.min = n(b.min, atual.min);
  if ('taxa' in b) o.taxa = n(b.taxa, atual.taxa);
  if ('tempo' in b) o.tempo = str(b.tempo, 40);
  if (b.bairros && typeof b.bairros === 'object') {
    const bs = {}; let c = 0;
    for (const k of Object.keys(b.bairros)) { const nm = str(k, 50); if (nm && c++ < 80) bs[nm] = n(b.bairros[k], 0); }
    if (Object.keys(bs).length) o.bairros = bs;
  }
  if (Array.isArray(b.cupons)) o.cupons = b.cupons.slice(0, 50).map(c => ({ cod: str(c.cod, 20).toUpperCase(), tipo: c.tipo === 'R$' ? 'R$' : '%', val: n(c.val, 0) })).filter(c => c.cod && c.val > 0);
  if (b.msgs && typeof b.msgs === 'object') { o.msgs = { ...atual.msgs }; for (const k of STATUS) if (k in b.msgs) o.msgs[k] = str(b.msgs[k], 400); }
  if (b.imp && typeof b.imp === 'object') o.imp = { nome: str(b.imp.nome, 40), largura: b.imp.largura === '58mm' ? '58mm' : '80mm', vias: Math.min(5, Math.max(1, parseInt(b.imp.vias) || 1)), auto: !!b.imp.auto };
  if (b.itens && typeof b.itens === 'object') {
    const it = {};
    for (const k of Object.keys(b.itens)) if (k in CATALOGO) { const v = b.itens[k] || {}; it[k] = {}; if (+v.preco > 0 && +v.preco < 10000) it[k].preco = r2(+v.preco); if (v.disp === false) it[k].disp = false; }
    o.itens = it;
  }
  if (b.theme && typeof b.theme === 'object') {
    const cor = (v, d) => (/^#[0-9a-fA-F]{6}$/.test(v) ? v : d), t = atual.theme;
    o.theme = { nome: str(b.theme.nome, 40) || t.nome, gold: cor(b.theme.gold, t.gold), gold2: cor(b.theme.gold2, t.gold2), bg: cor(b.theme.bg, t.bg), card: cor(b.theme.card, t.card), acc: cor(b.theme.acc, t.acc) };
  }
  return o;
}
const saveCfg = (env, c) => env.DB.prepare("INSERT OR REPLACE INTO kv(k,v) VALUES('cfg',?)").bind(JSON.stringify(c)).run();

function precoItem(cfg, nome) {
  const o = cfg.itens[nome] || {};
  return { preco: o.preco > 0 ? o.preco : CATALOGO[nome], disp: o.disp !== false };
}
function calcDesc(cup, sub) {
  if (!cup) return 0;
  return r2(Math.min(sub, cup.tipo === '%' ? Math.round(sub * cup.val) / 100 : cup.val));
}

/* ---------- pedidos ---------- */
const linha = (row) => { const d = JSON.parse(row.dados); return { n: 1000 + row.id, t: row.t, status: row.status, modo: row.modo, total: row.total, ...d }; };

async function criarPedido(env, req) {
  let b; try { b = await req.json(); } catch (e) { return err('Pedido inválido.'); }
  if (await bloqueado(env, 'ped:' + ip(req), 30)) return err('Muitos pedidos em pouco tempo. Tente novamente mais tarde.', 429);
  const cfg = await getCfg(env);
  if (!cfg.aberto) return err('A loja está fechada no momento. Horário: ' + cfg.horario);
  const modo = b.modo === 'retirada' ? 'retirada' : b.modo === 'entrega' ? 'entrega' : null;
  if (!modo) return err('Escolha entrega ou retirada.');
  const nome = str(b.nome, 80), tel = dig(b.tel);
  if (!nome || tel.length < 10 || tel.length > 13) return err('Informe nome e WhatsApp com DDD.');
  const pg = PAGAMENTOS.includes(b.pg) ? b.pg : null;
  if (!pg) return err('Escolha a forma de pagamento.');
  let rua = '', num = '', comp = '', bairro = '', fee = 0;
  if (modo === 'entrega') {
    rua = str(b.rua, 120); num = str(b.num, 12); comp = str(b.comp, 60); bairro = str(b.bairro, 60);
    if (!rua || !num || !bairro) return err('Preencha rua, número e bairro.');
    if (!(bairro in cfg.bairros)) return err('Bairro fora da área de entrega.');
    fee = cfg.bairros[bairro];
  }
  if (!Array.isArray(b.itens) || !b.itens.length || b.itens.length > 40) return err('Carrinho vazio.');
  const itens = []; let sub = 0;
  for (const i of b.itens) {
    const nm = str(i.nome, 80), q = parseInt(i.q);
    if (!(nm in CATALOGO)) return err('Item inexistente: ' + nm);
    if (!(q >= 1 && q <= 20)) return err('Quantidade inválida.');
    const p = precoItem(cfg, nm);
    if (!p.disp) return err('Item esgotado: ' + nm);
    itens.push({ nome: nm, q, preco: p.preco }); sub += q * p.preco;
  }
  sub = r2(sub);
  if (sub < cfg.min) return err('Pedido mínimo: R$ ' + cfg.min.toFixed(2).replace('.', ','));
  let cup = null; const cod = str(b.cup, 20).toUpperCase();
  if (cod) { cup = cfg.cupons.find(c => c.cod === cod); if (!cup) return err('Cupom inválido.'); }
  const desc = calcDesc(cup, sub), total = r2(sub - desc + fee), now = Date.now();
  const dados = { nome, tel, rua, num, comp, bairro, pg, troco: pg === 'Dinheiro' ? str(b.troco, 12) : '', obs: str(b.obs, 300), itens, sub, fee, desc, cup: cup ? cup.cod : '', hist: [['novo', now]] };
  const r = await env.DB.prepare('INSERT INTO pedidos(t,tel,status,modo,total,dados) VALUES(?,?,?,?,?,?)').bind(now, tel, 'novo', modo, total, JSON.stringify(dados)).run();
  const n = 1000 + r.meta.last_row_id;
  await falhou(env, 'ped:' + ip(req), 3600000); // conta pedidos por IP (limite 30/h)
  const cli = await readToken(env, req, 'cli');
  if (cli) {
    const upd = ['UPDATE clientes SET pontos=pontos+?'];
    const args = [Math.floor(total)];
    if (modo === 'entrega') { upd.push(', end_json=?'); args.push(JSON.stringify({ rua, num, bai: bairro })); }
    await env.DB.prepare(upd.join('') + ' WHERE tel=?').bind(...args, cli.s).run();
  }
  return json({ n, total, sub, fee, desc, status: 'novo' });
}

async function acompanhar(env, req, n) {
  const url = new URL(req.url), tel = dig(url.searchParams.get('t'));
  const id = n - 1000;
  if (!(id > 0) || tel.length < 10) return err('Pedido não encontrado.', 404);
  const r = await env.DB.prepare('SELECT id,status,modo,tel FROM pedidos WHERE id=?').bind(id).first();
  if (!r || r.tel !== tel) return err('Pedido não encontrado.', 404);
  return json({ n, status: r.status, modo: r.modo });
}

/* ---------- conta do cliente ---------- */
async function cadastro(env, req) {
  let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
  const nome = str(b.nome, 80), tel = dig(b.tel), pin = String(b.pin || '');
  if (!nome || tel.length < 10 || tel.length > 13) return err('Informe nome e WhatsApp com DDD.');
  if (!/^\d{4}$/.test(pin)) return err('A senha precisa ter 4 números.');
  if (await bloqueado(env, 'cad:' + ip(req), 10)) return err('Muitas tentativas. Tente mais tarde.', 429);
  const ex = await env.DB.prepare('SELECT tel FROM clientes WHERE tel=?').bind(tel).first();
  if (ex) return err('Esse WhatsApp já tem conta. Use "Já tenho conta".');
  const salt = hex(crypto.getRandomValues(new Uint8Array(8)));
  await env.DB.prepare('INSERT INTO clientes(tel,nome,salt,hash,pontos,criado) VALUES(?,?,?,?,0,?)').bind(tel, nome, salt, await pinHash(env, salt, pin), Date.now()).run();
  await falhou(env, 'cad:' + ip(req), 3600000);
  return json({ token: await tokenCli(env, tel), perfil: await perfil(env, tel) });
}
const tokenCli = (env, tel) => signToken(env, { r: 'cli', s: tel, e: Date.now() + 30 * 864e5 });
async function login(env, req) {
  let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
  const tel = dig(b.tel), pin = String(b.pin || ''), ch = 'cli:' + tel;
  if (await bloqueado(env, ch, 5)) return err('Muitas tentativas erradas. Aguarde 15 minutos ou peça para a loja redefinir.', 429);
  const u = await env.DB.prepare('SELECT * FROM clientes WHERE tel=?').bind(tel).first();
  if (!u || !safeEq(await pinHash(env, u.salt, pin), u.hash)) { await falhou(env, ch, 900000); return err('WhatsApp ou senha incorretos.', 401); }
  await limpar(env, ch);
  return json({ token: await tokenCli(env, tel), perfil: await perfil(env, tel) });
}
async function perfil(env, tel) {
  const u = await env.DB.prepare('SELECT nome,tel,pontos,end_json FROM clientes WHERE tel=?').bind(tel).first();
  if (!u) return null;
  const { results } = await env.DB.prepare('SELECT id,t,total,dados FROM pedidos WHERE tel=? ORDER BY id DESC LIMIT 15').bind(tel).all();
  return {
    nome: u.nome, tel: u.tel, pontos: u.pontos, end: u.end_json ? JSON.parse(u.end_json) : null,
    pedidos: results.reverse().map(r => ({ n: 1000 + r.id, total: r.total, data: new Date(r.t - 3 * 3600000).toISOString().slice(0, 10).split('-').reverse().join('/'), itens: JSON.parse(r.dados).itens.map(i => i.q + 'x ' + i.nome).join(', ') }))
  };
}

/* ---------- painel (admin) ---------- */
async function adminLogin(env, req) {
  let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
  const ch = 'adm:' + ip(req), gl = 'adm:todos';
  // trava por IP (5 erros) e trava geral (20 erros em 15 min), por causa de PIN curto
  if (await bloqueado(env, ch, 5) || await bloqueado(env, gl, 20)) return err('Muitas tentativas. Aguarde 15 minutos.', 429);
  const info = await pinInfo(env);
  if (!safeEq(await pinHashDe(env, String(b.pin || '')), info.hash)) { await falhou(env, ch, 900000); await falhou(env, gl, 900000); return err('PIN incorreto.', 401); }
  await limpar(env, ch);
  return json({ token: await signToken(env, { r: 'adm', pv: info.hash.slice(0, 12), e: Date.now() + 12 * 3600000 }), provisorio: info.provisorio });
}
async function admOk(env, req) {
  const t = await readToken(env, req, 'adm');
  if (!t) return false;
  return t.pv === (await pinInfo(env)).hash.slice(0, 12);
}
async function admin(env, req, path, method) {
  if (!(await admOk(env, req))) return err('Sessão expirada. Entre de novo.', 401);
  if (path === '/admin/pin' && method === 'PUT') {
    let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
    const novo = String(b.novo || '');
    if (novo.length < 4 || novo.length > 30) return err('O PIN precisa ter de 4 a 30 caracteres.');
    if (novo === PIN_PADRAO) return err('Escolha um PIN diferente de ' + PIN_PADRAO + '.');
    const h = await pinHashDe(env, novo);
    await env.DB.prepare("INSERT OR REPLACE INTO kv(k,v) VALUES('apin',?)").bind(h).run();
    return json({ ok: true, token: await signToken(env, { r: 'adm', pv: h.slice(0, 12), e: Date.now() + 12 * 3600000 }) });
  }
  if (path === '/admin/pedidos' && method === 'GET') {
    const desde = Date.now() - 36 * 3600000;
    const url = new URL(req.url), todos = url.searchParams.get('todos') === '1';
    const q = todos ? 'SELECT id,t,status,modo,total,dados FROM pedidos ORDER BY id DESC LIMIT 200'
      : 'SELECT id,t,status,modo,total,dados FROM pedidos WHERE t>? ORDER BY id DESC LIMIT 200';
    const { results } = await (todos ? env.DB.prepare(q) : env.DB.prepare(q).bind(desde)).all();
    return json({ pedidos: results.map(linha).reverse(), agora: Date.now() });
  }
  let m = path.match(/^\/admin\/pedido\/(\d+)\/status$/);
  if (m && method === 'POST') {
    let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
    if (!STATUS.includes(b.status)) return err('Status inválido.');
    const id = +m[1] - 1000, r = await env.DB.prepare('SELECT dados FROM pedidos WHERE id=?').bind(id).first();
    if (!r) return err('Pedido não encontrado.', 404);
    const d = JSON.parse(r.dados); d.hist.push([b.status, Date.now()]);
    await env.DB.prepare('UPDATE pedidos SET status=?, dados=? WHERE id=?').bind(b.status, JSON.stringify(d), id).run();
    return json({ ok: true });
  }
  if (path === '/admin/pedidos' && method === 'DELETE') { await env.DB.prepare('DELETE FROM pedidos').run(); return json({ ok: true }); }
  if (path === '/admin/cfg' && method === 'GET') return json({ cfg: await getCfg(env), provisorio: (await pinInfo(env)).provisorio });
  if (path === '/admin/cfg' && method === 'PUT') {
    let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
    const atual = await getCfg(env), novo = limparCfg(b, atual);
    await saveCfg(env, novo);
    return json({ cfg: novo });
  }
  m = path.match(/^\/admin\/slot\/(\w+)$/);
  if (m && SLOTS.includes(m[1])) {
    const k = m[1];
    if (method === 'PUT') {
      let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
      const d = String(b.data || '');
      if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(d) || d.length > 900000) return err('Imagem inválida ou grande demais.');
      await env.DB.prepare('INSERT OR REPLACE INTO kv(k,v) VALUES(?,?)').bind('slot:' + k, d).run();
      const c = await getCfg(env); c.sv = { ...c.sv, [k]: Date.now() }; await saveCfg(env, c);
      return json({ ok: true, v: c.sv[k] });
    }
    if (method === 'DELETE') {
      await env.DB.prepare('DELETE FROM kv WHERE k=?').bind('slot:' + k).run();
      const c = await getCfg(env); delete c.sv[k]; await saveCfg(env, c);
      return json({ ok: true });
    }
  }
  return err('Rota não encontrada.', 404);
}

async function slot(env, k) {
  const r = await env.DB.prepare('SELECT v FROM kv WHERE k=?').bind('slot:' + k).first();
  if (!r) return new Response('', { status: 404 });
  const m = r.v.match(/^data:(image\/\w+);base64,(.*)$/);
  if (!m) return new Response('', { status: 404 });
  return new Response(Uint8Array.from(atob(m[2]), c => c.charCodeAt(0)), { headers: { 'content-type': m[1], 'cache-control': 'public, max-age=86400' } });
}

/* cria as tabelas sozinho na primeira vez (não precisa rodar schema.sql) */
const SCHEMA = [
 "CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)",
 "CREATE TABLE IF NOT EXISTS clientes (tel TEXT PRIMARY KEY, nome TEXT NOT NULL, salt TEXT NOT NULL, hash TEXT NOT NULL, pontos INTEGER NOT NULL DEFAULT 0, end_json TEXT, criado INTEGER NOT NULL)",
 "CREATE TABLE IF NOT EXISTS pedidos (id INTEGER PRIMARY KEY AUTOINCREMENT, t INTEGER NOT NULL, tel TEXT NOT NULL, status TEXT NOT NULL, modo TEXT NOT NULL, total REAL NOT NULL, dados TEXT NOT NULL)",
 "CREATE INDEX IF NOT EXISTS idx_pedidos_t ON pedidos(t)",
 "CREATE INDEX IF NOT EXISTS idx_pedidos_tel ON pedidos(tel)",
 "CREATE TABLE IF NOT EXISTS tentativas (chave TEXT PRIMARY KEY, n INTEGER NOT NULL, ate INTEGER NOT NULL)"
];
let pronto = false;
async function garantirTabelas(env) {
  if (pronto) return;
  await env.DB.batch(SCHEMA.map(q => env.DB.prepare(q)));
  pronto = true;
}

/* ---------- roteador ---------- */
async function api(env0, req) {
  const url = new URL(req.url), path = url.pathname.replace(/^\/api/, '') || '/', method = req.method;
  if (!env0.DB) return err('Banco de dados (D1) não está ligado. Veja o PASSO-A-PASSO.', 500);
  try {
    await garantirTabelas(env0);
    const env = { DB: env0.DB, ADMIN_PIN: env0.ADMIN_PIN, SESSION_SECRET: await segredo(env0), ASSETS: env0.ASSETS };
    if (path === '/cardapio' && method === 'GET') return json({ cfg: cfgPublica(await getCfg(env)) });
    if (path === '/pedido' && method === 'POST') return criarPedido(env, req);
    if (path === '/cupom' && method === 'POST') {
      let b; try { b = await req.json(); } catch (e) { return err('Cupom inválido.'); }
      const ch = 'cup:' + ip(req);
      if (await bloqueado(env, ch, 15)) return err('Muitas tentativas. Tente mais tarde.', 429);
      const cod = str(b.cod, 20).toUpperCase(), c = (await getCfg(env)).cupons.find(x => x.cod === cod);
      if (!c) { await falhou(env, ch, 900000); return err('Cupom inválido.', 404); }
      return json({ cod: c.cod, tipo: c.tipo, val: c.val });
    }
    let m = path.match(/^\/pedido\/(\d+)$/);
    if (m && method === 'GET') return acompanhar(env, req, +m[1]);
    if (path === '/conta/cadastro' && method === 'POST') return cadastro(env, req);
    if (path === '/conta/login' && method === 'POST') return login(env, req);
    if (path === '/conta' && method === 'GET') {
      const t = await readToken(env, req, 'cli'); if (!t) return err('Sessão expirada.', 401);
      const p = await perfil(env, t.s); return p ? json({ perfil: p }) : err('Conta não encontrada.', 401);
    }
    if (path === '/admin/login' && method === 'POST') return adminLogin(env, req);
    if (path.startsWith('/admin/')) return admin(env, req, path, method);
    m = path.match(/^\/slot\/(\w+)$/);
    if (m && SLOTS.includes(m[1]) && method === 'GET') return slot(env, m[1]);
    return err('Rota não encontrada.', 404);
  } catch (e) {
    return err('Erro interno: ' + (e && e.message ? e.message : e), 500);
  }
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname.startsWith('/api/')) return api(env, req);
    return env.ASSETS.fetch(req);
  }
};
