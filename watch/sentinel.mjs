// Sentinel: a cheap, model-free poll that decides whether the main watch should run now.
// It keeps no state of its own. "New" means published after the last real check, which is
// the last commit to watch/state.md (the main run rewrites that file every time it checks).
// Usage: node watch/sentinel.mjs            (needs GITHUB_REPOSITORY; GH_TOKEN optional)
//        node watch/sentinel.mjs --selftest
import fs from 'node:fs';
import assert from 'node:assert';

const num = (k, d) => +(process.env[k] || d);
const COOLDOWN_MIN = num('COOLDOWN_MIN', 60);        // never trigger within this long of a main run
const NEWS_MIN_OUTLETS = num('NEWS_MIN_OUTLETS', 6); // distinct outlets with a new on-topic headline
const URGENT_MIN_OUTLETS = num('URGENT_MIN_OUTLETS', 2); // same, for headlines with urgent wording
const HN_MIN_POINTS = num('HN_MIN_POINTS', 300);

// Deliberately narrow: general AI news never stops, so only headlines on the watched threads count.
// One alternative per reading on the analysis page, so no reading goes unwatched.
// ponytail: loose by design ("fashion model attacked" matches); the news queries are already AI-specific and a trigger needs many outlets at once. Tighten only if it fires on noise.
const TOPIC = new RegExp([
  String.raw`\bAGI\b|superintelligen|self-improv|intelligence explosion|automated? (AI )?(research|R&D)|AI R&D|time horizon|internal(ly)? deploy`,   // AI building AI, declared milestone
  String.raw`\bAI\b.{0,40}(cyber|hack|zero-day|vulnerabilit|exploit|breach|cryptograph|encryption)|(cyber|hack|zero-day|vulnerabilit|exploit|breach|cryptograph|encryption).{0,40}\bAI\b|(OpenAI|Anthropic|DeepMind|Gemini|Claude|GPT|Mythos|model|agent)s?.{0,40}(breach|hack|exploit|attack)`,   // cyber shock
  String.raw`\bAI\b.{0,40}(incident|rogue|sandbox|loss of control|out of control|misalign)|(incident|rogue|sandbox|loss of control).{0,40}\bAI\b`,   // loss of control
  String.raw`(discover|breakthrough|conjecture|cure|new (enzyme|protein|drug|material)).{0,40}\bAI\b|\bAI\b.{0,40}(discover|breakthrough|conjecture)`,   // scientific leap
  String.raw`frontier (AI|model)|AI (safety|security) institute|(prime minister|president|government).{0,40}\bAI\b.{0,40}(warn|order|law|ban)`,   // government move
  String.raw`\b2027\b.{0,40}\bAI\b|\bAI\b.{0,40}\b2027\b|most significant (moment|event)`,   // the 2027 claim itself
  String.raw`\bAI\b.{0,40}(layoffs|job cuts|unemployment)`,   // economy
].join('|'), 'i');
const URGENT = new RegExp([
  String.raw`\bAGI\b.*(achiev|declar|reach)|(achiev|declar|reach).*\b(AGI|superintelligen)`,
  String.raw`self-improv|intelligence explosion|whistleblow|\bleak|emergency|\bpaus(e|es|ed)\b|\bhalts?\b|shut ?down|escap|exfiltrat`,
  String.raw`\bbreach|attack(ed|s)? (on|against)|outage|\brogue\b|cyberattack|most significant (moment|event)|announces? (the )?moment`,
].join('|'), 'i');
// Lab and institute feeds: releases, system cards, safety frameworks and the watched threads.
const LAB = /introducing|announc|GPT-?\d|\bo\d\b|Claude|Gemini|Grok|Llama|system card|model card|preparedness|responsible scaling|safety framework|time horizon|self-improv|automat|superintelligen|\bAGI\b|evaluation|Stargate|compute/i;

