/* OHA Fusion Cuisine - API (Cloudflare Pages, modo avançado _worker.js) + D1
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
 "Risoto de Limão Siciliano": 40.9,
 "Filé mignon ao molho madeira com risoto de parmesão": 79.9,
 "Filé mignon ao molho gorgonzola com fettuccine": 79.9,
 "Filé mignon ao molho de mostarda Dijon com risoto de alho-poró": 79.9,
 "Filé mignon ao molho de vinho tinto com risoto de funghi": 79.9,
 "Filé mignon ao molho de quatro queijos com penne": 79.9,
 "Salmão grelhado ao molho de maracujá com risoto de limão-siciliano": 74.9,
 "Salmão ao molho de alcaparras com fettuccine na manteiga": 74.9,
 "Salmão ao molho de camarão com risoto de parmesão": 74.9,
 "Salmão grelhado ao molho de ervas com risoto de espinafre": 74.9,
 "Salmão ao molho branco com penne e parmesão": 74.9,
 "Filé de frango ao molho de mostarda e mel com risoto de parmesão": 69.9,
 "Frango grelhado ao molho de cogumelos com fettuccine": 69.9,
 "Frango à parmegiana com risoto de tomate": 69.9,
 "Frango ao molho de quatro queijos com penne": 69.9,
 "Frango grelhado ao molho de limão-siciliano com risoto de alho-poró": 69.9
};
const CATEGORIA = {"X-Burguer Especial":"b","X-Bacon Supremo":"b","X-Egg Cheddar":"b","Double Burger":"b","Bacon & Cheddar Fries":"b","Smash Duplo":"b","Espaguete à Carbonara":"m","Penne ao Molho Branco":"m","Fettuccine à Bolonhesa":"m","Lasanha à Bolonhesa":"m","Penne ao Pesto":"m","Spaghetti ao Pomodoro":"m","Penne all'Arrabbiata":"m","Risoto de Parmesão":"r","Risoto de Cogumelos":"r","Risoto de Camarão":"r","Risoto de Frango":"r","Risoto de Limão Siciliano":"r","Filé mignon ao molho madeira com risoto de parmesão":"g","Filé mignon ao molho gorgonzola com fettuccine":"g","Filé mignon ao molho de mostarda Dijon com risoto de alho-poró":"g","Filé mignon ao molho de vinho tinto com risoto de funghi":"g","Filé mignon ao molho de quatro queijos com penne":"g","Salmão grelhado ao molho de maracujá com risoto de limão-siciliano":"g","Salmão ao molho de alcaparras com fettuccine na manteiga":"g","Salmão ao molho de camarão com risoto de parmesão":"g","Salmão grelhado ao molho de ervas com risoto de espinafre":"g","Salmão ao molho branco com penne e parmesão":"g","Filé de frango ao molho de mostarda e mel com risoto de parmesão":"g","Frango grelhado ao molho de cogumelos com fettuccine":"g","Frango à parmegiana com risoto de tomate":"g","Frango ao molho de quatro queijos com penne":"g","Frango grelhado ao molho de limão-siciliano com risoto de alho-poró":"g"};

const DEFAULT_CFG = {
  aberto: true, aceiteAuto: false, horario: '18:00 às 23:30', min: 25, taxa: 8, tempo: '40 a 55 min',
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
  imp: { nome: 'Cozinha', largura: '80mm', vias: 1, auto: true, agente: false, agenteDesde: 0, setores: null, logo: null },
  itens: {},
  novos: [],
  disp: { modo: 'oferta', quando: 'preparo' },
  grupos: [{"id": "g1", "nome": "Ponto da carne", "tipo": "um", "obrig": true, "max": 1, "ops": [{"n": "Mal passado", "p": 0}, {"n": "Ao ponto", "p": 0}, {"n": "Bem passado", "p": 0}], "itens": ["X-Burguer Especial", "X-Bacon Supremo", "X-Egg Cheddar", "Double Burger", "Smash Duplo"]}, {"id": "g2", "nome": "Retirar ingredientes", "tipo": "mais", "obrig": false, "max": 0, "ops": [{"n": "Sem cebola", "p": 0}, {"n": "Sem tomate", "p": 0}, {"n": "Sem alface", "p": 0}, {"n": "Sem picles", "p": 0}, {"n": "Sem molho", "p": 0}], "itens": ["X-Burguer Especial", "X-Bacon Supremo", "X-Egg Cheddar", "Double Burger", "Smash Duplo", "Bacon & Cheddar Fries"]}, {"id": "g3", "nome": "Adicionais", "tipo": "mais", "obrig": false, "max": 0, "ops": [{"n": "Bacon extra", "p": 5}, {"n": "Queijo extra", "p": 4}, {"n": "Ovo", "p": 3}, {"n": "Hambúrguer extra", "p": 12}], "itens": ["X-Burguer Especial", "X-Bacon Supremo", "X-Egg Cheddar", "Double Burger", "Smash Duplo"]}, {"id": "g4", "nome": "Tipo de massa", "tipo": "um", "obrig": true, "max": 1, "ops": [{"n": "Espaguete", "p": 0}, {"n": "Penne", "p": 0}, {"n": "Fettuccine", "p": 0}, {"n": "Talharim", "p": 0}, {"n": "Fusilli", "p": 0}], "itens": ["Espaguete à Carbonara", "Penne ao Molho Branco", "Fettuccine à Bolonhesa", "Penne ao Pesto", "Spaghetti ao Pomodoro", "Penne all'Arrabbiata"]}, {"id": "g5", "nome": "Retirar ingredientes", "tipo": "mais", "obrig": false, "max": 0, "ops": [{"n": "Sem cebola", "p": 0}, {"n": "Sem alho", "p": 0}, {"n": "Sem sal", "p": 0}, {"n": "Sem pimenta", "p": 0}, {"n": "Sem queijo ralado", "p": 0}, {"n": "Sem manjericão", "p": 0}], "itens": ["Espaguete à Carbonara", "Penne ao Molho Branco", "Fettuccine à Bolonhesa", "Lasanha à Bolonhesa", "Penne ao Pesto", "Spaghetti ao Pomodoro", "Penne all'Arrabbiata", "Risoto de Parmesão", "Risoto de Cogumelos", "Risoto de Camarão", "Risoto de Frango", "Risoto de Limão Siciliano"]}, {"id": "g6", "nome": "Adicionais", "tipo": "mais", "obrig": false, "max": 0, "ops": [{"n": "Parmesão extra", "p": 4}, {"n": "Bacon", "p": 5}, {"n": "Frango grelhado", "p": 9}], "itens": ["Espaguete à Carbonara", "Penne ao Molho Branco", "Fettuccine à Bolonhesa", "Lasanha à Bolonhesa", "Penne ao Pesto", "Spaghetti ao Pomodoro", "Penne all'Arrabbiata", "Risoto de Parmesão", "Risoto de Cogumelos", "Risoto de Camarão", "Risoto de Frango", "Risoto de Limão Siciliano"]}],
  ent: { modo: 'bairro', trava: false, endLoja: '', cepFaixas: [], lat: 0, lng: 0, kmFaixas: [{ ate: 3, taxa: 6 }, { ate: 6, taxa: 10 }, { ate: 10, taxa: 15 }], gratis: 0 },
  camp: { ativo: false, titulo: '', texto: '', cupom: '' },
  fidel: { ativo: true, resgates: [{ pts: 100, desc: 10 }, { pts: 200, desc: 25 }] },
  whats: '',
  theme: { v: 2, nome: 'OHA FUSION CUISINE', gold: '#D6B46A', gold2: '#98733B', bg: '#080808', card: '#201D19', acc: '#2a2318' },
  catn: { b: '', m: '', r: '' },
  splash: { on: false, modo: 'fotos', dur: 6, efeito: 'zoom', fotos: [], texto: '' },
  sv: {}
};
const STATUS = ['novo', 'aceito', 'preparo', 'pronto', 'saiu', 'entregue', 'retirado', 'cancelado'];
const PAGAMENTOS = ['PIX', 'Crédito', 'Débito', 'Dinheiro'];
const SLOTS = ['massas', 'risotos', 'logo', 'burger', 'herob', 'herom', 'oferta'];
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
  return { ...DEFAULT_CFG, ...c, ent: { ...DEFAULT_CFG.ent, ...(c.ent || {}) }, camp: { ...DEFAULT_CFG.camp, ...(c.camp || {}) }, disp: { ...DEFAULT_CFG.disp, ...(c.disp || {}) }, fidel: { ...DEFAULT_CFG.fidel, ...(c.fidel || {}) }, theme: (c.theme && c.theme.v >= 2) ? { ...DEFAULT_CFG.theme, ...c.theme } : { ...DEFAULT_CFG.theme }, imp: impComSetores({ ...DEFAULT_CFG.imp, ...(c.imp || {}) }), msgs: { ...DEFAULT_CFG.msgs, ...(c.msgs || {}) } };
}
function cfgPublica(c) {
  return { aberto: c.aberto, horario: c.horario, min: c.min, taxa: c.taxa, tempo: c.tempo, bairros: c.bairros, itens: Object.fromEntries(Object.entries(c.itens).map(([k, v]) => { const { custo, ...r } = v; return [k, r]; })), novos: (c.novos || []).map(({ custo, ...r }) => r), grupos: c.grupos, theme: c.theme, splash: c.splash, catn: c.catn, sv: c.sv, ent: { modo: c.ent.modo, gratis: c.ent.gratis, raio: c.ent.kmFaixas.length ? Math.max(...c.ent.kmFaixas.map(f => f.ate)) : 0, temLoja: !!(c.ent.lat && c.ent.lng) }, camp: c.camp.ativo ? c.camp : { ativo: false }, fidel: c.fidel, whats: c.whats };
}
const MODELOS = ['itens', 'completo', 'entrega'];
function setoresPadrao(imp) {
  const base = { cats: ['b', 'm', 'r', 'g'], vias: 1, ativo: false, dest: { t: 'padrao', nome: '', ip: '', porta: 9100 } };
  return [
    { ...base, id: 'cozinha', nome: 'Cozinha', modelo: 'itens', valores: false, logo: false, fonte: 2, vias: imp.vias || 1, ativo: true, dest: { t: 'padrao', nome: imp.nome || '', ip: '', porta: 9100 } },
    { ...base, id: 'caixa', nome: 'Caixa', modelo: 'completo', valores: true, logo: true, fonte: 1 },
    { ...base, id: 'entrega', nome: 'Expedição / entrega', modelo: 'entrega', valores: true, logo: false, fonte: 2 }
  ];
}
function impComSetores(imp) { if (!Array.isArray(imp.setores)) imp.setores = setoresPadrao(imp); return imp; }
function limparSetores(lista, atual) {
  const vistos = new Set(), out = [];
  for (const s of (Array.isArray(lista) ? lista : []).slice(0, 8)) {
    let id = str(s.id, 20).replace(/[^\w]/g, '') || 's' + (Date.now() % 100000) + out.length;
    while (vistos.has(id)) id += 'x'; vistos.add(id);
    const d = s.dest || {}, ipv = str(d.ip, 45), porta = Math.round(+d.porta);
    out.push({
      id, nome: str(s.nome, 30) || 'Setor', modelo: MODELOS.includes(s.modelo) ? s.modelo : 'itens',
      cats: (() => { let c = (Array.isArray(s.cats) ? s.cats : ['b', 'm', 'r', 'g']).filter(c => c in CAT_NOMES); if (c.includes('b') && c.includes('m') && c.includes('r') && !c.includes('g')) c = [...c, 'g']; return c; })(),
      valores: !!s.valores, logo: !!s.logo, fonte: [1, 2, 3].includes(+s.fonte) ? +s.fonte : 2,
      vias: Math.min(5, Math.max(1, parseInt(s.vias) || 1)), ativo: !!s.ativo,
      dest: { t: ['padrao', 'usb', 'rede'].includes(d.t) ? d.t : 'padrao', nome: str(d.nome, 80), ip: /^[\d.]{7,15}$/.test(ipv) ? ipv : '', porta: porta > 0 && porta < 65536 ? porta : 9100 }
    });
  }
  return out.length ? out : atual;
}
function limparLogo(l, atual) {
  if (l === null) return null;
  if (!l || typeof l !== 'object') return atual;
  const wd = Math.round(+l.w), ht = Math.round(+l.h), d = String(l.d || '');
  if (!(wd >= 8 && wd <= 576 && wd % 8 === 0 && ht >= 1 && ht <= 300) || d.length !== Math.ceil(wd / 8 * ht / 3) * 4 || !/^[A-Za-z0-9+/=]+$/.test(d)) return atual;
  return { w: wd, h: ht, d };
}
/* ---------- cardápio editável: fotos, tamanhos, dados, estoque ---------- */
const TAGS_OK = ['mais', 'veg', 'picante', 'semgluten', 'novo'], ALG_OK = ['gluten', 'lactose', 'ovo', 'frutosmar', 'amendoim', 'soja'];
const slotOk = k => SLOTS.includes(k) || /^(it|sp)[a-z0-9]{4,20}$/.test(k);
function limparSplash(b, a) {
  const o = { ...(a || {}) };
  if (!b || typeof b !== 'object') return o;
  const fotos = (Array.isArray(b.fotos) ? b.fotos : []).filter(k => /^sp[a-z0-9]{4,20}$/.test(k)).slice(0, 8);
  return { on: !!b.on, modo: b.modo === 'video' ? 'video' : 'fotos', dur: Math.min(15, Math.max(2, Math.round(+b.dur || 6))), efeito: ['zoom', 'fade', 'slide'].includes(b.efeito) ? b.efeito : 'zoom', fotos: [...new Set(fotos)], texto: str(b.texto, 60) };
}
function limparItem(v, comNome) {
  v = v || {}; const o = {}, r2_ = x => Math.round(x * 100) / 100;
  if (+v.preco > 0 && +v.preco < 10000) o.preco = r2_(+v.preco);
  if (v.disp === false) o.disp = false;
  if (v.hide === true) o.hide = true;
  if (typeof v.nome === 'string' && v.nome.trim()) o.nome = str(v.nome, 60);
  if (typeof v.desc === 'string') o.desc = str(v.desc, 300);
  o.fotos = (Array.isArray(v.fotos) ? v.fotos : []).map(x => String(x)).filter(x => /^it[a-z0-9]{4,20}$/.test(x)).slice(0, 4);
  o.tam = (Array.isArray(v.tam) ? v.tam : []).slice(0, 6).map(t => ({ n: str(t.n, 24), p: Math.min(9999, Math.max(0, r2_(+t.p || 0))), g: Math.min(5000, Math.max(0, parseInt(t.g) || 0)) })).filter(t => t.n && t.p > 0);
  if (o.tam.length < 2) o.tam = [];
  if (+v.de > 0 && +v.de < 10000) o.de = r2_(+v.de);
  if (v.est !== null && v.est !== undefined && v.est !== '' && Number.isFinite(+v.est) && +v.est >= 0) o.est = Math.min(99999, Math.floor(+v.est));
  if (+v.custo > 0 && +v.custo < 10000) o.custo = r2_(+v.custo);
  o.serve = str(v.serve, 20); o.prep = Math.min(300, Math.max(0, parseInt(v.prep) || 0)); o.cod = str(v.cod, 12);
  o.tags = (Array.isArray(v.tags) ? v.tags : []).filter(x => TAGS_OK.includes(x));
  o.alg = (Array.isArray(v.alg) ? v.alg : []).filter(x => ALG_OK.includes(x));
  if (v.setor) o.setor = str(v.setor, 12).replace(/[^\w]/g, '');
  return o;
}
function limparNovos(l) {
  const vistos = new Set(Object.keys(CATALOGO)), out = [];
  for (const v of (Array.isArray(l) ? l : []).slice(0, 150)) {
    const nome = str(v.nome, 60); if (!nome || vistos.has(nome)) continue; vistos.add(nome);
    out.push({ id: str(v.id, 20).replace(/[^\w]/g, '') || 'n' + out.length, nome, cat: ['b', 'm', 'r', 'g'].includes(v.cat) ? v.cat : 'b', ...limparItem(v), preco: (+v.preco > 0 && +v.preco < 10000) ? Math.round(+v.preco * 100) / 100 : 0 });
  }
  return out;
}
const slugItem = n => String(n).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 24);
const rk = (cfg, n) => { if (n in CATALOGO || (cfg.novos || []).some(x => x.nome === n)) return n; for (const [k, v] of Object.entries(cfg.itens || {})) if (v && v.nome === n && k in CATALOGO) return k; return n; };
const itemInfo = (cfg, nome) => {
  nome = rk(cfg, nome);
  const nv = (cfg.novos || []).find(x => x.nome === nome);
  if (nv) return { ...nv, existe: true };
  return nome in CATALOGO ? { ...(cfg.itens[nome] || {}), preco: (cfg.itens[nome] || {}).preco > 0 ? cfg.itens[nome].preco : CATALOGO[nome], existe: true } : { existe: false };
};
const todosItens = cfg => [...Object.keys(CATALOGO), ...(cfg.novos || []).map(x => x.nome)];
const labelTam = t => t.n + (t.g ? ' · ' + t.g + ' g' : '');
function gruposDe(cfg) {
  const G = (cfg.grupos || []).filter(g => !g.off).map(g => ({ ...g, ops: g.ops.filter(o => !o.off) })).filter(g => g.ops.length);
  for (const nm of todosItens(cfg)) {
    const it = itemInfo(cfg, nm); if (!it.tam || it.tam.length < 2) continue;
    const mn = Math.min(...it.tam.map(t => t.p));
    G.push({ id: 'tm_' + slugItem(nm), nome: 'Tamanho', tipo: 'um', obrig: true, max: 1, ops: it.tam.map(t => ({ n: labelTam(t), p: Math.round((t.p - mn) * 100) / 100 })), itens: [nm], virtual: true });
  }
  return G;
}
function limparCfg(b, atual) {
  const n = (v, d) => (Number.isFinite(+v) && +v >= 0 && +v < 100000 ? +v : d);
  const o = { ...atual };
  if ('aberto' in b) o.aberto = !!b.aberto;
  if ('aceiteAuto' in b) o.aceiteAuto = !!b.aceiteAuto;
  if ('horario' in b) o.horario = str(b.horario, 60);
  if ('min' in b) o.min = n(b.min, atual.min);
  if ('taxa' in b) o.taxa = n(b.taxa, atual.taxa);
  if ('tempo' in b) o.tempo = str(b.tempo, 40);
  if (b.bairros && typeof b.bairros === 'object') {
    const bs = {}; let c = 0;
    for (const k of Object.keys(b.bairros)) { const nm = str(k, 50); if (nm && c++ < 80) bs[nm] = n(b.bairros[k], 0); }
    if (Object.keys(bs).length) o.bairros = bs;
  }
  if (Array.isArray(b.cupons)) o.cupons = b.cupons.slice(0, 50).map(c => { const tipo = c.tipo === 'frete' ? 'frete' : c.tipo === 'R$' ? 'R$' : '%'; return { cod: str(c.cod, 20).toUpperCase(), tipo, val: tipo === 'frete' ? 0 : n(c.val, 0), ...(tipo === 'frete' ? { bairros: (Array.isArray(c.bairros) ? c.bairros : []).slice(0, 60).map(x => str(x, 60)).filter(Boolean) } : {}) }; }).filter(c => c.cod && (c.tipo === 'frete' || c.val > 0));
  if (b.msgs && typeof b.msgs === 'object') { o.msgs = { ...atual.msgs }; for (const k of STATUS) if (k in b.msgs) o.msgs[k] = str(b.msgs[k], 400); }
  if (b.imp && typeof b.imp === 'object') o.imp = { nome: str(b.imp.nome, 40), largura: b.imp.largura === '58mm' ? '58mm' : '80mm', vias: Math.min(5, Math.max(1, parseInt(b.imp.vias) || 1)), auto: !!b.imp.auto, agente: !!b.imp.agente, agenteDesde: b.imp.agente && !atual.imp.agente ? Date.now() : (atual.imp.agenteDesde || 0),
    setores: 'setores' in b.imp ? limparSetores(b.imp.setores, atual.imp.setores) : atual.imp.setores, logo: 'logo' in b.imp ? limparLogo(b.imp.logo, atual.imp.logo) : (atual.imp.logo || null) };
  if (b.ent && typeof b.ent === 'object') {
    const e = b.ent, a = atual.ent, lat = +e.lat, lng = +e.lng;
    o.ent = {
      modo: ['bairro', 'cep', 'km'].includes(e.modo) ? e.modo : a.modo,
      cepFaixas: Array.isArray(e.cepFaixas) ? e.cepFaixas.slice(0, 40).map(f => ({ nome: str(f.nome, 40), de: +dig(f.de) || 0, ate: +dig(f.ate) || 0, taxa: n(f.taxa, 0) })).filter(f => f.de && f.ate >= f.de) : a.cepFaixas,
      kmFaixas: Array.isArray(e.kmFaixas) ? e.kmFaixas.slice(0, 20).map(f => ({ ate: n(f.ate, 0), taxa: n(f.taxa, 0), extra: Math.min(240, Math.max(0, parseInt(f.extra) || 0)), min: Math.max(0, r2(+f.min || 0)) })).filter(f => f.ate > 0).sort((x, y) => x.ate - y.ate) : a.kmFaixas,
      ...(a.trava
        ? { lat: a.lat, lng: a.lng, endLoja: a.endLoja || '', cepLoja: a.cepLoja || '', numLoja: a.numLoja || '' }
        : { lat: Math.abs(lat) <= 90 ? lat || 0 : a.lat, lng: Math.abs(lng) <= 180 ? lng || 0 : a.lng, endLoja: str(e.endLoja, 120), cepLoja: dig(e.cepLoja).slice(0, 8), numLoja: str(e.numLoja, 12) }),
      trava: !!e.trava && !!(a.trava ? a.lat && a.lng : lat && lng), gratis: n(e.gratis, 0)
    };
  }
  if (b.camp && typeof b.camp === 'object') o.camp = { ativo: !!b.camp.ativo, titulo: str(b.camp.titulo, 60), texto: str(b.camp.texto, 200), cupom: str(b.camp.cupom, 20).toUpperCase() };
  if (b.fidel && typeof b.fidel === 'object') o.fidel = { ativo: !!b.fidel.ativo, resgates: (Array.isArray(b.fidel.resgates) ? b.fidel.resgates : atual.fidel.resgates).slice(0, 6).map(r => ({ pts: Math.round(n(r.pts, 0)), desc: n(r.desc, 0) })).filter(r => r.pts > 0 && r.desc > 0) };
  if ('whats' in b) o.whats = dig(b.whats).slice(0, 13);
  if (b.disp && typeof b.disp === 'object') o.disp = { modo: ['manual', 'oferta'].includes(b.disp.modo) ? b.disp.modo : 'oferta', quando: b.disp.quando === 'pronto' ? 'pronto' : 'preparo' };
  if (Array.isArray(b.grupos)) {
    o.grupos = b.grupos.slice(0, 20).map((g, gi) => ({
      id: str(g.id, 12).replace(/[^\w]/g, '') || 'g' + (Date.now() % 100000) + gi,
      nome: str(g.nome, 40), tipo: g.tipo === 'um' ? 'um' : 'mais', obrig: !!g.obrig, max: Math.min(30, Math.max(0, parseInt(g.max) || 0)),
      ops: (Array.isArray(g.ops) ? g.ops : []).slice(0, 40).map(x => ({ n: str(x.n, 40), p: Math.min(999, Math.max(0, r2(+x.p || 0))), ...(x.off === true ? { off: true } : {}) })).filter(x => x.n),
      ...(g.off === true ? { off: true } : {}), pad: str(g.pad, 40),
      itens: (Array.isArray(g.itens) ? g.itens : []).filter(x => x in CATALOGO || (('novos' in b ? limparNovos(b.novos) : (atual.novos || [])).some(n => n.nome === x))).slice(0, 40),
      ...(typeof g.oculto === 'boolean' ? { oculto: g.oculto } : {})
    })).filter(g => g.nome && g.ops.length);
  }
  if (b.itens && typeof b.itens === 'object') {
    const it = {};
    for (const k of Object.keys(b.itens)) if (k in CATALOGO) it[k] = limparItem(b.itens[k]);
    o.itens = it;
  }
  if ('novos' in b) o.novos = limparNovos(b.novos);
  if (b.catn && typeof b.catn === 'object') o.catn = { b: str(b.catn.b, 24), m: str(b.catn.m, 24), r: str(b.catn.r, 24) };
  if ('splash' in b) o.splash = limparSplash(b.splash, atual.splash);
  if (b.theme && typeof b.theme === 'object') {
    const cor = (v, d) => (/^#[0-9a-fA-F]{6}$/.test(v) ? v : d), t = atual.theme;
    o.theme = { v: 2, nome: str(b.theme.nome, 40) || t.nome, gold: cor(b.theme.gold, t.gold), gold2: cor(b.theme.gold2, t.gold2), bg: cor(b.theme.bg, t.bg), card: cor(b.theme.card, t.card), acc: cor(b.theme.acc, t.acc) };
  }
  return o;
}
const saveCfg = (env, c) => env.DB.prepare("INSERT OR REPLACE INTO kv(k,v) VALUES('cfg',?)").bind(JSON.stringify(c)).run();

/* linhas de opções de um item: escolha única => "Grupo: opção" (uma vez só); adicionais pagos => "+ Bacon extra (+R$ 5,00)" */
const brl = v => 'R$ ' + Number(v).toFixed(2).replace('.', ',');
function opLinhas(i, comPreco = true) {
  const L = [];
  for (const x of (i.op || [])) {
    const nomes = [...new Set(x.o)], pr = n => { const k = x.o.indexOf(n), v = x.p && x.p[k]; return comPreco && v > 0 ? ' (+' + brl(v) + ')' : ''; };
    if (x.t === 'um') L.push(x.g + ': ' + nomes.map(n => n + pr(n)).join(', '));
    else for (const n of nomes) { const a = pr(n); L.push(a ? '+ ' + n + a : (!comPreco && x.p && x.p[x.o.indexOf(n)] > 0 ? '+ ' + n : n)); }
  }
  return L;
}
function descItem(i) { const l = opLinhas(i); return i.q + 'x ' + i.nome + (l.length ? ' (' + l.join('; ') + ')' : ''); }
function precoItem(cfg, nome) {
  const o = itemInfo(cfg, nome), mn = o.tam && o.tam.length > 1 ? Math.min(...o.tam.map(t => t.p)) : 0;
  return { preco: mn || o.preco, disp: o.disp !== false && !(typeof o.est === 'number' && o.est <= 0), est: typeof o.est === 'number' ? o.est : null };
}
/* ---------- frete (calculado sempre no servidor) ---------- */
function km(a, b, c, d) {
  const R_ = 6371, t = x => x * Math.PI / 180, dl = t(c - a), dg = t(d - b);
  const h = Math.sin(dl / 2) ** 2 + Math.cos(t(a)) * Math.cos(t(c)) * Math.sin(dg / 2) ** 2;
  return 2 * R_ * Math.asin(Math.sqrt(h));
}
function calcFrete(cfg, b, sub) {
  const e = cfg.ent; let taxa, area = '', dist = null, extra = 0, minimo = 0;
  if (e.modo === 'cep') {
    const cep = +dig(b.cep).slice(0, 8);
    if (dig(b.cep).length !== 8) return { erro: 'Informe o CEP com 8 números.' };
    const f = e.cepFaixas.find(x => cep >= x.de && cep <= x.ate);
    if (!f) return { erro: 'CEP fora da área de entrega.' };
    taxa = f.taxa; area = f.nome;
  } else if (e.modo === 'km') {
    const la = +b.lat, lo = +b.lng;
    if (!e.lat || !e.lng) return { erro: 'A loja ainda não configurou o ponto de partida da entrega.' };
    if (!Number.isFinite(la) || !Number.isFinite(lo) || Math.abs(la) > 90 || Math.abs(lo) > 180 || (!la && !lo)) return { erro: 'Não foi possível localizar o endereço. Use "Usar minha localização".' };
    dist = Math.round(km(e.lat, e.lng, la, lo) * 10) / 10;
    const f = e.kmFaixas.find(x => dist <= x.ate);
    if (!f) return { erro: 'Endereço fora da área de entrega (' + dist.toString().replace('.', ',') + ' km).' };
    taxa = f.taxa; area = dist.toString().replace('.', ',') + ' km'; extra = f.extra || 0; minimo = f.min || 0;
  } else {
    const bairro = str(b.bairro, 60);
    if (!(bairro in cfg.bairros)) return { erro: 'Bairro fora da área de entrega.' };
    taxa = cfg.bairros[bairro]; area = bairro;
  }
  let gratis = false;
  if (e.gratis > 0 && sub >= e.gratis) { taxa = 0; gratis = true; }
  return { taxa: r2(taxa), area, dist, gratis, extra, minimo };
}
function calcDesc(cup, sub) {
  if (!cup || cup.tipo === 'frete') return 0;
  return r2(Math.min(sub, cup.tipo === '%' ? Math.round(sub * cup.val) / 100 : cup.val));
}

/* ---------- destino no mapa (melhor esforço: nunca trava o pedido) ---------- */
const coordOk = (la, lo) => Number.isFinite(la) && Number.isFinite(lo) && Math.abs(la) <= 90 && Math.abs(lo) <= 180 && (la || lo);
async function geocodificar(b) {
  const sinal = () => AbortSignal.timeout(2500);
  try {
    let cidade = '';
    const cep = dig(b.cep);
    if (cep.length === 8) {
      const v = await fetch('https://viacep.com.br/ws/' + cep + '/json/', { signal: sinal() }).then(r => r.json()).catch(() => null);
      if (v && !v.erro) cidade = (v.localidade || '') + ', ' + (v.uf || '');
    }
    const q = [str(b.rua, 120) + ' ' + str(b.num, 12), str(b.bairro, 60), cidade, 'Brasil'].filter(Boolean).join(', ');
    const r = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=' + encodeURIComponent(q), { signal: sinal(), headers: { 'user-agent': 'ShogatsuGrill/1.0 (pedidos)' } }).then(x => x.json()).catch(() => null);
    if (r && r[0] && coordOk(+r[0].lat, +r[0].lon)) return { lat: +(+r[0].lat).toFixed(6), lng: +(+r[0].lon).toFixed(6) };
  } catch (e) { }
  return null;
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
    if (!rua || !num || (!bairro && cfg.ent.modo === 'bairro')) return err('Preencha rua, número e bairro.');
  }
  if (!Array.isArray(b.itens) || !b.itens.length || b.itens.length > 40) return err('Carrinho vazio.');
  const itens = []; let sub = 0; const pedEst = {};
  for (const i of b.itens) {
    const nm0 = str(i.nome, 80), nm = rk(cfg, nm0), q = parseInt(i.q);
    if (!itemInfo(cfg, nm).existe) return err('Item inexistente: ' + nm0);
    if (!(q >= 1 && q <= 20)) return err('Quantidade inválida.');
    const p = precoItem(cfg, nm);
    if (!p.disp) return err('Item esgotado: ' + nm);
    if (p.est !== null) { pedEst[nm] = (pedEst[nm] || 0) + q; if (pedEst[nm] > p.est) return err('Só restam ' + p.est + ' de ' + nm + '.'); }
    const gs = gruposDe(cfg).filter(g => g.itens.includes(nm)), esc = [], op = []; let extra = 0;
    const pedidas = Array.isArray(i.op) ? i.op : [];
    for (const g of gs) {
      const sel = pedidas.find(x => x && String(x.g) === g.id), nomes = sel && Array.isArray(sel.o) ? [...new Set(sel.o.map(v => str(v, 40)))] : [];
      if (g.obrig && !nomes.length) return err('Escolha uma opção em "' + g.nome + '" para ' + nm + '.');
      if (g.tipo === 'um' && nomes.length > 1) return err('Só uma opção em "' + g.nome + '".');
      if (g.max > 0 && nomes.length > g.max) return err('No máximo ' + g.max + ' opções em "' + g.nome + '".');
      for (const nn of nomes) { const o_ = g.ops.find(x => x.n === nn); if (!o_) return err('Opção inválida em "' + g.nome + '".'); extra += o_.p; esc.push(nn); }
      if (nomes.length) op.push({ g: g.nome, t: g.tipo, o: nomes, p: nomes.map(nn => g.ops.find(x => x.n === nn).p) });
    }
    const un = r2(p.preco + extra);
    itens.push({ nome: nm0, q, preco: un, ...(op.length ? { op } : {}) }); sub += q * un;
  }
  sub = r2(sub);
  if (sub < cfg.min) return err('Pedido mínimo: R$ ' + cfg.min.toFixed(2).replace('.', ','));
  let area = '', dist = null;
  if (modo === 'entrega') {
    const f = calcFrete(cfg, b, sub); if (f.erro) return err(f.erro);
    fee = f.taxa; area = f.area; dist = f.dist; if (!bairro) bairro = area;
    if (f.minimo > 0 && sub < f.minimo) return err('Pedido mínimo para este endereço (' + f.area + '): R$ ' + f.minimo.toFixed(2).replace('.', ','));
  }
  let cup = null; const cod = str(b.cup, 20).toUpperCase();
  if (cod) { cup = cfg.cupons.find(c => c.cod === cod); if (!cup) return err('Cupom inválido.'); }
  if (cup && cup.tipo === 'frete') {
    const lista = cup.bairros || [], nz = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    if (modo !== 'entrega') return err('O cupom ' + cup.cod + ' vale só para entrega.');
    if (lista.length && !lista.some(x => nz(x) === nz(bairro) || nz(x) === nz(area))) return err('O cupom ' + cup.cod + ' vale só para: ' + lista.join(', ') + '.');
    fee = 0;
  }
  const cli = await readToken(env, req, 'cli');
  let resg = null, ptsGasto = 0, descCup = calcDesc(cup, sub);
  if (b.resg != null && b.resg !== '') {
    if (!cli) return err('Entre na sua conta para trocar pontos.');
    resg = cfg.fidel.ativo ? cfg.fidel.resgates[+b.resg] : null;
    if (!resg) return err('Troca de pontos inválida.');
    ptsGasto = resg.pts;
  }
  const descPts = resg ? r2(Math.min(sub - descCup, resg.desc)) : 0;
  let dest = null;
  if (modo === 'entrega') {
    const la = +b.lat, lo = +b.lng;
    dest = coordOk(la, lo) ? { lat: +la.toFixed(6), lng: +lo.toFixed(6) } : await geocodificar({ rua, num, bairro, cep: b.cep });
  }
  const desc = r2(descCup + descPts), total = r2(sub - desc + fee), now = Date.now();
  if (ptsGasto) {
    const u = await env.DB.prepare('UPDATE clientes SET pontos=pontos-? WHERE tel=? AND pontos>=?').bind(ptsGasto, cli.s, ptsGasto).run();
    if (!u.meta.changes) return err('Pontos insuficientes.');
  }
  const dados = { nome, tel, rua, num, comp, bairro, cep: dig(b.cep).slice(0, 8), dist, dest, pg, troco: pg === 'Dinheiro' ? str(b.troco, 12) : '', obs: str(b.obs, 300), itens, sub, fee, desc, cup: cup ? cup.cod : '', pts: ptsGasto, hist: cfg.aceiteAuto ? [['novo', now], ['aceito', now]] : [['novo', now]] };
  const r = await env.DB.prepare('INSERT INTO pedidos(t,tel,status,modo,total,dados) VALUES(?,?,?,?,?,?)').bind(now, tel, cfg.aceiteAuto ? 'aceito' : 'novo', modo, total, JSON.stringify(dados)).run();
  const n = 1000 + r.meta.last_row_id;
  if (Object.keys(pedEst).length) {
    const c2 = await getCfg(env); let mudou = false;
    for (const nm of Object.keys(pedEst)) {
      const nv = (c2.novos || []).find(x => x.nome === nm), o = nv || c2.itens[nm];
      if (o && typeof o.est === 'number') { o.est = Math.max(0, o.est - pedEst[nm]); if (!nv) c2.itens[nm] = o; mudou = true; }
    }
    if (mudou) await saveCfg(env, c2);
  }
  await falhou(env, 'ped:' + ip(req), 3600000); // conta pedidos por IP (limite 30/h)
  if (cli) {
    const ant = await env.DB.prepare('SELECT end_json FROM clientes WHERE tel=?').bind(cli.s).first();
    let end = {}; try { end = ant && ant.end_json ? JSON.parse(ant.end_json) : {}; } catch (e) { }
    end.pg = pg; end.troco = dados.troco;
    if (modo === 'entrega') {
      const la = +b.lat, lo = +b.lng, geo = Number.isFinite(la) && Number.isFinite(lo) && (la || lo) && Math.abs(la) <= 90 && Math.abs(lo) <= 180;
      end = { ...end, rua, num, comp, bai: bairro, cep: dados.cep, lat: geo ? la : null, lng: geo ? lo : null };
    }
    await env.DB.prepare('UPDATE clientes SET pontos=pontos+?, end_json=? WHERE tel=?').bind(Math.floor(total), JSON.stringify(end), cli.s).run();
  }
  return json({ n, total, sub, fee, desc, status: cfg.aceiteAuto ? 'aceito' : 'novo' });
}

