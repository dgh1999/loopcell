// Regenerate the script allowlist and public payload after editing index.html.
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const root = path.resolve(__dirname, '..');
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(([, attributes]) => !/type=["']application\/json["']/i.test(attributes));
if (scripts.length !== 1 || /\bsrc\s*=/i.test(scripts[0][1])) throw new Error('Expected one embedded app script; review the security policy.');
const scriptHash = createHash('sha256').update(scripts[0][2]).digest('base64');
const policy = `default-src 'none'; script-src 'sha256-${scriptHash}'; script-src-attr 'none'; style-src 'unsafe-inline'; media-src blob: data:; img-src data:; connect-src 'none'; font-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'`;
const meta = /<meta http-equiv="Content-Security-Policy" content="[^"]*">/;
if (!meta.test(html)) throw new Error('Missing app security policy.');
html = html.replace(meta, `<meta http-equiv="Content-Security-Policy" content="${policy}">`);
fs.writeFileSync(path.join(root, 'index.html'), html);
fs.mkdirSync(path.join(root, 'site'), { recursive: true });
fs.writeFileSync(path.join(root, 'site', 'index.html'), html);
fs.writeFileSync(path.join(root, 'site', '_headers'), `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Content-Security-Policy: ${policy}; frame-ancestors 'none'\n\n# Keep the Cloudflare Pages address out of search results; loopcell.app is the public host.\nhttps://:project.pages.dev/*\n  X-Robots-Tag: noindex\n`);
console.log('Prepared site with script SHA-256: ' + scriptHash);
