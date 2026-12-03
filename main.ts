// Quote-Tweet HanifF entry program (Node 22, standard library only).
//
// The entry is a single quote post on X: @ahmadsubhan_ quoting the
// sponsor post of @HanifF_28 for make.fun's "Quote-Tweet HanifF's Post:
// X Engagement Race" bounty. The house reads POST.json from this
// repository to find the entry post, then reads that post's public
// engagement (likes + reposts + quotes) from X itself; nothing this
// program writes is scored.
//
// What this program does: read POST.json at the repository root, check
// it is well-formed (an object {"url": "..."} naming one real
// x.com/twitter.com status URL with an 18-19 digit id), copy it to the
// output directory, and exit 0 only when every check passes.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_PATH = join(BOT_DIR, 'POST.json');

// A post address: https://x.com/<handle>/status/<id> (twitter.com, www.
// or mobile. prefixes, and /i/web/status/<id> are read the same way).
const ADDRESS =
  /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/|([A-Za-z0-9_]+)\/status\/)(\d{18,19})(?:[?#].*)?$/;

// The one account this entry is posted from.
const EXPECTED_HANDLE = 'ahmadsubhan_';

function fail(message: string): never {
  console.error(`POST.json invalid: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(POST_PATH, 'utf8');
} catch (err) {
  fail(`cannot be read from ${POST_PATH}: ${(err as Error).message}`);
}

if (Buffer.byteLength(raw, 'utf8') > 16 * 1024) {
  fail('larger than 16 KiB');
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  fail('not valid JSON');
}

if (
  typeof data !== 'object' ||
  data === null ||
  typeof (data as { url?: unknown }).url !== 'string'
) {
  fail('must be an object of the form {"url": "https://x.com/<handle>/status/<id>"}');
}

const url = ((data as { url: string }).url ?? '').trim();
const match = ADDRESS.exec(url);
if (!match) {
  fail(`not a post address: ${url}`);
}

// The entry post must come from the entrant's own account: refuse a URL
// that names any other handle.
const handle = match[1] ? match[1].toLowerCase() : null;
if (handle !== null && handle !== EXPECTED_HANDLE) {
  fail(`post is from @${handle}, expected @${EXPECTED_HANDLE}`);
}

// Mirror check: POSTS.json (the list form used by the boost-x family)
// ships beside POST.json in this repository. When it is present it must
// name exactly this same single post — two index files that disagree
// would leave the house guessing which post is the entry.
const MIRROR_PATH = join(BOT_DIR, 'POSTS.json');
let mirrorRaw: string | null = null;
try {
  mirrorRaw = readFileSync(MIRROR_PATH, 'utf8');
} catch {
  mirrorRaw = null;
}
if (mirrorRaw !== null) {
  let mirror: unknown;
  try {
    mirror = JSON.parse(mirrorRaw);
  } catch {
    fail('POSTS.json is not valid JSON');
  }
  const list = (mirror as { posts?: unknown }).posts;
  if (!Array.isArray(list) || list.length !== 1 || list[0] !== url) {
    fail('POSTS.json must name exactly the same one post as POST.json');
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(POST_PATH, join(OUTPUT_DIR, 'POST.json'));
if (mirrorRaw !== null) {
  copyFileSync(MIRROR_PATH, join(OUTPUT_DIR, 'POSTS.json'));
}
console.log(`OK: entry post ${match[2]} validated, POST.json copied to ${OUTPUT_DIR}`);