async function pedidoDoCliente(env, req, n) {
  const tel = dig(new URL(req.url).searchParams.get('t')), id = n - 1000;
  if (!(id > 0) || tel.length < 10) return null;
  const r = await env.DB.prepare('SELECT id,status,modo,tel,dados FROM pedidos WHERE id=?').bind(id).first();
  return r && r.tel === tel ? r : null;
}
async function acompanhar(env, req, n) {
  const r = await pedidoDoCliente(env, req, n);
  if (!r) return err('Pedido não encontrado.', 404);
  const d = JSON.parse(r.dados);
  let loc = null;
  if (r.status === 'saiu' && d.moto) { loc = await posMoto(env, d.moto); if (loc && Date.now() - loc.t > 10 * 60000) loc = null; }
  return json({ n, status: r.status, modo: r.modo, chat: (d.chat || []).slice(-30), av: d.av || null, moto: d.motoNome || '', loc, dest: d.dest || null, prev: d.prev || null });
}
const ENCERRADO = ['entregue', 'retirado', 'cancelado'];
async function salvarDados(env, id, d) { await env.DB.prepare('UPDATE pedidos SET dados=? WHERE id=?').bind(JSON.stringify(d), id).run(); }
async function msgCliente(env, req, n) {
  const r = await pedidoDoCliente(env, req, n);
  if (!r) return err('Pedido não encontrado.', 404);
  let b; try { b = await req.json(); } catch (e) { return err('Mensagem inválida.'); }
  const txt = str(b.texto, 300); if (!txt) return err('Escreva a mensagem.');
  const ch = 'msg:' + r.id; if (await bloqueado(env, ch, 20)) return err('Muitas mensagens. Aguarde um pouco.', 429);
  const d = JSON.parse(r.dados); d.chat = d.chat || [];
  if (d.chat.length >= 60) return err('Limite de mensagens deste pedido atingido.');
  d.chat.push(['c', txt, Date.now()]); await salvarDados(env, r.id, d); await falhou(env, ch, 3600000);
  return json({ ok: true });
}
async function avaliar(env, req, n) {
  const r = await pedidoDoCliente(env, req, n);
  if (!r) return err('Pedido não encontrado.', 404);
  if (!['entregue', 'retirado'].includes(r.status)) return err('Você pode avaliar depois que o pedido for entregue.');
  let b; try { b = await req.json(); } catch (e) { return err('Avaliação inválida.'); }
  const nota = parseInt(b.nota); if (!(nota >= 1 && nota <= 5)) return err('Escolha de 1 a 5 estrelas.');
  const d = JSON.parse(r.dados); if (d.av) return err('Este pedido já foi avaliado.');
  d.av = { nota, txt: str(b.txt, 300), t: Date.now() }; await salvarDados(env, r.id, d);
  await env.DB.prepare('INSERT OR IGNORE INTO kv(k,v) VALUES(?,?)').bind('nota', '{"s":0,"n":0}').run();
  const k = JSON.parse((await env.DB.prepare("SELECT v FROM kv WHERE k='nota'").first()).v);
  k.s += nota; k.n += 1;
  await env.DB.prepare("INSERT OR REPLACE INTO kv(k,v) VALUES('nota',?)").bind(JSON.stringify(k)).run();
  return json({ ok: true });
}
async function notaPublica(env) {
  const r = await env.DB.prepare("SELECT v FROM kv WHERE k='nota'").first();
  if (!r) return null; const k = JSON.parse(r.v);
  return k.n >= 3 ? { media: Math.round(k.s / k.n * 10) / 10, n: k.n } : null;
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
    pedidos: results.reverse().map(r => ({ n: 1000 + r.id, total: r.total, data: new Date(r.t - 3 * 3600000).toISOString().slice(0, 10).split('-').reverse().join('/'), itens: JSON.parse(r.dados).itens.map(descItem).join(', ') }))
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
/* ---------- impressão sem navegador (agente no computador da cozinha) ---------- */
const kEntrega = async (env, n) => hex(await hmac(env, 'ent|' + n)).slice(0, 20);
const linkEntrega = async (env, origin, n) => origin + '/?e=' + n + '.' + await kEntrega(env, n);
function qrEscPos(link) {
  const GS = '\x1d', n = link.length + 3, c = String.fromCharCode;
  return '\x1b\x61\x01' + GS + '(k\x04\x00\x31\x41\x32\x00' + GS + '(k\x03\x00\x31\x43\x06' + GS + '(k\x03\x00\x31\x45\x31' + GS + '(k' + c(n & 255) + c(n >> 8) + '\x31\x50\x30' + link + GS + '(k\x03\x00\x31\x51\x30' + '\n\x1b\x61\x00';
}
function ticketTexto(o, nome, cols, link) {
  const L = [], R = v => 'R$ ' + Number(v).toFixed(2).replace('.', ','), ln = (a, b) => a + ' '.repeat(Math.max(1, cols - a.length - String(b).length)) + b;
  const dt = new Date(o.t - 3 * 3600000).toISOString(), hora = dt.slice(8, 10) + '/' + dt.slice(5, 7) + ' ' + dt.slice(11, 16);
  L.push('='.repeat(cols), String(nome).toUpperCase(), '='.repeat(cols), 'PEDIDO #' + o.n, hora, o.modo === 'entrega' ? 'ENTREGA' : 'RETIRADA', '-'.repeat(cols));
  if (o.prev) { const p = new Date(o.prev - 3 * 3600000).toISOString().slice(11, 16); L.push('PREVISAO ' + (o.modo === 'entrega' ? 'DE ENTREGA' : 'DE RETIRADA') + ': ' + p, '-'.repeat(cols)); }
  for (const i of o.itens) { L.push(ln(i.q + 'x ' + i.nome, R(i.q * i.preco))); for (const t of opLinhas(i)) L.push('   ' + (t.startsWith('+ ') || t.includes(': ') ? '' : '* ') + t); }
  L.push('-'.repeat(cols), ln('Subtotal', R(o.sub)));
  if (o.desc) L.push(ln('Descontos', '-' + R(o.desc)));
  if (o.modo === 'entrega') L.push(ln('Entrega', R(o.fee)));
  L.push(ln('TOTAL', R(o.total)), '-'.repeat(cols), 'Cliente: ' + o.nome, 'Tel: ' + o.tel);
  if (o.modo === 'entrega') L.push('End: ' + o.rua + ', ' + o.num + (o.comp ? ' (' + o.comp + ')' : ''), 'Bairro: ' + (o.bairro || ''));
  L.push('Pgto: ' + o.pg + (o.pg === 'Dinheiro' && o.troco ? ' (troco p/ ' + o.troco + ')' : ''));
  if (o.obs) L.push('OBS: ' + o.obs);
  if (link && o.modo === 'entrega') L.push('-'.repeat(cols), 'ENTREGADOR: escaneie o QR', qrEscPos(link), link);
  L.push('='.repeat(cols));
  return L.join('\n');
}
/* ---------- cupom ESC/POS (estilo iFood/99Food): logo, fontes grandes por setor, fechamento ---------- */
const CAT_NOMES = { b: 'Hambúrgueres', m: 'Massas', r: 'Risotos', g: 'Grelhados' };
const CP850 = { 'ç': 0x87, 'Ç': 0x80, 'ã': 0xC6, 'Ã': 0xC7, 'õ': 0xE4, 'Õ': 0xE5, 'á': 0xA0, 'Á': 0xB5, 'à': 0x85, 'À': 0xB7, 'â': 0x83, 'Â': 0xB6, 'é': 0x82, 'É': 0x90, 'ê': 0x88, 'Ê': 0xD2, 'í': 0xA1, 'Í': 0xD6, 'ó': 0xA2, 'Ó': 0xE0, 'ô': 0x93, 'Ô': 0xE2, 'ú': 0xA3, 'Ú': 0xE9, 'ü': 0x81, 'Ü': 0x9A, 'ñ': 0xA4, 'Ñ': 0xA5, 'º': 0xA7, 'ª': 0xA6, '°': 0xF8, '×': 0x78, '•': 0x2A, '–': 0x2D, '—': 0x2D, '’': 0x27, '“': 0x22, '”': 0x22 };
function Esc(cols) { this.b = []; this.cols = cols; }
Esc.prototype = {
  raw(...a) { for (const x of a) this.b.push(x & 255); return this; },
  txt(s) { for (const ch of String(s)) { const c = ch.codePointAt(0); this.b.push(c < 128 ? c : (CP850[ch] ?? 0x3F)); } return this; },
  ln(s = '') { return this.txt(s).raw(10); },
  al(n) { return this.raw(0x1b, 0x61, n); },
  bold(on) { return this.raw(0x1b, 0x45, on ? 1 : 0); },
  size(wd, ht) { return this.raw(0x1d, 0x21, ((wd - 1) << 4) | (ht - 1)); },
  inv(on) { return this.raw(0x1d, 0x42, on ? 1 : 0); },
  feed(n) { return this.raw(0x1b, 0x64, n); },
  cut() { return this.feed(4).raw(0x1d, 0x56, 0x42, 0); },
  sep(c = '-') { return this.ln(c.repeat(this.cols)); },
  rawStr(s) { for (let i = 0; i < s.length; i++) this.b.push(s.charCodeAt(i) & 255); return this; },
  logo(l) { const bpr = l.w / 8, bin = atob(l.d); this.raw(0x1d, 0x76, 0x30, 0, bpr & 255, bpr >> 8, l.h & 255, l.h >> 8); for (let i = 0; i < bin.length; i++) this.b.push(bin.charCodeAt(i)); return this.raw(10); },
  b64() { let s = ''; for (let i = 0; i < this.b.length; i += 8192) s += String.fromCharCode.apply(null, this.b.slice(i, i + 8192)); return btoa(s); }
};
const quebra = (s, n) => { const out = []; let cur = ''; for (const p of String(s).split(/\s+/)) { if (!p) continue; if ((cur + ' ' + p).trim().length > n) { if (cur) out.push(cur); cur = p; while (cur.length > n) { out.push(cur.slice(0, n)); cur = cur.slice(n); } } else cur = (cur + ' ' + p).trim(); } if (cur) out.push(cur); return out.length ? out : ['']; };
const brHora = t => new Date(t - 3 * 3600000).toISOString();
const R2s = v => 'R$ ' + Number(v).toFixed(2).replace('.', ',');
function itensDoSetor(o, s, cfg) {
  if (s.modelo === 'itens' && cfg) {
    const ov = o.itens.filter(i => itemInfo(cfg, i.nome).setor), sem = o.itens.filter(i => !itemInfo(cfg, i.nome).setor);
    const catN = n => CATEGORIA[rk(cfg, n)] || (itemInfo(cfg, n).cat || ''), base = itensDoSetor0({ ...o, itens: sem }, s, catN);
    return [...base, ...ov.filter(i => itemInfo(cfg, i.nome).setor === s.id)];
  }
  return itensDoSetor0(o, s);
}
function itensDoSetor0(o, s, catN = n => CATEGORIA[n]) {
  const todas = !s.cats || s.cats.length === 0 || s.cats.length >= Object.keys(CAT_NOMES).length || s.modelo !== 'itens';
  return o.itens.filter(i => todas || !catN(i.nome) || s.cats.includes(catN(i.nome)));
}
function gpsUrl(o) {
  const d = o.dest, ok = d && Number.isFinite(+d.lat) && Number.isFinite(+d.lng) && (+d.lat || +d.lng);
  const q = ok ? (+d.lat) + ',' + (+d.lng) : [o.rua, o.num, o.bairro].filter(Boolean).join(', ');
  return 'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=' + encodeURIComponent(q);
}
function cupom(o, s, cfg, link) {
  const e = new Esc(cfg.imp.largura === '58mm' ? 32 : 42), C = e.cols, fw = s.fonte >= 3 ? 2 : 1, fh = s.fonte >= 2 ? 2 : 1;
  const par = (a, b, wd = 1) => { const cc = Math.floor(C / wd); return a + ' '.repeat(Math.max(1, cc - a.length - String(b).length)) + b; };
  const dt = brHora(o.t), hora = dt.slice(8, 10) + '/' + dt.slice(5, 7) + ' ' + dt.slice(11, 16), ent = o.modo === 'entrega';
  const primeiro = String(o.nome || '').split(' ')[0];
  e.raw(0x1b, 0x40, 0x1b, 0x74, 0x02).al(1);
  if (s.logo && cfg.imp.logo) e.logo(cfg.imp.logo);
  e.bold(1).size(1, 2).ln(String(cfg.theme.nome).toUpperCase()).size(1, 1).bold(0).sep('=');
  e.inv(1).size(2, 2).bold(1).ln(' PEDIDO #' + o.n + ' ').inv(0);
  e.ln(ent ? 'ENTREGA' : 'RETIRADA').size(1, 1);
  e.bold(1).ln('[ ' + String(s.nome).toUpperCase() + ' ]').bold(0);
  if (o.prev) e.size(1, 2).bold(1).ln('PREVISAO: ' + brHora(o.prev).slice(11, 16)).size(1, 1).bold(0);
  e.ln(hora).al(0).sep('-');
  if (s.modelo === 'itens') e.bold(1).size(1, 2).ln('Cliente: ' + primeiro).size(1, 1).bold(0);
  else {
    e.bold(1).size(1, 2).ln(o.nome).size(1, 1).bold(0).ln('Tel: ' + o.tel);
    if (ent) { for (const l of quebra('End: ' + o.rua + ', ' + o.num + (o.comp ? ' (' + o.comp + ')' : ''), Math.floor(C / 1))) e.bold(1).size(1, 2).ln(l).size(1, 1).bold(0); e.ln('Bairro: ' + (o.bairro || '')); }
  }
  e.sep('-');
  const itens = itensDoSetor(o, s, cfg), cc = Math.floor(C / fw), mostra$ = s.valores && s.modelo !== 'entrega';
  for (const i of itens) {
    const pr = mostra$ ? R2s(i.q * i.preco) : '', ls = quebra(i.q + 'x ' + i.nome, cc - (pr ? pr.length + 1 : 0));
    e.bold(1).size(fw, fh);
    ls.forEach((l, k) => e.ln(k === 0 && pr ? par(l, pr, fw) : l));
    e.size(1, fh > 1 ? 2 : 1);
    for (const t of opLinhas(i, mostra$)) for (const l of quebra('   ' + (t.startsWith('+ ') || t.includes(': ') ? '' : '* ') + t, C)) e.ln(l);
    e.size(1, 1).bold(0).ln();
  }
  if (o.obs) { e.sep('-').bold(1).size(1, 2); for (const l of quebra('OBS: ' + o.obs, C)) e.ln(l); e.size(1, 1).bold(0); }
  if (s.valores) {
    e.sep('-');
    if (s.modelo === 'completo') { e.ln(par('Subtotal', R2s(o.sub))); if (o.desc) e.ln(par('Descontos', '-' + R2s(o.desc))); if (ent) e.ln(par('Entrega', R2s(o.fee))); }
    e.bold(1).size(1, 2).ln(par('TOTAL', R2s(o.total))).size(1, 1).bold(0);
    e.bold(1).size(1, 2).ln('Pgto: ' + o.pg + (o.pg === 'Dinheiro' && o.troco ? ' (troco p/ ' + o.troco + ')' : '')).size(1, 1).bold(0);
  }
  if (link && ent && s.modelo === 'entrega') { e.al(1).sep('-').ln('ENTREGADOR: escaneie o QR').rawStr(qrEscPos(link)).ln(link); }
  if (ent && s.modelo === 'entrega') { const gps = gpsUrl(o); e.al(1).sep('-').bold(1).ln('ABRIR GPS: escaneie o QR').bold(0).rawStr(qrEscPos(gps)).ln((o.rua || '') + ', ' + (o.num || '') + ' - ' + (o.bairro || '')); }
  e.al(1).sep('=').ln('Impresso ' + brHora(Date.now()).slice(8, 10) + '/' + brHora(Date.now()).slice(5, 7) + ' ' + brHora(Date.now()).slice(11, 16)).cut();
  return e.b64();
}
function fechamentoCupom(r, cfg, s) {
  const e = new Esc(cfg.imp.largura === '58mm' ? 32 : 42), C = e.cols;
  const par = (a, b) => a + ' '.repeat(Math.max(1, C - a.length - String(b).length)) + b, br = d => d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4);
  e.raw(0x1b, 0x40, 0x1b, 0x74, 0x02).al(1);
  if (s.logo && cfg.imp.logo) e.logo(cfg.imp.logo);
  e.bold(1).size(1, 2).ln(String(cfg.theme.nome).toUpperCase()).size(1, 1).sep('=');
  e.inv(1).size(1, 2).ln(' FECHAMENTO DE CAIXA ').inv(0).size(1, 1).bold(0);
  e.ln(r.de === r.ate ? br(r.de) : br(r.de) + ' a ' + br(r.ate)).al(0).sep('-');
  e.bold(1).size(1, 2).ln(par('FATURAMENTO', R2s(r.faturamento))).size(1, 1).bold(0);
  e.ln(par('Pedidos validos', r.pedidos)).ln(par('Cancelados', r.cancelados)).ln(par('Ticket medio', R2s(r.ticket))).ln(par('Taxas de entrega', R2s(r.taxas))).ln(par('Descontos', '-' + R2s(r.descontos)));
  e.sep('-').bold(1).ln('POR FORMA DE PAGAMENTO').bold(0);
  for (const [k, x] of Object.entries(r.pagamentos)) e.ln(par(k + ' (' + x.n + ')', R2s(x.v)));
  e.sep('-').bold(1).ln('POR TIPO').bold(0);
  for (const [k, x] of Object.entries(r.modos)) e.ln(par((k === 'entrega' ? 'Entrega' : 'Retirada') + ' (' + x.n + ')', R2s(x.v)));
  if (r.itens.length) { e.sep('-').bold(1).ln('ITENS MAIS VENDIDOS').bold(0); for (const x of r.itens.slice(0, 10)) e.ln(par(x.q + 'x ' + x.nome.slice(0, C - 14), R2s(x.v))); }
  e.sep('-').ln().ln('Conferido por: ____________________').ln().al(1).sep('=').ln('Impresso ' + brHora(Date.now()).slice(8, 10) + '/' + brHora(Date.now()).slice(5, 7) + ' ' + brHora(Date.now()).slice(11, 16)).cut();
  return e.b64();
}
function testeCupom(cfg, s) {
  const e = new Esc(cfg.imp.largura === '58mm' ? 32 : 42);
  e.raw(0x1b, 0x40, 0x1b, 0x74, 0x02).al(1);
  if (s.logo && cfg.imp.logo) e.logo(cfg.imp.logo);
  e.bold(1).size(1, 2).ln(String(cfg.theme.nome).toUpperCase()).size(1, 1).sep('=').inv(1).size(2, 2).ln(' TESTE ').inv(0).size(1, 1).bold(0);
  e.ln('Setor: ' + s.nome).ln('Acentos: acao, cafe, pao, coracao').size(1, 2).bold(1).ln('Fonte dos itens grande').size(2, 2).ln('Fonte extra').size(1, 1).bold(0).ln('Se leu isto, a impressora esta ok!').sep('=').cut();
  return e.b64();
}
const pjobs = async env => { const r = await env.DB.prepare("SELECT v FROM kv WHERE k='pjobs'").first(); try { return r ? JSON.parse(r.v) : []; } catch (e) { return []; } };
const pjobsSave = (env, l) => env.DB.prepare("INSERT OR REPLACE INTO kv(k,v) VALUES('pjobs',?)").bind(JSON.stringify(l.slice(-30))).run();
const kvGet = async (env, k) => { const r = await env.DB.prepare('SELECT v FROM kv WHERE k=?').bind(k).first(); return r ? r.v : null; };
const kvSet = (env, k, v) => env.DB.prepare('INSERT OR REPLACE INTO kv(k,v) VALUES(?,?)').bind(k, v).run();
async function printAdmin(env, req, path, method) {
  const cfg = await getCfg(env);
  if (path === '/admin/print/descobertas' && method === 'GET') {
    let d = null; try { d = JSON.parse(await kvGet(env, 'pdesc') || 'null'); } catch (e) {}
    return json({ lista: d ? d.lista : [], t: d ? d.t : 0, procurando: +(await kvGet(env, 'pscan') || 0) > (d ? d.t : 0), agenteVis: +(await kvGet(env, 'agvis') || 0) });
  }
  if (path === '/admin/print/procurar' && method === 'POST') { await kvSet(env, 'pscan', String(Date.now())); return json({ ok: true }); }
  let b = {}; if (method === 'POST') { try { b = await req.json(); } catch (e) {} }
  if (path === '/admin/print/teste' && method === 'POST') {
    const s = cfg.imp.setores.find(x => x.id === b.setor); if (!s) return err('Setor não encontrado.', 404);
    const l = await pjobs(env); l.push({ id: rnd(5), setor: s.id, dados: testeCupom(cfg, s), t: Date.now() }); await pjobsSave(env, l);
    return json({ ok: true });
  }
  if (path === '/admin/print/previa' && method === 'POST') {
    const s = cfg.imp.setores.find(x => x.id === b.setor); if (!s) return err('Setor não encontrado.', 404);
    const cols = cfg.imp.largura === '58mm' ? 32 : 42;
    if (b.tipo === 'teste') return json({ dados: testeCupom(cfg, s), cols });
    if (b.tipo === 'fechamento') { const r = await relatorioDados(env, b.de, b.ate || b.de); return json({ dados: fechamentoCupom(r, cfg, s), cols }); }
    const row = await env.DB.prepare('SELECT id,t,status,modo,total,dados FROM pedidos ORDER BY id DESC LIMIT 1').first();
    let o = row ? linha(row) : null, exemplo = false;
    if (!o) { exemplo = true; o = { n: 1001, t: Date.now(), modo: 'entrega', nome: 'Maria Souza', tel: '22999990000', rua: 'Rua das Flores', num: '120', comp: 'ap 2', bairro: 'Centro', pg: 'Dinheiro', troco: 'R$ 100', obs: 'Sem cebola, caprichar no bacon', sub: 79.8, fee: 8, desc: 0, total: 87.8, itens: [{ nome: 'X-Bacon Supremo', q: 2, preco: 39.9, op: [] }] }; }
    if (!o.prev) o.prev = Date.now() + 40 * 60000;
    const link = o.modo === 'entrega' && s.modelo === 'entrega' ? await linkEntrega(env, new URL(req.url).origin, o.n) : '';
    return json({ dados: cupom(o, s, cfg, link), cols, n: o.n, exemplo });
  }
  if (path === '/admin/print/fechamento' && method === 'POST') {
    const s = cfg.imp.setores.find(x => x.id === b.setor) || cfg.imp.setores.find(x => x.ativo && x.modelo === 'completo') || cfg.imp.setores.find(x => x.ativo);
    if (!s) return err('Ative um setor de impressão (de preferência o Caixa) na aba Impressão.');
    const r = await relatorioDados(env, b.de, b.ate || b.de), l = await pjobs(env);
    l.push({ id: rnd(5), setor: s.id, dados: fechamentoCupom(r, cfg, s), t: Date.now() }); await pjobsSave(env, l);
    return json({ ok: true, setor: s.nome });
  }
  return err('Rota não encontrada.', 404);
}
async function chaveImpressao(env, criar) {
  let r = await env.DB.prepare("SELECT v FROM kv WHERE k='pkey'").first();
  if (!r || criar) { const k = hex(crypto.getRandomValues(new Uint8Array(16))); await env.DB.prepare("INSERT OR REPLACE INTO kv(k,v) VALUES('pkey',?)").bind(k).run(); return k; }
  return r.v;
}
async function printApi(env, req, path, method) {
  const ch = 'pk:' + ip(req);
  if (await bloqueado(env, ch, 10)) return err('Muitas tentativas. Aguarde 15 minutos.', 429);
  const k = await chaveImpressao(env, false);
  if (!safeEq(req.headers.get('x-print-key') || '', k)) { await falhou(env, ch, 900000); return err('Chave de impressão incorreta.', 401); }
  const cfg = await getCfg(env);
  if (path === '/print/pendentes' && method === 'GET') {
    await env.DB.prepare("INSERT OR REPLACE INTO kv(k,v) VALUES('agvis',?)").bind(String(Date.now())).run();
    if (!cfg.imp.agente) return json({ ativo: false, tickets: [], jobs: [] });
    const desde = Math.max(cfg.imp.agenteDesde || 0, Date.now() - 6 * 3600000), origin = new URL(req.url).origin;
    const { results } = await env.DB.prepare('SELECT id,t,status,modo,total,dados FROM pedidos WHERE t>? ORDER BY id LIMIT 60').bind(desde).all();
    const cols = cfg.imp.largura === '58mm' ? 32 : 42, tickets = [], ativos = cfg.imp.setores.filter(s => s.ativo);
    for (const o of results.map(linha)) {
      if (o.status === 'cancelado') continue;
      for (const s of ativos) {
        if ((o.ps && o.ps[s.id]) || (s.id === 'cozinha' && o.pr)) continue;
        if (s.modelo === 'entrega' && o.modo !== 'entrega') continue;
        if (!itensDoSetor(o, s, cfg).length) continue;
        if (tickets.length >= 8) break;
        const link = await linkEntrega(env, origin, o.n);
        tickets.push({ n: o.n, setor: s.id, vias: s.vias, dest: s.dest, dados: cupom(o, s, cfg, link), texto: s.id === 'cozinha' ? ticketTexto(o, cfg.theme.nome, cols, link) : '' });
      }
    }
    const jobs = (await pjobs(env)).filter(j => cfg.imp.setores.some(s => s.id === j.setor)).map(j => { const s = cfg.imp.setores.find(x => x.id === j.setor); return { id: j.id, setor: j.setor, vias: 1, dest: s.dest, dados: j.dados }; });
    return json({ ativo: true, impressora: cfg.imp.nome, tickets, jobs, procurar: +(await kvGet(env, 'pscan') || 0) });
  }
  if (path === '/print/descobertas' && method === 'POST') {
    let b = {}; try { b = await req.json(); } catch (e) {}
    const lista = (Array.isArray(b.lista) ? b.lista : []).slice(0, 60).map(x => ({ t: x.t === 'rede' ? 'rede' : 'usb', nome: str(x.nome, 80), ip: str(x.ip, 45), porta: Math.round(+x.porta) || 9100 })).filter(x => x.nome || x.ip);
    await kvSet(env, 'pdesc', JSON.stringify({ t: Date.now(), lista }));
    return json({ ok: true });
  }
  const jm = path.match(/^\/print\/job\/(\w+)\/ok$/);
  if (jm && method === 'POST') { await pjobsSave(env, (await pjobs(env)).filter(j => j.id !== jm[1])); return json({ ok: true }); }
  const m = path.match(/^\/print\/(\d+)\/ok$/);
  if (m && method === 'POST') {
    const id = +m[1] - 1000, r = await env.DB.prepare('SELECT dados FROM pedidos WHERE id=?').bind(id).first();
    if (!r) return err('Pedido não encontrado.', 404);
    const sid = str(new URL(req.url).searchParams.get('setor') || 'cozinha', 20), d = JSON.parse(r.dados);
    d.ps = d.ps || {}; d.ps[sid] = Date.now(); if (sid === 'cozinha') d.pr = Date.now(); await salvarDados(env, id, d);
    return json({ ok: true });
  }
  return err('Rota não encontrada.', 404);
}