// One query per reading. Thresholds count distinct outlets across all of them.
const NEWS = ['recursive self-improvement AI lab', 'AI cyberattack', 'AI agent incident sandbox', 'AI scientific discovery', 'AGI superintelligence declared', 'government frontier AI order', 'prime minister AI warning'];
// ponytail: feed URLs not all verified from the dev machine; a dead one is logged as skipped and costs nothing
const FEEDS = [
  ['OpenAI', 'https://openai.com/news/rss.xml', LAB],
  ['Google DeepMind', 'https://deepmind.google/blog/rss.xml', LAB],
  ['Google AI', 'https://blog.google/technology/ai/rss/', LAB],
  ['METR', 'https://metr.org/feed.xml', /./],
  ['UK AISI', 'https://www.gov.uk/government/organisations/ai-security-institute.atom', /./],
  ['NIST', 'https://www.nist.gov/news-events/news/rss.xml', /\bAI\b|artificial intelligence|CAISI/i],
  ['arXiv', 'https://export.arxiv.org/api/query?search_query=all:%22recursive%20self-improvement%22+OR+all:%22automated%20AI%20research%22+OR+all:%22AI%20scientist%22+OR+all:%22agentic%20discovery%22+OR+all:%22loss%20of%20control%22&sortBy=submittedDate&sortOrder=descending&max_results=30', TOPIC],
  ['AI Futures', 'https://blog.aifutures.org/feed', /./],
  ['CISA', 'https://www.cisa.gov/cybersecurity-advisories/all.xml', /\bAI\b|artificial intelligence|machine learning/i],
  ['No 10', 'https://www.gov.uk/government/organisations/prime-ministers-office-10-downing-street.atom', /\bAI\b|artificial intelligence/i],
];
const HN = ['AGI', 'superintelligence', 'self-improvement', 'OpenAI', 'Anthropic', 'DeepMind', 'METR', 'AI cyberattack', 'AI discovery'];
const HN_TOPIC = new RegExp(TOPIC.source + '|' + LAB.source, 'i');

const decode = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'");
const tag = (s, t) => decode(((s.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)) || [])[1] || '').replace(/<!\[CDATA\[|\]\]>/g, '').trim());
// RSS <item> and Atom <entry> alike: title, publish time, and the outlet when the feed names one.
const items = xml => (xml.match(/<(item|entry)[\s>][\s\S]*?<\/\1>/g) || []).map(x => ({
  title: tag(x, 'title'), source: tag(x, 'source'),
  t: Date.parse(tag(x, 'pubDate') || tag(x, 'published') || tag(x, 'updated') || tag(x, 'dc:date')),
}));

