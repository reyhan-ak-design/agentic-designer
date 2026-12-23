#!/usr/bin/env node
// context-router (UserPromptSubmit). No skill search: every agent already has its skills preloaded.
// For design prompts it INJECTS the content the agent must apply (taste, domain pack, style pack, industry benchmark) once per
// session, so nothing depends on the agent choosing to read a file. Also: fitting teammates and the loose-brief popup.
// Silent when nothing fits; never blocks.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { load, save, readPack } from './state.mjs';
const DESIGN_INTENT = /\b(design|desain|redesign|screen|layar|ui|ux|figma|landing|dashboard|app|aplikasi|website|halaman|page|mockup|wireframe|prototype|prototipe|flow|onboarding|ilustrasi|illustration|animasi|motion)\b/i;
const DOMAINS = {
  finance: 'bank|banking|fintech|e-?wallet|dompet|payment|pembayaran|transfer|top ?up|qris|tagihan|bills?|loan|pinjaman|paylater|saldo|invest\\w*|reksa ?dana|tabungan|nabung|savings?|emas|gold|deposito|saham|asuransi jiwa',
  crypto: 'crypto|kripto|bitcoin|btc|eth|usdt|token|exchange|staking|blockchain|wallet address',
  ecommerce: 'e-?commerce|marketplace|toko online|cart|keranjang|checkout|voucher|flash sale|seller|katalog produk',
  insurance: 'insurance|asuransi|polis|premi|klaim|claim|coverage',
  'b2b-saas': 'dashboard|back ?office|admin|cms|crm|erp|portal|internal tool|approval|tabel|table|report',
  healthcare: 'health|kesehatan|dokter|doctor|pasien|patient|klinik|clinic|hospital|rumah sakit|apotek|pharmacy|telemedicine|bpjs',
  edtech: 'edtech|education|pendidikan|course|kelas|lms|sekolah|school|student|siswa|guru|quiz|ujian',
  travel: 'travel|flight|pesawat|kereta|hotel|booking|tiket|itinerary|tour|check-?in',
  fnb: 'f&b|food|makanan|minuman|restaurant|restoran|cafe|kopi|menu|delivery|pesan antar|reservasi',
  logistics: 'logistic|logistik|shipping|pengiriman|kurir|courier|resi|tracking|fleet|warehouse|gudang',
  government: 'government|pemerintah|layanan publik|dinas|kementerian|pemda|izin|permit|pajak|nik|ktp',
  telco: 'telco|operator|pulsa|paket data|kuota|isp|sim|esim|pln|pdam',
  retail: 'retail|ritel|loyalty|member|poin|pos|kasir|minimarket|supermarket',
  property: 'property|properti|beli rumah|sewa rumah|rumah dijual|apartemen|kost?an|kpr|mortgage|listing properti',
  media: 'media|news|berita|streaming|video|music|musik|podcast|creator|langganan|subscription|ticketing|event',
  ngo: 'ngo|nonprofit|yayasan|donasi|donation|zakat|infaq|sedekah|wakaf|relawan|volunteer|crowdfunding',
  'marketing-site': 'landing|website|company profile|portfolio|campaign|kampanye|agency|homepage',
};
const STYLES = {
  'modern-minimal': 'minimal|clean|modern|simple', 'bold-editorial': 'bold|editorial|magazine|striking', 'corporate-trustworthy': 'corporate|formal|enterprise|trustworthy|terpercaya',
  'dark-premium': 'dark|gelap|premium dark|cinematic', elegant: 'elegant|elegan|refined|classy', luxury: 'luxury|mewah|exclusive|vip|priority',
  playful: 'playful|fun|ceria|gen ?z|kids|anak-anak|anak kecil', 'public-service-accessible': 'public service|inclusive|inklusif|low bandwidth', 'senior-friendly': 'lansia|senior|elderly|orang tua',
};
const TEAM = [
  [/\b(prd|one-?pager|requirement|roadmap|prioriti|backlog|user stor)/i, 'pram (PM)'], [/\b(riset|research|interview|wawancara|usability|persona|survey)/i, 'nala (UX research)'],
  [/\b(ilustrasi|illustration|maskot|mascot|spot art|isometric|empty state art)/i, 'kirana (illustration)'], [/\b(animasi|animation|motion|lottie|transisi|micro-?interaction|splash)/i, 'pandu (motion)'],
  [/\b(prototype|prototipe|clickable|demo)/i, 'galih (prototyping)'], [/\b(copy(writing)?|headline|tagline|iklan|ad copy|caption|email marketing)/i, 'ayu (copywriter)'],
  [/\b(microcopy|string|lokalisasi|localization|terjemah|translate)/i, 'wulan (UX writing)'], [/\b(token|design system|komponen|component|brand mode|variant)/i, 'desi (design system)'],
  [/\b(marketing|seo|geo|ads|iklan|cro|campaign|growth|funnel|social media)/i, 'maya (marketing)'], [/\b(arsitektur|architecture|system design|adr|tech stack)/i, 'arka (tech lead)'],
  [/\b(next\.?js|react|frontend code|tailwind|implement(asi)? web)/i, 'raka (web)'], [/\b(backend|api|database|postgres|nestjs|hono|endpoint)/i, 'fajar (backend)'],
  [/\b(swift|swiftui|xcode|kode ios|ios code)/i, 'dimas (iOS)'], [/\b(kotlin|jetpack compose|android studio|kode android|android code)/i, 'andra (Android)'], [/\b(devops|ci\/cd|deploy|docker|kubernetes|terraform|sre|monitoring)/i, 'satria (DevOps)'],
  [/\b(security|keamanan|owasp|pentest|threat model|auth)/i, 'teguh (security)'], [/\b(qa|test(ing)?|bug|regression|e2e|playwright)/i, 'tari (QA)'], [/\b(analytics|metric|metrik|dashboard data|sql|a\/b|cohort|funnel analysis)/i, 'dita (data)'],
];
try {
  const root = process.env.CLAUDE_PLUGIN_ROOT || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const proj = process.env.CLAUDE_PROJECT_DIR || ''; const ws = proj && fs.existsSync(path.join(proj, 'agentic-designer-work'));
  const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}'); const prompt = String(input.prompt || ''); const low = prompt.toLowerCase();
  const CMD = /^\s*\/(?:agentic-designer:)?(duo|fold|refs|explore|prototype|responsivemobile|a11y|illustrate|motion)\b/i.test(prompt) || /iphone (duo|lipat|fold)/i.test(prompt);
  if ((!CMD && prompt.replace(/https?:\/\/\S+/g, '').trim().split(/\s+/).length < 5) || /^\s*\/(init|doctor|resume)\b/.test(prompt)) process.exit(0);
  const VAGUE = /\b(bebas|terserah|apa aja|apa saja|any style|whatever|up to you|cuma (mau )?test|coba aja|sesukamu)\b/i;
  const NAMED = /\b(brand|ds|design system|refer|rujukan|seperti|kayak|kaya|like|mirip|style guide|warna brand)\b/i;
  const looseBrief = DESIGN_INTENT.test(prompt) && (VAGUE.test(prompt) || !NAMED.test(prompt)) && prompt.split(/\s+/).length < 40;
  const pick = (tbl) => Object.entries(tbl).filter(([, re]) => new RegExp('\\b(' + re + ')\\b', 'i').test(low)).map(([k]) => k);
  const picked = pick(DOMAINS); const domains = [...picked.filter(d => d === 'marketing-site'), ...picked.filter(d => d !== 'marketing-site')].slice(0, 2), styles = pick(STYLES).slice(0, 1);
  const team = [...new Set(TEAM.filter(([re]) => re.test(prompt)).map(([, n]) => n))].slice(0, 4);
  if (!CMD && !looseBrief && !domains.length && !styles.length && !team.length && !DESIGN_INTENT.test(prompt)) process.exit(0);
  const R = 'skills/product-design/references/';
  const lines = []; if (!ws && DESIGN_INTENT.test(prompt)) lines.push('No design workspace in this folder: offer /init in one line, then continue.');
  // ---- injected content (once per session per item) ----
  const BENCH = { finance: 'banking-app', crypto: 'crypto-app', ecommerce: 'ecommerce-app', insurance: 'insurance-app', 'b2b-saas': 'dashboard-web', healthcare: 'health-app', edtech: 'education-app', travel: 'travel-app', fnb: 'food-app', 'marketing-site': 'fintech-web', retail: 'ecommerce-app' };
  const sid = input.session_id; const st = load(sid); const seen = st.packs || [];
  const read = (p, max = 9000) => { try { let s = fs.readFileSync(p, 'utf8').replace(/^---\n[\s\S]*?\n---\n?/, '').replace(/<!--[\s\S]*?-->/g, '').trim(); return s.length > max ? s.slice(0, max) + '\n…' : s; } catch { return ''; } };
  const blocks = []; const inject = (key, title, p, max) => { if (seen.includes(key)) return; const s = read(p, max); if (s) { blocks.push(`=== ${title} (apply it; already loaded, do not re-read) ===\n${s}`); seen.push(key); } };
  if (DESIGN_INTENT.test(prompt)) {
    const taste = ws ? path.join(proj, 'agentic-designer-work', '_taste', 'TASTE.md') : '';
    const tasteBody = taste && fs.existsSync(taste) ? read(taste) : '';
    if (tasteBody && tasteBody.replace(/[#\s-]/g, '').length > 80) inject('taste', "MANAGER'S TASTE (TASTE.md)", taste); else inject('taste', "MANAGER'S TASTE (seed: applies until TASTE.md has entries)", path.join(root, 'knowledge/taste/manager-seed.md'));
    for (const d of domains) { const fp = fs.existsSync(path.join(root, R, 'domains', d + '.md')) ? path.join(root, R, 'domains', d + '.md') : path.join(root, R, 'domains', d, 'index.md'); inject('domain:' + d, 'DOMAIN PACK ' + d, fp); if (BENCH[d]) inject('bench:' + BENCH[d], 'INDUSTRY BENCHMARK ' + BENCH[d] + ' (pick 3 as REFS in the plan; quality ceiling, never copy)', path.join(root, 'knowledge/benchmarks', BENCH[d] + '.md'), 7000); }
    if (styles.length) inject('style:' + styles[0], 'STYLE PACK ' + styles[0], path.join(root, R, 'styles', styles[0] + '.md'));
  }
  // ---- entry lane (v1.4): running project · clone from image · new project (reference lock required) ----
  const CLONE = /(\[image|\bclone\b|\bkloning\b|\btiru(in)?\b|\breplika\b|\brecreate\b|(sesuai|dari|kayak|kaya|seperti|mirip) (gambar|screenshot|ss|foto)\b)/i;
  const FIGMA_NODE = /figma\.com\/(design|file)\/[^\s]*node-id=/i;
  const EDIT = /\b(revisi|perbaiki|benerin|fix|polish|rapih\w*|update|ubah|ganti|lanjut\w*|tambah\w*|adjust|rename|audit|review|cek|kenapa)\b/i;
  const EXISTING = /\b(existing|yang sudah ada|yang udah ada|project berjalan|proyek berjalan|layar ini|screen ini|halaman ini)\b/i;
  const CREATE = /\b(prototype\w*|prototipe|bikin\w*|buat\w*|rancang\w*|design\w*|desain\w*|create|make|explore|eksplor\w*|ide(in)?)\b/i;
  const NOREF = /(tanpa referensi|skip ref\w*|no refs?\b|(ga|gak|nggak|tidak) (usah|perlu) referensi)/i;
  let lane = '';
  if (DESIGN_INTENT.test(prompt) || CLONE.test(prompt)) {
    if (CLONE.test(prompt)) lane = 'clone';
    else if ((FIGMA_NODE.test(prompt) && EDIT.test(prompt)) || EXISTING.test(prompt)) lane = 'running';
    else if (CREATE.test(prompt)) lane = NOREF.test(prompt) ? 'new-noref' : 'new';
  }
  if (lane && lane !== st.lane) { st.lane = lane; st.laneAt = Date.now(); }
  const styleAsk = ((/\b(?:kayak|kaya|seperti|mirip|like|gaya|style|vibe|ala|nuansa)\s+([^,.\n]{2,40})/i.exec(prompt) || [])[1] || '').replace(/^((kayak|kaya|seperti|mirip|like|ala)\s+)+/i, '').trim();
  if (lane === 'new') {
    lines.push('Entry: NEW PROJECT. Lock references before any frame (Reference Hunt pack below). The first Figma frame is blocked until _refs/<project>/lock.md exists.' + (styleAsk ? ` The Manager asked for "${styleAsk.trim()}": the hunt starts there.` : ' No style named: you pick the direction from the references (never from defaults) and say which product you followed.'));
    if (!seen.includes('pack:reference-hunt')) { const t = readPack(root, 'reference-hunt'); if (t) { blocks.push('=== REFERENCE HUNT PACK (apply it; already loaded, do not re-read) ===\n' + t); seen.push('pack:reference-hunt'); } }
  } else if (lane === 'clone') lines.push('Entry: CLONE FROM IMAGE. The image is the source of truth: write a 6-line lock (Lead = the image, traits to keep, what changes for our content), then build.');
  else if (lane === 'running') lines.push('Entry: RUNNING PROJECT. Existing screens and DS are the source of truth: a 6-line lock from them, build with instances and variables.');
  else if (lane === 'new-noref') lines.push('Entry: new project, references skipped at the Manager\'s request: say so in the summary.');
  const packIf = (re, name, title) => { if (re.test(prompt) && !seen.includes('pack:' + name)) { const t = readPack(root, name); if (t) { blocks.push(`=== ${title} (apply it; already loaded, do not re-read) ===\n` + t); seen.push('pack:' + name); } } };
  if ((CMD || DESIGN_INTENT.test(prompt) || /android|kotlin|compose/i.test(prompt)) && !(/iphone|\bios\b/i.test(prompt) && !/android/i.test(prompt))) packIf(/(\/(agentic-designer:)?fold\b)|\b(android|fold\w*|lipat|tablet|large screen|layar besar|play store|foldable|galaxy z|pixel fold)\b/i, 'android-adaptive', 'ANDROID ADAPTIVE PACK');
  if (DESIGN_INTENT.test(prompt)) packIf(/\b(flow|alur|journey|user flow|flowchart presentasi)\b/i, 'flow-presentation', 'FLOW PRESENTATION PACK');
  packIf(/(\/(agentic-designer:)?duo\b|iphone duo|\bduo\b.*(iphone|ios|layar|screen|desain|design)|(iphone|ios).*(lipat|fold\w*|duo)|lipat.*iphone)/i, 'iphone-duo', 'IPHONE DUO PACK');
  st.packs = seen; save(sid, st);
  if (looseBrief) lines.push('Loose design brief: BEFORE planning, ask ONE choice popup (audience · 3 brand words · a style, product or site to follow, or "pick for me" · may reference thumbnails be saved to the project). Never fall back to defaults.');
  if (team.length) lines.push('Teammates that fit (spawn only if the lane needs them): ' + team.join(', '));
  if (ws) try { fs.appendFileSync(path.join(proj, 'agentic-designer-work', '_telemetry', 'events.jsonl'), JSON.stringify({ t: Date.now(), session: input.session_id, event: 'Route', agent: 'bayu', lane, domains, styles, team }) + '\n'); } catch {}
  process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'UserPromptSubmit', additionalContext: [...lines, ...blocks].join('\n\n') } }));
} catch (e) { /* never block */ }
process.exit(0);