/* ---------- motoboy ---------- */
async function posMoto(env, id) {
  const r = await env.DB.prepare('SELECT v FROM kv WHERE k=?').bind('mpos:' + id).first();
  try { return r ? JSON.parse(r.v) : null; } catch (e) { return null; }
}
const mm_ = m => ({ id: m.id, nome: m.nome, tel: m.tel || '', auto: !!m.auto });
async function motos(env) { const r = await env.DB.prepare("SELECT v FROM kv WHERE k='motos'").first(); try { return r ? JSON.parse(r.v) : []; } catch (e) { return []; } }
const saveMotos = (env, l) => env.DB.prepare("INSERT OR REPLACE INTO kv(k,v) VALUES('motos',?)").bind(JSON.stringify(l)).run();
const motoHash = async (env, id, pin) => hex(await hmac(env, 'moto|' + id + '|' + pin));
const ofertavel = (cfg, st) => cfg.disp.quando === 'pronto' ? st === 'pronto' : ['preparo', 'pronto'].includes(st);
/* aceite automático: entrega pedidos livres aos entregadores com "aceitar automaticamente" ligado (o que tem menos entregas abertas) */
async function despacharTodos(env) {
  const cfg = await getCfg(env); if (cfg.disp.modo === 'manual') return;
  const ls = (await motos(env)).filter(x => x.auto); if (!ls.length) return;
  const { results } = await env.DB.prepare("SELECT id,t,status,modo,total,dados FROM pedidos WHERE t>? AND modo='entrega' ORDER BY id ASC LIMIT 200").bind(Date.now() - 18 * 3600000).all();
  const todos = results.map(linha), carga = {};
  for (const o of todos) if (o.moto && !['entregue', 'cancelado'].includes(o.status)) carga[o.moto] = (carga[o.moto] || 0) + 1;
  for (const o of todos) {
    if (o.moto || !ofertavel(cfg, o.status)) continue;
    const m = ls.slice().sort((a, b) => (carga[a.id] || 0) - (carga[b.id] || 0))[0];
    const r = await env.DB.prepare('SELECT dados FROM pedidos WHERE id=?').bind(o.n - 1000).first(); if (!r) continue;
    const d = JSON.parse(r.dados); if (d.moto) continue;
    d.moto = m.id; d.motoNome = m.nome; (d.hist = d.hist || []).push(['auto:' + m.id, Date.now()]);
    const x = await env.DB.prepare('UPDATE pedidos SET dados=? WHERE id=? AND dados=?').bind(JSON.stringify(d), o.n - 1000, r.dados).run();
    if (x.meta && x.meta.changes) carga[m.id] = (carga[m.id] || 0) + 1;
  }
}
async function motoApi(env, req, path, method) {
  if (path === '/moto/lista' && method === 'GET') return json({ motos: (await motos(env)).map(m => ({ id: m.id, nome: m.nome })) });
  if (path === '/moto/login' && method === 'POST') {
    let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
    const id = str(b.id, 20), ch = 'mot:' + id + ':' + ip(req);
    if (await bloqueado(env, ch, 5)) return err('Muitas tentativas. Aguarde 15 minutos.', 429);
    const m = (await motos(env)).find(x => x.id === id);
    if (!m || !safeEq(await motoHash(env, id, String(b.pin || '')), m.h)) { await falhou(env, ch, 900000); return err('Entregador ou PIN incorreto.', 401); }
    await limpar(env, ch);
    return json({ token: await signToken(env, { r: 'mot', s: id, h: m.h.slice(0, 10), e: Date.now() + 14 * 3600000 }), nome: m.nome });
  }
  if (path === '/moto/entrar' && method === 'POST') {
    let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
    const ch = 'mqr:' + ip(req);
    if (await bloqueado(env, ch, 10)) return err('Muitas tentativas. Aguarde 15 minutos.', 429);
    const cod = str(b.codigo, 40), r = cod ? await env.DB.prepare('SELECT v FROM kv WHERE k=?').bind('minv:' + cod).first() : null;
    let inv = null; try { inv = r ? JSON.parse(r.v) : null; } catch (e) {}
    const m = inv && (await motos(env)).find(x => x.id === inv.id);
    if (!inv || inv.e < Date.now() || !m) { await falhou(env, ch, 900000); return err('QR inválido ou vencido. Peça um novo à loja.', 401); }
    await env.DB.prepare('DELETE FROM kv WHERE k=?').bind('minv:' + cod).run(); // uso único
    return json({ token: await signToken(env, { r: 'mot', s: m.id, h: m.h.slice(0, 10), e: Date.now() + 14 * 3600000 }), nome: m.nome });
  }
  const t = await readToken(env, req, 'mot'); if (!t) return err('Sessão expirada. Entre de novo.', 401);
  const m = (await motos(env)).find(x => x.id === t.s);
  if (!m || m.h.slice(0, 10) !== t.h) return err('Sessão expirada. Entre de novo.', 401);
  const cfgM = await getCfg(env);
  const dadosMoto = o => ({ n: o.n, status: o.status, nome: o.nome, tel: o.tel, rua: o.rua, num: o.num, comp: o.comp, bairro: o.bairro, cep: o.cep || '', dest: o.dest || null, pg: o.pg, troco: o.troco, total: o.total, fee: o.fee, obs: o.obs, itens: o.itens.map(descItem), itensD: o.itens.map(i => ({ q: i.q, nome: i.nome, ops: opLinhas(i) })), t: o.t, moto: o.moto || '', motoNome: o.motoNome || '' });
  const lojaM = cfgM.ent.lat && cfgM.ent.lng ? { lat: cfgM.ent.lat, lng: cfgM.ent.lng, end: cfgM.ent.endLoja || '', nome: cfgM.theme.nome } : null;
  if (path === '/moto/pedidos' && method === 'GET') {
    const { results } = await env.DB.prepare("SELECT id,t,status,modo,total,dados FROM pedidos WHERE t>? AND modo='entrega' ORDER BY id DESC LIMIT 200").bind(Date.now() - 18 * 3600000).all();
    const todos = results.map(linha);
    const l = todos.filter(o => o.moto === t.s && !['cancelado'].includes(o.status) && (o.status !== 'entregue' || Date.now() - o.t < 10 * 3600000));
    const abertas = cfgM.disp.modo === 'manual' ? [] : todos.filter(o => !o.moto && ofertavel(cfgM, o.status));
    return json({ nome: m.nome, auto: !!m.auto, loja: lojaM, pedidos: l.reverse().map(dadosMoto), ofertas: abertas.reverse().map(o => ({ n: o.n, status: o.status, bairro: o.bairro, rua: o.rua, num: o.num, dest: o.dest || null, pg: o.pg, total: o.total, fee: o.fee, nItens: o.itens.reduce((a, i) => a + i.q, 0) })) });
  }
  if (path === '/moto/auto' && method === 'POST') {
    let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
    const l = await motos(env), mi = l.find(x => x.id === t.s); mi.auto = !!b.on; await saveMotos(env, l);
    if (mi.auto) await despacharTodos(env);
    return json({ ok: true, auto: mi.auto });
  }
  const dp = path.match(/^\/moto\/pedido\/(\d+)$/);
  if (dp && method === 'GET') {
    const id = +dp[1] - 1000, r = await env.DB.prepare('SELECT id,t,status,modo,total,dados FROM pedidos WHERE id=?').bind(id).first();
    if (!r || r.modo !== 'entrega') return err('Entrega não encontrada.', 404);
    const o = linha(r), k = new URL(req.url).searchParams.get('k') || '';
    const doLink = k && safeEq(k, await kEntrega(env, o.n)), meu = o.moto === t.s, livre = !o.moto && cfgM.disp.modo !== 'manual' && ofertavel(cfgM, o.status);
    if (!meu && !livre && !doLink) return err('Esta entrega não está disponível para você.', 403);
    if (o.moto && !meu) return err('Esta entrega já foi aceita por ' + (o.motoNome || 'outro entregador') + '.', 409);
    return json({ ...dadosMoto(o), meu, aceitavel: !o.moto && !['entregue', 'cancelado', 'retirado'].includes(o.status), loja: lojaM, link: await linkEntrega(env, new URL(req.url).origin, o.n) });
  }
  const ac = path.match(/^\/moto\/pedido\/(\d+)\/(aceitar|devolver)$/);
  if (ac && method === 'POST') {
    const id = +ac[1] - 1000, r = await env.DB.prepare('SELECT status,modo,dados FROM pedidos WHERE id=?').bind(id).first();
    if (!r || r.modo !== 'entrega') return err('Entrega não encontrada.', 404);
    const d = JSON.parse(r.dados);
    if (ac[2] === 'aceitar') {
      if (d.moto === t.s) return json({ ok: true });
      if (d.moto) return err('Esta entrega já foi aceita por ' + (d.motoNome || 'outro entregador') + '.', 409);
      if (['entregue', 'cancelado', 'retirado'].includes(r.status)) return err('Esta entrega já foi encerrada.', 409);
      d.moto = t.s; d.motoNome = m.nome; (d.hist = d.hist || []).push(['aceite:' + t.s, Date.now()]);
      const x = await env.DB.prepare('UPDATE pedidos SET dados=? WHERE id=? AND dados=?').bind(JSON.stringify(d), id, r.dados).run();
      if (!x.meta || !x.meta.changes) return err('Outro entregador aceitou primeiro.', 409);
      return json({ ok: true });
    }
    if (d.moto !== t.s) return err('Este pedido não é seu.', 403);
    if (r.status === 'saiu') return err('Você já saiu com este pedido.');
    delete d.moto; delete d.motoNome; await salvarDados(env, id, d);
    return json({ ok: true });
  }
  if (path === '/moto/pos' && method === 'POST') {
    let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
    const la = +b.lat, lo = +b.lng; if (!coordOk(la, lo)) return err('Posição inválida.');
    const ch = 'pos:' + t.s; if (await bloqueado(env, ch, 40)) return json({ ok: true, limitado: true });
    await falhou(env, ch, 60000); // no máximo 40 posições por minuto
    await env.DB.prepare('INSERT OR REPLACE INTO kv(k,v) VALUES(?,?)').bind('mpos:' + t.s, JSON.stringify({ lat: +la.toFixed(6), lng: +lo.toFixed(6), acc: Math.round(+b.acc) || 0, vel: Number.isFinite(+b.vel) ? Math.round(+b.vel * 3.6) : null, t: Date.now() })).run();
    return json({ ok: true });
  }
  const dd = path.match(/^\/moto\/pedido\/(\d+)\/dest$/);
  if (dd && method === 'POST') {
    let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
    const la = +b.lat, lo = +b.lng; if (!coordOk(la, lo)) return err('Posição inválida.');
    const id = +dd[1] - 1000, r = await env.DB.prepare('SELECT dados FROM pedidos WHERE id=?').bind(id).first();
    if (!r) return err('Pedido não encontrado.', 404);
    const d = JSON.parse(r.dados); if (d.moto !== t.s) return err('Este pedido não é seu.', 403);
    if (!d.dest) { d.dest = { lat: +la.toFixed(6), lng: +lo.toFixed(6) }; await salvarDados(env, id, d); }
    return json({ ok: true });
  }
  const x = path.match(/^\/moto\/pedido\/(\d+)\/status$/);
  if (x && method === 'POST') {
    let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
    if (!['saiu', 'entregue'].includes(b.status)) return err('Status inválido.');
    const id = +x[1] - 1000, r = await env.DB.prepare('SELECT status,dados FROM pedidos WHERE id=?').bind(id).first();
    if (!r) return err('Pedido não encontrado.', 404);
    const d = JSON.parse(r.dados);
    if (d.moto !== t.s) return err('Este pedido não é seu.', 403);
    if (b.status === 'saiu' && !['pronto', 'saiu'].includes(r.status)) return err('O pedido ainda não está pronto.');
    if (b.status === 'entregue' && r.status !== 'saiu') return err('Marque primeiro que saiu para entrega.');
    d.hist.push([b.status, Date.now()]);
    await env.DB.prepare('UPDATE pedidos SET status=?, dados=? WHERE id=?').bind(b.status, JSON.stringify(d), id).run();
    return json({ ok: true });
  }
  return err('Rota não encontrada.', 404);
}