async function get(url, json) {
  const gh = url.startsWith('https://api.github.com/') && process.env.GH_TOKEN;
  const r = await fetch(url, { signal: AbortSignal.timeout(20000),
    headers: { 'User-Agent': 'sentinel', ...(gh ? { Authorization: `Bearer ${process.env.GH_TOKEN}` } : {}) } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return json ? r.json() : r.text();
}

// Each signal returns a list of reasons to run; an empty list means quiet.
async function news(since) {
  const all = (await Promise.all(NEWS.map(q =>
    get(`https://news.google.com/rss/search?q=${encodeURIComponent(q + ' when:1d')}&hl=en-US&gl=US&ceid=US:en`).then(items).catch(() => []))))
    .flat().filter(i => i.t > since && TOPIC.test(i.title));
  const outlets = l => new Set(l.map(i => i.source || i.title)).size;
  const urgent = all.filter(i => URGENT.test(i.title));
  const out = [];
  if (outlets(all) >= NEWS_MIN_OUTLETS) out.push(`news: ${outlets(all)} outlets with new headlines`);
  if (outlets(urgent) >= URGENT_MIN_OUTLETS) out.push(`urgent news: ${outlets(urgent)} outlets, e.g. "${urgent[0].title}"`);
  return out;
}
async function feeds(since) {
  const out = [];
  await Promise.all(FEEDS.map(async ([name, url, re]) => {
    try { for (const i of items(await get(url))) if (i.t > since && re.test(i.title)) out.push(`${name}: "${i.title}"`); }
    catch (e) { console.log(`  (feed skipped: ${name}: ${e.message})`); }
  }));
  return out;
}
async function hn(since) {
  const seen = new Set(), out = [];
  for (const q of HN) {
    const r = await get(`https://hn.algolia.com/api/v1/search_by_date?query=${encodeURIComponent(q)}&tags=story&numericFilters=created_at_i>${Math.floor(since / 1000)},points>${HN_MIN_POINTS}`, true);
    for (const h of r.hits) if (HN_TOPIC.test(h.title) && !seen.has(h.objectID)) { seen.add(h.objectID); out.push(`Hacker News (${h.points} points): "${h.title}"`); }
  }
  return out;
}
async function main() {
  const repo = process.env.GITHUB_REPOSITORY, api = `https://api.github.com/repos/${repo}`;
  const lastCheck = Date.parse((await get(`${api}/commits?path=watch/state.md&per_page=1`, true))[0].commit.committer.date);
  const lastRun = Date.parse((await get(`${api}/actions/workflows/situation-watch.yml/runs?per_page=1`, true)).workflow_runs[0]?.created_at) || 0;
  const mins = t => Math.round((Date.now() - t) / 60e3);
  console.log(`last real check ${mins(lastCheck)} min ago, last main run started ${mins(lastRun)} min ago`);
  if (mins(Math.max(lastCheck, lastRun)) < COOLDOWN_MIN) return console.log(`inside the ${COOLDOWN_MIN} min cooldown: no trigger`);

  const since = lastCheck - 10 * 60e3;   // the main run reads its sources a few minutes before it commits
  const reasons = (await Promise.all([news, feeds, hn].map(f => f(since).catch(e => (console.log(`  (signal skipped: ${f.name}: ${e.message})`), [])))))
    .flat();
  if (!reasons.length) return console.log('quiet: no trigger');
  console.log('TRIGGER\n- ' + reasons.join('\n- '));
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'trigger=true\n');
  if (process.env.REASONS_FILE) fs.writeFileSync(process.env.REASONS_FILE, reasons.join('\n'));   // handed to the main run
}

if (process.argv.includes('--selftest')) {
  const x = items(`<rss><item><title><![CDATA[AGI &amp; friends]]></title><pubDate>Mon, 07 Dec 2026 10:00:00 GMT</pubDate><source url="x">Wire</source></item>
    <entry><title>Atom one</title><updated>2026-12-07T11:00:00Z</updated></entry></rss>`);
  assert.deepStrictEqual(x.map(i => [i.title, i.source, i.t]), [['AGI & friends', 'Wire', Date.UTC(2026, 11, 7, 10)], ['Atom one', '', Date.UTC(2026, 11, 7, 11)]]);
  assert(TOPIC.test(x[0].title) && !TOPIC.test('Local sports roundup') && URGENT.test('Lab pauses training run') && LAB.test('Introducing GPT-6') && !URGENT.test('Chip sales rise') &&
    TOPIC.test('Hackers used AI to breach a hospital') && TOPIC.test('Anthropic says AI discovered a new enzyme') && TOPIC.test('AI agent escaped its sandbox') &&
    TOPIC.test('Prime minister issues AI warning') && TOPIC.test('Burnham told of most significant moment') && TOPIC.test('OpenAI says models breached Hugging Face during evaluation') && TOPIC.test('Anthropic and OpenAI say AI found weaknesses in cryptography') && !TOPIC.test('Local football results') && !TOPIC.test('New phone has better camera') && !TOPIC.test('Police said the burglar used a vulnerability') && !TOPIC.test('Officials said again the breach was minor') &&
    URGENT.test('AI model breach at major bank') && !URGENT.test('Lab publishes quarterly results'));
  console.log('selftest ok');
} else await main();