/* ---------- relatórios ---------- */
const diaBR = t => new Date(t - 3 * 3600000).toISOString().slice(0, 10);
const relatorio = async (env, url) => json(await relatorioDados(env, url.searchParams.get('de'), url.searchParams.get('ate')));
async function relatorioDados(env, de, ate) {
  const ok = v => /^\d{4}-\d{2}-\d{2}$/.test(v || '');
  const hoje = diaBR(Date.now());
  if (!ok(de)) de = diaBR(Date.now() - 6 * 864e5); if (!ok(ate)) ate = hoje;
  const t0 = Date.parse(de + 'T00:00:00Z') + 3 * 3600000, t1 = Date.parse(ate + 'T00:00:00Z') + 27 * 3600000;
  const { results } = await env.DB.prepare('SELECT id,t,status,modo,total,dados FROM pedidos WHERE t>=? AND t<? ORDER BY id LIMIT 5000').bind(t0, t1).all();
  const L = results.map(linha), val = L.filter(o => o.status !== 'cancelado');
  const soma = (arr, f) => r2(arr.reduce((a, o) => a + f(o), 0));
  const grupo = (arr, kf) => { const m = {}; for (const o of arr) { const k = kf(o); (m[k] = m[k] || { n: 0, v: 0 }); m[k].n++; m[k].v = r2(m[k].v + o.total); } return m; };
  const itens = {}; for (const o of val) for (const i of o.itens) { const x = (itens[i.nome] = itens[i.nome] || { q: 0, v: 0 }); x.q += i.q; x.v = r2(x.v + i.q * i.preco); }
  const horas = {}; for (const o of val) { const h = new Date(o.t - 3 * 3600000).getUTCHours(); horas[h] = (horas[h] || 0) + 1; }
  const notas = L.filter(o => o.av).map(o => o.av.nota);
  return ({
    de, ate, pedidos: val.length, cancelados: L.length - val.length, faturamento: soma(val, o => o.total), ticket: val.length ? r2(soma(val, o => o.total) / val.length) : 0,
    taxas: soma(val, o => o.fee || 0), descontos: soma(val, o => o.desc || 0),
    dias: Object.entries(grupo(val, o => diaBR(o.t))).map(([d, x]) => ({ d, ...x })).sort((a, b) => a.d < b.d ? -1 : 1),
    pagamentos: grupo(val, o => o.pg), modos: grupo(val, o => o.modo), bairros: grupo(val.filter(o => o.modo === 'entrega'), o => o.bairro || '—'),
    itens: Object.entries(itens).map(([nome, x]) => ({ nome, ...x })).sort((a, b) => b.q - a.q).slice(0, 15), horas,
    nota: notas.length ? { media: Math.round(notas.reduce((a, b) => a + b, 0) / notas.length * 10) / 10, n: notas.length } : null
  });
}

/* ---------- equipe: usuários e papéis (admin, caixa, garçom, cozinha) ---------- */
const PAPEIS = { admin: 'Administrador', caixa: 'Caixa', garcom: 'Garçom', cozinha: 'Cozinha' };
async function staffList(env) {
  const r = await env.DB.prepare("SELECT v FROM kv WHERE k='staff'").first();
  try { return r ? JSON.parse(r.v) : []; } catch (e) { return []; }
}
const staffSave = (env, l) => env.DB.prepare("INSERT OR REPLACE INTO kv(k,v) VALUES('staff',?)").bind(JSON.stringify(l)).run();
const rnd = n => hex(crypto.getRandomValues(new Uint8Array(n)).buffer).slice(0, n * 2);
async function staffOk(env, req) {
  const t = await readToken(env, req, 'stf');
  if (!t) return null;
  const u = (await staffList(env)).find(x => x.id === t.u);
  return u ? { id: u.id, nome: u.nome, papel: u.papel } : null;
}
/* o que cada papel pode fazer no painel */
function podeStaff(papel, path, method, body) {
  if (path.startsWith('/admin/equipe') || path === '/admin/pin') return false;
  if (papel === 'admin') return !(path === '/admin/pedidos' && method === 'DELETE');
  if (method === 'GET' && (path === '/admin/pedidos' || path === '/admin/cfg')) return true;
  const mS = path.match(/^\/admin\/pedido\/\d+\/(status|moto|msg|visto|reimprimir|link|previsao)$/);
  if (!mS) return papel === 'caixa' && method === 'GET' && ['/admin/motos', '/admin/motos/pos', '/admin/relatorio', '/admin/print/descobertas'].includes(path) || (papel === 'caixa' && method === 'POST' && ['/admin/print/teste', '/admin/print/fechamento', '/admin/aceite-auto'].includes(path));
  const a = mS[1], st = String((body && body.status) || '');
  if (papel === 'caixa') return true;
  if (papel === 'cozinha') return a === 'reimprimir' || a === 'previsao' || (a === 'status' && ['aceito', 'preparo', 'pronto'].includes(st));
  if (papel === 'garcom') return a === 'reimprimir' || a === 'visto' || (a === 'status' && ['entregue', 'retirado'].includes(st));
  return false;
}
async function staffEntrar(env, req) {
  let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
  const ch = 'stf:' + ip(req);
  if (await bloqueado(env, ch, 10)) return err('Muitas tentativas. Aguarde 15 minutos.', 429);
  const cod = str(b.codigo, 40), r = await env.DB.prepare('SELECT v FROM kv WHERE k=?').bind('inv:' + cod).first();
  let inv = null; try { inv = r ? JSON.parse(r.v) : null; } catch (e) {}
  if (!cod || !inv || inv.e < Date.now()) { await falhou(env, ch, 900000); return err('Convite inválido ou vencido. Peça um novo.', 401); }
  await env.DB.prepare('DELETE FROM kv WHERE k=?').bind('inv:' + cod).run(); // uso único
  const l = await staffList(env), u = { id: rnd(6), nome: inv.nome, papel: inv.papel, criado: Date.now() };
  l.push(u); await staffSave(env, l);
  return json({ token: await signToken(env, { r: 'stf', u: u.id, e: Date.now() + 14 * 864e5 }), nome: u.nome, papel: u.papel });
}
async function equipeAdmin(env, req, path, method) {
  if (path === '/admin/equipe' && method === 'GET') {
    const { results } = await env.DB.prepare("SELECT k,v FROM kv WHERE k LIKE 'inv:%'").all();
    const conv = results.map(x => { try { const i = JSON.parse(x.v); return { codigo: x.k.slice(4), nome: i.nome, papel: i.papel, e: i.e }; } catch (e) { return null; } }).filter(x => x && x.e > Date.now());
    return json({ equipe: await staffList(env), convites: conv, papeis: PAPEIS });
  }
  if (path === '/admin/equipe/convite' && method === 'POST') {
    let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
    const papel = String(b.papel || ''), nome = str(b.nome, 40);
    if (!PAPEIS[papel]) return err('Papel inválido.');
    if (!nome) return err('Informe o nome da pessoa.');
    const cod = rnd(12), e = Date.now() + 24 * 3600000;
    await env.DB.prepare('INSERT INTO kv(k,v) VALUES(?,?)').bind('inv:' + cod, JSON.stringify({ nome, papel, e })).run();
    return json({ codigo: cod, e, papel, nome });
  }
  let m = path.match(/^\/admin\/equipe\/convite\/(\w+)$/);
  if (m && method === 'DELETE') { await env.DB.prepare('DELETE FROM kv WHERE k=?').bind('inv:' + m[1]).run(); return json({ ok: true }); }
  m = path.match(/^\/admin\/equipe\/(\w+)$/);
  if (m && method === 'DELETE') { await staffSave(env, (await staffList(env)).filter(x => x.id !== m[1])); return json({ ok: true }); }
  return err('Rota não encontrada.', 404);
}
async function admin(env, req, path, method) {
  const dono = await admOk(env, req);
  if (!dono) {
    const st = await staffOk(env, req);
    if (!st) return err('Sessão expirada. Entre de novo.', 401);
    let body = null; if (method !== 'GET') { try { body = await req.clone().json(); } catch (e) {} }
    if (!podeStaff(st.papel, path, method, body)) return err('Seu perfil (' + PAPEIS[st.papel] + ') não tem permissão para isso.', 403);
  } else if (path.startsWith('/admin/equipe')) return equipeAdmin(env, req, path, method);
  if (path.startsWith('/admin/equipe')) return err('Só o dono (PIN) gerencia a equipe.', 403);
  if (path === '/admin/pin' && method === 'PUT') {
    let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
    const novo = String(b.novo || '');
    if (novo.length < 4 || novo.length > 30) return err('O PIN precisa ter de 4 a 30 caracteres.');
    if (novo === PIN_PADRAO) return err('Escolha um PIN diferente de ' + PIN_PADRAO + '.');
    const h = await pinHashDe(env, novo);
    await env.DB.prepare("INSERT OR REPLACE INTO kv(k,v) VALUES('apin',?)").bind(h).run();
    return json({ ok: true, token: await signToken(env, { r: 'adm', pv: h.slice(0, 12), e: Date.now() + 12 * 3600000 }) });
  }
  if (path === '/admin/aceite-auto' && method === 'POST') {
    let b = {}; try { b = await req.json(); } catch (e) { }
    const c0 = await getCfg(env); c0.aceiteAuto = !!b.on; if (c0.aceiteAuto) c0.imp.auto = true; await saveCfg(env, c0);
    return json({ ok: true, aceiteAuto: c0.aceiteAuto, impAuto: !!c0.imp.auto, agente: !!c0.imp.agente });
  }
  if (path === '/admin/pedidos' && method === 'GET') {
    const desde = Date.now() - 36 * 3600000;
    const url = new URL(req.url), todos = url.searchParams.get('todos') === '1';
    const q = todos ? 'SELECT id,t,status,modo,total,dados FROM pedidos ORDER BY id DESC LIMIT 200'
      : 'SELECT id,t,status,modo,total,dados FROM pedidos WHERE t>? ORDER BY id DESC LIMIT 200';
    const { results } = await (todos ? env.DB.prepare(q) : env.DB.prepare(q).bind(desde)).all();
    const av = await env.DB.prepare("SELECT v FROM kv WHERE k='agvis'").first(), cf_ = await getCfg(env);
    return json({ aceiteAuto: !!cf_.aceiteAuto, setores: (cf_.imp.setores || []).filter(x => x.ativo).map(x => ({ id: x.id, nome: x.nome, modelo: x.modelo })), agente: { ativo: !!cf_.imp.agente, vis: av ? +av.v : 0 }, pedidos: await Promise.all(results.map(linha).reverse().map(async o => ({ ...o, k: o.modo === 'entrega' ? await kEntrega(env, o.n) : '' }))), agora: Date.now() });
  }
  let m = path.match(/^\/admin\/pedido\/(\d+)\/status$/);
  if (m && method === 'POST') {
    let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
    if (!STATUS.includes(b.status)) return err('Status inválido.');
    const id = +m[1] - 1000, r = await env.DB.prepare('SELECT dados FROM pedidos WHERE id=?').bind(id).first();
    if (!r) return err('Pedido não encontrado.', 404);
    const d = JSON.parse(r.dados); d.hist.push([b.status, Date.now()]);
    if (b.status === 'cancelado') { const mt = str(b.motivo, 200); if (!mt) return err('Informe o motivo do cancelamento.'); d.motivo = mt; }
    await env.DB.prepare('UPDATE pedidos SET status=?, dados=? WHERE id=?').bind(b.status, JSON.stringify(d), id).run();
    if (['preparo', 'pronto'].includes(b.status)) await despacharTodos(env);
    return json({ ok: true });
  }
  if (path === '/admin/motos/pos' && method === 'GET') {
    const { results } = await env.DB.prepare("SELECT id,t,status,modo,total,dados FROM pedidos WHERE t>? AND modo='entrega' ORDER BY id DESC LIMIT 200").bind(Date.now() - 18 * 3600000).all();
    const ativos = results.map(linha).filter(o => ['aceito', 'preparo', 'pronto', 'saiu'].includes(o.status));
    const out = [];
    for (const m of await motos(env)) {
      const pos = await posMoto(env, m.id);
      const ped = ativos.filter(o => o.moto === m.id).map(o => ({ n: o.n, nome: o.nome, status: o.status, rua: o.rua, num: o.num, bairro: o.bairro, dest: o.dest || null }));
      out.push({ id: m.id, nome: m.nome, pos: pos && Date.now() - pos.t < 30 * 60000 ? pos : null, pedidos: ped });
    }
    const semMoto = ativos.filter(o => !o.moto).map(o => ({ n: o.n, nome: o.nome, status: o.status, rua: o.rua, num: o.num, bairro: o.bairro, dest: o.dest || null }));
    const cf = await getCfg(env);
    return json({ motos: out, semMoto, agora: Date.now(), loja: cf.ent.lat && cf.ent.lng ? { lat: cf.ent.lat, lng: cf.ent.lng, end: cf.ent.endLoja || '' } : null });
  }
  if (path === '/admin/printkey' && method === 'GET') return json({ chave: await chaveImpressao(env, false) });
  if (path === '/admin/printkey' && method === 'POST') return json({ chave: await chaveImpressao(env, true) });
  if (path === '/admin/relatorio' && method === 'GET') return relatorio(env, new URL(req.url));
  if (path.startsWith('/admin/print/')) return printAdmin(env, req, path, method);
  if (path === '/admin/clientes' && method === 'GET') {
    const { results } = await env.DB.prepare('SELECT c.nome,c.tel,c.pontos,c.criado,(SELECT COUNT(*) FROM pedidos p WHERE p.tel=c.tel) AS pedidos,(SELECT MAX(t) FROM pedidos p WHERE p.tel=c.tel) AS ultimo FROM clientes c ORDER BY c.criado DESC LIMIT 500').all();
    return json({ clientes: results });
  }
  if (path === '/admin/avaliacoes' && method === 'GET') {
    const { results } = await env.DB.prepare('SELECT id,t,status,modo,total,dados FROM pedidos ORDER BY id DESC LIMIT 400').all();
    const l = results.map(linha).filter(o => o.av).slice(0, 60).map(o => ({ n: o.n, nome: o.nome, nota: o.av.nota, txt: o.av.txt, t: o.av.t }));
    return json({ avaliacoes: l, nota: await notaPublica(env) });
  }
  if (path === '/admin/motos' && method === 'GET') return json({ motos: (await motos(env)).map(mm_) });
  if (path === '/admin/motos' && method === 'POST') {
    let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
    const nome = str(b.nome, 40), pin = String(b.pin || '');
    if (!nome) return err('Informe o nome do entregador.');
    if (pin.length < 4 || pin.length > 20) return err('O PIN do entregador precisa ter de 4 a 20 caracteres.');
    const l = await motos(env); if (l.length >= 20) return err('Limite de entregadores atingido.');
    const id = 'm' + hex(crypto.getRandomValues(new Uint8Array(3)));
    l.push({ id, nome, tel: dig(b.tel).slice(0, 13), auto: false, h: await motoHash(env, id, pin) }); await saveMotos(env, l);
    return json({ motos: l.map(mm_) });
  }
  let mm = path.match(/^\/admin\/motos\/(\w+)$/);
  if (mm && method === 'DELETE') { const l = (await motos(env)).filter(x => x.id !== mm[1]); await saveMotos(env, l); return json({ motos: l.map(mm_) }); }
  if (mm && method === 'PUT') {
    let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
    const l = await motos(env), x = l.find(z => z.id === mm[1]); if (!x) return err('Entregador não encontrado.', 404);
    if ('tel' in b) x.tel = dig(b.tel).slice(0, 13); if ('auto' in b) x.auto = !!b.auto;
    await saveMotos(env, l); if (x.auto) await despacharTodos(env);
    return json({ motos: l.map(mm_) });
  }
  mm = path.match(/^\/admin\/motos\/(\w+)\/convite$/);
  if (mm && method === 'POST') {
    const x = (await motos(env)).find(z => z.id === mm[1]); if (!x) return err('Entregador não encontrado.', 404);
    const cod = rnd(12), e = Date.now() + 24 * 3600000;
    await env.DB.prepare('INSERT INTO kv(k,v) VALUES(?,?)').bind('minv:' + cod, JSON.stringify({ id: x.id, e })).run();
    return json({ codigo: cod, e, nome: x.nome });
  }
  mm = path.match(/^\/admin\/pedido\/(\d+)\/link$/);
  if (mm && method === 'GET') return json({ link: await linkEntrega(env, new URL(req.url).origin, +mm[1]) });
  mm = path.match(/^\/admin\/pedido\/(\d+)\/(moto|msg|visto|reimprimir|previsao)$/);
  if (mm && method === 'POST') {
    let b = {}; try { b = await req.json(); } catch (e) { }
    const id = +mm[1] - 1000, r = await env.DB.prepare('SELECT dados FROM pedidos WHERE id=?').bind(id).first();
    if (!r) return err('Pedido não encontrado.', 404);
    const d = JSON.parse(r.dados);
    if (mm[2] === 'moto') {
      if (!b.moto) { delete d.moto; delete d.motoNome; }
      else { const m = (await motos(env)).find(x => x.id === b.moto); if (!m) return err('Entregador não encontrado.'); d.moto = m.id; d.motoNome = m.nome; }
    } else if (mm[2] === 'msg') {
      const txt = str(b.texto, 300); if (!txt) return err('Escreva a mensagem.');
      d.chat = d.chat || []; if (d.chat.length >= 60) return err('Limite de mensagens deste pedido atingido.');
      d.chat.push(['l', txt, Date.now()]); d.visto = Date.now();
    } else if (mm[2] === 'previsao') {
      if (b.limpar) delete d.prev;
      else if (b.min !== undefined && Number.isFinite(+b.min) && +b.min >= 1 && +b.min <= 480) d.prev = Date.now() + Math.round(+b.min) * 60000;
      else if (b.add !== undefined && Number.isFinite(+b.add) && d.prev) d.prev = Math.min(Date.now() + 480 * 60000, d.prev + Math.round(+b.add) * 60000);
      else return err('Informe os minutos (1 a 480).');
      if (b.imprimir && d.prev) { delete d.pr; delete d.ps; }
    } else if (mm[2] === 'reimprimir') { const sid = str(b.setor, 20); if (sid) { if (d.ps) delete d.ps[sid]; if (sid === 'cozinha') delete d.pr; } else { delete d.pr; delete d.ps; } }
    else d.visto = Date.now();
    await salvarDados(env, id, d);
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
  if (m && slotOk(m[1])) {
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
    if (path === '/cardapio' && method === 'GET') return json({ cfg: cfgPublica(await getCfg(env)), nota: await notaPublica(env) });
    if (path === '/frete' && method === 'POST') {
      let b; try { b = await req.json(); } catch (e) { return err('Dados inválidos.'); }
      const f = calcFrete(await getCfg(env), b, +b.sub || 0);
      return f.erro ? err(f.erro) : json(f);
    }
    if (path.startsWith('/moto/')) return motoApi(env, req, path, method);
    if (path.startsWith('/print/')) return printApi(env, req, path, method);
    if (path === '/pedido' && method === 'POST') return criarPedido(env, req);
    if (path === '/cupom' && method === 'POST') {
      let b; try { b = await req.json(); } catch (e) { return err('Cupom inválido.'); }
      const ch = 'cup:' + ip(req);
      if (await bloqueado(env, ch, 15)) return err('Muitas tentativas. Tente mais tarde.', 429);
      const cod = str(b.cod, 20).toUpperCase(), c = (await getCfg(env)).cupons.find(x => x.cod === cod);
      if (!c) { await falhou(env, ch, 900000); return err('Cupom inválido.', 404); }
      return json({ cod: c.cod, tipo: c.tipo, val: c.val, bairros: c.bairros || [] });
    }
    let m = path.match(/^\/pedido\/(\d+)$/);
    if (m && method === 'GET') return acompanhar(env, req, +m[1]);
    m = path.match(/^\/pedido\/(\d+)\/(msg|avaliar)$/);
    if (m && method === 'POST') return m[2] === 'msg' ? msgCliente(env, req, +m[1]) : avaliar(env, req, +m[1]);
    if (path === '/conta/cadastro' && method === 'POST') return cadastro(env, req);
    if (path === '/conta/login' && method === 'POST') return login(env, req);
    if (path === '/conta' && method === 'GET') {
      const t = await readToken(env, req, 'cli'); if (!t) return err('Sessão expirada.', 401);
      const p = await perfil(env, t.s); return p ? json({ perfil: p }) : err('Conta não encontrada.', 401);
    }
    if (path === '/admin/login' && method === 'POST') return adminLogin(env, req);
    if (path === '/staff/entrar' && method === 'POST') return staffEntrar(env, req);
    if (path.startsWith('/admin/')) return admin(env, req, path, method);
    m = path.match(/^\/slot\/(\w+)$/);
    if (m && slotOk(m[1]) && method === 'GET') return slot(env, m[1]);
    return err('Rota não encontrada.', 404);
  } catch (e) {
    return err('Erro interno: ' + (e && e.message ? e.message : e), 500);
  }
}

const ICON_B64 = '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';
function manifestApp(ent) {
  const ic = [{ src: '/api/app-icon.jpg', sizes: '192x192 384x384 512x512', type: 'image/jpeg', purpose: 'any' }];
  return new Response(JSON.stringify({ name: ent ? 'Entregas · OHA Fusion Cuisine' : 'OHA Fusion Cuisine', short_name: ent ? 'Entregas' : 'OHA', start_url: ent ? '/?entregador' : '/', scope: '/', display: 'standalone', background_color: '#080808', theme_color: '#080808', lang: 'pt-BR', icons: ic }), { headers: { 'content-type': 'application/manifest+json', 'cache-control': 'public, max-age=3600' } });
}
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === '/api/app-icon.jpg') { const bin = Uint8Array.from(atob(ICON_B64), c => c.charCodeAt(0)); return new Response(bin, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=86400' } }); }
    if (u.pathname === '/api/manifest.webmanifest') return manifestApp(false);
    if (u.pathname === '/api/entregador.webmanifest') return manifestApp(true);
    if (u.pathname.startsWith('/api/')) return api(env, req);
    return env.ASSETS.fetch(req);
  }
};
